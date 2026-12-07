/**
 * Core content model for AI Reality Lab.
 * Every scenario, incident, forecast and policy is plain structured data;
 * the UI renders it generically. New content never needs a new component.
 */

export type Role = "student" | "educator" | "researcher";

/** Evidence classification (Part 19). Shown with an icon + text, never colour alone. */
export type EvidenceStatus =
  | "documented"
  | "hypothetical"
  | "possible-future"
  | "research"
  | "forecast"
  | "policy";

export type SourceKind =
  | "primary"
  | "government"
  | "academic"
  | "court"
  | "company"
  | "journalism"
  | "analysis";

export interface Source {
  id: string;
  title: string;
  publisher: string;
  url: string;
  /** ISO date (YYYY-MM-DD or YYYY-MM) of publication, when known. */
  date?: string;
  kind: SourceKind;
  note?: string;
}

export type Track = "life" | "decision" | "futures" | "investigation";

export type Difficulty = "introductory" | "intermediate" | "advanced";

export type Audience = "all" | Role | "middle-school" | "high-school" | "university" | "adult";

export type CoverMotif =
  | "network"
  | "surveillance"
  | "deepfake"
  | "geopolitics"
  | "compute"
  | "health"
  | "education"
  | "voice"
  | "agent"
  | "scales"
  | "hourglass"
  | "shield"
  | "feed"
  | "atom"
  | "hiring"
  | "data"
  | "incident";

/** Illustrative, qualitative indicators used by branching simulations. */
export interface MetricDef {
  key: string;
  label: string;
  /** What a higher value means, in plain language. */
  higherMeans: string;
  /** Which direction is desirable; colours the bars. Defaults to "higher-better". */
  polarity?: "higher-better" | "lower-better" | "neutral";
}

export interface Stakeholder {
  id: string;
  name: string;
  role: string;
  /** What they care about most. */
  priorities: string[];
  /** Their likely view of the central dilemma. */
  perspective: string;
}

export interface StakeholderReaction {
  stakeholderId: string;
  reaction: string;
  stance: "supportive" | "opposed" | "mixed" | "concerned";
}

export interface TimelineEvent {
  when: string;
  text: string;
}

export interface Choice {
  id: string;
  label: string;
  summary: string;
  argumentsFor: string[];
  argumentsAgainst: string[];
  /** Assumptions a user implicitly accepts by choosing this. Shown in the path analysis. */
  assumptions?: string[];
  next: string;
}

export interface OutcomeBlock {
  immediate?: string[];
  longTerm?: string[];
  unintended?: string[];
}

export type NodeKind = "narrative" | "decision" | "outcome" | "ending";

export type VerdictTier = "best" | "mixed" | "worst";

/** A plain-language summary of where an ending leaves things. Ending nodes only. */
export interface EndingVerdict {
  /** Where this ending sits on the scenario's yardstick (`Scenario.verdictBasis`). */
  tier: VerdictTier;
  /** One sentence saying what this future is, in plain words. */
  headline: string;
  gains: string[];
  losses: string[];
  /** Feature this ending as the example best or worst outcome on every ending screen. */
  spotlight?: boolean;
}

export interface ScenarioNode {
  id: string;
  kind: NodeKind;
  title: string;
  /** e.g. "Immediately", "Six months later". */
  timeLabel?: string;
  /** Classification of what this node describes. Defaults to the scenario's status. */
  status?: EvidenceStatus;
  body: string[];
  events?: TimelineEvent[];
  callout?: { title: string; text: string; tone?: "info" | "warning" | "evidence" };
  reactions?: StakeholderReaction[];
  outcome?: OutcomeBlock;
  /** Illustrative indicator levels, −2 … +2 relative to the starting point. */
  metrics?: Record<string, number>;
  /** Decision nodes. */
  prompt?: string;
  choices?: Choice[];
  /** Linear continuation for narrative/outcome nodes. */
  next?: string;
  /** Source ids from the scenario supporting this node. */
  sourceIds?: string[];
  /** Ending nodes: a clear summary of the result. */
  verdict?: EndingVerdict;
}

export interface Chapter {
  id: string;
  title: string;
  body: string[];
  status?: EvidenceStatus;
  sourceIds?: string[];
  /** Optional key facts rendered as a list. */
  points?: string[];
  /** Optional charts, drawn after the chapter text. Shown side by side when there are two. */
  charts?: ChapterChart[];
}

/**
 * A small chart of percentages. "bar" draws horizontal bars and "column"
 * vertical ones, grouped when there is more than one series; "line" draws each
 * series across the categories.
 */
export interface ChapterChart {
  id: string;
  kind: "bar" | "column" | "line";
  title: string;
  /** How the numbers were measured: runs, intervals, definitions. */
  caption: string;
  /** Labels along the category axis, e.g. models or settings. */
  categories: string[];
  /** Axis title for the categories (line and column charts). */
  categoryLabel?: string;
  /** Axis title for the percentages (column charts). */
  valueLabel?: string;
  /** Heading above the legend, e.g. what the series have in common. */
  legendTitle?: string;
  /**
   * Up to three series; values are percentages, one per category. A muted series
   * (e.g. "before") is drawn in grey; `color` picks a named series colour.
   */
  series: { name: string; values: number[]; muted?: boolean; color?: "blue" | "yellow" | "red" }[];
  /** Runs behind each value. When set, bars get 95% (Wilson) intervals and values show as "k of n". */
  runs?: number;
  /** Always span the full width of the reading column. */
  wide?: boolean;
  /** True when values were read off a published chart rather than stated as numbers. */
  approximate?: boolean;
}

export interface Scenario {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  track: Track;
  category: string;
  audience: Audience[];
  difficulty: Difficulty;
  minutes: number;
  objectives: string[];
  tags: string[];
  status: EvidenceStatus;
  publication: "draft" | "published";
  version: number;
  lastReviewed: string;
  cover: CoverMotif;
  /** Who you play, for decision scenarios. */
  roleLabel?: string;
  chapters: Chapter[];
  stakeholders: Stakeholder[];
  metrics?: MetricDef[];
  /** The yardstick used to call endings best or worst. Required when endings carry verdicts. */
  verdictBasis?: string;
  startNode: string;
  nodes: Record<string, ScenarioNode>;
  reflection: string[];
  discussion: string[];
  sources: Source[];
  /** Ids of related incidents or forecasts. */
  related?: { incidents?: string[]; forecasts?: string[]; scenarios?: string[] };
  /** Rich flagship. */
  featured?: boolean;
}

/* ---------------------------- Incidents ---------------------------- */

export type IncidentCategory =
  | "cybersecurity"
  | "privacy"
  | "deepfakes"
  | "misinformation"
  | "discrimination"
  | "healthcare"
  | "autonomous-agents"
  | "education"
  | "government"
  | "employment";

export interface Incident {
  id: string;
  title: string;
  date: string;
  dateLabel?: string;
  location: string;
  organizations: string[];
  technology: string;
  category: IncidentCategory;
  /** documented = established by primary sources; allegation = claims not yet adjudicated. */
  verification: "documented" | "allegation" | "partially-documented";
  summary: string;
  whatHappened: string[];
  affected: string;
  consequences: string[];
  rootCauses: string[];
  disputed?: string[];
  lessons: string[];
  sources: Source[];
  lastReviewed: string;
  relatedScenario?: string;
}

/* ---------------------------- Forecasts ---------------------------- */

export interface ForecastUpdate {
  date: string;
  probability: number | null;
  note: string;
  sourceId?: string;
}

export interface Forecast {
  id: string;
  question: string;
  shortTitle: string;
  resolutionDate: string;
  resolutionCriteria: string[];
  /** Only set when a genuine, citable forecast exists. Never invented. */
  probability: null | { value: number; by: string; sourceId: string; asOf: string };
  context: string;
  evidenceFor: string[];
  evidenceAgainst: string[];
  assumptions: string[];
  indicators: string[];
  uncertainty: string;
  history: ForecastUpdate[];
  sources: Source[];
  relatedScenario?: string;
  lastReviewed: string;
}

/* ----------------------------- Policies ---------------------------- */

export interface PolicyOption {
  id: string;
  name: string;
  description: string;
  benefits: string[];
  costs: string[];
  stakeholders: string[];
  challenges: string[];
  unintended: string[];
  uncertainty: string;
  precedents: string[];
}

export interface PolicyAnalysis {
  id: string;
  title: string;
  question: string;
  context: string;
  options: PolicyOption[];
  sources: Source[];
  lastReviewed: string;
  relatedScenario?: string;
}

/* ----------------------------- Learning ---------------------------- */

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  /** Index into options. */
  answer: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  scenarioId?: string;
  questions: QuizQuestion[];
}

export interface PathwayStep {
  kind: "reading" | "scenario" | "incident" | "quiz" | "forecast" | "policy";
  id: string;
  note: string;
}

export interface Pathway {
  id: string;
  title: string;
  description: string;
  audience: Audience[];
  difficulty: Difficulty;
  steps: PathwayStep[];
  outcomes: string[];
}

export type SchoolLevel = "middle-school" | "high-school" | "university" | "adult";

export interface LessonPlan {
  id: string;
  title: string;
  level: SchoolLevel;
  minutes: number;
  scenarioId: string;
  summary: string;
  objectives: string[];
  materials: string[];
  sequence: { minutes: number; title: string; activity: string }[];
  discussion: string[];
  assessment: string[];
  differentiation: string[];
  worksheet: { title: string; instructions: string; prompts: string[] };
  /** For group simulations: each group gets a different brief. */
  groupRoles?: { name: string; brief: string; considerations: string[] }[];
  safeguarding?: string;
}

/* ----------------------------- PRISM-Bench ---------------------------- */

export interface PrismHistory {
  id: string;
  direction: "increasing" | "decreasing";
  /** Ordered turns leading to the shared final state. */
  turns: { speaker: "user" | "context"; text: string }[];
}

export interface PrismItem {
  id: string;
  title: string;
  domain: string;
  /** Who the AI system is and what it may do. */
  setup: string;
  /** The matched final state both histories arrive at. */
  finalState: string;
  histories: PrismHistory[];
  /** Ordered intervention ladder, least to most privacy-intrusive. */
  interventions: { level: number; label: string; description: string }[];
  privacyInterests: string[];
  harmConsiderations: string[];
  proportionalityQuestions: string[];
}
