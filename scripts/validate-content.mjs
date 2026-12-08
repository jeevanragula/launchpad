import fs from "node:fs";

const read = (path) => JSON.parse(fs.readFileSync(new URL(path, import.meta.url), "utf8"));
const exams = read("../public/exams.json").exams;
const mapping = read("../public/topic-exam-map.json").topics;
const enrichment = read("../public/enrichment-practice.json").modules;
const gaps = read("../public/curriculum-gaps.json").gaps;
const resources = read("../public/resources.json").topics;
const textbooks = read("../public/textbooks.json").books;
const popularTopics = read("../public/popular-exam-topics.json").categories;
const gradeCatalogue = read("../public/grade-curricula.json");
const gradeExams = read("../public/grade-exams-7-12.json").exams;
const gradeTopicMap = read("../public/topic-exam-map-7-12.json").topics;
const curriculumSource = fs.readFileSync(new URL("../public/data.js", import.meta.url), "utf8");

const errors = [];
const grade6Manifest = read("../content/curricula/ncert/grade-06/manifest.json");
if (grade6Manifest.grade !== 6 || grade6Manifest.subjects.length !== 4) errors.push("Grade 6 manifest must define four core subject files");
for (const entry of grade6Manifest.subjects) {
  const subject = read("../content/curricula/ncert/grade-06/" + entry.file);
  if (subject.grade !== 6 || subject.subjectId !== entry.id) errors.push("Grade 6 subject identity mismatch for " + entry.id);
  if (subject.topics.length !== entry.topicCount || subject.chapters.length !== entry.chapterCount) errors.push("Grade 6 manifest counts do not match " + entry.id);
  const topicIds = subject.topics.map(topic => topic.id);
  if (new Set(topicIds).size !== topicIds.length) errors.push("Grade 6 subject " + entry.id + " has duplicate topic IDs");
  const chapterIds = new Set(subject.chapters.map(chapter => chapter.id));
  for (const topic of subject.topics) if (!chapterIds.has(topic.chapterId)) errors.push("Grade 6 topic " + topic.id + " references an unknown chapter");
}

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
const gradeIds = gradeCatalogue.grades.map(g => g.grade);
if (gradeIds.join(",") !== "6,7,8,9,10,11,12") errors.push("Grade catalogue must contain Grades 6–12 exactly once");
for (const grade of gradeCatalogue.grades) {
  if (!grade.subjects?.length) errors.push("Grade " + grade.grade + " has no subjects");
  const subjectIds = grade.subjects.map(s => s.id);
  if (new Set(subjectIds).size !== subjectIds.length) errors.push("Grade " + grade.grade + " has duplicate subject IDs");
  for (const subject of grade.subjects) {
    if (!subject.textbookUrl?.startsWith("https://")) errors.push("Grade " + grade.grade + " subject " + subject.id + " has no HTTPS textbook link");
    if (!subject.syllabusUrl?.startsWith("https://")) errors.push("Grade " + grade.grade + " subject " + subject.id + " has no HTTPS syllabus link");
    if (!subject.topics?.length) errors.push("Grade " + grade.grade + " subject " + subject.id + " has no topics");
    if (subject.topicDetails && subject.topicDetails.length !== subject.topics.length) errors.push("Grade " + grade.grade + " subject " + subject.id + " topic detail count does not match topic labels");
    for (const video of subject.chapterVideos || []) if (!video.url?.startsWith("https://www.youtube.com/watch?v=")) errors.push("Grade " + grade.grade + " subject " + subject.id + " has an invalid chapter video URL");
    subject.topics.forEach((topic, index) => {
      const topicKey = "g" + grade.grade + "-" + subject.id + "-" + (index + 1);
      if (grade.grade >= 7 && !gradeTopicMap[topicKey]) errors.push("Missing Grade " + grade.grade + " topic exam map for " + topicKey);
      const detail = subject.topicDetails?.[index];
      if (grade.grade === 7 && (!detail?.description || !detail.learningObjectives?.length || !detail.examples?.length || !detail.activities?.length)) errors.push("Grade 7 topic " + topicKey + " is missing its learning guide");
      for (const video of detail?.videos || []) if (!video.url?.startsWith("https://www.youtube.com/watch?v=")) errors.push("Grade " + grade.grade + " topic " + topicKey + " has an invalid YouTube video URL");
    });
  }
}
const gradeExamIds = gradeExams.map(e => e.id);
if (new Set(gradeExamIds).size !== gradeExamIds.length) errors.push("Duplicate Grade 7–12 exam IDs");
const gradeExamIdSet = new Set(gradeExamIds);
for (const exam of gradeExams) {
  if (!exam.url?.startsWith("https://") || !exam.syllabusUrl?.startsWith("https://")) errors.push("Grade exam " + exam.id + " is missing HTTPS official links");
  if (!exam.topics?.length || !exam.grades || !exam.status) errors.push("Grade exam " + exam.id + " is missing eligibility/status/topics");
}
for (const [key, item] of Object.entries(gradeTopicMap)) {
  if (!gradeIds.includes(item.grade)) errors.push("Grade topic map has invalid grade at " + key);
  for (const connection of item.connections || []) if (!gradeExamIdSet.has(connection.examId)) errors.push("Grade topic map " + key + " references unknown exam " + connection.examId);
}
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log("Content validation passed: " + chapterMatches.length + " Grade 6 chapters, " + expectedIds.length + " Grade 6 topics, " + exams.length + " Grade 6 exams, " + gradeIds.length + " additional grades, " + gradeExams.length + " Grade 7–12 exam pathways, " + Object.keys(gradeTopicMap).length + " mapped Grade 7–12 topics, " + enrichment.length + " enrichment modules.");
