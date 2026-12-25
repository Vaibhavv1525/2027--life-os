
import React, { useState, useEffect, useMemo } from 'react';
import {
  Sun, Target, BarChart3, Sparkles, CheckCircle2, Circle, Plus, Trash2,
  Droplets, Moon, Flame, Calendar, Send, RefreshCw, AlertTriangle,
  TrendingUp, Briefcase, GraduationCap, Video, Award, Dumbbell,
  ChevronRight, Clock, ShieldAlert, Zap, Brain, Check, RotateCcw
} from 'lucide-react';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip,
  BarChart, Bar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  CartesianGrid
} from 'recharts';

// ============================================================================
// INITIAL DATA & BASELINE CONFIGURATION FOR VAIBHAV VERMA (2027 AGGRESSIVE OS)
// ============================================================================

const INITIAL_PILLARS = [
  {
    id: 'career',
    title: 'Career Pivot: Data Science & Risk',
    subtitle: '2x Pay Target • Python / SQL / SAS • Card Fraud ML',
    color: '#38bdf8', // Sky 400
    badge: '2X COMP TARGET',
    targetMetric: '3 End-to-End Risk Models + 150 SQL/Python Drills',
    currentValue: 42,
    milestones: [
      { id: 'c1', text: 'Ship Cost-Sensitive Card Fraud Detector (XGBoost + SHAP + FastAPI)', done: true },
      { id: 'c2', text: 'Master Advanced Window Functions & Query Tuning in PostgreSQL/SAS', done: true },
      { id: 'c3', text: 'Build Credit Default Scorecard with WoE/IV Binning & PSI Drift Monitor', done: false },
      { id: 'c4', text: 'Complete 30 Mock Risk Analytics Case Studies & System Design Rounds', done: false },
      { id: 'c5', text: 'Close Senior Risk / Data Scientist Offer at 2x Current Compensation', done: false },
    ],
  },
  {
    id: 'gmat',
    title: 'GMAT Focus & Global MBA',
    subtitle: '705+ Target (99th %ile) • ISB / LBS / INSEAD / Oxbridge',
    color: '#a855f7', // Purple 500
    badge: 'TOP 1% TARGET',
    targetMetric: '705+ Official Score • R1 Applications Ready',
    currentValue: 38,
    milestones: [
      { id: 'g1', text: 'Complete Untimed CR Assumption/Weaken/Evaluate Mastery Log (300 Qs)', done: true },
      { id: 'g2', text: 'Hit 88+ Sectional Consistency in Data Insights (MSR & Two-Part)', done: false },
      { id: 'g3', text: 'Score 695+ on Official GMAT Focus Practice Exams 3 & 4', done: false },
      { id: 'g4', text: 'Sit Official GMAT Focus Exam & Lock 705+ Score', done: false },
      { id: 'g5', text: 'Draft Narrative Essays & LOR Briefs for ISB, INSEAD, LBS & Oxford Said', done: false },
    ],
  },
  {
    id: 'content',
    title: 'Content Engine (@vaibhavv_verma_)',
    subtitle: 'Hindi-First AI, Geopolitics & Finance • 3–5 Reels/Wk',
    color: '#f59e0b', // Amber 500
    badge: '4 REELS / WK',
    targetMetric: '180+ High-Retention Reels • 50K+ Organic Community',
    currentValue: 55,
    milestones: [
      { id: 'cnt1', text: 'Lock Signature Hook-Retention-Payoff Script Framework in Hindi', done: true },
      { id: 'cnt2', text: 'Batch-Record 4 Reels Every Weekend (Zero Weekday Filming Bottleneck)', done: true },
      { id: 'cnt3', text: 'Publish 10-Part Deep-Dive Series on AI Economics & Indian Macro Shifts', done: false },
      { id: 'cnt4', text: 'Hit 25K Followers & Launch High-Signal Weekly Newsletter', done: false },
    ],
  },
  {
    id: 'toastmasters',
    title: 'Toastmasters Area G3 Leadership',
    subtitle: '6 Clubs • Distinguished Area Program • Speech Contests',
    color: '#10b981', // Emerald 500
    badge: 'AREA G3 DIRECTOR',
    targetMetric: 'President’s Distinguished Area • Division Contest Finalist',
    currentValue: 64,
    milestones: [
      { id: 'tm1', text: 'Complete Round 1 & Round 2 Club Visit Reports Across All 6 Clubs', done: true },
      { id: 'tm2', text: 'Coach 4+ Area G3 Clubs to Achieve 5/10 DCP Goals Early', done: true },
      { id: 'tm3', text: 'Execute High-Energy Area G3 Humorous & Evaluation Speech Contests', done: false },
      { id: 'tm4', text: 'Deliver Keynote-Grade International Speech Contest Entry', done: false },
    ],
  },
  {
    id: 'physique',
    title: 'Physique, Strength & Nutrition',
    subtitle: '4x Strength/Wk • High-Protein Veg+Eggs+Curd • 7.5h Sleep',
    color: '#f43f5e', // Rose 500
    badge: '140G+ PROTEIN',
    targetMetric: 'Lean Recomp • 4x Lifting/Wk • Zero Curd->Yogurt Slip-ups',
    currentValue: 70,
    milestones: [
      { id: 'p1', text: 'Hit 140g+ Daily Protein (Whey, Eggs, Paneer, Soya, Homemade Curd)', done: true },
      { id: 'p2', text: 'Maintain 4x Progressive Overload Upper/Lower Split Without Skipping', done: true },
      { id: 'p3', text: 'Strict 10:30 PM Digital Sunset for Deep Recovery & Focus', done: false },
      { id: 'p4', text: 'Reach Target Body Fat & Strength Benchmarks by Q2 2027', done: false },
    ],
  },
];

const INITIAL_HABITS = [
  { id: 'h1', title: '45m GMAT Focus (Untimed CR / Quant)', pillar: 'gmat', streak: 9, completed: true, timeTag: '06:45 AM' },
  { id: 'h2', title: '1h Python / SQL / Fraud Portfolio Build', pillar: 'career', streak: 6, completed: true, timeTag: '08:00 AM' },
  { id: 'h3', title: 'Gym / Strength Session (Progressive Overload)', pillar: 'physique', streak: 4, completed: false, timeTag: '06:30 PM' },
  { id: 'h4', title: 'High-Protein Meals + Curd (140g+ Target)', pillar: 'physique', streak: 14, completed: true, timeTag: 'ALL DAY' },
  { id: 'h5', title: 'Phone-Free Evening Block (Vagisha & Family)', pillar: 'physique', streak: 5, completed: false, timeTag: '08:30 PM' },
  { id: 'h6', title: 'Script / Record 1 Reel Segment (@vaibhavv_verma_)', pillar: 'content', streak: 3, completed: false, timeTag: '09:30 PM' },
];

const INITIAL_TASKS = [
  { id: 't1', text: 'Calibrate precision-recall threshold on Card Fraud XGBoost model', pillar: 'career', schedule: 'Today • 9:00 PM', done: false },
  { id: 't2', text: 'Review 15 GMAT CR Weaken error-log traps before Gurugram commute', pillar: 'gmat', schedule: 'Tomorrow • 7:00 AM', done: false },
  { id: 't3', text: 'Follow up with Club 4 VP Education on DCP membership renewals', pillar: 'toastmasters', schedule: 'Thu • 6:00 PM', done: false },
];

const HISTORICAL_WEEKLY_DATA = [
  { day: 'Mon (WFH)', gmat: 100, career: 100, content: 80, physique: 100, overall: 95 },
  { day: 'Tue (GGN)', gmat: 45, career: 60, content: 30, physique: 80, overall: 54 },
  { day: 'Wed (GGN)', gmat: 50, career: 65, content: 40, physique: 85, overall: 60 },
  { day: 'Thu (WFH)', gmat: 95, career: 90, content: 85, physique: 100, overall: 92 },
  { day: 'Fri (GGN)', gmat: 40, career: 55, content: 50, physique: 75, overall: 55 },
  { day: 'Sat (Deep)', gmat: 100, career: 100, content: 100, physique: 100, overall: 100 },
  { day: 'Sun (Batch)', gmat: 90, career: 85, content: 100, physique: 90, overall: 91 },
];

const HISTORICAL_TREND_WEEKS = [
  { week: 'W48', execution: 64, gmatHrs: 4.5, codeHrs: 5.0, reels: 2 },
  { week: 'W49', execution: 71, gmatHrs: 5.2, codeHrs: 6.5, reels: 3 },
  { week: 'W50', execution: 68, gmatHrs: 4.8, codeHrs: 6.0, reels: 3 },
  { week: 'W51', execution: 79, gmatHrs: 6.0, codeHrs: 7.5, reels: 4 },
  { week: 'W52 (Now)', execution: 84, gmatHrs: 6.5, codeHrs: 8.0, reels: 4 },
];

const PILLAR_COLORS = {
  career: { bg: 'bg-sky-500/15', text: 'text-sky-400', border: 'border-sky-500/30', label: 'Career/ML' },
  gmat: { bg: 'bg-purple-500/15', text: 'text-purple-400', border: 'border-purple-500/30', label: 'GMAT/MBA' },
  content: { bg: 'bg-amber-500/15', text: 'text-amber-400', border: 'border-amber-500/30', label: 'Content' },
  toastmasters: { bg: 'bg-emerald-500/15', text: 'text-emerald-400', border: 'border-emerald-500/30', label: 'Area G3' },
  physique: { bg: 'bg-rose-500/15', text: 'text-rose-400', border: 'border-rose-500/30', label: 'Physique' },
};

// ============================================================================
// NATURAL LANGUAGE BRAIN-DUMP PARSER
// ============================================================================

function parseNaturalLanguageTask(rawInput) {
  const lower = rawInput.toLowerCase();

  // Detect Pillar
  let pillar = 'career';
  if (/(gmat|cr|quant|di|verbal|isb|lbs|insead|mba|mock)/i.test(lower)) pillar = 'gmat';
  else if (/(reel|script|record|hook|youtube|insta|content|video|edit)/i.test(lower)) pillar = 'content';
  else if (/(toastmaster|tm|area g3|club|dcp|speech|contest|visit)/i.test(lower)) pillar = 'toastmasters';
  else if (/(gym|workout|protein|curd|sleep|water|lift|cardio|vagisha|family)/i.test(lower)) pillar = 'physique';
  else if (/(python|sql|sas|fraud|model|xgboost|interview|resume|data|risk)/i.test(lower)) pillar = 'career';

  // Extract Time / Day Expressions
  const dayMatch = rawInput.match(/\b(today|tomorrow|mon(?:day)?|tue(?:sday)?|wed(?:nesday)?|thu(?:rsday)?|fri(?:day)?|sat(?:urday)?|sun(?:day)?)\b/i);
  const timeMatch = rawInput.match(/\b(\d{1,2}(?::\d{2})?\s*(?:am|pm))\b/i);
  const durationMatch = rawInput.match(/\b(\d+(?:\.\d+)?\s*(?:m|min|mins|h|hr|hrs))\b/i);

  let scheduleParts = [];
  if (dayMatch) {
    const d = dayMatch[0];
    scheduleParts.push(d.charAt(0).toUpperCase() + d.slice(1).toLowerCase());
  } else {
    scheduleParts.push('Today');
  }
  if (timeMatch) {
    scheduleParts.push(timeMatch[0].toUpperCase());
  }
  if (durationMatch) {
    scheduleParts.push(`(${durationMatch[0].toLowerCase()})`);
  }

  return {
    id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    text: rawInput.trim(),
    pillar,
    schedule: scheduleParts.join(' • '),
    done: false,
  };
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  const STORAGE_KEY = 'vaibhav_life_os_2027_v1';

  // Load state from localStorage or initialize cleanly
  const loadSavedState = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // Fallback to defaults if storage unavailable
    }
    return null;
  };

  const saved = useMemo(() => loadSavedState(), []);

  const [activeTab, setActiveTab] = useState('today'); // 'today' | 'vision' | 'analytics'
  const [habits, setHabits] = useState(saved?.habits || INITIAL_HABITS);
  const [tasks, setTasks] = useState(saved?.tasks || INITIAL_TASKS);
  const [pillars, setPillars] = useState(saved?.pillars || INITIAL_PILLARS);
  const [waterGlasses, setWaterGlasses] = useState(saved?.waterGlasses ?? 5);
  const [sleepHours, setSleepHours] = useState(saved?.sleepHours ?? 7.0);
  const [brainDumpInput, setBrainDumpInput] = useState('');
  const [lastParsedPreview, setLastParsedPreview] = useState(null);

  // AI Companion State
  const [aiMessages, setAiMessages] = useState(
    saved?.aiMessages || [
      {
        role: 'assistant',
        timestamp: 'System Boot • 2027 Alignment Engine',
        content:
          "Vaibhav, your 2027 trajectory is locked in. Looking at your baseline telemetry: your WFH and weekend deep-work blocks hit 91–100% execution, while Gurugram commute days (Tue/Wed/Fri) drop GMAT & coding output by ~48%. Keep the 6:45 AM pre-commute GMAT anchor non-negotiable, batch your @vaibhavv_verma_ reels on Sunday, and hit 'Run Live Pattern Audit' whenever you want a real-time course correction.",
      },
    ]
  );
  const [aiPromptInput, setAiPromptInput] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Persist to localStorage on every state update
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          habits,
          tasks,
          pillars,
          waterGlasses,
          sleepHours,
          aiMessages,
        })
      );
    } catch (e) {
      // Ignore storage quota errors
    }
  }, [habits, tasks, pillars, waterGlasses, sleepHours, aiMessages]);

  // Calculate Daily Completion Score (%)
  const dailyCompletion = useMemo(() => {
    const completedHabits = habits.filter((h) => h.completed).length;
    const completedTasks = tasks.filter((t) => t.done).length;
    const waterScore = Math.min(waterGlasses / 8, 1);
    const sleepScore = sleepHours >= 7 ? 1 : sleepHours / 7;

    const totalItems = habits.length + tasks.length + 2; // +2 for hydration & sleep targets
    const earnedPoints = completedHabits + completedTasks + waterScore + sleepScore;
    return Math.round((earnedPoints / Math.max(totalItems, 1)) * 100);
  }, [habits, tasks, waterGlasses, sleepHours]);

  // Calculate 2027 Countdown / Progress
  const yearContext = useMemo(() => {
    const now = new Date();
    const target2027 = new Date('2027-01-01T00:00:00');
    const diffMs = target2027.getTime() - now.getTime();
    if (diffMs > 0) {
      const daysLeft = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
      return {
        label: `T-${daysLeft} DAYS TO 2027 LAUNCH`,
        sub: 'Pre-Season Aggressive Calibration',
      };
    } else {
      const start2027 = new Date('2027-01-01T00:00:00');
      const dayOfYear = Math.max(1, Math.floor((now.getTime() - start2027.getTime()) / (1000 * 60 * 60 * 24)) + 1);
      return {
        label: `2027 DAY ${dayOfYear} / 365`,
        sub: `${Math.round((dayOfYear / 365) * 100)}% of 2027 Elapsed`,
      };
    }
  }, []);

  // Radar Data derived dynamically from Pillar milestone completion
  const radarData = useMemo(() => {
    return pillars.map((p) => {
      const doneCount = p.milestones.filter((m) => m.done).length;
      const pct = Math.round((doneCount / p.milestones.length) * 100);
      return {
        subject:
          p.id === 'career'
            ? 'Data/Risk'
            : p.id === 'gmat'
            ? 'GMAT/MBA'
            : p.id === 'content'
            ? 'Reels'
            : p.id === 'toastmasters'
            ? 'Area G3'
            : 'Physique',
        score: Math.max(pct, 25),
        fullMark: 100,
      };
    });
  }, [pillars]);

  // Handlers
  const toggleHabit = (id) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id) return h;
        const nextCompleted = !h.completed;
        return {
          ...h,
          completed: nextCompleted,
          streak: nextCompleted ? h.streak + 1 : Math.max(0, h.streak - 1),
        };
      })
    );
  };

  const toggleTask = (id) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const handleBrainDumpSubmit = (e) => {
    e.preventDefault();
    if (!brainDumpInput.trim()) return;

    // Split by newlines so multi-line brain dumps work seamlessly like the reference UI
    const lines = brainDumpInput
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    const parsedItems = lines.map((line) => parseNaturalLanguageTask(line));
    setTasks((prev) => [...parsedItems, ...prev]);
    setLastParsedPreview(parsedItems[0]);
    setBrainDumpInput('');
  };

  const toggleMilestone = (pillarId, milestoneId) => {
    setPillars((prev) =>
      prev.map((p) => {
        if (p.id !== pillarId) return p;
        const updatedMilestones = p.milestones.map((m) =>
          m.id === milestoneId ? { ...m, done: !m.done } : m
        );
        const doneCount = updatedMilestones.filter((m) => m.done).length;
        const nextPct = Math.round((doneCount / updatedMilestones.length) * 100);
        return {
          ...p,
          milestones: updatedMilestones,
          currentValue: nextPct,
        };
      })
    );
  };

  const handleResetDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    setHabits(INITIAL_HABITS);
    setTasks(INITIAL_TASKS);
    setPillars(INITIAL_PILLARS);
    setWaterGlasses(5);
    setSleepHours(7.0);
  };

  // ============================================================================
  // GEMINI API CALL WITH EXPONENTIAL BACKOFF FOR AI COMPANION & PATTERN REVIEW
  // ============================================================================

  const triggerAiCompanionReview = async (customUserQuery = null) => {
    setIsAiLoading(true);

    const userQuestion =
      customUserQuery ||
      'Run a direct, aggressive 2027 alignment audit on my current metrics, spot drift patterns, and give me my top 3 tactical moves for the next 24 hours.';

    if (customUserQuery) {
      setAiMessages((prev) => [
        ...prev,
        {
          role: 'user',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          content: customUserQuery,
        },
      ]);
      setAiPromptInput('');
    }

    // Build live telemetry snapshot for Gemini
    const completedHabitsList = habits.filter((h) => h.completed).map((h) => `${h.title} (${h.streak}d streak)`);
    const pendingHabitsList = habits.filter((h) => !h.completed).map((h) => h.title);
    const pillarSummary = pillars
      .map((p) => `${p.title}: ${p.currentValue}% complete`)
      .join(' | ');

    const systemInstruction = `You are Vaibhav Verma's uncompromising, high-agency 2027 AI Chief of Staff & Performance Strategist. 
Context on Vaibhav:
- Living in Delhi NCR, commuting to Gurugram on office days (Tue/Wed/Fri), WFH Mon/Thu.
- Aggressive 2027 Pillars:
  1. Career Pivot into Data Science / Risk Analytics (2x current compensation target; Python, SQL, SAS, Cost-Sensitive Card Fraud ML portfolio).
  2. GMAT Focus Edition (Top 1% / 705+ target via untimed CR/Quant/DI mastery) for ISB, LBS, INSEAD, Oxbridge.
  3. Content Engine (@vaibhavv_verma_): Hindi-first AI, Geopolitics & Finance Reels (3–5/week cadence).
  4. Toastmasters Area G3 Director (6 clubs, Distinguished Club Program goals, Speech Contests).
  5. Physique & Recovery: 4x/week strength training, 140g+ protein (vegetarian + eggs + homemade curd—never call it yogurt), 8 glasses water, 7.5h sleep, plus protected phone-free evening time with Vagisha & family.

Rules for your response:
- Be direct, analytical, encouraging yet zero-fluff.
- Reference Vaibhav's exact live numbers below.
- Call out Gurugram commute drift vs WFH leverage when relevant.
- Structure concisely with clear bullet points and bold takeaways (under 180 words).`;

    const telemetryPrompt = `LIVE TELEMETRY SNAPSHOT:
- Today's Overall Execution Score: ${dailyCompletion}%
- Completed Non-Negotiables: ${completedHabitsList.length ? completedHabitsList.join(', ') : 'None yet'}
- Pending Non-Negotiables: ${pendingHabitsList.length ? pendingHabitsList.join(', ') : 'All done!'}
- Hydration: ${waterGlasses}/8 glasses | Sleep: ${sleepHours} hours
- Open Brain-Dump Tasks: ${tasks.filter((t) => !t.done).map((t) => `${t.text} [${t.schedule}]`).join('; ') || 'Queue clear'}
- 2027 Vision Pillar Progress: ${pillarSummary}

VAIBHAV'S REQUEST: ${userQuestion}`;

    const apiKey = '';
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

    const payload = {
      contents: [{ parts: [{ text: telemetryPrompt }] }],
      systemInstruction: {
        parts: [{ text: systemInstruction }],
      },
    };

    const maxRetries = 4;
    let attempt = 0;
    let responseText = null;

    while (attempt <= maxRetries) {
      try {
        const res = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        responseText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (responseText) break;
      } catch (err) {
        if (attempt === maxRetries) break;
        const delay = Math.pow(2, attempt) * 1000;
        await new Promise((r) => setTimeout(r, delay));
      }
      attempt++;
    }

    // Fallback intelligent local synthesis if API key is absent in offline pr
