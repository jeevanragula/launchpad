import fs from "node:fs";

const read = (path) => JSON.parse(fs.readFileSync(new URL(path, import.meta.url), "utf8"));
const exams = read("../public/exams.json").exams;
const mapping = read("../public/topic-exam-map.json").topics;
const enrichment = read("../public/enrichment-practice.json").modules;
const gaps = read("../public/curriculum-gaps.json").gaps;
const resources = read("../public/resources.json").topics;
const textbooks = read("../public/textbooks.json").books;
const popularTopics = read("../public/popular-exam-topics.json").categories;
const curriculumSource = fs.readFileSync(new URL("../public/data.js", import.meta.url), "utf8");

const errors = [];
const examIds = exams.map((e) => e.id);
if (new Set(examIds).size !== examIds.length) errors.push("Duplicate exam IDs");
const examIdSet = new Set(examIds);
for (const exam of exams) {
  if (!exam.url?.startsWith("https://")) errors.push("Exam " + exam.id + " has no HTTPS official syllabus URL");
  if (!exam.registrationUrl?.startsWith("https://")) errors.push("Exam " + exam.id + " has no HTTPS registration information URL");
  if (!exam.sourceStatus || !exam.eligibility || !exam.status) errors.push("Exam " + exam.id + " is missing source/eligibility/status metadata");
}
const chapterPattern = new RegExp("\\{ id:'([^']+)',subject:'([^']+)',number:(\\d+),title:'([^']+)'", "g");
const chapterMatches = [...curriculumSource.matchAll(chapterPattern)];
const expectedIds = [];
for (const match of chapterMatches) {
  const next = chapterMatches.find((candidate) => candidate.index > match.index);
  const end = next ? next.index : curriculumSource.indexOf("window.LAUNCHPAD_DATA");
  const block = curriculumSource.slice(match.index, end < 0 ? undefined : end);
  const topics = [...block.matchAll(/\['([^']+)',\[/g)].map((m) => m[1]);
  topics.forEach((topic, index) => expectedIds.push(match[1] + "-" + index));
}
if (!chapterMatches.length) errors.push("No curriculum chapters were parsed from public/data.js");
if (new Set(expectedIds).size !== expectedIds.length) errors.push("Duplicate curriculum topic IDs");
for (const id of expectedIds) if (!mapping[id]) errors.push("Curriculum topic " + id + " has no exam mapping");
for (const id of expectedIds) if (!resources[id]) errors.push("Curriculum topic " + id + " has no resource record");
for (const id of expectedIds) if (resources[id] && !resources[id].textbook?.chapterUrl) errors.push("Curriculum topic " + id + " has no official textbook chapter link");
for (const id of Object.keys(mapping)) {
  if (!expectedIds.includes(id)) errors.push("Exam mapping references unknown topic " + id);
  if (!mapping[id].exams?.length) errors.push("Topic " + id + " has no exam/skill mapping");
  for (const relation of mapping[id].exams || []) if (!examIdSet.has(relation.examId)) errors.push("Topic " + id + " references unknown exam " + relation.examId);
}
for (const id of Object.keys(resources)) {
  if (!expectedIds.includes(id)) errors.push("Resource catalogue references unknown topic " + id);
  const resource = resources[id];
  const urls = [resource.textbook?.chapterUrl, resource.khanAcademy?.courseUrl, resource.khanAcademy?.lessonUrl, resource.practice?.url, ...(resource.videos || []).map(x => x.url), ...(resource.articles || []).map(x => x.url)];
  for (const url of urls) if (url && !url.startsWith("https://")) errors.push("Resource for " + id + " has a non-HTTPS URL");
}
const enrichmentIds = enrichment.map((m) => m.id);
if (new Set(enrichmentIds).size !== enrichmentIds.length) errors.push("Duplicate enrichment module IDs");
for (const module of enrichment) {
  if (!module.goals?.length || !module.questions?.length) errors.push("Enrichment module " + module.id + " has no goals or questions");
  for (const examId of module.sourceExams || []) if (!examIdSet.has(examId)) errors.push("Enrichment module " + module.id + " references unknown exam " + examId);
  for (const [index, q] of (module.questions || []).entries()) {
    if (!q.options?.includes(q.answer)) errors.push("Question " + module.id + "#" + (index + 1) + " answer is not one of its options");
    if (new Set(q.options).size !== q.options.length) errors.push("Question " + module.id + "#" + (index + 1) + " has duplicate options");
    if (!q.explanation) errors.push("Question " + module.id + "#" + (index + 1) + " has no explanation");
  }
}
for (const gap of gaps) for (const examId of gap.sourceExamIds || []) if (!examIdSet.has(examId)) errors.push("Curriculum gap " + gap.topic + " references unknown exam " + examId);
const textbookIds = textbooks.map(book => book.id);
if (new Set(textbookIds).size !== textbookIds.length) errors.push("Duplicate NCERT textbook IDs");
for (const book of textbooks) {
  if (!book.officialUrl?.startsWith("https://")) errors.push("Textbook " + book.id + " has no HTTPS NCERT link");
  if (book.chapterTitles && book.chapters !== book.chapterTitles.length) errors.push("Textbook " + book.id + " chapter count does not match its chapter list");
}
const popularTopicIds = popularTopics.map(group => group.id);
if (new Set(popularTopicIds).size !== popularTopicIds.length) errors.push("Duplicate popular exam topic groups");
for (const group of popularTopics) {
  if (!group.topics?.length) errors.push("Popular topic group " + group.id + " is empty");
  for (const examId of group.exams || []) if (!examIdSet.has(examId)) errors.push("Popular topic group " + group.id + " references unknown exam " + examId);
}
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log("Content validation passed: " + chapterMatches.length + " chapters, " + expectedIds.length + " topics, " + Object.keys(mapping).length + " mapped topics, " + exams.length + " exams, " + enrichment.length + " enrichment modules, " + enrichment.reduce((n, m) => n + m.questions.length, 0) + " questions, " + Object.keys(resources).length + " curated resource records.");
