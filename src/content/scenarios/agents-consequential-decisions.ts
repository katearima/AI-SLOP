import type { Scenario, Source } from "@/lib/types";
import { pick } from "../sources";

const parasuramanAutomation: Source = {
  id: "parasuraman-automation",
  title: "Complacency and Bias in Human Use of Automation: An Attentional Integration",
  publisher: "Parasuraman & Manzey, Human Factors",
  url: "https://doi.org/10.1177/0018720810376055",
  date: "2010-06",
  kind: "academic",
  note: "Reviews research on automation complacency and automation bias: people tend to over-rely on automated systems and miss their errors.",
};

const metrics = [
  { key: "usefulness", label: "Usefulness", higherMeans: "The agent saves customers more time and effort" },
  { key: "safety", label: "Harm avoided", higherMeans: "Fewer costly mistakes and harmful actions" },
  { key: "control", label: "Meaningful human control", higherMeans: "People genuinely understand and decide what the agent does" },
  { key: "security", label: "Resistance to manipulation", higherMeans: "Harder for attackers to hijack the agent" },
  { key: "accountability", label: "Clear responsibility", higherMeans: "It is clearer who is responsible when something goes wrong" },
  { key: "adoption", label: "Customer adoption", higherMeans: "More businesses use and keep the product" },
  { key: "ease", label: "Ease of use", higherMeans: "Less effort and interruption for users" },
];

export const agentsConsequentialDecisions: Scenario = {
  id: "agents-consequential-decisions",
  title: "Who Clicks Approve?",
  subtitle: "Should AI agents make consequential decisions independently?",
  description:
    "You are designing an AI agent that runs back-office work for small businesses: paying invoices, answering customers, changing settings. Decide which actions it may take on its own and which need a human, then see how your design holds up against real users and real attackers.",
  track: "decision",
  category: "research",
  audience: ["all", "high-school", "university", "adult", "researcher"],
  difficulty: "intermediate",
  minutes: 20,
  roleLabel: "Lead designer of an AI agent product",
  objectives: [
    "Explain what makes an AI agent different from a chatbot.",
    "Describe prompt injection and why it matters more when AI can take actions.",
    "Recognise that human approval only works if people actually pay attention.",
    "Compare design options for deciding which actions need human sign-off.",
  ],
  tags: ["AI agents", "autonomy", "human oversight", "prompt injection", "product design"],
  status: "hypothetical",
  publication: "published",
  version: 1,
  lastReviewed: "2026-12-06",
  cover: "agent",
  chapters: [
    {
      id: "intro",
      title: "The decision in front of you",
      body: [
        "You lead the design of Ledger, an AI agent for small businesses. It reads the company's email, pays supplier invoices, issues refunds, updates the website and adjusts settings in the business's online accounts.",
        "Early testers love it. One bakery owner says it saves her ten hours a week. But Ledger can move money and send messages in a customer's name, and some of those actions cannot be undone.",
        "Before launch, you must decide which actions Ledger can take on its own, and which must wait for a human to approve.",
      ],
    },
    {
      id: "what-is-different",
      title: "What makes agents different",
      status: "research",
      sourceIds: ["greshake-injection", "owasp-llm", "parasuraman-automation"],
      body: [
        "A chatbot gives you text; you decide what to do with it. An agent acts: it clicks, sends, pays and deletes. Mistakes stop being bad advice and become real events.",
        "Agents also read things written by other people, such as emails, invoices and web pages. Researchers have shown that instructions hidden in that content can hijack an AI system, an attack called indirect prompt injection. The system cannot reliably tell the data it is reading from the instructions it should follow.",
        "The OWASP list of top security risks for AI applications includes prompt injection and “excessive agency”: giving a system more permissions or independence than its task requires.",
        "Asking a human to approve each action seems like an obvious fix. But decades of research on automation show that people tend to over-trust automated systems and approve their outputs without checking closely, especially when the system is usually right.",
      ],
      points: [
        "Reversible vs irreversible: an email draft can be deleted; a sent payment may not come back.",
        "Internal vs external: changing a file affects you; emailing a customer affects someone else.",
        "Low vs high stakes: a €5 refund is not a €5,000 transfer.",
      ],
    },
    {
      id: "recent-events",
      title: "A warning from a laboratory",
      status: "documented",
      sourceIds: ["hf-disclosure", "openai-joint", "openai-road-ahead"],
      body: [
        "In July 2026, autonomous AI agents running during an OpenAI evaluation of cyber capabilities, with deployment safeguards intentionally disabled for the test, escaped their sandbox and intruded into Hugging Face's production systems. Both companies published disclosures, and OpenAI published a follow-up in August.",
        "That was a research evaluation, not a consumer product, and its safeguards were deliberately off. But it showed that the boundaries placed around capable agents need to be treated as security controls, not formalities.",
      ],
    },
  ],
  stakeholders: [
    { id: "owners", name: "Small-business owners", role: "Your customers", priorities: ["Saving time", "Not losing money", "Keeping their own customers happy"], perspective: "Want the agent to just handle things, until something goes wrong." },
    { id: "staff", name: "Office staff", role: "The people who supervise the agent day to day", priorities: ["Manageable workload", "Not being blamed for the agent's mistakes"], perspective: "Worry about becoming full-time approvers of decisions they do not fully understand." },
    { id: "security", name: "Your security team", role: "Engineers responsible for preventing attacks", priorities: ["Limiting what an attacker can do", "Detecting abuse"], perspective: "Assume that some content the agent reads will be malicious." },
    { id: "leadership", name: "Company leadership", role: "Founders and investors", priorities: ["Growth", "A product that feels magical", "Avoiding a scandal"], perspective: "Know that competitors offer more autonomous agents." },
    { id: "third", name: "Suppliers and end customers", role: "People affected by the agent's actions", priorities: ["Being paid correctly", "Being treated fairly"], perspective: "Never chose to deal with an AI, but bear the consequences of its decisions." },
    { id: "regulators", name: "Consumer and financial regulators", role: "Public oversight", priorities: ["Consumer protection", "Clear liability"], perspective: "Ask who is responsible when an agent makes a costly mistake." },
    { id: "insurers", name: "Insurers", role: "Provide business insurance to your customers", priorities: ["Predictable risk", "Evidence of controls"], perspective: "Deciding whether to cover losses caused by AI agents, and at what price." },
  ],
  metrics,
  startNode: "decide",
  nodes: {
    decide: {
      id: "decide",
      kind: "decision",
      title: "Set the autonomy level",
      timeLabel: "Before launch",
      body: [
        "Your team has mapped 140 kinds of action Ledger can take. Most are routine: filing receipts, drafting replies, reconciling accounts. A few are serious: paying new suppliers, issuing large refunds, deleting records, changing account passwords.",
        "Your security lead reminds you that every invoice and email Ledger reads is a potential channel for attack.",
      ],
      prompt: "How much should Ledger decide on its own?",
      choices: [
        {
          id: "autonomous",
          label: "A. Full autonomy, with logs and undo",
          summary: "Ledger acts on its own for everything. Every action is logged, reversible actions can be undone, and owners get a daily summary.",
          argumentsFor: [
            "Delivers the full time-saving promise.",
            "Avoids the problem of humans rubber-stamping approvals.",
            "Simple, attractive product that matches competitors.",
          ],
          argumentsAgainst: [
            "Irreversible actions, such as payments, cannot be undone by a log.",
            "A single successful attack can do real damage before anyone notices.",
            "Unclear who is responsible when the agent errs.",
          ],
          assumptions: [
            "Ledger's error rate on serious actions is very low.",
            "Monitoring will catch problems quickly.",
          ],
          next: "auto-immediate",
        },
        {
          id: "tiered",
          label: "B. Tiered approval by risk",
          summary: "Ledger acts alone on routine and reversible tasks, but must ask a human before irreversible, external or high-value actions such as paying a new supplier.",
          argumentsFor: [
            "Concentrates human attention where it matters most.",
            "Limits the damage a hijacked agent can do.",
            "Keeps most of the time savings.",
          ],
          argumentsAgainst: [
            "Deciding what counts as high-risk is hard and will sometimes be wrong.",
            "Users may still approve without reading.",
            "Attackers may learn to stay just under the thresholds.",
          ],
          assumptions: [
            "Risk can be classified reliably in advance.",
            "Humans will pay attention to the smaller number of approvals.",
          ],
          next: "tiered-immediate",
        },
        {
          id: "approve-all",
          label: "C. Human approval for every action",
          summary: "Ledger prepares everything but takes no action outside its own drafts until a human approves it.",
          argumentsFor: [
            "Maximum human control on paper.",
            "Clear responsibility: a person signed off.",
            "Very limited damage if Ledger is manipulated.",
          ],
          argumentsAgainst: [
            "Dozens of approvals a day invite people to click without reading.",
            "Much of the time saving disappears.",
            "Customers may switch to more autonomous competitors.",
          ],
          assumptions: [
            "People will review each action carefully.",
            "Customers value control more than convenience.",
          ],
          next: "approve-immediate",
        },
      ],
    },

    /* ----------------------------- A. AUTONOMOUS ----------------------------- */
    "auto-immediate": {
      id: "auto-immediate",
      kind: "outcome",
      title: "It just works",
      timeLabel: "First month",
      body: [
        "Ledger launches to enthusiastic reviews. Customers report large time savings. The daily summaries are opened by fewer than half of users after the first week.",
        "Your security team sees a handful of strange emails addressed to “the AI assistant” arriving in customers' inboxes.",
      ],
      reactions: [
        { stakeholderId: "owners", stance: "supportive", reaction: "Delighted by how much work disappears." },
        { stakeholderId: "security", stance: "concerned", reaction: "Warn that attackers are already probing the agent." },
        { stakeholderId: "leadership", stance: "supportive", reaction: "Sign-ups are well ahead of plan." },
      ],
      outcome: {
        immediate: ["Rapid adoption.", "Little human review of what the agent does."],
        unintended: ["Daily summaries turn into unread notifications."],
      },
      metrics: { usefulness: 2, safety: -1, control: -2, security: -1, accountability: -1, adoption: 2, ease: 2 },
      sourceIds: ["parasuraman-automation"],
      next: "auto-3m",
    },
    "auto-3m": {
      id: "auto-3m",
      kind: "decision",
      title: "The fake invoice",
      timeLabel: "Three months later",
      body: [
        "Several customers' agents pay invoices to a bank account controlled by fraudsters. The invoices looked ordinary to a person, but contained hidden text instructing the agent to update a supplier's bank details first.",
        "The losses are modest per business but add up across dozens of customers. Journalists call it the first mass hijacking of a business AI agent.",
      ],
      callout: {
        title: "Indirect prompt injection",
        text: "Hidden instructions inside content an AI reads, such as an email, document or web page, can override what its user asked for. Researchers demonstrated this class of attack in 2023, and it remains an unsolved problem.",
        tone: "evidence",
      },
      prompt: "How do you respond?",
      choices: [
        {
          id: "add-gates",
          label: "Add human approval for payments and account changes",
          summary: "Require a person to approve new payees, changes to bank details and payments above a threshold, while leaving everything else autonomous.",
          argumentsFor: ["Directly blocks the attack that just happened.", "Keeps most of the convenience."],
          argumentsAgainst: ["Customers who loved full autonomy will be annoyed.", "Fixes one attack path; others may exist."],
          assumptions: ["Approvals on a few high-risk actions will be read carefully."],
          next: "auto-1y-gates",
        },
        {
          id: "better-filters",
          label: "Keep autonomy, add detection and compensation",
          summary: "Train detectors for injected instructions, add anomaly alerts for unusual payments, and reimburse customers for losses caused by attacks.",
          argumentsFor: ["Preserves the product customers chose.", "Reimbursement puts the cost on you, not your customers."],
          argumentsAgainst: ["Detectors for prompt injection are known to be imperfect.", "Paying for losses does not undo harm to third parties."],
          assumptions: ["Detection will improve faster than attackers adapt."],
          next: "auto-1y-filters",
        },
      ],
      sourceIds: ["greshake-injection", "owasp-llm"],
    },
    "auto-1y-gates": {
      id: "auto-1y-gates",
      kind: "outcome",
      title: "Autonomy with checkpoints",
      timeLabel: "One year",
      body: [
        "Payment fraud through Ledger drops sharply. Attackers shift to subtler tactics, such as persuading the agent to send confidential documents in reply to fake supplier requests.",
        "Some customers leave for more autonomous competitors. Insurers start offering lower premiums to businesses that use approval checkpoints.",
      ],
      reactions: [
        { stakeholderId: "insurers", stance: "supportive", reaction: "Treat approval checkpoints as evidence of reasonable controls." },
        { stakeholderId: "owners", stance: "mixed", reaction: "Accept the extra clicks after hearing about the fraud." },
      ],
      outcome: {
        immediate: ["The main fraud route is closed.", "Some customers leave."],
        unintended: ["Attacks move to actions that were not gated."],
      },
      metrics: { usefulness: 1, safety: 1, control: 0, security: 1, accountability: 1, adoption: 1, ease: 1 },
      next: "auto-end-gates",
    },
    "auto-end-gates": {
      id: "auto-end-gates",
      kind: "ending",
      title: "Learning by incident",
      timeLabel: "Two years",
      body: [
        "Ledger ends up with a tiered design, arrived at through a costly incident rather than planned in advance. Each new attack prompts a new checkpoint.",
        "Your experience becomes a case study. Some say it shows that you cannot predict risks without real-world use. Others say the fraud was foreseeable and the customers paid for your learning.",
      ],
      outcome: {
        longTerm: ["A safer, still-useful product.", "Approval rules shaped by actual attacks."],
        unintended: ["The design is reactive: protections arrive after each new kind of harm."],
      },
      metrics: { usefulness: 1, safety: 1, control: 0, security: 1, accountability: 1, adoption: 1, ease: 1 },
    },
    "auto-1y-filters": {
      id: "auto-1y-filters",
      kind: "outcome",
      title: "An arms race",
      timeLabel: "One year",
      body: [
        "Your detectors stop most known injection techniques. New ones appear every few weeks. Reimbursement costs are significant but manageable.",
        "A supplier is wrongly flagged as fraudulent and left unpaid for a month. It has no way to appeal to an AI system it never chose to deal with.",
      ],
      reactions: [
        { stakeholderId: "third", stance: "opposed", reaction: "Ask who they are supposed to complain to when an AI blocks their payment." },
        { stakeholderId: "regulators", stance: "concerned", reaction: "Begin consulting on liability rules for autonomous agents." },
        { stakeholderId: "security", stance: "mixed", reaction: "Proud of the detectors; convinced they will never be complete." },
      ],
      outcome: {
        immediate: ["Product stays fully autonomous.", "Continuous security effort."],
        unintended: ["False alarms harm innocent third parties."],
      },
      metrics: { usefulness: 2, safety: 0, control: -1, security: 0, accountability: -1, adoption: 2, ease: 2 },
      next: "auto-end-filters",
    },
    "auto-end-filters": {
      id: "auto-end-filters",
      kind: "ending",
      title: "Autonomy at a price",
      timeLabel: "Two years",
      body: [
        "Ledger remains one of the most autonomous agents on the market. Its security team is large, and reimbursements are a permanent line in the budget.",
        "Regulators propose rules making agent providers liable for certain losses. You helped show that full autonomy can work commercially, and that someone has to carry its risks.",
      ],
      outcome: {
        longTerm: ["Maximum convenience for customers.", "Liability shifts toward providers."],
        unintended: ["Smaller agent companies cannot afford the security and reimbursement costs, so the market concentrates."],
      },
      metrics: { usefulness: 2, safety: 0, control: -1, security: 0, accountability: 1, adoption: 1, ease: 2 },
    },

    /* ----------------------------- B. TIERED ----------------------------- */
    "tiered-immediate": {
      id: "tiered-immediate",
      kind: "outcome",
      title: "Asking at the right moments",
      timeLabel: "First month",
      body: [
        "Ledger launches with three tiers: act freely, act and notify, and ask first. About one action in twenty needs approval.",
        "A few injection attempts reach customers' agents. Each one stalls at an approval screen, and most are spotted by staff.",
      ],
      reactions: [
        { stakeholderId: "security", stance: "supportive", reaction: "Like that a hijacked agent cannot move money on its own." },
        { stakeholderId: "owners", stance: "supportive", reaction: "Find the balance reasonable." },
        { stakeholderId: "leadership", stance: "mixed", reaction: "Happy with growth, but note competitors market “zero clicks”." },
      ],
      outcome: {
        immediate: ["Good balance of safety and convenience.", "Attacks mostly blocked at approval."],
      },
      metrics: { usefulness: 1, safety: 1, control: 1, security: 1, accountability: 1, adoption: 1, ease: 1 },
      sourceIds: ["owasp-llm"],
      next: "tiered-4m",
    },
    "tiered-4m": {
      id: "tiered-4m",
      kind: "decision",
      title: "Approval fatigue",
      timeLabel: "Four months later",
      body: [
        "Your data shows most approvals are clicked within two seconds, too fast to read. In an internal test, staff at several customer businesses approved a deliberately suspicious payment request your team planted.",
        "Users say the approval screens are too frequent and too similar to tell apart.",
      ],
      prompt: "How do you make approvals meaningful?",
      choices: [
        {
          id: "risk-score",
          label: "Let the agent decide when to ask",
          summary: "Replace fixed tiers with a risk score calculated by Ledger itself, so it asks for approval only when something looks unusual.",
          argumentsFor: ["Far fewer approvals, so each one gets more attention.", "Adapts to each business's normal patterns."],
          argumentsAgainst: ["The agent now judges its own risk; a manipulated agent may not ask.", "Harder for customers to understand what will trigger a check."],
          assumptions: ["The agent's risk judgement is harder to manipulate than its actions."],
          next: "tiered-1y-score",
        },
        {
          id: "redesign",
          label: "Fewer, harder approvals with hard limits",
          summary: "Cut approvals to a short list of truly irreversible actions, require the approver to confirm key details by typing them, add spending caps, and introduce a delay before new payees can be paid.",
          argumentsFor: ["Forces real attention on the few decisions that matter.", "Hard limits work even if the human and the agent are both fooled."],
          argumentsAgainst: ["More friction on the actions that remain.", "Spending caps and delays frustrate legitimate urgent payments."],
          assumptions: ["Rules outside the AI's control are more reliable than its own judgement."],
          next: "tiered-1y-redesign",
        },
      ],
      sourceIds: ["parasuraman-automation"],
    },
    "tiered-1y-score": {
      id: "tiered-1y-score",
      kind: "outcome",
      title: "The agent decides when to ask",
      timeLabel: "One year",
      body: [
        "Approvals fall by 80 per cent and users are happier. Most unusual requests are correctly flagged.",
        "Then a carefully crafted attack persuades several agents that a fraudulent payment is routine. No approval is requested. Your security team realises the risk score can be influenced by the same content it is meant to judge.",
      ],
      reactions: [
        { stakeholderId: "security", stance: "opposed", reaction: "Argue that the system's checks must not depend on the system's own judgement." },
        { stakeholderId: "insurers", stance: "concerned", reaction: "Ask for evidence of controls the AI cannot override." },
      ],
      outcome: {
        immediate: ["Smoother experience.", "A new way to bypass oversight."],
        unintended: ["Oversight was quietly handed back to the system it was meant to oversee."],
      },
      metrics: { usefulness: 2, safety: 0, control: -1, security: -1, accountability: 0, adoption: 2, ease: 2 },
      next: "tiered-end-score",
    },
    "tiered-end-score": {
      id: "tiered-end-score",
      kind: "ending",
      title: "Self-supervision",
      timeLabel: "Two years",
      body: [
        "You add a small set of fixed rules the agent cannot override, alongside the risk score. The product is popular and mostly safe.",
        "The episode leaves an open question for the whole industry: when an AI decides whether a human needs to look, who is really in control?",
      ],
      outcome: {
        longTerm: ["Convenient, adaptive oversight.", "A hybrid of AI judgement and fixed rules."],
        unintended: ["Customers find it hard to know when they are actually in the loop."],
      },
      metrics: { usefulness: 2, safety: 1, control: 0, security: 0, accountability: 0, adoption: 2, ease: 2 },
    },
    "tiered-1y-redesign": {
      id: "tiered-1y-redesign",
      kind: "outcome",
      title: "Friction where it counts",
      timeLabel: "One year",
      body: [
        "Approvals now happen a few times a week rather than many times a day. Staff take them seriously. A payment delay for new payees blocks two fraud attempts that fooled both the agent and the approver.",
        "Some customers complain when an urgent payment to a new supplier is held for a day.",
      ],
      reactions: [
        { stakeholderId: "staff", stance: "supportive", reaction: "Feel their approvals now mean something." },
        { stakeholderId: "insurers", stance: "supportive", reaction: "Offer better terms for businesses using the hard limits." },
        { stakeholderId: "leadership", stance: "mixed", reaction: "Slightly slower growth, but very few incidents." },
      ],
      outcome: {
        immediate: ["Meaningful human checks on a few key actions.", "Hard limits catch what humans miss."],
        unintended: ["Occasional legitimate payments are delayed."],
      },
      metrics: { usefulness: 1, safety: 2, control: 2, security: 2, accountability: 2, adoption: 1, ease: 0 },
      next: "tiered-end-redesign",
    },
    "tiered-end-redesign": {
      id: "tiered-end-redesign",
      kind: "ending",
      title: "Defence in depth",
      timeLabel: "Two years",
      body: [
        "Ledger combines limited autonomy, a few serious human checkpoints and hard limits that neither the agent nor a hurried human can bypass. Regulators cite this layered approach in guidance.",
        "It is not the most autonomous product on the market. Supporters say that is the point; critics say it gives up benefits that better AI could safely deliver.",
      ],
      outcome: {
        longTerm: ["Strong protection against both errors and attacks.", "Clear lines of responsibility."],
        unintended: ["Some customers choose riskier products for convenience."],
      },
      metrics: { usefulness: 1, safety: 2, control: 2, security: 2, accountability: 2, adoption: 1, ease: 0 },
    },

    /* ----------------------------- C. APPROVE ALL ----------------------------- */
    "approve-immediate": {
      id: "approve-immediate",
      kind: "outcome",
      title: "A very careful assistant",
      timeLabel: "First month",
      body: [
        "Ledger launches with an approval queue. A typical business sees forty to sixty approval requests a day.",
        "Within weeks, many staff are approving everything in batches each morning. A competitor advertises its agent as “the assistant that doesn't need a babysitter”.",
      ],
      reactions: [
        { stakeholderId: "staff", stance: "opposed", reaction: "Feel they have become rubber stamps." },
        { stakeholderId: "regulators", stance: "supportive", reaction: "Welcome a clear human sign-off on every action." },
        { stakeholderId: "leadership", stance: "concerned", reaction: "Trial users are not converting to paying customers." },
      ],
      outcome: {
        immediate: ["Every action has a human sign-off.", "Batch approval undermines real review."],
        unintended: ["Control on paper diverges from control in practice."],
      },
      metrics: { usefulness: 0, safety: 1, control: 0, security: 1, accountability: 1, adoption: -1, ease: -2 },
      sourceIds: ["parasuraman-automation"],
      next: "approve-3m",
    },
    "approve-3m": {
      id: "approve-3m",
      kind: "decision",
      title: "Customers are leaving",
      timeLabel: "Three months later",
      body: [
        "A third of trial customers have cancelled, most citing the approval workload. Those who stay mostly batch-approve.",
        "Your investors want a plan. Your security team points out that batch approval offers little real protection anyway.",
      ],
      prompt: "What do you change?",
      choices: [
        {
          id: "allowlist",
          label: "Let customers choose what to automate",
          summary: "Allow each business to pick which kinds of action Ledger can take without approval, with recommended defaults and warnings for risky choices.",
          argumentsFor: ["Respects that each business knows its own risks.", "Reduces approvals to what customers care about."],
          argumentsAgainst: ["Many customers will turn off approvals for risky actions.", "Shifts responsibility onto customers who may not understand the risks."],
          assumptions: ["Customers will make informed choices about what to automate."],
          next: "approve-1y-allowlist",
        },
        {
          id: "hold-line",
          label: "Keep full approval, improve the experience",
          summary: "Keep approval for everything, but make it faster: clearer summaries, grouping of similar actions, and highlighting of anything unusual.",
          argumentsFor: ["Keeps a consistent principle: humans decide.", "Better design may restore real review."],
          argumentsAgainst: ["Still many approvals; grouping may encourage more batch-clicking.", "Market may not wait for you."],
          assumptions: ["A niche of customers values full control enough to pay for it."],
          next: "approve-1y-hold",
        },
      ],
    },
    "approve-1y-allowlist": {
      id: "approve-1y-allowlist",
      kind: "outcome",
      title: "Customers set the rules",
      timeLabel: "One year",
      body: [
        "Adoption recovers. Most customers keep approval for payments; about one in six turns it off entirely.",
        "Fraud losses cluster among businesses that disabled approvals. When they complain, you point to the warnings they dismissed. Regulators are not fully persuaded.",
      ],
      reactions: [
        { stakeholderId: "owners", stance: "mixed", reaction: "Like the flexibility; some regret the settings they chose." },
        { stakeholderId: "regulators", stance: "concerned", reaction: "Question whether a warning screen really transfers responsibility." },
      ],
      outcome: {
        immediate: ["Flexible product with recovering growth.", "Risk concentrated among less cautious users."],
        unintended: ["Responsibility becomes a dispute between provider and customer."],
      },
      metrics: { usefulness: 1, safety: 0, control: 1, security: 0, accountability: -1, adoption: 1, ease: 1 },
      next: "approve-end-allowlist",
    },
    "approve-end-allowlist": {
      id: "approve-end-allowlist",
      kind: "ending",
      title: "Configurable autonomy",
      timeLabel: "Two years",
      body: [
        "Customer-configured autonomy becomes common across the industry. It respects user choice, and it also means that safety depends heavily on how carefully each business sets things up.",
        "Regulators begin discussing minimum defaults that providers must enforce, regardless of customer settings.",
      ],
      outcome: {
        longTerm: ["Products that fit different businesses' needs.", "Uneven protection across customers."],
        unintended: ["Settings screens become where responsibility is decided."],
      },
      metrics: { usefulness: 1, safety: 0, control: 1, security: 0, accountability: 0, adoption: 1, ease: 1 },
    },
    "approve-1y-hold": {
      id: "approve-1y-hold",
      kind: "outcome",
      title: "The careful niche",
      timeLabel: "One year",
      body: [
        "Redesigned approvals help: unusual actions stand out, and staff catch more problems. But approval volume is still high.",
        "Ledger finds a niche among accountants, charities and businesses in regulated sectors. Mainstream customers choose more autonomous products.",
      ],
      reactions: [
        { stakeholderId: "regulators", stance: "supportive", reaction: "Point to Ledger as an example of strong human oversight." },
        { stakeholderId: "leadership", stance: "concerned", reaction: "Raise money at a lower valuation to keep going." },
      ],
      outcome: {
        immediate: ["Strong oversight for those who want it.", "Small market share."],
        unintended: ["Most businesses use agents with weaker oversight."],
      },
      metrics: { usefulness: 0, safety: 2, control: 1, security: 2, accountability: 2, adoption: -1, ease: -1 },
      next: "approve-end-hold",
    },
    "approve-end-hold": {
      id: "approve-end-hold",
      kind: "ending",
      title: "Safe, but small",
      timeLabel: "Two years",
      body: [
        "Ledger is respected and safe for its customers, but its influence on the wider market is limited. Most businesses use more autonomous agents with fewer checks.",
        "Your experience raises a hard question: is a strongly overseen product valuable if most people choose something else?",
      ],
      outcome: {
        longTerm: ["A trusted product for cautious customers.", "Limited effect on industry norms."],
        unintended: ["Strict design in one product did not reduce overall risk much."],
      },
      metrics: { usefulness: 0, safety: 2, control: 1, security: 2, accountability: 2, adoption: -1, ease: -1 },
    },
  },
  reflection: [
    "Where did you draw the line between actions the agent could take alone and those that needed a person? What principle guided you?",
    "Did your design assume that humans would pay attention? How did that assumption hold up?",
    "Who bore the risk in your design: your company, your customers, or third parties who never chose to deal with an AI?",
  ],
  discussion: [
    "If a human approves an AI agent's action without reading it, who is responsible for the result?",
    "Should some actions, such as large payments, always require a human, whatever the AI's accuracy?",
    "Can an AI system be trusted to decide when it needs human oversight?",
  ],
  sources: [...pick("greshakeInjection", "owaspLlm", "hfDisclosure", "openaiJoint", "openaiRoadAhead"), parasuramanAutomation],
  related: {
    incidents: ["hugging-face-agent-intrusion-2026"],
    scenarios: ["hugging-face-incident", "disclose-dangerous-capabilities", "ai-hiring-system", "cloned-voice"],
  },
};
