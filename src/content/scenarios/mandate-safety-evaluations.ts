import type { Scenario, Source } from "@/lib/types";
import { pick } from "../sources";

const ukAisi: Source = {
  id: "uk-aisi",
  title: "The AI Security Institute (AISI)",
  publisher: "UK Department for Science, Innovation and Technology",
  url: "https://www.aisi.gov.uk/",
  kind: "government",
  note: "Founded in 2023 as the AI Safety Institute and since renamed the AI Security Institute. Tests frontier models under voluntary arrangements with developers.",
};

const metrics = [
  { key: "safety", label: "Public safety", higherMeans: "Dangerous capabilities are more likely to be caught before release" },
  { key: "transparency", label: "Transparency", higherMeans: "The public and government know more about how models are tested" },
  { key: "capacity", label: "State expertise", higherMeans: "Government has more in-house ability to evaluate AI models" },
  { key: "investment", label: "Investment climate", higherMeans: "AI companies are more willing to build and launch in your country" },
  { key: "smallFirms", label: "Room for small developers", higherMeans: "Start-ups and researchers face lower barriers to entry" },
  { key: "trust", label: "Public trust", higherMeans: "Citizens are more confident AI is being governed well" },
  { key: "coordination", label: "International alignment", higherMeans: "Your rules fit better with those of allies and trading partners" },
];

export const mandateSafetyEvaluations: Scenario = {
  id: "mandate-safety-evaluations",
  title: "Testing Before Trust",
  subtitle: "Should governments mandate AI safety testing?",
  description:
    "You are the minister responsible for digital policy in a mid-sized democracy. Parliament wants a law on frontier AI. Choose between mandatory pre-release testing, a transparency law, or a voluntary partnership, then see how each plays out over three years.",
  track: "decision",
  category: "government",
  audience: ["all", "high-school", "university", "adult", "researcher"],
  difficulty: "advanced",
  minutes: 25,
  roleLabel: "Minister for digital affairs in a mid-sized democracy",
  objectives: [
    "Describe how the EU, the United States, California and the UK have approached testing of frontier AI models.",
    "Distinguish between mandatory testing, transparency requirements and voluntary arrangements.",
    "Explain why state capacity and international coordination shape what a testing law can achieve.",
    "Weigh the risk of acting too early against the risk of acting too late.",
  ],
  tags: ["regulation", "safety evaluations", "EU AI Act", "SB 53", "safety institutes"],
  status: "hypothetical",
  publication: "published",
  version: 1,
  lastReviewed: "2026-12-06",
  cover: "scales",
  chapters: [
    {
      id: "intro",
      title: "The decision in front of you",
      body: [
        "You are the digital affairs minister in a mid-sized democracy. None of the leading AI companies is headquartered in your country, but millions of your citizens use their models, and a growing local start-up scene builds on them.",
        "After a series of reports about AI models that can help with cyberattacks, Parliament wants a law. The question is what kind.",
        "Your civil servants have prepared three options. Each has supporters across party lines, and each has determined critics.",
      ],
    },
    {
      id: "policy-landscape",
      title: "How governments have approached this so far",
      status: "policy",
      sourceIds: ["eu-ai-act", "eo-14110", "ai-action-plan", "sb1047-veto", "ca-sb53", "uk-aisi", "caisi-glm-52", "seoul-commitments"],
      body: [
        "There is no single model to copy. Governments have tried mandatory obligations, transparency rules and voluntary partnerships, and some have changed course.",
      ],
      points: [
        "European Union: the AI Act requires providers of general-purpose AI models with “systemic risk” to perform model evaluations, including adversarial testing, and to report serious incidents. A model is presumed to have systemic risk if its training used more than 10^25 operations. These obligations have applied since 2 August 2025.",
        "United States, 2023: Executive Order 14110 required developers of the most powerful models to report the results of their safety tests to the government. It was revoked in January 2025.",
        "United States, 2025: America's AI Action Plan emphasised removing barriers to AI development, while asking NIST's Center for AI Standards and Innovation (CAISI) to evaluate frontier models for national-security risks in partnership with developers. CAISI has since published assessments of specific models.",
        "California, 2024: Governor Newsom vetoed SB 1047, which would have imposed safety requirements on developers of the largest models. His veto message argued that focusing only on the biggest models could give a false sense of security.",
        "California, 2025: SB 53 was signed into law. It requires large frontier developers to publish safety frameworks, report critical safety incidents and protect whistleblowers. It is a transparency law, not a testing mandate.",
        "United Kingdom: the AI Security Institute (founded in 2023 as the AI Safety Institute) tests models before release. These arrangements with developers are voluntary.",
        "International: at the 2024 AI Seoul Summit, leading companies voluntarily committed to publish safety frameworks with risk thresholds and to consider evaluations by their home governments and independent third parties.",
      ],
    },
    {
      id: "evidence",
      title: "What testing can and cannot tell you",
      status: "research",
      sourceIds: ["shevlane-eval", "intl-safety-report", "nist-rmf", "caisi-glm-53"],
      body: [
        "Researchers have proposed “dangerous-capability evaluations” to check whether a model could meaningfully help someone cause serious harm, and argue these should inform decisions about training and release.",
        "Evaluations are still immature. Results can depend heavily on how a model is prompted and what tools it is given. A model that passes today may perform differently once users find new techniques.",
        "The 2025 International AI Safety Report describes an “evidence dilemma” for policymakers: waiting for strong evidence of harm may leave society unprepared, while acting early means acting on uncertain evidence.",
        "Testing also takes expertise that is scarce. Government evaluators compete with well-funded companies for the same specialists. NIST's AI Risk Management Framework, widely used, is voluntary.",
      ],
    },
  ],
  stakeholders: [
    { id: "labs", name: "Frontier AI companies", role: "Foreign-headquartered model developers", priorities: ["Fast launches", "Predictable rules", "Protecting trade secrets"], perspective: "Accept some oversight but resist rules that differ country by country or delay launches." },
    { id: "startups", name: "Local start-ups", role: "Companies building on frontier models", priorities: ["Access to the best models", "Low compliance costs"], perspective: "Fear both being cut off from models and being swept into rules written for giants." },
    { id: "institute", name: "National AI evaluation unit", role: "Civil servants and technical staff", priorities: ["Funding", "Hiring experts", "Access to models"], perspective: "Want a clear mandate but warn that they cannot yet test every model quickly." },
    { id: "advocates", name: "Safety and civil-liberties groups", role: "Civil society", priorities: ["Preventing serious harm", "Accountability", "Avoiding capture by industry"], perspective: "Split between those who want strong mandatory testing and those who fear rules that only big companies can meet." },
    { id: "parliament", name: "Parliament", role: "Legislators, including the opposition", priorities: ["Being seen to act", "Jobs and investment", "Constituents' concerns"], perspective: "Agree something must be done; disagree sharply on what." },
    { id: "allies", name: "Allied governments", role: "Trading partners and their regulators", priorities: ["Compatible rules", "Shared security"], perspective: "Prefer you align with their approaches rather than invent a new one." },
    { id: "open", name: "Open-source developers", role: "Researchers and volunteers releasing open models", priorities: ["Freedom to publish", "Clear exemptions"], perspective: "Worry that testing duties designed for companies cannot work for openly released models." },
  ],
  metrics,
  startNode: "decide",
  nodes: {
    decide: {
      id: "decide",
      kind: "decision",
      title: "Choose your approach",
      timeLabel: "Week 0",
      body: [
        "Your evaluation unit has twelve technical staff. The leading AI companies each employ far more people working on safety alone.",
        "The opposition says any law will scare away investment. Your own backbenchers say doing nothing will look negligent if something goes wrong.",
      ],
      prompt: "Which bill do you take to Parliament?",
      choices: [
        {
          id: "mandate",
          label: "A. Mandatory pre-release testing",
          summary: "Models above a capability or compute threshold must be tested by an accredited evaluator before release in your country. The regulator can delay release if serious risks are found.",
          argumentsFor: [
            "Gives the public an independent check rather than relying on company promises.",
            "Creates a legal duty that applies equally to every large developer.",
            "Builds national expertise in AI evaluation.",
          ],
          argumentsAgainst: [
            "Your evaluators may not have the capacity to test models quickly.",
            "Companies may delay or skip launching in a small market.",
            "Thresholds may quickly become outdated or miss dangerous smaller models.",
          ],
          assumptions: [
            "Evaluations can reliably detect the risks that matter.",
            "Your market is important enough that companies will comply rather than leave.",
          ],
          next: "mandate-immediate",
        },
        {
          id: "transparency",
          label: "B. A transparency law",
          summary: "Large developers must publish safety frameworks and testing summaries, report serious incidents to the government, and protect whistleblowers. No approval is required before release.",
          argumentsFor: [
            "Similar to California's SB 53, so companies already know how to comply.",
            "Light burden; unlikely to drive companies away.",
            "Public disclosure lets researchers and journalists hold companies to their own promises.",
          ],
          argumentsAgainst: [
            "Companies still grade their own homework.",
            "Disclosure happens after decisions, not before.",
            "Published frameworks can be vague or change without notice.",
          ],
          assumptions: [
            "Public scrutiny and reputation are strong enough to change company behaviour.",
            "Whistleblowers will come forward when frameworks are ignored.",
          ],
          next: "transparency-immediate",
        },
        {
          id: "voluntary",
          label: "C. A voluntary testing partnership",
          summary: "Fund your evaluation unit to test models before release under voluntary agreements with companies, similar to the UK approach. No new legal obligations.",
          argumentsFor: [
            "Fast to set up; builds expertise without legislation.",
            "Companies share models more readily when it is collaborative.",
            "Leaves room to legislate later once evidence improves.",
          ],
          argumentsAgainst: [
            "Companies can decline, limit access or ignore findings.",
            "Results may stay confidential, so the public learns little.",
            "Critics will call it doing nothing.",
          ],
          assumptions: [
            "Companies will keep cooperating even when findings are inconvenient.",
            "Voluntary testing can be converted into law later if needed.",
          ],
          next: "voluntary-immediate",
        },
      ],
    },

    /* ----------------------------- A. MANDATE ----------------------------- */
    "mandate-immediate": {
      id: "mandate-immediate",
      kind: "outcome",
      title: "The testing law passes",
      timeLabel: "Six months",
      body: [
        "After long committee hearings, the bill passes with a narrow majority. It exempts models released openly by non-commercial researchers, a concession to win votes.",
        "Your evaluation unit has eight months to be ready. It begins hiring, but salaries are a fraction of what companies pay.",
      ],
      reactions: [
        { stakeholderId: "advocates", stance: "supportive", reaction: "Call it a landmark, while warning the open-model exemption is a loophole." },
        { stakeholderId: "labs", stance: "opposed", reaction: "Argue that country-specific testing duplicates work done elsewhere." },
        { stakeholderId: "institute", stance: "concerned", reaction: "Warn that the timetable is tight and they will rely heavily on outside contractors." },
      ],
      outcome: {
        immediate: ["A legal duty to test before release.", "A capacity gap at the regulator."],
        unintended: ["The open-model exemption shifts the debate onto who counts as non-commercial."],
      },
      metrics: { safety: 1, transparency: 1, capacity: 0, investment: -1, smallFirms: -1, trust: 1, coordination: 0 },
      sourceIds: ["eu-ai-act"],
      next: "mandate-1y",
    },
    "mandate-1y": {
      id: "mandate-1y",
      kind: "decision",
      title: "A company holds back",
      timeLabel: "One year",
      body: [
        "The law is in force. One major company announces it will not release its newest model in your country, saying testing would take too long. Local start-ups that depend on it are furious.",
        "Your evaluators have completed two reviews. One found a cyber capability the company had not reported; the company fixed it before release.",
      ],
      prompt: "How do you respond?",
      choices: [
        {
          id: "hold-firm",
          label: "Hold firm",
          summary: "Keep the law as it is and expand funding for your evaluators so reviews get faster.",
          argumentsFor: ["The law is already catching real issues.", "Backing down would signal that large companies can veto regulation."],
          argumentsAgainst: ["Local businesses lose access to a leading model.", "Faster reviews will take years of hiring."],
          assumptions: ["Other companies will keep complying, and the holdout will eventually return."],
          next: "mandate-2y-firm",
        },
        {
          id: "recognise",
          label: "Accept trusted foreign evaluations",
          summary: "Amend the law so that testing by recognised evaluators in allied countries, or under the EU AI Act, counts as meeting your requirements.",
          argumentsFor: ["Avoids duplicate testing; companies have less reason to skip you.", "Aligns you with larger regulators."],
          argumentsAgainst: ["You depend on other countries' standards and priorities.", "Your own evaluation unit may wither."],
          assumptions: ["Allied evaluations test for the risks your country cares about."],
          next: "mandate-2y-recognise",
        },
      ],
    },
    "mandate-2y-firm": {
      id: "mandate-2y-firm",
      kind: "outcome",
      title: "A slow, independent regulator",
      timeLabel: "Two years",
      body: [
        "Review times fall from months to weeks as your unit grows. The holdout company returns after eighteen months, quietly.",
        "Some start-ups relocated during the gap. Others switched to models from companies that complied.",
      ],
      reactions: [
        { stakeholderId: "startups", stance: "mixed", reaction: "Survivors are glad of stability; several founders left the country." },
        { stakeholderId: "institute", stance: "supportive", reaction: "Now one of the more experienced public evaluators in the region." },
        { stakeholderId: "parliament", stance: "mixed", reaction: "The opposition campaigns on the lost start-ups." },
      ],
      outcome: {
        immediate: ["Strong national evaluation capacity.", "Faster reviews."],
        unintended: ["Some local companies left during the dispute."],
      },
      metrics: { safety: 1, transparency: 1, capacity: 2, investment: -1, smallFirms: -1, trust: 1, coordination: 0 },
      next: "mandate-end-firm",
    },
    "mandate-end-firm": {
      id: "mandate-end-firm",
      kind: "ending",
      title: "Sovereign testing",
      timeLabel: "Three years",
      body: [
        "Your country has its own testing capability and the legal power to use it. Allies sometimes ask your evaluators for help.",
        "No serious AI incident has occurred in your country, but nobody can say whether that is because of the law. The price was paid partly by small firms and their workers.",
      ],
      outcome: {
        longTerm: ["Independent national oversight of frontier models.", "Lasting expertise in government."],
        unintended: ["The experience is cited abroad both as a success and as a warning."],
      },
      metrics: { safety: 1, transparency: 1, capacity: 2, investment: -1, smallFirms: -1, trust: 1, coordination: 0 },
    },
    "mandate-2y-recognise": {
      id: "mandate-2y-recognise",
      kind: "outcome",
      title: "Mutual recognition",
      timeLabel: "Two years",
      body: [
        "The amendment passes. The holdout company releases its model in your country within weeks, using evaluations already done for the EU.",
        "Your own evaluators now mainly check paperwork from foreign reviews. Several of your best technical staff leave for companies.",
      ],
      reactions: [
        { stakeholderId: "allies", stance: "supportive", reaction: "Welcome your alignment and invite you into joint working groups." },
        { stakeholderId: "advocates", stance: "concerned", reaction: "Worry that you have outsourced judgement on risks specific to your country." },
        { stakeholderId: "labs", stance: "supportive", reaction: "Praise a workable system." },
      ],
      outcome: {
        immediate: ["Restored access to models.", "Less duplication."],
        unintended: ["Your national evaluation unit shrinks in importance."],
      },
      metrics: { safety: 1, transparency: 1, capacity: -1, investment: 1, smallFirms: 0, trust: 0, coordination: 2 },
      next: "mandate-end-recognise",
    },
    "mandate-end-recognise": {
      id: "mandate-end-recognise",
      kind: "ending",
      title: "Part of a bloc",
      timeLabel: "Three years",
      body: [
        "Your rules now sit inside a wider network of allied testing regimes. Companies find compliance predictable, and your citizens get models at the same time as larger markets.",
        "Your influence over what is tested is small. When allied priorities shift, yours shift with them.",
      ],
      outcome: {
        longTerm: ["Efficient, coordinated oversight.", "Limited national control."],
        unintended: ["Changes in a larger partner's policy now reshape your country's AI safety regime."],
      },
      metrics: { safety: 1, transparency: 1, capacity: -1, investment: 1, smallFirms: 0, trust: 0, coordination: 2 },
    },

    /* ----------------------------- B. TRANSPARENCY ----------------------------- */
    "transparency-immediate": {
      id: "transparency-immediate",
      kind: "outcome",
      title: "Frameworks go public",
      timeLabel: "Six months",
      body: [
        "The transparency law passes comfortably. Within months, the largest companies publish safety frameworks and testing summaries for your regulator.",
        "Their quality varies widely. Some are detailed; others are a few pages of general principles.",
      ],
      reactions: [
        { stakeholderId: "labs", stance: "supportive", reaction: "Comply quickly, often reusing documents written for California or the EU." },
        { stakeholderId: "advocates", stance: "mixed", reaction: "Welcome disclosure; argue it lacks teeth." },
        { stakeholderId: "startups", stance: "supportive", reaction: "Relieved that the law applies only to the largest developers." },
      ],
      outcome: {
        immediate: ["More public information about company safety practices.", "Low compliance burden."],
        unintended: ["Researchers start ranking frameworks, creating pressure the law itself does not impose."],
      },
      metrics: { safety: 0, transparency: 2, capacity: 0, investment: 1, smallFirms: 1, trust: 1, coordination: 1 },
      sourceIds: ["ca-sb53"],
      next: "transparency-1y",
    },
    "transparency-1y": {
      id: "transparency-1y",
      kind: "decision",
      title: "An incident report",
      timeLabel: "One year",
      body: [
        "Under the new reporting duty, a company tells your regulator that an internal test found its released model could help automate parts of a cyberattack more than expected. It has since added safeguards.",
        "The report is accurate and on time. But it confirms the model was released before the testing was complete. Parliament asks you whether transparency is enough.",
      ],
      prompt: "What do you propose?",
      choices: [
        {
          id: "escalate",
          label: "Add mandatory testing for the riskiest models",
          summary: "Amend the law so models above a threshold need independent testing before release, building on the disclosure system.",
          argumentsFor: ["The incident shows disclosure alone comes after the fact.", "You now have a year of data to design better rules."],
          argumentsAgainst: ["Punishes a company for honest reporting, which may discourage future disclosure.", "Your evaluation unit is still small."],
          assumptions: ["Pre-release testing would have caught this issue."],
          next: "transparency-2y-escalate",
        },
        {
          id: "audit",
          label: "Strengthen transparency, not approval",
          summary: "Keep the law focused on disclosure, but require independent audits of whether companies follow their own published frameworks.",
          argumentsFor: ["Preserves the incentive to report honestly.", "Checks the gap between promise and practice."],
          argumentsAgainst: ["Still no power to stop a dangerous release.", "Auditing AI frameworks is a new and unproven profession."],
          assumptions: ["Independent audits will be rigorous and not captured by the companies paying for them."],
          next: "transparency-2y-audit",
        },
      ],
    },
    "transparency-2y-escalate": {
      id: "transparency-2y-escalate",
      kind: "outcome",
      title: "Disclosure plus testing",
      timeLabel: "Two years",
      body: [
        "The amendment passes. The most capable models now need independent testing, using the disclosure system to decide which models qualify.",
        "Incident reports become noticeably shorter and more carefully worded. Your regulator suspects companies are reporting less.",
      ],
      reactions: [
        { stakeholderId: "labs", stance: "opposed", reaction: "Say they were penalised for being open." },
        { stakeholderId: "advocates", stance: "supportive", reaction: "See it as the natural next step after transparency." },
        { stakeholderId: "institute", stance: "concerned", reaction: "Ask for more staff to handle both reports and testing." },
      ],
      outcome: {
        immediate: ["Stronger oversight of top models.", "Reporting becomes more defensive."],
        unintended: ["Honest incident reports may now feel risky to companies."],
      },
      metrics: { safety: 1, transparency: 1, capacity: 1, investment: 0, smallFirms: 0, trust: 1, coordination: 1 },
      next: "transparency-end-escalate",
    },
    "transparency-end-escalate": {
      id: "transparency-end-escalate",
      kind: "ending",
      title: "Step by step",
      timeLabel: "Three years",
      body: [
        "Your country moved from transparency to testing in stages, each step justified by evidence from the last. Many observers see this as a sensible model.",
        "Others point out that the first real evidence arrived only after a model had already been released.",
      ],
      outcome: {
        longTerm: ["A layered system of disclosure and testing.", "Rules grounded in local evidence."],
        unintended: ["The reporting system that triggered the change is now less candid."],
      },
      metrics: { safety: 1, transparency: 1, capacity: 1, investment: 0, smallFirms: 0, trust: 1, coordination: 1 },
    },
    "transparency-2y-audit": {
      id: "transparency-2y-audit",
      kind: "outcome",
      title: "Auditing the promises",
      timeLabel: "Two years",
      body: [
        "Accounting and consulting firms start offering AI framework audits. The first audit reports find most companies mostly follow their frameworks, with some notable gaps.",
        "One audit reveals that a company changed its framework the week before a launch to remove a test it was failing. The story leads the news for days.",
      ],
      reactions: [
        { stakeholderId: "advocates", stance: "mixed", reaction: "The audits found something real, but cannot stop the launch." },
        { stakeholderId: "parliament", stance: "concerned", reaction: "Calls grow to give the regulator power to act on audit findings." },
      ],
      outcome: {
        immediate: ["A new check on company promises.", "Visible gaps between frameworks and practice."],
        unintended: ["Companies begin writing frameworks that are easier to pass."],
      },
      metrics: { safety: 0, transparency: 2, capacity: 0, investment: 1, smallFirms: 1, trust: 0, coordination: 1 },
      next: "transparency-end-audit",
    },
    "transparency-end-audit": {
      id: "transparency-end-audit",
      kind: "ending",
      title: "Sunlight without a switch",
      timeLabel: "Three years",
      body: [
        "Your country has one of the most transparent AI regimes in the world. Citizens can read how companies test their models and whether they keep their word.",
        "But the government still cannot stop a release. Whether sunlight is a sufficient check depends on how much companies care about their public reputation.",
      ],
      outcome: {
        longTerm: ["High transparency, low burden.", "Accountability through reputation rather than law."],
        unintended: ["Frameworks drift toward the minimum that passes audit."],
      },
      metrics: { safety: 0, transparency: 2, capacity: 0, investment: 1, smallFirms: 1, trust: 0, coordination: 1 },
    },

    /* ----------------------------- C. VOLUNTARY ----------------------------- */
    "voluntary-immediate": {
      id: "voluntary-immediate",
      kind: "outcome",
      title: "Agreements signed",
      timeLabel: "Six months",
      body: [
        "Your evaluation unit triples its budget and signs testing agreements with four AI companies. It begins testing models a few weeks before their release.",
        "Results are shared privately with each company. The public sees only a summary saying tests took place.",
      ],
      reactions: [
        { stakeholderId: "labs", stance: "supportive", reaction: "Praise a collaborative, expert-led approach." },
        { stakeholderId: "advocates", stance: "opposed", reaction: "Call it oversight by invitation only." },
        { stakeholderId: "institute", stance: "supportive", reaction: "Recruit quickly; staff gain hands-on experience with frontier models." },
      ],
      outcome: {
        immediate: ["Rapidly growing expertise in government.", "Little public information."],
        unintended: ["The evaluation unit becomes dependent on goodwill for access."],
      },
      metrics: { safety: 1, transparency: -1, capacity: 1, investment: 1, smallFirms: 1, trust: 0, coordination: 1 },
      sourceIds: ["uk-aisi", "seoul-commitments"],
      next: "voluntary-1y",
    },
    "voluntary-1y": {
      id: "voluntary-1y",
      kind: "decision",
      title: "One company says no",
      timeLabel: "One year",
      body: [
        "A company that had cooperated declines to give your evaluators early access to its newest model, citing a tight launch schedule and security concerns. It releases the model a month later.",
        "Your evaluators test it after release and find capabilities they would have flagged. The company says it found them too and added safeguards.",
      ],
      prompt: "What do you do?",
      choices: [
        {
          id: "backstop",
          label: "Legislate a backstop power",
          summary: "Keep the voluntary system, but pass a law letting the regulator require pre-release access for models above a threshold if a company will not cooperate.",
          argumentsFor: ["Keeps collaboration as the default with a legal fallback.", "Shows that refusing to cooperate has consequences."],
          argumentsAgainst: ["Could sour relationships with all companies, not just the holdout.", "Requires defining thresholds, which is contentious."],
          assumptions: ["A rarely used legal power will change behaviour simply by existing."],
          next: "voluntary-2y-backstop",
        },
        {
          id: "name",
          label: "Stay voluntary, but publish who cooperates",
          summary: "Do not legislate. Instead, publish a regular public list of which companies gave pre-release access and which did not.",
          argumentsFor: ["Uses reputation rather than coercion.", "No new law, so no new burdens on start-ups."],
          argumentsAgainst: ["A company that does not care about the list faces no consequence.", "May push companies to stop cooperating altogether."],
          assumptions: ["Public reputation matters enough to frontier companies."],
          next: "voluntary-2y-name",
        },
      ],
    },
    "voluntary-2y-backstop": {
      id: "voluntary-2y-backstop",
      kind: "outcome",
      title: "A power held in reserve",
      timeLabel: "Two years",
      body: [
        "The backstop law passes. The holdout company resumes cooperation before the power is ever used. Other companies continue as before.",
        "Advocates say a power that is never used cannot be tested. Companies say its existence changed the tone of every negotiation.",
      ],
      reactions: [
        { stakeholderId: "labs", stance: "mixed", reaction: "Cooperate, but negotiate harder over what data they share." },
        { stakeholderId: "parliament", stance: "supportive", reaction: "Both main parties claim credit." },
      ],
      outcome: {
        immediate: ["Restored cooperation.", "A legal fallback in place."],
        unintended: ["Negotiations become more formal and lawyer-heavy."],
      },
      metrics: { safety: 1, transparency: 0, capacity: 2, investment: 0, smallFirms: 1, trust: 1, coordination: 1 },
      next: "voluntary-end-backstop",
    },
    "voluntary-end-backstop": {
      id: "voluntary-end-backstop",
      kind: "ending",
      title: "Cooperation with a backstop",
      timeLabel: "Three years",
      body: [
        "Your regulator has deep expertise and reliable access to models, combining collaboration with a legal fallback.",
        "The public still sees little of what is found. Supporters call it pragmatic; critics say it trades transparency for access.",
      ],
      outcome: {
        longTerm: ["Strong state expertise and reliable access.", "Limited public visibility."],
        unintended: ["Trust depends heavily on the regulator's independence from the companies it works with."],
      },
      metrics: { safety: 1, transparency: 0, capacity: 2, investment: 0, smallFirms: 1, trust: 1, coordination: 1 },
    },
    "voluntary-2y-name": {
      id: "voluntary-2y-name",
      kind: "outcome",
      title: "The cooperation list",
      timeLabel: "Two years",
      body: [
        "The first published list shows three companies cooperating and one not. Media coverage lasts a few days. The holdout's sales are unaffected.",
        "A second company quietly narrows the access it gives your evaluators, while staying on the “cooperating” list.",
      ],
      reactions: [
        { stakeholderId: "advocates", stance: "opposed", reaction: "Argue the list proves voluntary oversight has limits." },
        { stakeholderId: "startups", stance: "supportive", reaction: "Glad to avoid new legal duties." },
        { stakeholderId: "institute", stance: "concerned", reaction: "Report that meaningful access is shrinking." },
      ],
      outcome: {
        immediate: ["More public information about cooperation.", "Little change in company behaviour."],
        unintended: ["Companies learn to cooperate in name while limiting access in practice."],
      },
      metrics: { safety: 0, transparency: 1, capacity: 0, investment: 1, smallFirms: 2, trust: -1, coordination: 0 },
      next: "voluntary-end-name",
    },
    "voluntary-end-name": {
      id: "voluntary-end-name",
      kind: "ending",
      title: "Goodwill governance",
      timeLabel: "Three years",
      body: [
        "Your country's approach remains light-touch and popular with businesses. Testing still happens, but on the companies' terms.",
        "If AI risks turn out to be modest, this will look like wise restraint. If they turn out to be serious, it will look like a missed opportunity. Nobody yet knows which.",
      ],
      outcome: {
        longTerm: ["Low burden and a friendly investment climate.", "Oversight depends on company goodwill."],
        unintended: ["Pressure for a stronger law builds and may arrive suddenly after an incident."],
      },
      metrics: { safety: 0, transparency: 1, capacity: 0, investment: 1, smallFirms: 2, trust: -1, coordination: 0 },
    },
  },
  reflection: [
    "Which did you worry about more: acting too early on uncertain evidence, or acting too late?",
    "How did your country's size and lack of home-grown AI companies shape what was realistic?",
    "Who bore the costs of the path you chose: large companies, start-ups, citizens or the government itself?",
  ],
  discussion: [
    "Is a transparency law like SB 53 a first step toward mandatory testing, or a different philosophy altogether?",
    "Should smaller countries write their own AI testing rules, or align with larger regulators such as the EU?",
    "Can government evaluators ever keep up with the companies they are testing? What would it take?",
  ],
  sources: [
    ...pick(
      "euAiAct",
      "eo14110",
      "aiActionPlan",
      "sb1047Veto",
      "caSb53",
      "seoulCommitments",
      "intlSafetyReport",
      "shevlaneEval",
      "nistRmf",
      "caisiGlm52",
      "caisiGlm53",
    ),
    ukAisi,
  ],
  related: {
    scenarios: ["delay-model-release", "disclose-dangerous-capabilities", "government-control-of-labs", "open-model-dilemma", "glm-open-weight-cyber"],
  },
};
