import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const args = Object.fromEntries(process.argv.slice(2).map((arg) => {
  const match = arg.match(/^--([^=]+)=(.*)$/);
  if (!match) throw new Error("Use --key=value arguments. See content/README.md for examples.");
  return [match[1], match[2]];
}));
const required = ["board", "grade", "subject", "chapter", "topic"];
for (const key of required) if (!args[key]) throw new Error("Missing required argument --" + key);
const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
for (const key of ["board", "subject", "chapter", "topic"]) {
  if (!slug.test(args[key])) throw new Error("--" + key + " must be a lowercase slug.");
}
const grade = Number(args.grade);
if (!Number.isInteger(grade) || grade < 1 || grade > 12) throw new Error("--grade must be an integer from 1 to 12.");

const root = process.cwd();
const lessonDirectory = path.join(root, "content", "lessons", args.board, "grade-" + String(grade).padStart(2, "0"), args.subject);
const destination = path.join(lessonDirectory, args.topic + ".json");
if (fs.existsSync(destination)) throw new Error("Lesson already exists: " + path.relative(root, destination));

const titleFromSlug = (value) => value.split("-").map(part => part[0].toUpperCase() + part.slice(1)).join(" ");
const subjectNames = { mathematics: "Mathematics", science: "Science", "social-science": "Social Science", english: "English" };
let topicId = args["existing-topic-id"] || "";
let resolvedChapterId = args["chapter-id"] || (args["existing-topic-id"] ? args["existing-topic-id"].replace(/-\\d+$/, "") : args.chapter);
if (!topicId && args.board === "ncert" && grade === 6) {
  const curriculumDirectory = path.join(root, "content", "curricula", "ncert", "grade-06");
  const runtimePath = path.join(curriculumDirectory, "runtime.js");
  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(runtimePath, "utf8"), sandbox, { timeout: 1000 });
  const curriculum = sandbox.window.LAUNCHPAD_DATA;
  const additionsPath = path.join(curriculumDirectory, "additions.json");
  const additions = fs.existsSync(additionsPath)
    ? JSON.parse(fs.readFileSync(additionsPath, "utf8"))
    : { schemaVersion: 1, chapters: [], topics: [] };

  for (const chapter of additions.chapters) {
    if (!curriculum.chapters.some(item => item.id === chapter.id)) curriculum.chapters.push(chapter);
  }
  for (const item of additions.topics) {
    const chapter = curriculum.chapters.find(entry => entry.id === item.chapterId);
    if (!chapter) throw new Error("Curriculum extension references missing chapter " + item.chapterId);
    chapter.topics.push(item.topic);
  }

  const subjectName = args["subject-name"] || subjectNames[args.subject] || titleFromSlug(args.subject);
  let chapter = curriculum.chapters.find(item => item.id === (args["chapter-id"] || args.chapter));
  if (!chapter) chapter = curriculum.chapters.find(item => item.subject === subjectName && item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") === args.chapter);
  const topicTitle = args["topic-title"] || titleFromSlug(args.topic);
  const objectives = (args.objectives || "").split("|").map(value => value.trim()).filter(Boolean);
  const points = objectives.length ? objectives : [
    "Understand the main idea of " + topicTitle + ".",
    "Work through an example and apply the idea.",
    "Explain the reasoning in your own words."
  ];

  if (!chapter) {
    if (!args["chapter-title"]) throw new Error("New chapters need --chapter-title and --subject-name (or a known subject slug).");
    const number = Number(args["chapter-number"] || (Math.max(0, ...curriculum.chapters.filter(item => item.subject === subjectName).map(item => item.number)) + 1));
    if (!Number.isInteger(number) || number < 1) throw new Error("--chapter-number must be a positive integer.");
    const chapterId = args["chapter-id"] || args.chapter;
    chapter = {
      id: chapterId, subject: subjectName, number, title: args["chapter-title"],
      book: args["textbook-url"] || "https://ncert.nic.in/textbook.php",
      summary: args["chapter-summary"] || "Explore " + args["chapter-title"] + " through clear explanations, examples and activities.",
      topics: []
    };
    additions.chapters.push(chapter);
    curriculum.chapters.push(chapter);
  }

  if (chapter.subject !== subjectName) throw new Error("The selected chapter belongs to " + chapter.subject + ", not " + subjectName + ".");
  resolvedChapterId = chapter.id;
  if (chapter.topics.some(topic => topic[0].toLowerCase() === topicTitle.toLowerCase())) throw new Error("A topic with this title already exists in the selected chapter.");
  topicId = chapter.id + "-" + chapter.topics.length;
  additions.topics.push({ chapterId: chapter.id, topic: [topicTitle, points, null] });
  fs.writeFileSync(additionsPath, JSON.stringify(additions, null, 2) + "\n");
  console.log("Added curriculum topic " + topicId + " to " + chapter.title + ".");
} else {
  console.log("Creating a lesson for existing curriculum topic " + topicId + ".");
}

const template = JSON.parse(fs.readFileSync(path.join(root, "content/templates/lesson.template.json"), "utf8"));
template.id = args.topic;
template.title = args["topic-title"] || titleFromSlug(args.topic);
template.boardId = args.board;
template.grade = grade;
template.subjectId = args.subject;
template.chapterId = resolvedChapterId;
template.topicId = topicId;
fs.mkdirSync(lessonDirectory, { recursive: true });
fs.writeFileSync(destination, JSON.stringify(template, null, 2) + "\n");
console.log("Created " + path.relative(root, destination));
console.log("Complete the lesson, set status to review, then run npm run validate:content.");
