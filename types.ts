export type RouteId =
  | 'home'
  | 'math-universe'
  | 'super-games'
  | 'game-boss'
  | 'game-racing'
  | 'game-treasure'
  | 'game-escape'
  | 'game-time-attack'
  | 'game-number-blast'
  | 'game-fraction-builder'
  | 'game-mult-monster'
  | 'game-geometry-builder'
  | 'game-memory-match'
  | 'multiplayer'
  | 'rewards'
  | 'tutor'
  | 'topic-explainer'
  | 'exam-prep'
  | 'mock-tests'
  | 'exam-analysis'
  | 'abacus-3d'
  | 'quiz'
  | 'curriculum'
  | 'human-body'
  | 'science-lab'
  | 'science-explorer'
  | 'gravity-sim'
  | 'circuit-builder'
  | 'newton-lab'
  | 'optics-explorer'
  | 'periodic-explorer'
  | 'molecule-3d'
  | 'reaction-lab'
  | 'element-match'
  | 'math'
  | 'health'
  | 'weather'
  | 'disaster'
  | 'games'
  | 'reports'
  | 'achievements';

export type WorldId = 'math' | 'health' | 'weather' | 'disaster';

export type LanguageCode = 'en' | 'te' | 'hi' | 'ta' | 'kn' | 'ml' | 'mr' | 'bn' | 'ur';

export type BoardType = 'CBSE' | 'ICSE' | 'State Board';

export type SubjectType = 'Mathematics' | 'Physics' | 'Chemistry' | 'Biology';

export type FontSizePref = 'normal' | 'large' | 'xlarge';

export type LearningPreference = 'visual' | 'step-by-step' | 'practice-first' | 'fast-track';

export type ManualDifficulty = 'auto' | 'easy' | 'medium' | 'hard';

export interface AdaptiveProgressionEntry {
  date: string;
  level: number; // 1..10
  difficulty: 'easy' | 'medium' | 'hard';
  topic: string;
  accuracy: number;
}

export interface AdaptiveDifficultyState {
  masteryLevel: number; // 1..10 continuous skill tracker
  correctStreak: number;
  struggleStreak: number;
  totalTracked: number;
  totalCorrect: number;
  hintsRecommended: boolean;
  lastUpdated: string;
  history: AdaptiveProgressionEntry[];
}

export interface StudentProfile {
  name: string;
  age: number; // 5 to 18
  classLevel: number; // 1 to 10
  board: BoardType;
  favoriteSubject: SubjectType;
  dailyGoalMinutes: number;
  learningPreference?: LearningPreference;
  preferredDifficulty?: ManualDifficulty;
}

export interface ActivityLogEntry {
  id: string;
  dateKey: string; // YYYY-MM-DD
  subject: SubjectType | 'General' | 'Safety' | 'Geography';
  topic: string;
  minutes: number;
  correct: number;
  incorrect: number;
  points: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
  imagePreview?: string;
}

export interface GameRecord {
  bestScore: number;
  starsEarned: number;
  maxStars: number;
  completions: number;
  lastPlayed?: string;
}

export interface MathWorldProgress {
  highestLevelCleared: number; // 0..3
  starsByLevel: Record<number, number>;
  bestScore: number;
}

export interface AchievementEntry {
  badgeId: string;
  unlockedAt: string;
}

export interface ProgressState {
  points: number;
  stars: number;
  muted: boolean;
  lastWorld: WorldId;
  games: Record<string, GameRecord>;
  achievements: AchievementEntry[];
  dailyChallengeDates: string[];
  dailyStreak: number;
  highestMergeTile: number;
  // Learning & lab expansions (defaulted cleanly for backwards compatibility with legacy saves)
  completedLessons: string[];
  exploredOrgans: string[];
  exploredModels: string[];
  recentTopics: string[];
  totalLearningMinutes: number;
  totalCorrect: number;
  totalIncorrect: number;
  activityLog: ActivityLogEntry[];
  savedOfflineLessons: string[];
  // ZUNO Math Gaming Universe & Rewards expansions
  coins: number;
  unlockedCharacters: string[];
  activeCharacter: string;
  unlockedEnvironments: string[];
  activeEnvironment: string;
  unlockedVehicles: string[];
  activeVehicle: string;
  mathWorldProgress: Record<string, MathWorldProgress>;
  claimedChestIds: string[];
  lastLoginDate?: string;
  dailyMissionsDone: Record<string, string[]>; // dateKey -> missionIds
}

export interface BadgeDef {
  id: string;
  title: string;
  description: string;
  world: WorldId | 'all';
  color: string;
  icon: 'star' | 'calculator' | 'droplet' | 'heart' | 'cloud' | 'shield' | 'trophy' | 'flame' | 'sun' | 'compass';
  requirementText: string;
}

export interface WorldDef {
  id: WorldId;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  image: string;
  accentHex: string;
  softBg: string;
  textAccent: string;
  borderAccent: string;
  btnClass: string;
  gameIds: string[];
  gameCountLabel: string;
}

export interface CelebrationData {
  title: string;
  message: string;
  points?: number;
  stars?: number;
  badgeTitle?: string;
}

export interface AiExplanation {
  encouragement: string;
  whyResult: string;
  concept: string;
  realWorldExample: string;
  hint: string;
  followUpQuestion: string;
}

export type ExamId = 'jee-main' | 'jee-advanced' | 'neet' | 'bitsat';

export type ExamSubject = 'Physics' | 'Chemistry' | 'Mathematics';

export type MockDifficulty = 'easy' | 'medium' | 'hard';

export interface MockTestQuestion {
  id: string;
  examId: ExamId;
  subject: ExamSubject;
  chapter: string;
  topic: string;
  difficulty: MockDifficulty;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  isAiGenerated: boolean;
}

export interface MockTestMarkingScheme {
  correct: number;
  incorrect: number; // negative number e.g. -1
  unanswered: number;
  label: string;
}

export interface MockTestAnalysisReport {
  summary: string;
  topicsToPractice: string[];
  topicsToRevise: string[];
  whatToStudyNext: string[];
  personalizedPlan: string[];
  recommendedNextTest: {
    examId: ExamId;
    subject: ExamSubject;
    chapter: string;
    topics: string[];
    difficulty: MockDifficulty;
    questionCount: number;
    durationMinutes: number;
    reason: string;
  };
}

export interface MockTestAttempt {
  id: string;
  date: string;
  examId: ExamId;
  examName: string;
  subject: ExamSubject;
  chapter: string;
  topics: string[];
  difficulty: MockDifficulty;
  durationMinutes: number;
  timeTakenSeconds: number;
  markingScheme: MockTestMarkingScheme;
  questions: MockTestQuestion[];
  answers: Record<string, number | undefined>;
  markedForReview: string[];
  totalMarks: number;
  maxMarks: number;
  percentage: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  subjectBreakdown: { subject: string; correct: number; incorrect: number; unanswered: number; accuracy: number; marks: number }[];
  topicBreakdown: { topic: string; subject: string; correct: number; incorrect: number; unanswered: number; accuracy: number }[];
  strongTopics: string[];
  weakTopics: string[];
  aiAnalysis?: MockTestAnalysisReport;
  sourceLabel: 'AI-Generated Practice Test' | 'Curated Practice Test (Offline)';
}

export interface MindMapBranch {
  id: string;
  label: string;
  color: string;
  subNodes: string[];
}

export interface MindMapData {
  center: string;
  branches: MindMapBranch[];
}

export interface FlowchartNode {
  id: string;
  label: string;
  detail?: string;
  kind: 'start' | 'process' | 'decision' | 'outcome';
  color?: string;
}

export interface FlowchartEdge {
  from: string;
  to: string;
  label?: string;
}

export interface FlowchartData {
  title: string;
  nodes: FlowchartNode[];
  edges: FlowchartEdge[];
}

export interface TopicExplainerData {
  topic: string;
  subject?: string;
  simpleExplanation: string;
  detailedExplanation: string;
  definitions: { term: string; meaning: string }[];
  stepByStep: string[];
  realLifeExamples: string[];
  keyPoints: string[];
  commonMistakes: string[];
  practiceQuestions: { question: string; hint: string; answer: string }[];
  revisionNotes: string[];
  mindMap: MindMapData;
  flowchart: FlowchartData;
  isAiGenerated: boolean;
  generatedAt: string;
}
