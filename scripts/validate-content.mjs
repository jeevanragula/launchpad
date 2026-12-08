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
const gradeExamCatalogue = read("../public/grade-exams-7-12.json");
const gradeExams = gradeExamCatalogue.exams;
const gradeCalendarEvents = gradeExamCatalogue.calendarEvents || [];
const gradeTopicMap = read("../public/topic-exam-map-7-12.json").topics;
const curriculumSource = fs.readFileSync(new URL("../public/data.js", import.meta.url), "utf8");

const errors = [];

const structuredLesson = read("../content/lessons/ncert/grade-06/mathematics/equivalent-fractions.json");
if (structuredLesson.grade !== 6 || structuredLesson.topicId !== "m7-1") errors.push("Equivalent fractions pilot lesson must map to Grade 6 topic m7-1");
const objectiveIds = new Set((structuredLesson.objectives || []).map(x => x.id));
for (const stage of ["guidedPractice", "independentPractice", "mastery"]) {
  const ids = structuredLesson[stage].map(q => q.id);
  if (new Set(ids).size !== ids.length) errors.push("Structured lesson has duplicate question IDs in " + stage);
  for (const q of structuredLesson[stage]) {
    if (!q.options?.includes(q.answer)) errors.push("Structured lesson question " + q.id + " has an answer outside its options");
    if (!q.explanation || !objectiveIds.has(q.objectiveId)) errors.push("Structured lesson question " + q.id + " has missing explanation or unknown objective");
  }
}
if (structuredLesson.mastery.length !== structuredLesson.masteryRule.totalQuestions) errors.push("Structured lesson mastery question count does not match its mastery rule");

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
const dataMarker = "window.LAUNCHPAD_DATA=";
const dataStart = curriculumSource.indexOf(dataMarker);
const dataEnd = curriculumSource.indexOf(";", dataStart + dataMarker.length);
let curriculumData = null;
try { curriculumData = dataStart >= 0 ? JSON.parse(curriculumSource.slice(dataStart + dataMarker.length, dataEnd)) : null; } catch { errors.push("Generated Grade 6 runtime data is not valid JSON"); }
const chapters = curriculumData?.chapters || [];
const expectedIds = chapters.flatMap(chapter => (chapter.topics || []).map((_, index) => chapter.id + "-" + index));
if (!chapters.length) errors.push("No curriculum chapters were parsed from generated public/data.js");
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
    for (const video of subject.chapterVideos || []) {
      if (!video.url?.startsWith("https://www.youtube.com/watch?v=")) errors.push("Grade " + grade.grade + " subject " + subject.id + " has an invalid chapter video URL");
      if (video.sourceUrl && !video.sourceUrl.startsWith("https://")) errors.push("Grade " + grade.grade + " subject " + subject.id + " has a non-HTTPS video source URL");
    }
    for (const resource of subject.learningResources || []) if (!resource.url?.startsWith("https://") || !resource.note || !resource.alignment) errors.push("Grade " + grade.grade + " subject " + subject.id + " has incomplete external learning resource metadata");
    subject.topics.forEach((topic, index) => {
      const topicKey = "g" + grade.grade + "-" + subject.id + "-" + (index + 1);
      if (grade.grade >= 7 && !gradeTopicMap[topicKey]) errors.push("Missing Grade " + grade.grade + " topic exam map for " + topicKey);
      const detail = subject.topicDetails?.[index];
      if (grade.grade === 7 && (!detail?.description || !detail.learningObjectives?.length || !detail.examples?.length || !detail.misconceptions?.length || !detail.activities?.length)) errors.push("Grade 7 topic " + topicKey + " is missing a complete learning guide");
      if (detail?.chapterId && !subject.chapters?.some(chapter => chapter.id === detail.chapterId)) errors.push("Grade " + grade.grade + " topic " + topicKey + " references an unknown chapter");
      for (const video of detail?.videos || []) {
        if (!video.url?.startsWith("https://www.youtube.com/watch?v=")) errors.push("Grade " + grade.grade + " topic " + topicKey + " has an invalid YouTube video URL");
        if (video.sourceUrl && !video.sourceUrl.startsWith("https://")) errors.push("Grade " + grade.grade + " topic " + topicKey + " has a non-HTTPS video source URL");
      }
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
for (const source of gradeExamCatalogue.calendarSources || []) if (!source.url?.startsWith("https://")) errors.push("Olympiad calendar source " + source.name + " has a non-HTTPS URL");
const calendarIds = gradeCalendarEvents.map(event => event.id);
if (new Set(calendarIds).size !== calendarIds.length) errors.push("Duplicate Olympiad calendar event IDs");
for (const event of gradeCalendarEvents) {
  if (!event.officialUrl?.startsWith("https://")) errors.push("Calendar event " + event.id + " has no HTTPS official URL");
  if (!Number.isInteger(event.gradeMin) || !Number.isInteger(event.gradeMax) || event.gradeMin > event.gradeMax) errors.push("Calendar event " + event.id + " has an invalid grade range");
  if (!event.subjects?.length || !["published", "date-pending", "live-source"].includes(event.scheduleStatus)) errors.push("Calendar event " + event.id + " has invalid subjects or schedule status");
  if (!Array.isArray(event.examDates)) errors.push("Calendar event " + event.id + " has no examDates array");
  for (const date of event.examDates || []) if (!/^\d{4}-\d{2}-\d{2}$/.test(date.date) || Number.isNaN(Date.parse(date.date + "T00:00:00Z"))) errors.push("Calendar event " + event.id + " has an invalid ISO date");
}
for (const [key, item] of Object.entries(gradeTopicMap)) {
  if (!gradeIds.includes(item.grade)) errors.push("Grade topic map has invalid grade at " + key);
  for (const connection of item.connections || []) if (!gradeExamIdSet.has(connection.examId)) errors.push("Grade topic map " + key + " references unknown exam " + connection.examId);
}
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log("Content validation passed: " + chapters.length + " Grade 6 chapters, " + expectedIds.length + " Grade 6 topics, " + exams.length + " Grade 6 exams, " + gradeIds.length + " grades, " + gradeExams.length + " Grade 7–12 exam pathways, " + Object.keys(gradeTopicMap).length + " mapped Grade 7–12 topics, " + enrichment.length + " enrichment modules.");
