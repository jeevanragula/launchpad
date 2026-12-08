"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Activity, ArrowLeft, ArrowRight, BookOpen, Bookmark, CalendarDays, Check,
  CheckCircle2, ChevronDown, ChevronRight, CircleHelp, Clock3, Cloud, Compass,
  ExternalLink, FileText, Flame, GraduationCap, Home, LogIn, LogOut, Menu,
  MessageCircle, NotebookPen, PlayCircle, RefreshCw, Search, ShieldCheck,
  Sparkles, Target, TrendingUp, X, Youtube, Brain, Library, Lightbulb
} from "lucide-react";\nimport GradeSixLearningLoop from "./grade-six-learning-loop";
import {
  getApp, getApps, initializeApp
} from "firebase/app";
import {
  GoogleAuthProvider, getAuth, onAuthStateChanged, setPersistence,
  browserLocalPersistence, signInWithPopup, signOut, type User
} from "firebase/auth";
import {
  doc, getDoc, getFirestore, setDoc, serverTimestamp, collection, getDocs, type Firestore
} from "firebase/firestore";

type LessonProgress = { stage?: number; answers?: Record<string, string>; checked?: Record<string, boolean>; reflection?: string; masteryScore?: number; masteredAt?: number };\ntype TopicRecord = { lessonProgress?: LessonProgress; status?: string; steps?: boolean[]; notes?: string; _updatedAt?: number; confidence?: number; reviewAt?: number; lastReviewed?: number; dailyDone?: string; lastQuizScore?: number; lastQuizAt?: number };
type Store = { topics: Record<string, TopicRecord> };
type FamilyProfile = { id: string; email?: string; displayName?: string; topics: Record<string, TopicRecord> };
type CuratedTopicResources = {
  textbook?: { book?: string; chapter?: number; chapterUrl?: string; printedPageStart?: number | null; printedPageEnd?: number | null; topicPageStart?: number | null; topicPageEnd?: number | null; mappingStatus?: string };
  khanAcademy?: { courseTitle?: string; unitTitle?: string; lessonTitle?: string; courseUrl?: string; lessonUrl?: string; status?: string; verifiedOn?: string };
  videos?: { title: string; provider: string; url: string; duration?: string; language?: string; status?: string; note?: string }[];
  articles?: { title: string; publisher: string; url: string; readingMinutes?: number; status?: string; note?: string }[];
  practice?: { title?: string; url?: string; status?: string };
  assessment?: { title?: string; instruction?: string; questions: { id: string; prompt: string; options: string[]; answer: string; explanation: string }[] };
};
type TopicTuple = [string, string[], string | null];
type Chapter = { id: string; subject: string; number: number; title: string; book: string; course?: string | null; summary: string; topics: TopicTuple[] };
type ExamRecord = { id: string; name: string; organiser: string; grade: string; subjects: string[]; type: string; level: string; eligibility: string; url: string; registrationUrl: string; status: string; sourceStatus: string; syllabus: string[]; format: string; sampleUrl?: string };
type TopicExamMap = Record<string, { topic: string; subject: string; chapter: string; exams: { examId: string; relationship: string; note: string }[] }>;
type EnrichmentModule = { id: string; subject: string; title: string; sourceExams: string[]; goals: string[]; example: string; questions: { prompt: string; options: string[]; answer: string; explanation: string }[] };
type CurriculumGap = { subject: string; topic: string; why: string; sourceExamIds: string[]; kind: string };
type TextbookRecord = { id: string; subject: string; title: string; language: string; chapters: number | null; chapterTitles?: string[]; officialUrl: string; linkType: string; coverage: string };
type PopularTopicGroup = { id: string; name: string; topics: string[]; exams: string[] };
type ReasoningSkill = { id: string; name: string; description: string };
type ReasoningQuestion = { id: string; skill: string; difficulty: "foundation" | "core" | "challenge"; type: string; prompt: string; options: string[]; answer: string; explanation: string; hint?: string; whyPrompt: string; estimatedMinutes: number };
type ReasoningBank = { id: string; title: string; grade: number; ageRange: { min: number; max: number }; description: string; skills: ReasoningSkill[]; questions: ReasoningQuestion[]; sourceReferences: { id: string; title: string; url: string; use: string }[] };
type ReasoningBankIndex = { banks: { id: string; title: string; boardId: string; grade: number; ageRange: { min: number; max: number }; path: string }[] };

type Curriculum = { subjects: { name: string; book: string; chapters: number; course?: string | null }[]; chapters: Chapter[]; resources: { mathCourse: string; ciet: string } };
type GradeTopicDetail = { id: string; title: string; chapterId?: string; chapterTitle?: string; chapterNumber?: number; description?: string; learningObjectives?: string[]; examples?: string[]; misconceptions?: string[]; activities?: string[]; videos?: { title: string; provider: string; url: string; status?: string; sourceUrl?: string }[]; activityUrl?: string | null };
type GradeChapterVideo = { title: string; provider: string; url: string; status?: string; sourceUrl?: string };
type GradeSubject = { id: string; name: string; book: string; topics: string[]; learningResources?: { provider: string; title: string; url: string; alignment: string; note: string }[]; topicDetails?: GradeTopicDetail[]; chapterVideos?: GradeChapterVideo[]; chapters?: { id: string; number: number; title: string; summary: string }[]; textbookLinks?: { title: string; url: string; sourceStatus?: string }[]; textbookUrl: string; syllabusUrl: string; sourceStatus: string; chapterTitles?: string[]; chapterInventoryStatus?: string; verifiedSourceUrl?: string };
type GradeEntry = { grade: number; stage: string; academicYear: string; curriculumAuthority: string; status: string; subjects: GradeSubject[] };
type GradeExam = { id: string; name: string; organiser: string; grades: string; category: string; subjects: string[]; url: string; syllabusUrl: string; status: string; topics: string[] };
type GradeCatalogue = { grades: GradeEntry[]; officialResources: { title: string; url: string; description: string }[]; notes: string[] };
type GradeCalendarEvent = { id: string; name: string; organiser: string; category: string; grades: string; gradeMin: number; gradeMax: number; subjects: string[]; officialUrl: string; eligibility: string; examDates: { label: string; date: string; time?: string; timezone?: string }[]; note: string; scheduleStatus: string };
type GradeExamCatalogue = { exams: GradeExam[]; note: string; calendarReviewedAt?: string; calendarSources?: { name: string; url: string }[]; calendarEvents?: GradeCalendarEvent[] };
type GradeTopicExamMap = Record<string, { grade: number; subject: string; topic: string; connections: { examId: string; relationship: string; note: string }[] }>; 
declare global { interface Window { LAUNCHPAD_DATA?: Curriculum } }

const LOCAL_KEY = "launchpad-learning-v3";
const TODAY = () => new Date().toISOString().slice(0, 10);
const emptyStore: Store = { topics: {} };
const defaultTopic = (): TopicRecord => ({ status: "Not started", steps: [false, false, false, false], notes: "" });
const cx = (...parts: (string | false | undefined)[]) => parts.filter(Boolean).join(" ");
const topicKey = (chapterId: string, index: number) => chapterId + "-" + index;
const readLocal = (): Store => {
  try { return JSON.parse(localStorage.getItem(LOCAL_KEY) || localStorage.getItem("launchpad-learning-v2") || '{"topics":{}}') as Store; }
  catch { return emptyStore; }
};
const mergeStores = (local: Store, cloud: Store): Store => {
  const topics: Store["topics"] = {};
  for (const id of new Set([...Object.keys(local.topics || {}), ...Object.keys(cloud.topics || {})])) {
    const a = local.topics?.[id], b = cloud.topics?.[id];
    topics[id] = !a ? b! : !b ? a : Number(a._updatedAt || 0) > Number(b._updatedAt || 0) ? a : b;
  }
  return { topics };
};
const safeDate = (value?: number) => value ? new Date(value).toLocaleDateString(undefined, { day: "numeric", month: "short" }) : "Not scheduled";
const dueLabel = (value?: number) => !value || value <= Date.now() ? "Due now" : "Due " + safeDate(value);
const subjectIcon = (subject: string) => subject === "Mathematics" ? "∑" : subject === "Science" ? "✳" : subject === "English" ? "Aa" : "◎";
const subjectTone = (subject: string) => subject === "Mathematics" ? "math" : subject === "Science" ? "science" : subject === "English" ? "english" : "social";

export default function Launchpad() {
  const [curriculum, setCurriculum] = useState<Curriculum | null>(null);
  const [store, setStore] = useState<Store>(emptyStore);
  const [active, setActive] = useState<"today" | "learn" | "revision" | "exams" | "grades" | "reasoning" | "parent">("today");
  const [gradeCatalogue, setGradeCatalogue] = useState<GradeCatalogue | null>(null);
  const [gradeExamCatalogue, setGradeExamCatalogue] = useState<GradeExamCatalogue | null>(null);
  const [gradeTopicExamMap, setGradeTopicExamMap] = useState<GradeTopicExamMap>({});
  const [selectedGrade, setSelectedGrade] = useState(7);
  const [gradeSearch, setGradeSearch] = useState("");
  const [gradeProgress, setGradeProgress] = useState<Record<string, boolean>>({});
  const [subject, setSubject] = useState("Mathematics");
  const [chapterId, setChapterId] = useState("m1");
  const [topicId, setTopicId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [user, setUser] = useState<User | null>(null);
  const [db, setDb] = useState<Firestore | null>(null);
  const [cloudReady, setCloudReady] = useState(false);
  const [authMessage, setAuthMessage] = useState("Progress is saved on this device");
  const [syncing, setSyncing] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [notice, setNotice] = useState("");
  const [answerDraft, setAnswerDraft] = useState("");
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [showQuizResults, setShowQuizResults] = useState(false);
  const [scheduleMinutes, setScheduleMinutes] = useState(90);
  const [dateLabel, setDateLabel] = useState("Today");
  const [resourceCatalog, setResourceCatalog] = useState<Record<string, CuratedTopicResources>>({});
  const [examCatalog, setExamCatalog] = useState<ExamRecord[]>([]);
  const [textbookCatalog, setTextbookCatalog] = useState<TextbookRecord[]>([]);
  const [popularTopicGroups, setPopularTopicGroups] = useState<PopularTopicGroup[]>([]);
  const [enrichmentModules, setEnrichmentModules] = useState<EnrichmentModule[]>([]);
  const [curriculumGaps, setCurriculumGaps] = useState<CurriculumGap[]>([]);
  const [topicExamMap, setTopicExamMap] = useState<TopicExamMap>({});
  const [examQuery, setExamQuery] = useState("");
  const [examFilter, setExamFilter] = useState("All");
  const [isParent, setIsParent] = useState(false);
  const [familyProfiles, setFamilyProfiles] = useState<FamilyProfile[]>([]);
  const [viewingLearnerId, setViewingLearnerId] = useState<string | null>(null);
  const [reasoningCatalog, setReasoningCatalog] = useState<ReasoningBankIndex | null>(null);
  const [reasoningGrade, setReasoningGrade] = useState(6);
  const [reasoningBank, setReasoningBank] = useState<ReasoningBank | null>(null);
  const [reasoningSkill, setReasoningSkill] = useState("all");
  const [reasoningAnswers, setReasoningAnswers] = useState<Record<string, string>>({});
  const [reasoningHints, setReasoningHints] = useState<Record<string, boolean>>({});
  const [reasoningProgressReady, setReasoningProgressReady] = useState(false);


  useEffect(() => {
    try { setReasoningAnswers(JSON.parse(localStorage.getItem("launchpad-reasoning-v1") || "{}")); }
    catch { setReasoningAnswers({}); }
    setReasoningProgressReady(true);
  }, []);

  useEffect(() => {
    if (reasoningProgressReady) localStorage.setItem("launchpad-reasoning-v1", JSON.stringify(reasoningAnswers));
  }, [reasoningAnswers, reasoningProgressReady]);

  useEffect(() => {
    let active = true;
    fetch("/reasoning/index.json")
      .then(response => response.ok ? response.json() : null)
      .then(data => { if (active) setReasoningCatalog(data); })
      .catch(() => { if (active) setReasoningCatalog(null); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    let active = true;
    const entry = reasoningCatalog?.banks.find(bank => bank.grade === reasoningGrade && bank.boardId === "ncert");
    if (!entry) { setReasoningBank(null); return () => { active = false; }; }
    fetch(entry.path)
      .then(response => response.ok ? response.json() : null)
      .then(data => { if (active) { setReasoningBank(data); setReasoningSkill("all"); setReasoningHints({}); } })
      .catch(() => { if (active) setReasoningBank(null); });
    return () => { active = false; };
  }, [reasoningCatalog, reasoningGrade]);

  useEffect(() => {
    const local = readLocal();
    setStore(local);
    try { setGradeProgress(JSON.parse(localStorage.getItem("launchpad-grade-progress-v1") || "{}")); } catch { setGradeProgress({}); }
    setDateLabel(new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" }));
    if (window.LAUNCHPAD_DATA) {
      setCurriculum(window.LAUNCHPAD_DATA);
    } else {
      const script = document.createElement("script");
      script.src = "/data.js";
      script.onload = () => setCurriculum(window.LAUNCHPAD_DATA || null);
      script.onerror = () => setNotice("Curriculum data could not be loaded. Please refresh.");
      document.head.appendChild(script);
    }
    fetch("/grade-curricula.json").then(r => r.ok ? r.json() : null).then(data => { if (data?.grades) setGradeCatalogue(data as GradeCatalogue); }).catch(() => setGradeCatalogue(null));
    fetch("/grade-exams-7-12.json").then(r => r.ok ? r.json() : null).then(data => { if (data?.exams) setGradeExamCatalogue(data as GradeExamCatalogue); }).catch(() => setGradeExamCatalogue(null));
    fetch("/topic-exam-map-7-12.json").then(r => r.ok ? r.json() : null).then(data => { if (data?.topics) setGradeTopicExamMap(data.topics as GradeTopicExamMap); }).catch(() => setGradeTopicExamMap({}));
    fetch("/resources.json").then(r => r.ok ? r.json() : null).then(data => {
      if (data?.topics) setResourceCatalog(data.topics as Record<string, CuratedTopicResources>);
    }).catch(() => setResourceCatalog({}));
    Promise.all([fetch("/exams.json"), fetch("/topic-exam-map.json"), fetch("/enrichment-practice.json"), fetch("/curriculum-gaps.json"), fetch("/textbooks.json"), fetch("/popular-exam-topics.json")]).then(async ([a,b,c,d,e,f]) => {
      if (!a.ok || !b.ok || !c.ok || !d.ok || !e.ok || !f.ok) throw new Error("Learning catalogue unavailable");
      const [catalog, mapping, enrichment, gapData, books, topicData] = await Promise.all([a.json(), b.json(), c.json(), d.json(), e.json(), f.json()]);
      setExamCatalog(catalog.exams || []);
      setTopicExamMap(mapping.topics || {});
      setEnrichmentModules(enrichment.modules || []);
      setCurriculumGaps(gapData.gaps || []);
      setTextbookCatalog(books.books || []);
      setPopularTopicGroups(topicData.categories || []);
    }).catch(() => setNotice("Exam catalogue could not be loaded. Please refresh."));
  }, []);

  useEffect(() => { localStorage.setItem("launchpad-grade-progress-v1", JSON.stringify(gradeProgress)); }, [gradeProgress]);

  useEffect(() => {
    const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
    const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
    const appId = process.env.NEXT_PUBLIC_FIREBASE_APP_ID;
    const authDomain = process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN;
    if (!apiKey || !projectId || !appId || !authDomain) {
      setAuthMessage("Local mode · Firebase configuration needed");
      return;
    }
    const allowed = (process.env.NEXT_PUBLIC_ALLOWED_EMAILS || "").split(",").map(x => x.trim().toLowerCase()).filter(Boolean);
    const parents = (process.env.NEXT_PUBLIC_PARENT_EMAILS || "").split(",").map(x => x.trim().toLowerCase()).filter(Boolean);
    if (!allowed.length) {
      setAuthMessage("Family access list needs to be configured");
    }
    const app = getApps().length ? getApp() : initializeApp({ apiKey, projectId, appId, authDomain });
    const auth = getAuth(app);
    const firestore = getFirestore(app);
    setDb(firestore);
    setPersistence(auth, browserLocalPersistence).catch(() => undefined);
    const unsubscribe = onAuthStateChanged(auth, async nextUser => {
      if (!nextUser) {
        setUser(null); setCloudReady(false);
        setAuthMessage(allowed.length ? "Signed out · Local progress available" : "Add family emails to enable sign-in");
        return;
      }
      const email = (nextUser.email || "").toLowerCase();
      if (!allowed.includes(email) || !nextUser.emailVerified) {
        await signOut(auth);
        setUser(null); setCloudReady(false);
        setAuthMessage("This Google account is not on the Launchpad family access list.");
        return;
      }
      setUser(nextUser);
      const parentMode = parents.includes(email);
      setIsParent(parentMode);
      setSyncing(true);
      setAuthMessage("Loading your family learning space…");
      try {
        if (parentMode) {
          const snap = await getDocs(collection(firestore, "families", "launchpad", "learners"));
          const profiles = snap.docs.map(d => ({ id: d.id, ...(d.data() as Omit<FamilyProfile, "id">) }));
          setFamilyProfiles(profiles);
          const selected = profiles[0];
          setViewingLearnerId(selected?.id || null);
          const parentStore = selected ? { topics: selected.topics || {} } : emptyStore;
          setStore(parentStore);
          setCloudReady(true);
          setAuthMessage(profiles.length ? "Parent view · Family progress loaded" : "Parent view · Waiting for a learner to sign in");
        } else {
          const ref = doc(firestore, "families", "launchpad", "learners", nextUser.uid);
          const snap = await getDoc(ref);
          const remote = snap.exists() ? { topics: (snap.data().topics || {}) as Record<string, TopicRecord> } : emptyStore;
          const merged = mergeStores(readLocal(), remote);
          localStorage.setItem(LOCAL_KEY, JSON.stringify(merged));
          setStore(merged);
          await setDoc(ref, { topics: merged.topics, email: nextUser.email, displayName: nextUser.displayName, schemaVersion: 3, updatedAt: serverTimestamp() }, { merge: true });
          setViewingLearnerId(nextUser.uid);
          setCloudReady(true);
          setAuthMessage("Your learning progress is saved to the family cloud");
        }
      } catch (error) {
        console.error(error);
        setAuthMessage("Cloud sync unavailable · Local progress is safe");
      } finally { setSyncing(false); }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!curriculum) return;
    localStorage.setItem(LOCAL_KEY, JSON.stringify(store));
    if (!user || !db || !cloudReady || isParent) return;
    const timer = window.setTimeout(async () => {
      setSyncing(true);
      try {
        await setDoc(doc(db, "families", "launchpad", "learners", user.uid), {
          topics: store.topics, email: user.email, displayName: user.displayName, schemaVersion: 3, updatedAt: serverTimestamp()
        }, { merge: true });
        setAuthMessage("All progress saved");
      } catch (error) {
        console.error(error); setAuthMessage("Cloud save failed · Local copy retained");
      } finally { setSyncing(false); }
    }, 700);
    return () => window.clearTimeout(timer);
  }, [store, user, db, cloudReady, curriculum, isParent]);

  const allTopics = useMemo(() => curriculum ? curriculum.chapters.flatMap(ch => ch.topics.map((t, i) => ({
    id: topicKey(ch.id, i), chapter: ch, index: i, title: t[0], points: t[1], diksha: t[2]
  }))) : [], [curriculum]);
  const getState = useCallback((id: string) => ({ ...defaultTopic(), ...(store.topics[id] || {}) }), [store]);
  const updateTopic = (id: string, patch: Partial<TopicRecord>) => {
    if (isParent) { setNotice("Parent view is read-only. Sign in with the learner account to update progress."); return; }
    setStore(prev => {
      const old = { ...defaultTopic(), ...(prev.topics[id] || {}) };
      return { topics: { ...prev.topics, [id]: { ...old, ...patch, _updatedAt: Date.now() } } };
    });
  };
  const counts = useMemo(() => {
    const total = allTopics.length;
    const mastered = allTopics.filter(t => getState(t.id).status === "Mastered").length;
    const started = allTopics.filter(t => getState(t.id).status !== "Not started").length;
    return { total, mastered, started, percent: total ? Math.round(mastered / total * 100) : 0 };
  }, [allTopics, getState]);
  const subjectStats = useMemo(() => (curriculum?.subjects || []).map(s => {
    const rows = allTopics.filter(t => t.chapter.subject === s.name);
    const mastered = rows.filter(t => getState(t.id).status === "Mastered").length;
    return { ...s, total: rows.length, mastered, percent: rows.length ? Math.round(mastered / rows.length * 100) : 0 };
  }), [curriculum, allTopics, getState]);
  const dueTopics = useMemo(() => allTopics.filter(t => {
    const state = getState(t.id);
    return !!state.reviewAt && state.reviewAt <= Date.now();
  }).sort((a, b) => (getState(a.id).reviewAt || 0) - (getState(b.id).reviewAt || 0)), [allTopics, getState]);
  const currentTopic = allTopics.find(t => t.id === topicId) || null;
  const currentChapter = curriculum?.chapters.find(c => c.id === chapterId) || null;
  const filteredChapters = curriculum?.chapters.filter(ch => ch.subject === subject) || [];
  const searchResults = query.trim() ? allTopics.filter(t =>
    (t.title + " " + t.chapter.title + " " + t.chapter.subject + " " + t.points.join(" ")).toLowerCase().includes(query.toLowerCase())
  ).slice(0, 12) : [];

  const signIn = async () => {
    if (!db) { setNotice("Add Firebase Web App settings in Netlify environment variables first."); return; }
    const allowed = (process.env.NEXT_PUBLIC_ALLOWED_EMAILS || "").split(",").map(x => x.trim().toLowerCase()).filter(Boolean);
    if (!allowed.length) { setNotice("Add the parent and children's Google emails to NEXT_PUBLIC_ALLOWED_EMAILS first."); return; }
    try { await signInWithPopup(getAuth(), new GoogleAuthProvider()); }
    catch (e) { console.error(e); setNotice("Google sign-in did not complete. Check Firebase Authentication and authorized domains."); }
  };
  const signOutNow = async () => { await signOut(getAuth()); setCloudReady(false); setIsParent(false); setFamilyProfiles([]); setViewingLearnerId(null); };
  const selectLearner = (id: string) => { const profile = familyProfiles.find(p => p.id === id); if (!profile) return; setViewingLearnerId(id); setStore({ topics: profile.topics || {} }); };
  const openTopic = (id: string) => { setTopicId(id); setActive("learn"); setAnswerDraft(""); setQuizAnswers({}); setShowQuizResults(false); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const markDailyDone = (id: string) => {
    const old = getState(id);
    updateTopic(id, { dailyDone: TODAY(), status: old.status === "Not started" ? "Learning" : old.status });
  };
  const reviewTopic = (id: string, confidence: number) => {
    const intervals = confidence >= 4 ? 14 : confidence === 3 ? 7 : confidence === 2 ? 3 : 1;
    updateTopic(id, { confidence, lastReviewed: Date.now(), reviewAt: Date.now() + intervals * 86400000, status: confidence >= 4 ? "Mastered" : "Practising" });
  };
  const todaysPlan = useMemo(() => {
    const subjects = curriculum?.subjects || [];
    const picks = subjects.map(s => allTopics.find(t => t.chapter.subject === s.name && getState(t.id).status !== "Mastered")).filter(Boolean);
    const extras = allTopics.filter(t => getState(t.id).status !== "Mastered" && !picks.some(p => p?.id === t.id));
    return [...picks, ...extras].slice(0, Math.max(3, Math.min(6, Math.round(scheduleMinutes / 20)))) as typeof allTopics;
  }, [curriculum, allTopics, getState, scheduleMinutes]);
  const weeklyTouched = allTopics.filter(t => Date.now() - (getState(t.id)._updatedAt || 0) < 7 * 86400000 && getState(t.id)._updatedAt).length;
  const recentWeak = allTopics.filter(t => getState(t.id).confidence && (getState(t.id).confidence || 0) <= 2).slice(0, 5);

  if (!curriculum) return <main className="loading-screen"><div className="brand-mark">L</div><h1>Getting your learning space ready</h1><p>Loading the Grade 6 curriculum…</p></main>;

  const resourceLinks = (item: typeof allTopics[number]) => {
    const topic = item.title, ch = item.chapter, search = encodeURIComponent("NCERT Class 6 " + ch.subject + " " + topic);
    const curated = resourceCatalog[item.id];
    const book = curated?.textbook;
    const links: { icon: typeof BookOpen; label: string; description: string; href: string; kind: string; quality: string }[] = [
      { icon: BookOpen, label: "NCERT textbook · " + (book?.book || curriculum.subjects.find(s => s.name === ch.subject)?.book || "Textbook"), description: book?.printedPageStart ? "Printed pages " + book.printedPageStart + "–" + book.printedPageEnd + ". " + (book.mappingStatus || "") : (book?.mappingStatus || "Official chapter-level textbook reference. Exact printed page mapping is awaiting verification."), href: book?.chapterUrl || ch.book, kind: "Read", quality: book?.printedPageStart ? "Chapter pages mapped · topic pages pending" : "Official · chapter mapped" }
    ];
    if (curated?.khanAcademy?.lessonUrl) {
      links.push({ icon: GraduationCap, label: "Khan Academy · " + (curated.khanAcademy.lessonTitle || topic), description: (curated.khanAcademy.unitTitle || "Grade 6") + " · direct lesson", href: curated.khanAcademy.lessonUrl, kind: "Practise", quality: "Direct lesson · " + (curated.khanAcademy.status || "reviewed") });
    } else {
      const course = ch.subject === "Mathematics" ? curriculum.resources.mathCourse : "https://www.khanacademy.org/";
      links.push({ icon: GraduationCap, label: "Khan Academy · find " + topic, description: "Search for this concept and check the lesson level before using it.", href: "https://www.khanacademy.org/search?page_search_query=" + encodeURIComponent("Grade 6 " + ch.subject + " " + topic), kind: "Practise", quality: "Discovery link · lesson not yet verified" });
      if (ch.subject === "Mathematics") links.push({ icon: BookOpen, label: "NCERT-aligned Grade 6 Maths course", description: "Open the current NCERT Class 6 Mathematics course and choose the matching unit.", href: course, kind: "Practise", quality: "Course mapping · not a direct lesson" });
    }
    if (curated?.practice?.url) links.push({ icon: Target, label: curated.practice.title || "Khan Academy practice", description: curated.practice.status || "Practice resource", href: curated.practice.url, kind: "Practise", quality: "Course practice" });
    if (curated?.videos?.length) curated.videos.forEach(video => links.push({ icon: Youtube, label: video.title, description: video.provider + (video.duration ? " · " + video.duration : "") + (video.language ? " · " + video.language : "") + (video.note ? " · " + video.note : ""), href: video.url, kind: "Watch", quality: video.status === "verified" ? "Direct video · reviewed" : "Video · needs review" }));
    else links.push({ icon: Youtube, label: "Video explanations for " + topic, description: "Topic-specific video search. A parent should preview the creator, language and accuracy.", href: "https://www.youtube.com/results?search_query=" + search + "+explained", kind: "Watch", quality: "Discovery search · not curated" });
    if (curated?.articles?.length) curated.articles.forEach(article => links.push({ icon: FileText, label: article.title, description: article.publisher + (article.readingMinutes ? " · " + article.readingMinutes + " min read" : "") + (article.note ? " · " + article.note : ""), href: article.url, kind: "Explore", quality: article.status === "reviewed" ? "Direct article · reviewed" : "Article · needs review" }));
    else links.push({ icon: FileText, label: "Further reading · " + topic, description: "Find an age-appropriate explanation or article from a trusted educational publisher.", href: "https://www.google.com/search?q=" + encodeURIComponent(topic + " explained for kids grade 6"), kind: "Explore", quality: "Discovery search · review before use" });
    if (ch.subject === "Science") links.push({ icon: Activity, label: "PhET interactive simulations", description: "Explore a related hands-on simulation where available.", href: "https://phet.colorado.edu/en/simulations/filter?subjects=biology,chemistry,earth-science,physics&type=html", kind: "Explore", quality: "Interactive catalogue · topic match pending" });
    if (item.diksha) links.push({ icon: Library, label: "DIKSHA activity · " + topic, description: "Existing Grade 6 activity mapping; check the resource title and learning objective.", href: item.diksha, kind: "Explore", quality: "Mapped activity · verify title" });
    return links;
  };

  const statusLabel = (state: TopicRecord) => state.status || "Not started";
  const currentAssessment = currentTopic ? resourceCatalog[currentTopic.id]?.assessment : undefined;
  const currentTopicExams = currentTopic ? (topicExamMap[currentTopic.id]?.exams || []).map(x => ({ ...x, exam: examCatalog.find(e => e.id === x.examId) })).filter(x => x.exam) : [];
  const currentQuizScore = currentAssessment ? currentAssessment.questions.filter(q => quizAnswers[q.id] === q.answer).length : 0;
  const topicDetail = currentTopic?.id === "m7-1" ? <GradeSixLearningLoop progress={getState(currentTopic.id).lessonProgress} onProgressChange={(lessonProgress) => updateTopic(currentTopic.id, { lessonProgress })} readOnly={isParent} onBack={() => setTopicId(null)} onMastered={() => updateTopic(currentTopic.id, { status: "Mastered" })} /> : currentTopic ? (
    <div className="topic-detail">
      <button className="back-link" onClick={() => setTopicId(null)}><ArrowLeft size={16}/> Back to chapter</button>
      <div className="detail-head">
        <div><div className="eyebrow">{currentTopic.chapter.subject} · Chapter {currentTopic.chapter.number}</div><h1>{currentTopic.title}</h1><p>{currentTopic.chapter.title} · {curriculum.subjects.find(s => s.name === currentTopic.chapter.subject)?.book}</p></div>
        <span className={cx("status-pill", (getState(currentTopic.id).status || "Not started").toLowerCase().replace(" ", "-"))}>{statusLabel(getState(currentTopic.id))}</span>
      </div>
      <div className="learning-layout">
        <div className="learning-main">
          <section className="panel">
            <div className="panel-title"><div><span className="section-kicker">YOUR LEARNING PATH</span><h2>Learn this topic</h2></div><Sparkles size={20}/></div>
            <p className="muted">Move through the steps at your own pace. Take a short break between activities if you need one.</p>
            <div className="learning-step"><span className="step-number">01</span><div><b>Read the NCERT textbook</b><p>Start with the chapter and find the section that explains this topic.</p><a href={resourceLinks(currentTopic).find(x => x.kind === "Read")?.href || currentTopic.chapter.book} target="_blank" rel="noreferrer">Open official textbook <ExternalLink size={13}/></a><small className="quality-note">Exact printed page and exercise mapping is not verified yet.</small></div></div>
            <div className="learning-step"><span className="step-number">02</span><div><b>Watch and visualise</b><p>Choose one short explanation. Pause and try to explain the idea in your own words.</p><a href={resourceLinks(currentTopic).find(x => x.kind === "Watch")?.href} target="_blank" rel="noreferrer">Find a topic video <ExternalLink size={13}/></a></div></div>
            <div className="learning-step"><span className="step-number">03</span><div><b>Practise actively</b><p>Try questions without looking at the worked solution first.</p>{currentTopic.chapter.subject === "Mathematics" && <a href={curriculum.resources.mathCourse} target="_blank" rel="noreferrer">Open Khan Academy course <ExternalLink size={13}/></a>}</div></div>
            <div className="learning-step"><span className="step-number">04</span><div><b>Explain it back</b><p>Teach the idea to a parent, sibling, toy or even an imaginary student. If you can explain it clearly, you are making progress.</p></div></div>
          </section>
          <section className="panel">
            <div className="panel-title"><div><span className="section-kicker">WHAT TO LEARN</span><h2>Learning goals</h2></div><CheckCircle2 size={20}/></div>
            <p className="muted">Tick a goal only when you can do it without help.</p>
            <div className="goal-list">{currentTopic.points.map((point, i) => <label className="goal-row" key={point}><input type="checkbox" checked={!!getState(currentTopic.id).steps?.[i]} onChange={e => { const steps = [...(getState(currentTopic.id).steps || [])]; steps[i] = e.target.checked; updateTopic(currentTopic.id, { steps }); }}/><span>{point}</span></label>)}</div>
          </section>
          <section className="panel">
            <div className="panel-title"><div><span className="section-kicker">THINK ABOUT IT</span><h2>Check your understanding</h2></div><Brain size={20}/></div>
            <div className="reflection-card"><b>Can you explain this idea without reading your notes?</b><p>Describe the most important idea in your own words. Give one example from everyday life.</p><textarea value={answerDraft || getState(currentTopic.id).notes || ""} onChange={e => setAnswerDraft(e.target.value)} placeholder="Write or dictate your explanation here…"/><button className="button button-soft" onClick={() => updateTopic(currentTopic.id, { notes: answerDraft })}>Save my explanation</button></div>
            <div className="quiz-block">
              <div className="quiz-heading"><div><span className="section-kicker">QUICK KNOWLEDGE CHECK</span><h3>{currentAssessment?.title || "Practice questions"}</h3></div><CircleHelp size={19}/></div>
              {currentAssessment ? <>
                <p className="muted">{currentAssessment.instruction || "Take your time and think through each answer."}</p>
                {currentAssessment.questions.map((q, qi) => <div className="quiz-question" key={q.id}><b>{qi + 1}. {q.prompt}</b><div className="quiz-options">{q.options.map(option => <button key={option} className={cx("quiz-option", quizAnswers[q.id] === option && "chosen", showQuizResults && option === q.answer && "correct", showQuizResults && quizAnswers[q.id] === option && option !== q.answer && "incorrect")} disabled={showQuizResults} onClick={() => setQuizAnswers(prev => ({ ...prev, [q.id]: option }))}>{option}{showQuizResults && option === q.answer && <Check size={14}/>}</button>)}</div>{showQuizResults && <p className="quiz-explanation">{q.explanation}</p>}</div>)}
                {showQuizResults ? <div className="quiz-result"><b>You got {currentQuizScore} out of {currentAssessment.questions.length} correct.</b><span>{currentQuizScore === currentAssessment.questions.length ? "Excellent reasoning. Can you explain why each answer is correct?" : "Review the explanations, revisit the lesson, and try again when ready."}</span><button className="button button-soft" onClick={() => { setQuizAnswers({}); setShowQuizResults(false); }}>Try again</button></div> : <button className="button button-primary" disabled={Object.keys(quizAnswers).filter(k => currentAssessment.questions.some(q => q.id === k)).length !== currentAssessment.questions.length} onClick={() => { updateTopic(currentTopic.id, { lastQuizScore: currentQuizScore, lastQuizAt: Date.now() }); setShowQuizResults(true); }}>Check my answers</button>}
              </> : <p className="muted">A reviewed question set is being prepared for this topic. For now, use the learning goals and explain the idea in your own words.</p>}
            </div>
            <div className="confidence"><b>How confident do you feel?</b><p className="muted">Be honest. This helps choose when to revise, not to give you a grade.</p><div className="confidence-options">{["Need help","A little","Getting there","Confident","Can teach it"].map((v, i) => <button key={v} className={getState(currentTopic.id).confidence === i + 1 ? "selected" : ""} onClick={() => reviewTopic(currentTopic.id, i + 1)}><strong>{i + 1}</strong><span>{v}</span></button>)}</div><small className="muted">Next review: {dueLabel(getState(currentTopic.id).reviewAt)}</small></div>
          </section>
        </div>
        <aside className="learning-aside">
          <section className="panel resource-panel"><div className="panel-title"><h3>Learning resources</h3><Bookmark size={18}/></div>{resourceLinks(currentTopic).map((link, i) => { const Icon = link.icon; return <a className="resource-row" href={link.href} target="_blank" rel="noreferrer" key={i}><span className="resource-icon"><Icon size={17}/></span><span className="resource-copy"><b>{link.label}</b><small>{link.description}</small><em>{link.quality}</em></span><ExternalLink size={14}/></a>; })}</section>
          <section className="panel"><div className="panel-title"><h3>Exam connections</h3><Target size={18}/></div>
            {currentTopicExams.length ? currentTopicExams.map(({exam,relationship,note}) => <div className="support-row" key={exam!.id}><div><b>{exam!.name}</b><small>{relationship === "direct-syllabus" ? "Direct syllabus overlap" : relationship === "reasoning-enrichment" ? "Reasoning enrichment" : relationship === "computational-thinking-skill" ? "Computational-thinking skill" : relationship === "language-skill-connection" ? "Language-skill connection" : relationship === "broad-theme-connection" ? "Broad theme connection" : relationship === "future-foundation" ? "Future foundation" : "Skill connection"} · {exam!.grade}</small><small>{note}</small></div><a className="text-button" href={exam!.url} target="_blank" rel="noreferrer">Syllabus <ExternalLink size={12}/></a></div>) : <p className="muted">No verified exam mapping is available for this topic yet.</p>}
            <button className="text-button" onClick={() => setActive("exams")}>Explore all exams <ArrowRight size={14}/></button>
          </section>
          <section className="panel"><div className="panel-title"><h3>Topic progress</h3><Target size={18}/></div><div className="progress-number">{getState(currentTopic.id).steps?.filter(Boolean).length || 0}<span> / {currentTopic.points.length} goals</span></div><div className="progress-track"><i style={{ width: ((getState(currentTopic.id).steps?.filter(Boolean).length || 0) / Math.max(1, currentTopic.points.length) * 100) + "%" }}/></div><label className="field-label">Learning status</label><select value={getState(currentTopic.id).status} onChange={e => updateTopic(currentTopic.id, { status: e.target.value })}><option>Not started</option><option>Learning</option><option>Practising</option><option>Mastered</option></select><p className="muted tiny">Mastered means you can explain the idea and solve a fresh problem, not just finish the video.</p></section>
        </aside>
      </div>
    </div>
  ) : null;

  const renderToday = () => <div className="page-content">
    <div className="welcome-row"><div><div className="eyebrow">YOUR LEARNING SPACE · GRADE 6</div><h1>Good to see you<span className="hello-dot">.</span></h1><p>Small steps every day add up to big discoveries.</p></div><div className="date-card"><CalendarDays size={18}/><span>{dateLabel}</span></div></div>
    <div className="hero-card"><div className="hero-copy"><span className="hero-tag"><Sparkles size={13}/> A LITTLE LEARNING, EVERY DAY</span><h2>Curiosity is your<br/>superpower.</h2><p>Choose a topic, explore an idea, and see what you can figure out today.</p><button className="button button-light" onClick={() => todaysPlan[0] && openTopic(todaysPlan[0].id)}>Start learning <ArrowRight size={16}/></button></div><div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="planet"><Lightbulb size={54}/></div><span className="star star-a">✦</span><span className="star star-b">✧</span><span className="star star-c">✦</span></div></div>
    <div className="stats-grid"><div className="stat-card"><span className="stat-icon green"><CheckCircle2 size={18}/></span><div><b>{counts.mastered}</b><small>Topics mastered</small></div></div><div className="stat-card"><span className="stat-icon blue"><BookOpen size={18}/></span><div><b>{counts.started}</b><small>Topics explored</small></div></div><div className="stat-card"><span className="stat-icon amber"><RefreshCw size={18}/></span><div><b>{dueTopics.length}</b><small>Topics to revise</small></div></div><div className="stat-card"><span className="stat-icon violet"><Flame size={18}/></span><div><b>{weeklyTouched}</b><small>Topics touched this week</small></div></div></div>
    <div className="section-heading"><div><span className="section-kicker">A GENTLE PLAN</span><h2>Today's learning path</h2><p>One small step from each subject, with room to explore.</p></div><label className="duration-select"><Clock3 size={15}/><select value={scheduleMinutes} onChange={e => setScheduleMinutes(Number(e.target.value))}><option value={60}>About 1 hour</option><option value={90}>About 1.5 hours</option><option value={120}>About 2 hours</option></select></label></div>
    <div className="daily-list">{todaysPlan.map((item, i) => { const st = getState(item.id); const done = st.dailyDone === TODAY(); return <article className={cx("daily-card", done && "is-done")} key={item.id}><div className={cx("subject-token", subjectTone(item.chapter.subject))}>{subjectIcon(item.chapter.subject)}</div><div className="daily-main"><span className="daily-subject">{item.chapter.subject} · {item.chapter.title}</span><h3>{item.title}</h3><p>{item.points.slice(0, 2).join(" · ")}</p><div className="daily-actions"><button className="text-button" onClick={() => openTopic(item.id)}>Open learning path <ArrowRight size={14}/></button><button className={cx("complete-button", done && "completed")} onClick={() => markDailyDone(item.id)}>{done ? <Check size={14}/> : <CheckCircle2 size={14}/>} {done ? "Done today" : "Mark today's session done"}</button></div></div><span className="duration-chip">20–25 min</span></article>; })}</div>
    <div className="gentle-note"><Lightbulb size={18}/><p><b>Remember:</b> You do not have to finish everything today. Understanding one idea well is better than rushing through five.</p></div>
    <div className="section-heading compact"><div><span className="section-kicker">YOUR CURRICULUM</span><h2>Explore a subject</h2></div><button className="text-button" onClick={() => setActive("learn")}>View all topics <ArrowRight size={14}/></button></div>
    <div className="subject-grid">{subjectStats.map(s => <button className="subject-card" key={s.name} onClick={() => { setSubject(s.name); setChapterId(curriculum.chapters.find(c => c.subject === s.name)?.id || "m1"); setTopicId(null); setActive("learn"); }}><span className={cx("subject-token large", subjectTone(s.name))}>{subjectIcon(s.name)}</span><b>{s.name}</b><small>{s.chapters} chapters · {s.total} topics</small><div className="subject-progress"><i style={{ width: s.percent + "%" }}/></div><span className="subject-foot">{s.mastered} mastered <ChevronRight size={15}/></span></button>)}</div>
  </div>;

  const renderLearn = () => <div className="page-content">
    {topicDetail || <><div className="page-heading"><div><div className="eyebrow">NCERT · CBSE · GRADE 6</div><h1>Explore and learn</h1><p>Choose a subject, explore its chapters, and follow each topic's learning path.</p></div><div className="search-box"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search topics, chapters…"/>{query && <button onClick={() => setQuery("")}><X size={14}/></button>}</div></div>
      {query.trim() ? <section className="panel"><div className="panel-title"><h2>Search results</h2><span className="muted">{searchResults.length} matches</span></div>{searchResults.map(t => <button className="search-result" key={t.id} onClick={() => openTopic(t.id)}><span className={cx("subject-token", subjectTone(t.chapter.subject))}>{subjectIcon(t.chapter.subject)}</span><span><b>{t.title}</b><small>{t.chapter.subject} · {t.chapter.title}</small></span><ChevronRight size={16}/></button>)}</section> : <>
        <div className="subject-tabs">{curriculum.subjects.map(s => <button key={s.name} className={cx("subject-tab", subject === s.name && "active")} onClick={() => { setSubject(s.name); setChapterId(curriculum.chapters.find(c => c.subject === s.name)?.id || "m1"); }}><span className={cx("subject-token mini", subjectTone(s.name))}>{subjectIcon(s.name)}</span>{s.name}</button>)}</div>
        <div className="curriculum-layout"><aside className="chapter-sidebar"><div className="sidebar-label">CHAPTERS <span>{filteredChapters.length}</span></div>{filteredChapters.map(ch => { const completed = ch.topics.filter((_, i) => getState(topicKey(ch.id, i)).status === "Mastered").length; return <button key={ch.id} className={cx("chapter-choice", chapterId === ch.id && "active")} onClick={() => setChapterId(ch.id)}><span className="chapter-number">{String(ch.number).padStart(2, "0")}</span><span><b>{ch.title}</b><small>{completed}/{ch.topics.length} mastered</small></span><ChevronRight size={15}/></button>; })}</aside>
          <section className="chapter-content">{currentChapter && <><div className="chapter-intro"><span className="eyebrow">{currentChapter.subject.toUpperCase()} · CHAPTER {currentChapter.number}</span><h2>{currentChapter.title}</h2><p>{currentChapter.summary}</p><a href={currentChapter.book} target="_blank" rel="noreferrer">Open NCERT chapter <ExternalLink size={14}/></a></div><div className="topic-cards">{currentChapter.topics.map((t, i) => { const id = topicKey(currentChapter.id, i), st = getState(id), progress = st.steps?.filter(Boolean).length || 0; return <button className="topic-card" key={id} onClick={() => openTopic(id)}><div className="topic-card-top"><span className="topic-number">{String(i + 1).padStart(2, "0")}</span><span className={cx("status-pill", (st.status || "Not started").toLowerCase().replace(" ", "-"))}>{st.status || "Not started"}</span></div><h3>{t[0]}</h3><p>{t[1].slice(0, 2).join(" · ")}</p><div className="topic-card-bottom"><span>{progress}/{t[1].length} goals</span><span>Open topic <ArrowRight size={14}/></span></div></button>; })}</div></>}</section></div>
      </>}
    </>}
  </div>;

  const renderReasoning = () => {
    const questions = reasoningBank?.questions.filter(question => reasoningSkill === "all" || question.skill === reasoningSkill) || [];
    const answered = questions.filter(question => reasoningAnswers[reasoningGrade + "-" + question.id] !== undefined);
    const correct = answered.filter(question => reasoningAnswers[reasoningGrade + "-" + question.id] === question.answer);
    return <div className="page-content">
      <div className="page-heading">
        <div><div className="eyebrow">THINK · NOTICE · EXPLAIN</div><h1>Logic & reasoning</h1><p>Build the habit of looking for clues, testing ideas and explaining why an answer makes sense.</p></div>
        <div className="revision-count"><Brain size={20}/><b>{correct.length}/{questions.length}</b><span>correct so far</span></div>
      </div>
      <section className="panel reasoning-intro">
        <div><span className="section-kicker">YOUR CURRENT LEVEL</span><h2>Grade {reasoningGrade} · Ages {reasoningBank?.ageRange.min ?? "—"}–{reasoningBank?.ageRange.max ?? "—"}</h2><p>{reasoningBank?.description || "Loading age-appropriate reasoning challenges…"}</p></div>
        <label className="reasoning-grade-select">Grade <select value={reasoningGrade} onChange={event => setReasoningGrade(Number(event.target.value))}>{reasoningCatalog?.banks.filter(bank => bank.boardId === "ncert").map(bank => <option key={bank.grade} value={bank.grade}>Grade {bank.grade}</option>)}</select></label><div className="reasoning-meta"><b>{reasoningBank?.questions.length || 0}</b><span>original questions</span><b>{reasoningBank?.skills.length || 0}</b><span>thinking skills</span></div>
      </section>
      <div className="reasoning-skill-filters">
        <button className={cx("subject-tab", reasoningSkill === "all" && "active")} onClick={() => setReasoningSkill("all")}>All skills</button>
        {reasoningBank?.skills.map(skill => <button key={skill.id} className={cx("subject-tab", reasoningSkill === skill.id && "active")} onClick={() => setReasoningSkill(skill.id)}>{skill.name}</button>)}
      </div>
      {reasoningBank && (reasoningSkill === "all" ? reasoningBank.skills : reasoningBank.skills.filter(skill => skill.id === reasoningSkill)).map(skill => {
        const items = questions.filter(question => question.skill === skill.id);
        if (!items.length) return null;
        return <section className="panel reasoning-group" key={skill.id}>
          <div className="panel-title"><div><span className="section-kicker">THINKING SKILL</span><h2>{skill.name}</h2><p className="muted">{skill.description}</p></div><span className="duration-chip">{items.length} challenges</span></div>
          {items.map((question, index) => {
            const answerKey = reasoningGrade + "-" + question.id;
            const selected = reasoningAnswers[answerKey];
            const revealed = selected !== undefined;
            const right = selected === question.answer;
            return <article className="reasoning-question" key={question.id}>
              <div className="reasoning-question-head"><span className="reasoning-number">{index + 1}</span><span className={"reasoning-level " + question.difficulty}>{question.difficulty}</span><span className="muted">{question.estimatedMinutes} min</span></div>
              <h3>{question.prompt}</h3>
              <div className="reasoning-options">{question.options.map((option, optionIndex) => <button key={option} disabled={revealed} className={cx("reasoning-option", revealed && option === question.answer && "correct", revealed && selected === option && !right && "incorrect")} onClick={() => setReasoningAnswers(previous => ({ ...previous, [answerKey]: option }))}><span>{String.fromCharCode(65 + optionIndex)}</span>{option}{revealed && option === question.answer && <CheckCircle2 size={16}/>}</button>)}</div>
              {!revealed && <div className="reasoning-actions"><button className="text-button" onClick={() => setReasoningHints(previous => ({ ...previous, [question.id]: !previous[question.id] }))}><Lightbulb size={15}/>{reasoningHints[question.id] ? "Hide hint" : "Show a hint"}</button></div>}
              {reasoningHints[question.id] && !revealed && question.hint && <p className="reasoning-hint">{question.hint}</p>}
              {revealed && <div className={cx("reasoning-feedback", right ? "right" : "wrong")}><b>{right ? "That's right!" : "Not quite — keep thinking."}</b><p>{question.explanation}</p><p><b>Explain your thinking:</b> {question.whyPrompt}</p></div>}
            </article>;
          })}
        </section>;
      })}
      {!reasoningBank && <section className="panel"><p>Reasoning content could not be loaded. Check that the content file exists and refresh.</p></section>}
      <section className="panel reasoning-sources"><div className="section-heading compact"><div><span className="section-kicker">LEARNING DESIGN REFERENCES</span><h2>Where these skills come from</h2></div></div><p className="muted">These organisations inform the skill taxonomy and age progression. The questions above are original Launchpad content, not copied from their question banks.</p><ul>{reasoningBank?.sourceReferences.map(source => <li key={source.id}><a href={source.url} target="_blank" rel="noreferrer">{source.title}</a><span>{source.use}</span></li>)}</ul></section>
    </div>;
  };

  const renderRevision = () => <div className="page-content"><div className="page-heading"><div><div className="eyebrow">REMEMBER WHAT YOU LEARN</div><h1>Revision corner</h1><p>Short, spaced reviews help ideas stay with you. Be honest about what feels easy or tricky.</p></div><div className="revision-count"><RefreshCw size={20}/><b>{dueTopics.length}</b><span>ready to review</span></div></div>
    {dueTopics.length ? <div className="revision-list">{dueTopics.map(t => <article className="revision-card" key={t.id}><div><span className="daily-subject">{t.chapter.subject} · {t.chapter.title}</span><h3>{t.title}</h3><p>{t.points.slice(0, 2).join(" · ")}</p><small className="muted">{dueLabel(getState(t.id).reviewAt)}</small></div><div className="revision-actions"><button className="button button-soft" onClick={() => openTopic(t.id)}>Review topic</button><button className="button button-primary" onClick={() => reviewTopic(t.id, 4)}>I remember it</button></div></article>)}</div> : <div className="empty-panel"><div className="empty-icon"><Sparkles size={28}/></div><h2>You're all caught up</h2><p>When you review a topic and share how confident you feel, it will appear here when it is time to revisit it.</p><button className="button button-primary" onClick={() => setActive("learn")}>Explore a topic <ArrowRight size={15}/></button></div>}
    <section className="panel revision-how"><h3>How the revision rhythm works</h3><div className="interval-grid"><div><b>1 day</b><span>Need help</span></div><div><b>3 days</b><span>A little unsure</span></div><div><b>7 days</b><span>Getting there</span></div><div><b>14 days</b><span>Feeling confident</span></div></div><p className="muted tiny">This is a gentle reminder schedule, not a scientific diagnosis of mastery. You can change your confidence at any time.</p></section>
  </div>;

  const renderExams = () => {
    const filtered = examCatalog.filter(e => (examFilter === "All" || e.type === examFilter) && (e.name + " " + e.organiser + " " + e.subjects.join(" ") + " " + e.grade).toLowerCase().includes(examQuery.toLowerCase()));
    return <div className="page-content">
      <div className="page-heading"><div><div className="eyebrow">CHALLENGES · OLYMPIADS · FUTURE PATHWAYS</div><h1>Exams & Olympiads</h1><p>Explore age-appropriate opportunities, understand their syllabus and build deeper problem-solving skills.</p></div></div>
      <section className="panel"><div className="panel-title"><div><span className="section-kicker">OPPORTUNITY CATALOGUE</span><h2>{examCatalog.length} exam pathways</h2></div><GraduationCap size={20}/></div>
        <div className="search-box"><Search size={16}/><input value={examQuery} onChange={e => setExamQuery(e.target.value)} placeholder="Search exams, subjects or organiser…"/></div>
        <div className="subject-tabs">{["All","Olympiad","International mathematics challenge","National mathematics contest","Online computational-thinking challenge","Junior science olympiad pathway"].map(x=><button key={x} className={cx("subject-tab",examFilter===x&&"active")} onClick={()=>setExamFilter(x)}>{x}</button>)}</div>
        <div className="revision-list">{filtered.map(e=><article className="revision-card" key={e.id}><div><span className="daily-subject">{e.organiser} · {e.grade}</span><h3>{e.name}</h3><p>{e.format}</p><small className="muted">{e.status} · {e.sourceStatus}</small><p className="muted tiny">{e.eligibility}</p><div className="goal-list">{e.syllabus.map(x=><span className="status-pill" key={x}>{x}</span>)}</div></div><div className="revision-actions"><a className="button button-soft" href={e.url} target="_blank" rel="noreferrer">Official syllabus <ExternalLink size={13}/></a><a className="button button-primary" href={e.registrationUrl} target="_blank" rel="noreferrer">Registration info <ExternalLink size={13}/></a></div></article>)}</div>
      </section>
      <section className="panel"><div className="panel-title"><div><span className="section-kicker">GRADES 7–12 · EXAM PATHWAYS</span><h2>School and national competitions</h2></div><Target size={20}/></div>
        <p className="muted">{gradeExamCatalogue?.note || "Grade-wise competition pathways and official organiser links."} These are pathway references; check the current organiser notice for dates and eligibility.</p>
        <div className="revision-list">{(gradeExamCatalogue?.exams || []).map(e=><article className="revision-card" key={e.id}><div><span className="daily-subject">{e.organiser} · {e.category} · {e.grades}</span><h3>{e.name}</h3><p>{e.status}</p><div className="goal-list">{e.topics.map(t=><span className="status-pill" key={t}>{t}</span>)}</div></div><div className="revision-actions"><a className="button button-primary" href={e.url} target="_blank" rel="noreferrer">Official organiser <ExternalLink size={13}/></a><a className="button button-soft" href={e.syllabusUrl} target="_blank" rel="noreferrer">Eligibility & syllabus <ExternalLink size={13}/></a></div></article>)}</div>
      </section>
      <section className="panel"><div className="panel-title"><div><span className="section-kicker">2026–27 · OFFICIAL SCHEDULES</span><h2>Olympiad & competition calendar</h2></div><CalendarDays size={20}/></div>
        <p className="muted">Schedule entries are transcribed from organiser notices reviewed {gradeExamCatalogue?.calendarReviewedAt || "recently"}. Dates may be past, upcoming or awaiting confirmation. School-level exams may require school registration; always follow the organiser's current notice.</p>
        <div className="revision-list">{(gradeExamCatalogue?.calendarEvents || []).filter(event=>selectedGrade>=event.gradeMin&&selectedGrade<=event.gradeMax).map(event=><article className="revision-card" key={event.id}><div><span className="daily-subject">{event.organiser} · {event.category} · Classes {event.grades}</span><h3>{event.name}</h3><p>{event.eligibility}</p>{event.examDates.length ? <div className="goal-list">{event.examDates.map(date=><span className="status-pill" key={date.label+date.date}>{date.label}: {new Date(date.date+"T00:00:00").toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"})}{new Date(date.date+"T23:59:59").getTime()<Date.now() ? " · Completed" : " · Upcoming"}{date.time ? " · "+date.time+" "+(date.timezone||"") : ""}</span>)}</div> : <small className="muted">{event.scheduleStatus==="date-pending" ? "Exact date not yet published; any month shown by the organiser is tentative." : "Dates are shown on the organiser's live schedule; Launchpad has not copied unverified dates."}</small>}<small className="muted">{event.note}</small></div><div className="revision-actions"><a className="button button-primary" href={event.officialUrl} target="_blank" rel="noreferrer">Official schedule <ExternalLink size={13}/></a></div></article>)}</div>
        <small className="muted">Sources: {(gradeExamCatalogue?.calendarSources||[]).map(source=>source.name).join(" · ")}</small>
      </section>
      <section className="panel"><div className="panel-title"><div><span className="section-kicker">2026–27 · OFFICIAL SCHEDULES</span><h2>Olympiad & competition calendar</h2></div><CalendarDays size={20}/></div>
        <p className="muted">Dates and eligibility are transcribed from organiser notices reviewed {gradeExamCatalogue?.calendarReviewedAt || "recently"}. Past dates remain visible for context; future dates are not inferred. Check the organiser before registering.</p>
        <div className="revision-list">{(gradeExamCatalogue?.calendarEvents || []).map(event=><article className="revision-card" key={event.id}><div><span className="daily-subject">{event.organiser} · {event.category} · Classes {event.grades}</span><h3>{event.name}</h3><p>{event.eligibility}</p>{event.examDates.length ? <div className="goal-list">{event.examDates.map(date=><span className="status-pill" key={date.label+date.date}>{date.label}: {new Date(date.date+"T00:00:00").toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"})}{new Date(date.date+"T23:59:59").getTime()<Date.now() ? " · Completed" : " · Upcoming"}{date.time ? " · "+date.time+" "+(date.timezone||"") : ""}</span>)}</div> : <small className="muted">{event.scheduleStatus==="date-pending" ? "Exact date not yet published; any month shown by the organiser is tentative." : "Use the organiser's live schedule for current dates."}</small>}<small className="muted">{event.note}</small></div><div className="revision-actions"><a className="button button-primary" href={event.officialUrl} target="_blank" rel="noreferrer">Official schedule <ExternalLink size={13}/></a></div></article>)}</div>
        <small className="muted">Sources: {(gradeExamCatalogue?.calendarSources||[]).map(source=>source.name).join(" · ")}</small>
      </section>
      <section className="panel"><div className="panel-title"><div><span className="section-kicker">OFFICIAL TEXTBOOK LIBRARY</span><h2>NCERT Class 6 books and PDFs</h2></div><BookOpen size={20}/></div>
        <p className="muted">Open the official NCERT portal to read or download complete books and individual chapters. Launchpad links to NCERT and does not host or redistribute textbook PDFs.</p>
        <div className="revision-list">{textbookCatalog.map(book=><article className="revision-card" key={book.id}><div><span className="daily-subject">{book.subject} · {book.language}{book.chapters ? ` · ${book.chapters} chapters` : ""}</span><h3>{book.title}</h3><p>{book.coverage}</p><small className="muted">{book.linkType}</small>{book.chapterTitles?.length ? <details><summary>View all {book.chapterTitles.length} chapters</summary><ol className="parent-tips">{book.chapterTitles.map((title,i)=><li key={i}>{title}</li>)}</ol></details> : null}</div><div className="revision-actions"><a className="button button-primary" href={book.officialUrl} target="_blank" rel="noreferrer">Open NCERT book <ExternalLink size={13}/></a></div></article>)}</div>
        <p className="muted tiny"><a href="https://ncert.nic.in/division/pd/pdf/list_of_publication.pdf" target="_blank" rel="noreferrer">NCERT Class VI publication catalogue</a> · <a href="https://ncert.nic.in/textbook.php" target="_blank" rel="noreferrer">NCERT textbook portal</a></p>
      </section>
      <section className="panel"><div className="panel-title"><div><span className="section-kicker">POPULAR EXAM TOPIC MAP</span><h2>What Olympiads commonly test</h2></div><Target size={20}/></div>
        <p className="muted">A combined discovery checklist from the official Class 6 syllabi in this catalogue. It is not one organiser’s official syllabus; use each exam’s syllabus link above for exact requirements.</p>
        <div className="revision-list">{popularTopicGroups.map(group=><article className="revision-card" key={group.id}><div><h3>{group.name}</h3><div className="goal-list">{group.topics.map(topic=><span className="status-pill" key={topic}>{topic}</span>)}</div><small className="muted">Relevant exams: {group.exams.map(id=>examCatalog.find(e=>e.id===id)?.name || id).join(" · ")}</small></div></article>)}</div>
      </section>
      <section className="panel"><div className="panel-title"><div><span className="section-kicker">CURRICULUM GAP REVIEW</span><h2>Topics to add beyond NCERT</h2></div><Lightbulb size={20}/></div>
        <p className="muted">These are enrichment topics identified by comparing the current Grade 6 outline with published exam syllabi. They are not all missing NCERT requirements.</p>
        <div className="revision-list">{curriculumGaps.map(g=><div className="support-row" key={g.topic}><div><b>{g.topic}</b><small>{g.subject} · {g.kind}</small><small>{g.why}</small></div><small>{g.sourceExamIds.map(id=>examCatalog.find(e=>e.id===id)?.name || id).join(" · ")}</small></div>)}</div>
      </section>
      <section className="panel"><div className="panel-title"><div><span className="section-kicker">OLYMPIAD ENRICHMENT</span><h2>Build beyond the textbook</h2></div><Lightbulb size={20}/></div>
        <p className="muted">These original practice modules address syllabus gaps identified in the official exam comparisons. They are enrichment, not replacement for NCERT learning.</p>
        <div className="revision-list">{enrichmentModules.map(m=><article className="revision-card" key={m.id}><div><span className="daily-subject">{m.subject} · {m.sourceExams.map(id=>examCatalog.find(e=>e.id===id)?.name || id).join(" · ")}</span><h3>{m.title}</h3><ul className="parent-tips">{m.goals.map(g=><li key={g}>{g}</li>)}</ul><p><b>Worked idea:</b> {m.example}</p>{m.questions.map((q,i)=><details key={i}><summary>{q.prompt}</summary><div className="quiz-options">{q.options.map(o=><span className="quiz-option" key={o}>{o}</span>)}</div><p className="quiz-explanation"><b>Answer: {q.answer}.</b> {q.explanation}</p></details>)}</div></article>)}</div>
      </section>
      <section className="panel"><div className="panel-title"><div><span className="section-kicker">HOW TO PREPARE</span><h2>Learn deeply, then challenge yourself</h2></div><Target size={20}/></div>
        <div className="interval-grid"><div><b>1 · Understand</b><span>NCERT concept and examples</span></div><div><b>2 · Apply</b><span>Unfamiliar and real-life problems</span></div><div><b>3 · Challenge</b><span>Olympiad-style reasoning</span></div><div><b>4 · Reflect</b><span>Explain errors and retry</span></div></div>
        <p className="muted tiny">Dates, fees and eligibility change annually. This catalogue intentionally asks parents to verify current rules on the organiser's official website before registering.</p>
      </section>
    </div>;
  };


  const renderGradeLibrary = () => {
    const grade = gradeCatalogue?.grades.find(g => g.grade === selectedGrade);
    const query = gradeSearch.trim().toLowerCase();
    const subjects = (grade?.subjects || []).filter(item => !query || (item.name + " " + item.book + " " + item.topics.join(" ")).toLowerCase().includes(query));
    const exams = (gradeExamCatalogue?.exams || []).filter(e => {
      const match = e.grades.match(/\\d+/g)?.map(Number) || [];
      const gradeMatch = e.grades.includes("1–12") || e.grades.includes("1-12") || e.grades.includes("School students") || (match.length === 1 && selectedGrade === match[0]) || (match.length >= 2 && selectedGrade >= match[0] && selectedGrade <= match[match.length - 1]);
      return gradeMatch && (!query || (e.name + " " + e.organiser + " " + e.subjects.join(" ") + " " + e.topics.join(" ")).toLowerCase().includes(query));
    });
    return <div className="page-content">
      <div className="page-heading"><div><div className="eyebrow">NCERT · CBSE · MIDDLE TO SENIOR SECONDARY</div><h1>Explore Grades 6–12</h1><p>Browse subject pathways, topic learning guides, videos, official textbooks and exam opportunities.</p></div></div>
      <section className="panel">
        <div className="subject-tabs">{[6,7,8,9,10,11,12].map(g=><button key={g} className={cx("subject-tab",selectedGrade===g&&"active")} onClick={()=>{setSelectedGrade(g);setGradeSearch("");}}>{"Grade " + g}</button>)}</div>
        {grade && <><div className="panel-title"><div><span className="section-kicker">{grade.stage.toUpperCase()} · {grade.academicYear}</span><h2>{"Grade " + grade.grade + " curriculum"}</h2></div><GraduationCap size={20}/></div>
          <p className="muted">{grade.status}</p><p className="muted tiny">{grade.curriculumAuthority}</p>
          <div className="search-box"><Search size={16}/><input value={gradeSearch} onChange={e=>setGradeSearch(e.target.value)} placeholder="Search subjects, books or topics…"/>{gradeSearch&&<button onClick={()=>setGradeSearch("")}><X size={14}/></button>}</div>
          <div className="revision-list">{subjects.map(item=>{
            const completed=item.topics.filter((_,i)=>!!gradeProgress["g"+selectedGrade+"-"+item.id+"-"+(selectedGrade===7 && item.topicDetails?.[i]?.chapterId ? item.topicDetails[i].chapterId : i)]).length;
            return <article className="revision-card" key={item.id}><div>
              <span className="daily-subject">{item.name} · {completed}/{item.topics.length} topics explored</span><h3>{item.book}</h3>
              <div className="goal-list">{item.topics.map((t,index)=>{
                const key="g"+selectedGrade+"-"+item.id+"-"+(selectedGrade===7 && item.topicDetails?.[index]?.chapterId ? item.topicDetails[index].chapterId : index);
                const detail=item.topicDetails?.[index];
                const mapped=gradeTopicExamMap["g"+selectedGrade+"-"+item.id+"-"+(index+1)];
                const names=(mapped?.connections||[]).map(c=>gradeExamCatalogue?.exams.find(e=>e.id===c.examId)?.name).filter(Boolean);
                const searchUrl="https://www.youtube.com/results?search_query="+encodeURIComponent("NCERT Grade "+selectedGrade+" "+item.name+" "+t+" explained");
                return <div className="topic-exam-detail" key={t}>
                  <label className="grade-topic-progress"><input type="checkbox" checked={!!gradeProgress[key]} onChange={e=>setGradeProgress(prev=>({...prev,[key]:e.target.checked}))}/><span className="status-pill">{t}</span></label>
                  {detail?.chapterTitle && <small className="muted">Chapter {detail.chapterNumber}: {detail.chapterTitle}</small>}
                  {detail && (detail.description || detail.learningObjectives?.length || detail.examples?.length || detail.activities?.length || detail.misconceptions?.length) && <details><summary>Learning guide</summary><div className="parent-tips">
                    {detail.description && <p>{detail.description}</p>}
                    {detail.learningObjectives?.length ? <><b>By the end, you can</b><ul>{detail.learningObjectives.map(x=><li key={x}>{x}</li>)}</ul></> : null}
                    {detail.examples?.length ? <><b>Examples to explore</b><ul>{detail.examples.map(x=><li key={x}>{x}</li>)}</ul></> : null}
                    {detail.misconceptions?.length ? <><b>Watch out for</b><ul>{detail.misconceptions.map(x=><li key={x}>{x}</li>)}</ul></> : null}
                    {detail.activities?.length ? <><b>Try this</b><ul>{detail.activities.map(x=><li key={x}>{x}</li>)}</ul></> : null}
                  </div></details>}
                  <div className="resource-row">
                    {(detail?.videos||[]).map(video=><a key={video.url} href={video.url} target="_blank" rel="noreferrer"><Youtube size={14}/> {video.title}</a>)}
                    {item.learningResources?.some(resource=>resource.provider==="Khan Academy") && <a href={"https://www.khanacademy.org/search?page_search_query="+encodeURIComponent(item.name+" "+t+" grade "+selectedGrade)} target="_blank" rel="noreferrer"><BookOpen size={14}/> Find Khan Academy practice</a>}
                    <a href={searchUrl} target="_blank" rel="noreferrer"><Youtube size={14}/> Find YouTube lessons</a>
                  </div>
                  <details><summary>Exam connections</summary><small>{names.length ? names.join(" · ") : "No mapped exam pathway for this topic yet"}</small></details>
                </div>;
              })}</div>
              {item.learningResources?.length ? <div className="resource-row">{item.learningResources.map(resource=><a key={resource.url} href={resource.url} target="_blank" rel="noreferrer"><BookOpen size={14}/> {resource.title}</a>)}</div> : null}
              {item.learningResources?.map(resource=><small className="muted" key={resource.url}>{resource.provider} · {resource.note}</small>)}
              <small className="muted">{item.sourceStatus}</small>
              {item.chapterTitles?.length ? <details><summary>Chapter list ({item.chapterTitles.length})</summary><ol className="parent-tips">{item.chapterTitles.map((title,i)=><li key={i}>{title}</li>)}</ol></details> : null}
              {item.chapterInventoryStatus ? <small className="muted">{item.chapterInventoryStatus}</small> : null}
              {item.chapterVideos?.length ? <details><summary>Chapter video library ({item.chapterVideos.length})</summary><div className="revision-list">{item.chapterVideos.map(video=><div className="support-row" key={video.url}><div><b>{video.title}</b><small>{video.provider} · {video.status || "Preview before use"}</small></div><a href={video.url} target="_blank" rel="noreferrer">YouTube <ExternalLink size={12}/></a></div>)}</div></details> : null}
              {item.verifiedSourceUrl ? <small><a href={item.verifiedSourceUrl} target="_blank" rel="noreferrer">View NCERT source <ExternalLink size={12}/></a></small> : null}
            </div><div className="revision-actions">{item.textbookLinks?.length ? item.textbookLinks.map(link=><a className="button button-primary" key={link.url} href={link.url} target="_blank" rel="noreferrer">{link.title} <ExternalLink size={13}/></a>) : <a className="button button-primary" href={item.textbookUrl} target="_blank" rel="noreferrer">NCERT textbook PDFs <ExternalLink size={13}/></a>}<a className="button button-soft" href={item.syllabusUrl} target="_blank" rel="noreferrer">Official syllabus <ExternalLink size={13}/></a></div></article>;
          })}</div>
        </>}
      </section>
      {selectedGrade >= 7 && <section className="panel"><div className="panel-title"><div><span className="section-kicker">COMPETITIONS & CAREER PATHWAYS</span><h2>{"Exams relevant to Grade " + selectedGrade}</h2></div><Target size={20}/></div>
        <p className="muted">{gradeExamCatalogue?.note}</p>
        <div className="revision-list">{exams.map(e=><article className="revision-card" key={e.id}><div><span className="daily-subject">{e.organiser} · {e.category} · Grades {e.grades}</span><h3>{e.name}</h3><p>{e.status}</p><div className="goal-list">{e.topics.map(t=><span className="status-pill" key={t}>{t}</span>)}</div></div><div className="revision-actions"><a className="button button-primary" href={e.url} target="_blank" rel="noreferrer">Official website <ExternalLink size={13}/></a><a className="button button-soft" href={e.syllabusUrl} target="_blank" rel="noreferrer">Syllabus / rules <ExternalLink size={13}/></a></div></article>)}</div>
      </section>}
      <section className="panel"><div className="panel-title"><div><span className="section-kicker">OFFICIAL SOURCES</span><h2>Textbooks and curriculum</h2></div><BookOpen size={20}/></div>
        <div className="revision-list">{(gradeCatalogue?.officialResources||[]).map(r=><div className="support-row" key={r.title}><div><b>{r.title}</b><small>{r.description}</small></div><a href={r.url} target="_blank" rel="noreferrer">Open <ExternalLink size={13}/></a></div>)}</div>
        <ul className="parent-tips">{(gradeCatalogue?.notes||[]).map(n=><li key={n}>{n}</li>)}</ul>
      </section>
    </div>;
  };

  const renderParent = () => <div className="page-content"><div className="page-heading"><div><div className="eyebrow">PARENT COMPANION</div><h1>A helpful view of learning</h1><p>See what has been explored, what feels difficult and where a little support might help.</p></div><span className="privacy-chip"><ShieldCheck size={15}/> Learning progress only</span></div>
    {isParent && <section className="panel learner-picker"><div className="panel-title"><div><span className="section-kicker">FAMILY ACCOUNTS</span><h3>Choose a learner</h3></div><GraduationCap size={18}/></div>{familyProfiles.length ? <select value={viewingLearnerId || ""} onChange={e => selectLearner(e.target.value)}>{familyProfiles.map(p => <option key={p.id} value={p.id}>{p.displayName || p.email || "Learner"}</option>)}</select> : <p className="muted">No learner profile yet. Ask your child to sign in once using their Google account to create their learning profile.</p>}</section>}
    <div className="parent-hero"><div><span className="section-kicker">GRADE 6 · LEARNING SNAPSHOT</span><h2>{counts.percent}% of topics mastered</h2><p>{counts.mastered} of {counts.total} topics marked mastered. {weeklyTouched} topics have been updated in the last seven days.</p></div><div className="parent-ring"><b>{counts.percent}%</b><span>mastery</span></div></div>
    <div className="section-heading"><div><span className="section-kicker">SUBJECT OVERVIEW</span><h2>Progress by subject</h2></div></div><div className="parent-subjects">{subjectStats.map(s => <div className="parent-subject" key={s.name}><div className={cx("subject-token", subjectTone(s.name))}>{subjectIcon(s.name)}</div><div className="parent-subject-main"><div><b>{s.name}</b><span>{s.mastered}/{s.total} mastered</span></div><div className="progress-track"><i style={{ width: s.percent + "%" }}/></div></div><strong>{s.percent}%</strong></div>)}</div>
    <div className="parent-columns"><section className="panel"><div className="panel-title"><div><span className="section-kicker">WHERE SUPPORT MAY HELP</span><h3>Topics to revisit</h3></div><MessageCircle size={19}/></div>{recentWeak.length ? recentWeak.map(t => <div className="support-row" key={t.id}><div><b>{t.title}</b><small>{t.chapter.subject} · confidence {getState(t.id).confidence}/5</small></div><button className="text-button" onClick={() => openTopic(t.id)}>Review <ArrowRight size={13}/></button></div>) : <p className="muted">No topics have been marked as difficult yet. Encourage your child to be honest when rating confidence.</p>}</section>
      <section className="panel"><div className="panel-title"><div><span className="section-kicker">A NOTE FOR PARENTS</span><h3>Support, don't supervise</h3></div><HeartIcon/></div><ul className="parent-tips"><li>Ask your child to teach you one thing they discovered today.</li><li>Celebrate curiosity and effort, not just the number of topics completed.</li><li>If a topic is difficult, revisit it together in a short, calm session.</li><li>Keep space for play, movement, reading and rest.</li></ul></section></div>
    <p className="privacy-foot"><ShieldCheck size={15}/> This dashboard shows learning records only. Launchpad does not record keystrokes, browsing history, screen activity or time spent on other websites.</p>
  </div>;

  return <div className="app-shell">
    {mobileNav && <button className="mobile-scrim" onClick={() => setMobileNav(false)} aria-label="Close navigation"/>}
    <aside className={cx("app-sidebar", mobileNav && "open")}><div className="brand"><span className="brand-logo">L</span><span><b>launchpad</b><small>LEARN WITH CURIOSITY</small></span><button className="close-mobile" onClick={() => setMobileNav(false)}><X size={18}/></button></div>
      <div className="nav-caption">YOUR SPACE</div><button className={cx("nav-item", active === "today" && "active")} onClick={() => { setActive("today"); setTopicId(null); setMobileNav(false); }}><Home size={18}/>Today</button><button className={cx("nav-item", active === "learn" && "active")} onClick={() => { setActive("learn"); setTopicId(null); setMobileNav(false); }}><Compass size={18}/>Explore learning</button><button className={cx("nav-item", active === "revision" && "active")} onClick={() => { setActive("revision"); setTopicId(null); setMobileNav(false); }}><RefreshCw size={18}/>Revision corner{dueTopics.length > 0 && <span className="nav-count">{dueTopics.length}</span>}</button><button className={cx("nav-item", active === "exams" && "active")} onClick={() => { setActive("exams"); setTopicId(null); setMobileNav(false); }}><GraduationCap size={18}/>Exams & Olympiads</button><button className={cx("nav-item", active === "reasoning" && "active")} onClick={() => { setActive("reasoning"); setTopicId(null); setMobileNav(false); }}><Brain size={18}/>Logic & reasoning</button>
      <button className={cx("nav-item", active === "grades" && "active")} onClick={() => { setActive("grades"); setTopicId(null); setMobileNav(false); }}><Library size={18}/>Grades 7–12</button><div className="nav-divider"/><div className="nav-caption">FOR PARENTS</div><button className={cx("nav-item", active === "parent" && "active")} onClick={() => { setActive("parent"); setTopicId(null); setMobileNav(false); }}><Activity size={18}/>Learning snapshot</button>
      <div className="sidebar-grade"><GraduationCap size={18}/><div><b>Grade 6</b><small>NCERT · 2026–27</small></div><span>ACTIVE</span></div>
      <div className="sidebar-bottom"><div className="sync-line"><span className={cx("sync-dot", !!user && cloudReady && "online")}/><span>{syncing ? "Syncing progress…" : authMessage}</span></div>{user ? <div className="user-row"><span className="user-avatar">{(user.displayName || user.email || "S").charAt(0).toUpperCase()}</span><span className="user-meta"><b>{user.displayName || "Family account"}</b><small>{user.email}</small></span><button className="icon-button" onClick={signOutNow} title="Sign out"><LogOut size={16}/></button></div> : <button className="google-signin" onClick={signIn}><LogIn size={16}/> Sign in with Google</button>}<small className="sidebar-version">A calm place to learn, one idea at a time.</small></div>
    </aside>
    <main className="main-area"><header className="top-header"><button className="menu-button" onClick={() => setMobileNav(true)}><Menu size={20}/></button><div className="breadcrumb">LAUNCHPAD <ChevronRight size={13}/> <span>{active === "today" ? "TODAY" : active === "learn" ? "EXPLORE" : active === "revision" ? "REVISION" : active === "exams" ? "EXAMS & OLYMPIADS" : active === "grades" ? "GRADES 7–12" : active === "reasoning" ? "LOGIC & REASONING" : "PARENT VIEW"}</span></div><div className="header-actions"><span className={cx("cloud-status", !!user && cloudReady && "saved")}><Cloud size={15}/>{syncing ? "Saving…" : user && cloudReady ? "Cloud saved" : "Saved on device"}</span><span className="grade-chip">{active === "grades" ? "GRADE " + selectedGrade : active === "reasoning" ? "GRADE " + reasoningGrade : "GRADE 6"}</span></div></header>
      {notice && <div className="notice"><span>{notice}</span><button onClick={() => setNotice("")}><X size={15}/></button></div>}
      {active === "today" && renderToday()}
      {active === "learn" && renderLearn()}
      {active === "revision" && renderRevision()}
      {active === "exams" && renderExams()}
      {active === "reasoning" && renderReasoning()}
      {active === "grades" && renderGradeLibrary()}
      {active === "parent" && renderParent()}
      <footer className="app-footer"><span>Made for curious minds.</span><span>NCERT · CBSE · Grades 6–12 · 2026–27</span></footer>
    </main>
  </div>;
}

function HeartIcon() { return <span className="heart-icon">♡</span>; }
