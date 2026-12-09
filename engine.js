import {
  DAILY_MAX_MINUTES,
  LOW_ENERGY_MAX_MINUTES,
  INITIAL_LESSONS
} from '../data/curriculum.js';

const STORAGE_KEY = 'roxy_v2_multifile_state';

export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export function createInitialState() {
  const today = todayISO();
  return {
    theme: 'light',
    lowEnergy: false,
    activeTab: 'today',
    selectedSubject: 'chemistry',
    todayLessonId: 'chem-f-1',
    lastActiveDate: today,
    minutesToday: 0,
    weeklyMinutes: 0,
    lessons: INITIAL_LESSONS.map(l => ({
      ...l,
      steps: { watch: false, summary: false, practice: false }
    })),
    errors: [],
    reviewsDue: [
      {
        id: 'seed-rev-1',
        subject: 'chemistry',
        title: 'استرجاع سريع: الفرق بين الذرة والأيون والجزئ',
        dueDate: today,
        intervalIndex: 0
      }
    ]
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw);
    const base = createInitialState();
    const today = todayISO();
    if (parsed.lastActiveDate !== today) {
      parsed.lastActiveDate = today;
      parsed.minutesToday = 0;
    }
    return { ...base, ...parsed };
  } catch {
    return createInitialState();
  }
}

export function persistState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function getDailyCap(state) {
  return state.lowEnergy ? LOW_ENERGY_MAX_MINUTES : DAILY_MAX_MINUTES;
}

export function calcLessonProgress(lesson) {
  let pct = 0;
  if (lesson.steps.watch) pct += 30;
  if (lesson.steps.summary) pct += 20;
  if (lesson.steps.practice) pct += 50;
  return pct;
}

export function getCurrentPhase(now = new Date()) {
  if (now < new Date('2027-01-10T00:00:00')) return 'المرحلة 1: التأسيس وسد الفجوات';
  if (now < new Date('2027-03-01T00:00:00')) return 'المرحلة 2: دخول المنهج (قبل مراجعات مارس)';
  if (now < new Date('2027-05-01T00:00:00')) return 'المرحلة 3: إنهاء المنهج والتدريب';
  return 'المرحلة 4: المراجعة النهائية والامتحانات';
}

export function addMinutesSafely(state, mins) {
  const cap = getDailyCap(state);
  if (state.minutesToday >= cap) {
    return { added: 0, capReached: true, cap };
  }
  const added = Math.min(mins, cap - state.minutesToday);
  state.minutesToday += added;
  state.weeklyMinutes += added;
  return { added, capReached: false, cap };
}

export function scheduleNextReview(reviewItem) {
  const intervals = [1, 3, 7, 21];
  const nextIdx = (reviewItem.intervalIndex || 0) + 1;
  if (nextIdx >= intervals.length) {
    return { done: true, nextDays: null };
  }
  const d = new Date();
  d.setDate(d.getDate() + intervals[nextIdx]);
  reviewItem.dueDate = d.toISOString().slice(0, 10);
  reviewItem.intervalIndex = nextIdx;
  return { done: false, nextDays: intervals[nextIdx] };
}
