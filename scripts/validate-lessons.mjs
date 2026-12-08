import fs from "node:fs";
import path from "node:path";

const root = path.join(process.cwd(), "content", "lessons");
const errors = [];
const files = [];
const walk = (directory) => {
  if (!fs.existsSync(directory)) return;
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile() && entry.name.endsWith(".json")) files.push(full);
  }
};
const fail = (file, message) => errors.push(path.relative(process.cwd(), file) + ": " + message);
walk(root);

const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const levels = ["foundation", "application", "challenge"];
const validStatuses = ["draft", "review", "published", "archived"];
for (const file of files) {
  let lesson;
  try { lesson = JSON.parse(fs.readFileSync(file, "utf8")); }
  catch (error) { fail(file, "invalid JSON: " + error.message); continue; }

  for (const field of ["id", "boardId", "subjectId", "chapterId"]) {
    if (!slug.test(lesson[field] || "")) fail(file, field + " must be a lowercase slug.");
  }
  if (lesson.schemaVersion !== 1) fail(file, "schemaVersion must be 1.");
  if (!Number.isInteger(lesson.grade) || lesson.grade < 1 || lesson.grade > 12) fail(file, "grade must be an integer from 1 to 12.");
  if (!lesson.title || lesson.title.trim().length < 3) fail(file, "title must contain at least 3 characters.");
  if (!lesson.topicId) fail(file, "topicId is required to connect this lesson to a curriculum topic.");
  if (!validStatuses.includes(lesson.status)) fail(file, "status must be draft, review, published or archived.");
  if (!Number.isInteger(lesson.estimatedMinutes) || lesson.estimatedMinutes < 5 || lesson.estimatedMinutes > 60) fail(file, "estimatedMinutes must be between 5 and 60.");
  if (!Array.isArray(lesson.learningObjectives) || lesson.learningObjectives.length === 0) fail(file, "at least one learning objective is required.");

  const isReviewable = ["review", "published"].includes(lesson.status);
  if (isReviewable) {
    if ((lesson.explanation?.plainLanguage || "").trim().length < 30) fail(file, "review/published lessons need a meaningful plain-language explanation (30+ characters).");
    if ((lesson.explanation?.whyItWorks || "").trim().length < 20) fail(file, "review/published lessons must explain why the concept works.");
    if (!lesson.workedExamples?.length) fail(file, "review/published lessons need at least one worked example.");
    if (!lesson.explainBack?.length) fail(file, "review/published lessons need explain-back prompts.");
    for (const level of levels) if (!Array.isArray(lesson.practice?.[level]) || lesson.practice[level].length === 0) fail(file, "review/published lessons need at least one " + level + " practice item.");
    if (!lesson.review?.masteryCriteria?.length || !lesson.review?.spacedIntervalsDays?.length) fail(file, "review/published lessons need spaced review intervals and mastery criteria.");
  }

  const questionIds = new Set();
  for (const level of levels) for (const question of lesson.practice?.[level] || []) {
    if (!slug.test(question.id || "")) fail(file, "question IDs must be lowercase slugs.");
    if (questionIds.has(question.id)) fail(file, "duplicate question ID " + question.id + ".");
    questionIds.add(question.id);
    if (!question.prompt || !question.answer || !question.explanation || !question.whyPrompt) fail(file, "question " + question.id + " needs prompt, answer, explanation and whyPrompt.");
    if (question.type === "multiple-choice") {
      if (!Array.isArray(question.options) || question.options.length < 2) fail(file, "multiple-choice question " + question.id + " needs at least two options.");
      if (!question.options?.includes(question.answer)) fail(file, "answer for " + question.id + " must exactly match one option.");
      if (new Set(question.options || []).size !== (question.options || []).length) fail(file, "question " + question.id + " has duplicate options.");
    }
  }
  for (const source of lesson.sources || []) {
    try { const url = new URL(source.url); if (url.protocol !== "https:") fail(file, "source URLs must use HTTPS."); }
    catch { fail(file, "invalid source URL: " + source.url); }
  }
  if (lesson.status === "published" && !["peer-reviewed", "teacher-reviewed", "approved"].includes(lesson.editorial?.reviewStatus)) fail(file, "published lessons require an explicit editorial review status.");
  if (lesson.status === "published" && (!lesson.editorial?.reviewedBy || !lesson.editorial?.reviewedAt)) fail(file, "published lessons require reviewer identity and review date.");
}

if (errors.length) {
  console.error("Lesson validation failed:\n" + errors.map((error) => " - " + error).join("\n"));
  process.exit(1);
}
console.log("Lesson validation passed: " + files.length + " lesson file(s) inspected.");
