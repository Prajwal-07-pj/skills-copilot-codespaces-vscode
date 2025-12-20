import { ExamTemplate, ExtractedData, Question } from '@/data/mockData';

function normalize(text: string) {
  return text.replace(/\r/g, '').trim();
}

function tokenize(text: string) {
  return normalize(text).split(/\s+/).filter(Boolean);
}

function topKeywords(text: string, k = 6): string[] {
  const tokens = tokenize(text.toLowerCase());
  const stop = new Set(['the','of','and','to','in','for','a','an','on','is','are','with','by','or','as','at','be','from','that','this','it','into','their','its','was','were','which']);
  const freq: Record<string, number> = {};
  tokens.forEach((t) => {
    const w = t.replace(/[^a-z0-9]/g, '');
    if (!w || stop.has(w) || w.length < 4) return;
    freq[w] = (freq[w] || 0) + 1;
  });
  return Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map(([w]) => w);
}

function detectChapters(text: string): string[] {
  const lines = normalize(text).split(/\n+/);
  const chapters: string[] = [];
  lines.forEach((l) => {
    const s = l.trim();
    if (!s) return;
    if (/^(chapter|unit|module)\s+/i.test(s)) {
      chapters.push(s);
    } else if (s.length < 80 && /[A-Z][A-Za-z0-9 &:\-]{4,}/.test(s) && s === s.toUpperCase()) {
      chapters.push(s);
    }
  });
  if (chapters.length === 0) {
    const kw = topKeywords(text, 5);
    if (kw.length) chapters.push(...kw.map((w) => `Topic: ${w}`));
  }
  return chapters.slice(0, 10);
}

export function extractDataFromText(text: string): ExtractedData {
  const words = tokenize(text);
  const chapters = detectChapters(text);
  const topics = Math.max(3, Math.min(50, topKeywords(text, 10).length + chapters.length));
  const wordCount = words.length;
  const difficultyBalance: ExtractedData['difficultyBalance'] = wordCount > 3000 ? 'Good' : wordCount > 1500 ? 'Moderate' : 'Needs Review';
  return { chapters, topics, wordCount, difficultyBalance };
}

function makeQuestion(id: string, text: string, difficulty: 'easy'|'medium'|'hard', marks: number, topic: string, type: Question['type']): Question {
  return { id, text, difficulty, marks, topic, type };
}

function generateFromKeywords(kw: string[], template: ExamTemplate, mode: 'exam'|'practice'): Question[] {
  const questions: Question[] = [];
  const baseTopic = template.name;
  let counter = 1;

  const addShort = (k: string) => questions.push(
    makeQuestion(String(counter++), `Define and illustrate: ${k}.`, 'easy', mode === 'exam' ? 2 : 0, `Topic: ${k}`, 'short')
  );
  const addLong = (k: string) => questions.push(
    makeQuestion(String(counter++), `Explain the concept of ${k} with relevant examples and diagrams.`, 'medium', mode === 'exam' ? 5 : 0, `Topic: ${k}`, 'long')
  );
  const addHard = (k: string) => questions.push(
    makeQuestion(String(counter++), `Critically analyze advanced aspects of ${k} and discuss implications.`, 'hard', mode === 'exam' ? 10 : 0, `Topic: ${k}`, 'long')
  );
  const addMcq = (k: string) => questions.push(
    makeQuestion(String(counter++), `Which statement about ${k} is correct?`, 'medium', mode === 'exam' ? 1 : 0, `Topic: ${k}`, 'mcq')
  );

  // Pattern by template
  if (template.board === 'JEE' || template.board === 'NEET') {
    kw.slice(0, 10).forEach((k, i) => {
      addMcq(k);
      if (i % 3 === 0) addHard(k);
    });
  } else {
    kw.slice(0, 6).forEach((k) => addShort(k));
    kw.slice(0, 6).forEach((k) => addLong(k));
    kw.slice(0, 3).forEach((k) => addHard(k));
  }

  // Ensure minimum count
  while (questions.length < 12) addShort(`${baseTopic} Core`);

  return questions;
}

export function generateQuestionsFromText(text: string, template: ExamTemplate, mode: 'exam'|'practice', language: string): Question[] {
  const kw = topKeywords(text, 12);
  const qs = generateFromKeywords(kw, template, mode);
  // Language: placeholder – real translation needs external APIs
  // We keep labels and metadata; question text stays as-is.
  return qs;
}
