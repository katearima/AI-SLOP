import type { CoverMotif } from "@/lib/types";

export interface Category {
  id: string;
  title: string;
  short: string;
  description: string;
  motif: CoverMotif;
  /** Topics on the editorial roadmap. Shown as plain text, never as clickable cards. */
  planned: string[];
}

/** Track one — AI in Your Life. */
export const lifeCategories: Category[] = [
  {
    id: "privacy",
    title: "Privacy and personal data",
    short: "Privacy",
    description: "How AI systems collect, infer and reuse information about you — often in ways you never agreed to.",
    motif: "data",
    planned: ["Your face is everywhere", "What happens to your secrets?", "Your school is watching", "Is your home listening?", "Your location tells a story", "The invisible profile", "Your AI assistant shares confidential information"],
  },
  {
    id: "deepfakes",
    title: "Deepfakes and misinformation",
    short: "Deepfakes",
    description: "Synthetic voices, images and video that are increasingly hard to tell apart from reality.",
    motif: "deepfake",
    planned: ["The fake news epidemic", "The politician who never said it", "The fabricated photograph", "The fake expert", "Synthetic reviews", "The manipulated video"],
  },
  {
    id: "misinformation",
    title: "Misinformation",
    short: "Misinformation",
    description: "Confident, fluent and wrong: how generated content spreads false information at scale.",
    motif: "feed",
    planned: ["AI-generated public information", "The fake expert", "Synthetic reviews"],
  },
  {
    id: "bias",
    title: "Bias and discrimination",
    short: "Bias",
    description: "When automated decisions about jobs, loans, housing or policing treat people unequally.",
    motif: "scales",
    planned: ["The rejected applicant", "The algorithmic landlord", "The mistaken identity", "Your credit score", "Predictive policing", "The insurance decision", "The accent problem"],
  },
  {
    id: "healthcare",
    title: "Healthcare",
    short: "Healthcare",
    description: "Diagnostic tools, symptom checkers and triage systems: real benefits, and real failure modes.",
    motif: "health",
    planned: ["The missed diagnosis", "The wrong medication", "Your medical data", "The biased diagnosis", "The mental health companion", "The automated triage decision"],
  },
  {
    id: "education",
    title: "Education",
    short: "Education",
    description: "Hallucinated sources, unreliable cheating detectors, and what learning means when AI can do the homework.",
    motif: "education",
    planned: ["The hallucinated textbook", "The false AI cheating accusation", "The disappearing skill", "The biased tutor", "The accessibility dilemma"],
  },
  {
    id: "employment",
    title: "Employment",
    short: "Employment",
    description: "Automated interviews, invisible rejections and AI performance reviews.",
    motif: "hiring",
    planned: ["The automated interview", "The invisible rejection", "The AI performance review", "The disappearing profession", "The invisible monitoring system"],
  },
  {
    id: "financial-scams",
    title: "Financial scams",
    short: "Scams",
    description: "Cloned voices, fake executives and synthetic investment pitches that target trust.",
    motif: "voice",
    planned: ["The fake CEO", "The AI investment scam", "The fake support representative", "The fraudulent job offer", "The romantic scam", "The fake bank notification"],
  },
  {
    id: "autonomous-agents",
    title: "Autonomous AI agents",
    short: "Agents",
    description: "AI that acts on your behalf — sending emails, making purchases, changing files — and sometimes gets it wrong.",
    motif: "agent",
    planned: ["The email that was never meant to be sent", "The accidental purchase", "The confidential attachment", "The manipulated instruction", "The deleted work", "The false completion report"],
  },
  {
    id: "democracy",
    title: "Democracy and civic rights",
    short: "Democracy",
    description: "Elections, public benefits, protest and policing in an age of automated decisions.",
    motif: "surveillance",
    planned: ["AI misinformation during elections", "Automated government benefits", "Facial recognition at demonstrations", "AI political advertising", "Automated immigration decisions"],
  },
  {
    id: "emotional-manipulation",
    title: "Emotional manipulation",
    short: "Manipulation",
    description: "Systems optimised for engagement that learn exactly what keeps you scrolling.",
    motif: "feed",
    planned: ["The AI best friend", "The chatbot that always agrees", "The perfect influencer", "The artificial relationship", "The endless scroll", "The vulnerable customer"],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    short: "Cybersecurity",
    description: "AI on both sides of the security contest: finding vulnerabilities, and exploiting them.",
    motif: "shield",
    planned: [],
  },
];

/** Track two — AI Decision Lab. Grouped by who is making the decision. */
export const decisionGroups = [
  { id: "ai-company", title: "AI companies", description: "Release strategy, safety and disclosure decisions made inside frontier labs." },
  { id: "government", title: "Governments", description: "Regulation, testing mandates and public-sector uses of AI." },
  { id: "education", title: "Schools and universities", description: "How education systems respond to generative AI." },
  { id: "business", title: "Businesses", description: "Hiring, monitoring, customer service and engagement." },
  { id: "research", title: "Researchers and developers", description: "Disclosure, agent autonomy and human oversight." },
] as const;

export const categoryById = (id: string) => lifeCategories.find((c) => c.id === id);
