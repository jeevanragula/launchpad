import fs from "node:fs";
import path from "node:path";

const args = Object.fromEntries(process.argv.slice(2).map((arg) => {
  const match = arg.match(/^--([^=]+)=(.*)$/);
  if (!match) throw new Error("Use --key=value arguments. Example: npm run content:new -- --board=ncert --grade=6 --subject=mathematics --chapter=fractions --topic=equivalent-fractions");
  return [match[1], match[2]];
}));

const required = ["board", "grade", "subject", "chapter", "topic"];
for (const key of required) if (!args[key]) throw new Error("Missing required argument --" + key);
const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
for (const key of ["board", "subject", "chapter", "topic"]) {
  if (!slug.test(args[key])) throw new Error("--" + key + " must be a lowercase slug (letters, numbers and hyphens).");
}
const grade = Number(args.grade);
if (!Number.isInteger(grade) || grade < 1 || grade > 12) throw new Error("--grade must be an integer from 1 to 12.");

const directory = path.join(process.cwd(), "content", "lessons", args.board, "grade-" + String(grade).padStart(2, "0"), args.subject);
const destination = path.join(directory, args.topic + ".json");
if (fs.existsSync(destination)) throw new Error("Lesson already exists: " + path.relative(process.cwd(), destination));
fs.mkdirSync(directory, { recursive: true });
const template = JSON.parse(fs.readFileSync(path.join(process.cwd(), "content/templates/lesson.template.json"), "utf8"));
template.id = args.topic;
template.title = args.topic.split("-").map((part) => part[0].toUpperCase() + part.slice(1)).join(" ");
template.boardId = args.board;
template.grade = grade;
template.subjectId = args.subject;
template.chapterId = args.chapter;
template.topicId = args.topic;
fs.writeFileSync(destination, JSON.stringify(template, null, 2) + "\n");
console.log("Created " + path.relative(process.cwd(), destination));
console.log("Next: complete the lesson, set status to review, then run npm run validate:content.");
