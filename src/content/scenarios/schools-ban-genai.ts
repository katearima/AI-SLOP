import type { Scenario, Source } from "@/lib/types";
import { pick } from "../sources";

const weberWulff: Source = {
  id: "weber-wulff-detectors",
  title: "Testing of Detection Tools for AI-Generated Text",
  publisher: "Weber-Wulff et al., International Journal for Educational Integrity (arXiv)",
  url: "https://arxiv.org/abs/2306.15666",
  date: "2023-06",
  kind: "academic",
  note: "Tested 12 publicly available tools and two commercial systems; concluded they were 'neither accurate nor reliable'.",
};

const nycBan: Source = {
  id: "nyc-chatgpt-ban",
  title: "NYC bans access to ChatGPT on school computers, networks",
  publisher: "Chalkbeat New York",
  url: "https://www.chalkbeat.org/newyork/2023/1/3/23537987/nyc-schools-ban-chatgpt-writing-artificial-intelligence/",
  date: "2023-01-03",
  kind: "journalism",
};

const nycReversal: Source = {
  id: "nyc-chatgpt-reversal",
  title: "ChatGPT caught NYC schools off guard. Now, we're determined to embrace its potential.",
  publisher: "David C. Banks, NYC Schools Chancellor, in Chalkbeat New York",
  url: "https://www.chalkbeat.org/newyork/2023/5/18/23727942/chatgpt-nyc-schools-david-banks/",
  date: "2023-05-18",
  kind: "primary",
};

const metrics = [
  { key: "learning", label: "Student learning", higherMeans: "Students build real skills and understanding" },
  { key: "integrity", label: "Assessment integrity", higherMeans: "Grades reflect students' own abilities" },
  { key: "equity", label: "Equity", higherMeans: "Policies affect students fairly, regardless of background or language" },
  { key: "workload", label: "Teacher workload", higherMeans: "Workload is more manageable for teachers" },
  { key: "trust", label: "Community trust", higherMeans: "Students, parents and staff trust the school's approach" },
];

export const schoolsBanGenai: Scenario = {
  id: "schools-ban-genai",
  title: "Should schools ban generative AI?",
  subtitle: "You run a secondary school. Every option has a cost, and your students are already using it.",
  description:
    "As a school principal, choose your school's response to generative AI: ban it, allow it with rules, integrate it fully, or redesign assessment. Then deal with the consequences, from AI detectors that wrongly flag students to vendor contracts, teacher workload and parent concerns.",
  track: "decision",
  category: "education",
  audience: ["all", "high-school", "university", "adult", "educator"],
  difficulty: "intermediate",
  minutes: 20,
  roleLabel: "You, the principal of a secondary school",
  objectives: [
    "Compare four broad school policy responses to generative AI and their trade-offs.",
    "Explain why AI-text detectors are unreliable and can unfairly flag non-native English writers.",
    "Identify what international guidance (UNESCO) recommends, including data privacy and age-appropriate use.",
    "Reason about how assessment design, not only rules, shapes academic integrity.",
  ],
  tags: ["education policy", "AI detectors", "academic integrity", "assessment", "equity"],
  status: "hypothetical",
  publication: "published",
  version: 1,
  lastReviewed: "2026-12-06",
  cover: "education",
  chapters: [
    {
      id: "intro",
      title: "The decision in front of you",
      body: [
        "You are principal of Riverside Secondary, a state school of 1,100 students aged 11 to 18. About a fifth of your students speak English as an additional language.",
        "A survey of your staff shows that most teachers believe students are using AI chatbots for homework. Some teachers have started using them to plan lessons. Parents are asking what the school's policy is. There isn't one yet.",
        "The school board wants your recommendation before next term.",
      ],
    },
    {
      id: "real-responses",
      title: "How others have responded",
      status: "documented",
      sourceIds: ["nyc-chatgpt-ban", "nyc-chatgpt-reversal", "unesco-genai"],
      body: [
        "In January 2023 New York City's public schools blocked ChatGPT on school devices and networks, citing concerns about student learning and the safety and accuracy of content.",
        "By May 2023 the city's schools chancellor wrote that the initial fear had overlooked the technology's potential, and that the system would now work to help educators and students explore it.",
        "In September 2023 UNESCO published global guidance on generative AI in education. It called for protecting users' data privacy, setting an age limit for independent conversations with AI platforms, and a human-centred, age-appropriate approach to how the tools are validated and used in teaching.",
      ],
    },
    {
      id: "detectors",
      title: "Can you detect AI writing?",
      status: "research",
      sourceIds: ["openai-classifier", "liang-detectors", "weber-wulff-detectors"],
      body: [
        "In 2023 OpenAI released its own tool for identifying AI-written text. In its evaluations it correctly flagged only 26% of AI-written text and wrongly labelled human writing as AI-written 9% of the time. OpenAI withdrew it in July 2023, citing its low rate of accuracy.",
        "Stanford researchers found that several widely used AI detectors consistently misclassified writing by non-native English speakers as AI-generated, while native speakers' writing was accurately identified. Simple rewording could also bypass the detectors.",
        "A separate study testing 14 detection tools concluded that they were neither accurate nor reliable.",
      ],
      points: [
        "A false positive means accusing a student of cheating when they didn't.",
        "Detectors may fall hardest on students whose English is simpler or more formulaic.",
        "Students who do misuse AI can often evade detectors with minor edits.",
      ],
    },
  ],
  stakeholders: [
    { id: "students", name: "Students", role: "Learners aged 11–18", priorities: ["Fair treatment", "Useful skills", "Manageable workload"], perspective: "Many already use AI; some for learning, some for shortcuts. Most want clear rules." },
    { id: "teachers", name: "Teachers", role: "Classroom staff", priorities: ["Students actually learning", "Manageable workload", "Trustworthy assessment"], perspective: "Divided: some see AI as a threat to writing, others as a useful tool. Few have had training." },
    { id: "parents", name: "Parents", role: "Families", priorities: ["Children's learning", "Privacy", "Fairness"], perspective: "Split between worries about cheating and worries their children will fall behind." },
    { id: "eal", name: "EAL students and families", role: "Students learning English as an additional language", priorities: ["Not being unfairly suspected", "Language support"], perspective: "Use translation and writing tools daily; worried about being singled out." },
    { id: "board", name: "School board", role: "Governance", priorities: ["Reputation", "Exam results", "Budget"], perspective: "Want a clear, defensible policy that doesn't cost too much." },
    { id: "vendors", name: "Ed-tech vendors", role: "Companies selling AI tools and detectors", priorities: ["Contracts", "Data"], perspective: "Offer both AI tutors and AI detectors, sometimes to the same school." },
  ],
  metrics,
  startNode: "situation",
  nodes: {
    situation: {
      id: "situation",
      kind: "narrative",
      title: "Three essays, one problem",
      timeLabel: "End of summer term",
      body: [
        "An English teacher brings you three essays that read suspiciously alike in structure and style. A science teacher shows you how she used a chatbot to create differentiated worksheets in minutes. A parent emails asking whether her daughter will be taught to use AI \"before every job requires it\".",
        "All three are reasonable. None of them point to the same policy.",
      ],
      next: "policy",
    },
    policy: {
      id: "policy",
      kind: "decision",
      title: "Choose a policy",
      timeLabel: "Board meeting",
      body: [
        "Your budget for anything new is small. Teachers have little spare time. Exams that count toward university entry are a year away for your oldest students.",
      ],
      prompt: "What do you recommend to the board?",
      choices: [
        {
          id: "ban",
          label: "A. Ban generative AI",
          summary: "Block AI chatbots on school devices and networks, and prohibit their use for any schoolwork.",
          argumentsFor: [
            "Protects time for students to build core writing and thinking skills.",
            "Simple, clear message for students and parents.",
            "Avoids data privacy risks from unvetted tools.",
          ],
          argumentsAgainst: [
            "Students can still use AI at home on their own devices.",
            "Enforcement may push the school toward unreliable detectors.",
            "Students may miss out on learning to use AI responsibly.",
          ],
          assumptions: ["A ban can be enforced.", "Not using AI at school protects learning more than guided use would."],
          next: "ban-term",
        },
        {
          id: "rules",
          label: "B. Allow it with clear rules",
          summary: "Permit AI for some tasks (brainstorming, feedback, explanations) with a traffic-light system per assignment and required disclosure.",
          argumentsFor: [
            "Reflects reality: students already use AI.",
            "Teaches honest disclosure.",
            "Teachers can set limits that fit each task.",
          ],
          argumentsAgainst: [
            "Rules are hard to enforce at home.",
            "Students with better access at home gain more.",
            "Teachers need time to design and explain rules for each assignment.",
          ],
          assumptions: ["Most students will follow clear, reasonable rules.", "Teachers can tell when rules are broken without detectors."],
          next: "rules-term",
        },
        {
          id: "integrate",
          label: "C. Integrate AI fully",
          summary: "Adopt a school-wide AI tutoring platform, train all staff, and build AI use into every subject.",
          argumentsFor: [
            "Prepares students for a world where AI is common.",
            "Gives every student the same access, not just those who can afford premium tools.",
            "Could personalise learning and save teachers time.",
          ],
          argumentsAgainst: [
            "Costly, and evidence on learning outcomes is still limited.",
            "Student data privacy depends on the vendor.",
            "Risk of students relying on AI before they build core skills.",
          ],
          assumptions: ["The platform improves learning.", "The vendor protects student data."],
          next: "integrate-term",
        },
        {
          id: "redesign",
          label: "D. Redesign assessment",
          summary: "Shift high-stakes assessment toward in-class work, oral explanations, drafts and projects where the process is visible, so AI policy matters less.",
          argumentsFor: [
            "Addresses the root problem: take-home essays are easy to outsource.",
            "Doesn't rely on detectors or bans.",
            "Often a better measure of real understanding.",
          ],
          argumentsAgainst: [
            "A huge workload for teachers.",
            "External exams and curricula may not change to match.",
            "Some students struggle with oral or timed assessment.",
          ],
          assumptions: ["Teachers can be given time to redesign.", "Visible process is a better measure of learning."],
          next: "redesign-term",
        },
      ],
    },

    /* ----------------------------- A. BAN ----------------------------- */
    "ban-term": {
      id: "ban-term",
      kind: "outcome",
      title: "The ban in practice",
      timeLabel: "First term",
      body: [
        "AI sites are blocked on school devices. Students use their phones instead. Teachers report that homework essays still look suspicious, but they can't prove anything.",
        "A vendor offers the school an AI-detection add-on to your plagiarism software at a discount.",
      ],
      outcome: {
        immediate: ["A clear rule on paper.", "Little change in what students do at home."],
        unintended: ["Teachers feel responsible for enforcing a rule they have no reliable way to check."],
      },
      reactions: [
        { stakeholderId: "teachers", stance: "mixed", reaction: "Some feel supported; others say the ban is unenforceable." },
        { stakeholderId: "parents", stance: "mixed", reaction: "Some relieved; some worry their children are falling behind." },
      ],
      metrics: { learning: 0, integrity: -1, equity: -1, workload: -1, trust: 0 },
      sourceIds: ["nyc-chatgpt-ban"],
      next: "ban-enforce",
    },
    "ban-enforce": {
      id: "ban-enforce",
      kind: "decision",
      title: "How do you enforce it?",
      timeLabel: "First term",
      body: [
        "Teachers want a way to enforce the ban. The detector vendor shows a dashboard with a percentage \"AI likelihood\" score for every essay.",
      ],
      prompt: "What do you do?",
      choices: [
        {
          id: "buy-detector",
          label: "Buy the detector and act on its scores",
          summary: "Run all written work through the detector and refer high scores for investigation.",
          argumentsFor: ["Gives teachers a concrete tool.", "Signals the ban is serious."],
          argumentsAgainst: [
            "Research shows detectors are unreliable and biased against non-native English writers.",
            "OpenAI withdrew its own detector for low accuracy.",
            "A score is not evidence of what a student actually did.",
          ],
          assumptions: ["The detector's scores are accurate enough to act on."],
          next: "ending-false-flag",
        },
        {
          id: "in-class",
          label: "Rely on teacher judgement and in-class writing",
          summary: "Don't use detectors. Move key writing tasks into class time and talk to students when work seems out of character.",
          argumentsFor: ["Avoids false accusations from unreliable tools.", "Teachers know their students' work."],
          argumentsAgainst: ["Uses class time.", "Teacher judgement can be biased too."],
          assumptions: ["Teachers can recognise their students' authentic work."],
          next: "ending-ban-drift",
        },
      ],
    },
    "ending-false-flag": {
      id: "ending-false-flag",
      kind: "ending",
      title: "A false accusation",
      timeLabel: "Second term",
      body: [
        "The detector flags an essay by Amira, a hard-working student who arrived from abroad two years ago, as \"94% likely AI-generated\". She is called to a meeting and denies using AI. She has her handwritten notes and drafts.",
        "After investigation, the school accepts she wrote it herself. Her family files a complaint. Other EAL families start asking whether their children are being treated with suspicion.",
        "Meanwhile, students who did use AI share tips on rewording outputs to get low detector scores.",
      ],
      outcome: {
        immediate: ["A student wrongly accused.", "A formal complaint against the school."],
        longTerm: ["Loss of trust among EAL families.", "The detector is quietly withdrawn."],
        unintended: ["The tool punished honest students more reliably than dishonest ones."],
      },
      reactions: [
        { stakeholderId: "eal", stance: "opposed", reaction: "Feel targeted by a tool that misreads their writing." },
        { stakeholderId: "teachers", stance: "concerned", reaction: "Several say they never trusted the scores." },
        { stakeholderId: "vendors", stance: "mixed", reaction: "Point to small print saying scores should not be the sole basis for decisions." },
      ],
      metrics: { learning: -1, integrity: -1, equity: -2, workload: -1, trust: -2 },
      sourceIds: ["liang-detectors", "openai-classifier", "weber-wulff-detectors"],
      callout: {
        title: "Don't treat detector scores as proof",
        tone: "evidence",
        text: "Research has found AI-text detectors unreliable, and biased against non-native English writers. OpenAI withdrew its own classifier for low accuracy. If a school uses one at all, a score should only prompt a conversation, never a penalty on its own. Drafts, notes and a student's ability to explain their work are far better evidence.",
      },
    },
    "ending-ban-drift": {
      id: "ending-ban-drift",
      kind: "ending",
      title: "A ban in name only",
      timeLabel: "End of the year",
      body: [
        "In-class writing gives teachers a good picture of what students can do. But the ban itself fades: students use AI at home, some teachers quietly use it for planning, and nobody talks about it openly.",
        "Students with tutors or paid tools at home use AI skilfully. Others don't learn how to use it at all. Next year the board asks you to revisit the policy.",
      ],
      outcome: {
        immediate: ["Better evidence of students' real abilities from in-class work."],
        longTerm: ["A gap between policy and practice.", "No shared guidance on responsible AI use."],
        unintended: ["Unequal AI skills, based on what students have at home."],
      },
      reactions: [
        { stakeholderId: "students", stance: "mixed", reaction: "Ignore the ban outside school, but value clear in-class expectations." },
        { stakeholderId: "board", stance: "concerned", reaction: "Want a policy that matches reality." },
      ],
      metrics: { learning: 1, integrity: 1, equity: -1, workload: -1, trust: 0 },
      sourceIds: ["nyc-chatgpt-reversal"],
      callout: {
        title: "What New York City learned",
        tone: "evidence",
        text: "New York City's public schools blocked ChatGPT in January 2023. By May, the chancellor wrote that the initial fear had overlooked the technology's potential, and changed course. A ban can buy time, but most schools eventually need guidance on how AI may be used.",
      },
    },

    /* ----------------------------- B. RULES ----------------------------- */
    "rules-term": {
      id: "rules-term",
      kind: "outcome",
      title: "Traffic lights",
      timeLabel: "First term",
      body: [
        "Each assignment now carries a label: red (no AI), amber (AI for ideas or feedback, with a disclosure note) or green (AI encouraged). Most students follow the rules and write disclosure notes.",
        "Teachers spend extra time explaining the system. Some apply it more strictly than others.",
      ],
      outcome: {
        immediate: ["Open conversation about AI in classrooms.", "Inconsistent application between teachers."],
        unintended: ["Students start asking better questions about when AI helps them learn and when it doesn't."],
      },
      reactions: [
        { stakeholderId: "students", stance: "supportive", reaction: "Appreciate knowing what's allowed." },
        { stakeholderId: "teachers", stance: "mixed", reaction: "Like the flexibility; find the planning time hard." },
      ],
      metrics: { learning: 1, integrity: 0, equity: 0, workload: -1, trust: 1 },
      sourceIds: ["unesco-genai"],
      next: "rules-incident",
    },
    "rules-incident": {
      id: "rules-incident",
      kind: "decision",
      title: "A red-label essay",
      timeLabel: "Second term",
      body: [
        "A history teacher suspects that an essay on a \"red\" (no AI) assignment was written with AI. It's polished in a way the student's other work isn't. She asks whether she can run it through a detector.",
      ],
      prompt: "How should suspected rule-breaking be handled?",
      choices: [
        {
          id: "detector",
          label: "Use an AI detector",
          summary: "Adopt a detector so teachers have an objective check for red-label work.",
          argumentsFor: ["Feels objective and consistent.", "Saves teachers' time."],
          argumentsAgainst: [
            "Detectors are unreliable and biased against non-native English writers.",
            "A score can't show what the student actually did.",
          ],
          assumptions: ["The detector is accurate enough to act on."],
          next: "ending-false-flag",
        },
        {
          id: "conversation",
          label: "Use a conversation-based process",
          summary: "The teacher asks the student to talk through their essay and show drafts or notes. Concerns are handled as a learning conversation first.",
          argumentsFor: [
            "Students who wrote the work can usually explain it.",
            "Avoids false accusations based on a score.",
            "Teaches students why the rule exists.",
          ],
          argumentsAgainst: [
            "Takes teacher time.",
            "Some students are anxious in one-to-one conversations.",
          ],
          assumptions: ["Explaining your work is a fair test of authorship."],
          next: "ending-rules-work",
        },
      ],
    },
    "ending-rules-work": {
      id: "ending-rules-work",
      kind: "ending",
      title: "Rules that teach",
      timeLabel: "End of the year",
      body: [
        "The student admits using AI and rewrites the essay in class. Over the year, the conversation-based process handles a dozen cases. Most end with a rewrite and a better understanding of the rules.",
        "The traffic-light system isn't perfect, and teachers still apply it unevenly. But students talk openly about AI use, and disclosure notes reveal how they use it, which helps teachers adjust their assignments.",
      ],
      outcome: {
        immediate: ["Fair handling of suspected misuse."],
        longTerm: ["A school culture of disclosure rather than hiding.", "Teachers learn which tasks are most affected by AI."],
        unintended: ["The process depends on teacher time that isn't formally allocated."],
      },
      reactions: [
        { stakeholderId: "parents", stance: "supportive", reaction: "Value the balance between preparation and integrity." },
        { stakeholderId: "teachers", stance: "mixed", reaction: "Support the approach; ask for protected time to run it." },
      ],
      metrics: { learning: 1, integrity: 1, equity: 1, workload: -1, trust: 1 },
      callout: {
        title: "Handling suspected AI misuse fairly",
        tone: "info",
        text: "Ask the student to explain their work and show drafts or notes. Treat a first concern as a learning conversation. Make rules clear for each assignment in advance. Avoid relying on AI-detector scores, which research has found unreliable and biased against non-native English writers.",
      },
    },

    /* ----------------------------- C. INTEGRATE ----------------------------- */
    "integrate-term": {
      id: "integrate-term",
      kind: "outcome",
      title: "Going all in",
      timeLabel: "Planning",
      body: [
        "You announce that AI will be part of every subject. Teachers are enthusiastic in some departments and alarmed in others. Two vendors bid for the school-wide platform.",
        "One offers its AI tutor free. Its terms allow it to use student interactions to improve its products. The other charges a fee per student, stores data in your country, and does not use student data for training.",
      ],
      outcome: {
        immediate: ["Momentum and excitement.", "A procurement decision with privacy implications."],
        unintended: ["Teachers who are sceptical feel overruled."],
      },
      reactions: [
        { stakeholderId: "teachers", stance: "mixed", reaction: "Ask for training before they're expected to teach with AI." },
        { stakeholderId: "parents", stance: "concerned", reaction: "Ask what happens to their children's data." },
      ],
      metrics: { learning: 0, integrity: 0, equity: 1, workload: -1, trust: 0 },
      sourceIds: ["unesco-genai"],
      next: "vendor",
    },
    vendor: {
      id: "vendor",
      kind: "decision",
      title: "Choose a platform",
      timeLabel: "Planning",
      body: [
        "Your budget can just about cover the paid platform if you delay new library books for a year.",
      ],
      prompt: "Which do you choose?",
      choices: [
        {
          id: "free",
          label: "The free platform, launched school-wide now",
          summary: "Save the money and roll it out to all students immediately.",
          argumentsFor: ["No cost.", "Every student gets access straight away."],
          argumentsAgainst: [
            "Children's learning data is used to improve a commercial product.",
            "UNESCO's guidance stresses protecting users' data privacy.",
            "Teachers haven't been trained yet.",
          ],
          assumptions: ["The data use is harmless.", "Teachers can learn as they go."],
          next: "ending-data-concern",
        },
        {
          id: "paid-phased",
          label: "The privacy-protective platform, phased in with training",
          summary: "Pay for the platform that doesn't train on student data, train teachers first, and start with two departments.",
          argumentsFor: [
            "Protects student data.",
            "Teachers are prepared before students rely on it.",
            "A pilot shows whether it actually helps learning.",
          ],
          argumentsAgainst: ["Costs money taken from other resources.", "Slower; some students wait a year."],
          assumptions: ["The pilot will produce useful evidence.", "Privacy protections are worth the cost."],
          next: "ending-integrated",
        },
      ],
    },
    "ending-data-concern": {
      id: "ending-data-concern",
      kind: "ending",
      title: "Free, at a price",
      timeLabel: "End of the year",
      body: [
        "Students use the tutor enthusiastically, and some teachers find it helpful. But untrained teachers use it inconsistently, and some students lean on it for answers rather than understanding.",
        "A parent reads the terms of service and posts them in a community group. Questions about how children's data is used dominate the next parents' evening. The board asks you to review the contract.",
      ],
      outcome: {
        immediate: ["Wide access at no cost."],
        longTerm: ["Loss of parental trust.", "A contract that is hard to unwind once students and teachers depend on it."],
        unintended: ["Without training, \"full integration\" meant uneven, sometimes unhelpful use."],
      },
      reactions: [
        { stakeholderId: "parents", stance: "opposed", reaction: "Demand an opt-out for their children." },
        { stakeholderId: "vendors", stance: "supportive", reaction: "Gain a large, engaged user base." },
      ],
      metrics: { learning: 0, integrity: 0, equity: 1, workload: -1, trust: -2 },
      sourceIds: ["unesco-genai"],
      callout: {
        title: "Check before you adopt",
        tone: "info",
        text: "Before adopting an AI tool for students, check what data it collects, where it's stored, whether it's used for training, and how long it's kept. Check age requirements. Train teachers first, and pilot before scaling. UNESCO's guidance calls for protecting users' data privacy.",
      },
    },
    "ending-integrated": {
      id: "ending-integrated",
      kind: "ending",
      title: "Careful integration",
      timeLabel: "End of the year",
      body: [
        "The two pilot departments report mixed but promising results. The tutor helps students practise and get feedback, especially those who can't afford private tutoring. Teachers notice it works best when they design how it's used.",
        "Parents are reassured by the data terms. Next year you'll expand to four departments, using what the pilot taught you.",
      ],
      outcome: {
        immediate: ["Protected student data.", "Evidence from a real pilot."],
        longTerm: ["Gradual, informed expansion.", "Teachers shape how AI is used, not just whether."],
        unintended: ["Students outside the pilot departments ask why they don't have access yet."],
      },
      reactions: [
        { stakeholderId: "teachers", stance: "supportive", reaction: "Value the training and the pilot approach." },
        { stakeholderId: "parents", stance: "supportive", reaction: "Trust the school's handling of data." },
        { stakeholderId: "board", stance: "mixed", reaction: "Approve expansion; worried about long-term costs." },
      ],
      metrics: { learning: 1, integrity: 0, equity: 1, workload: 0, trust: 2 },
      sourceIds: ["unesco-genai"],
    },

    /* ----------------------------- D. REDESIGN ----------------------------- */
    "redesign-term": {
      id: "redesign-term",
      kind: "outcome",
      title: "Rethinking assessment",
      timeLabel: "Planning",
      body: [
        "You ask departments to review how they assess students. Some ideas emerge quickly: more writing in class, short oral explanations of projects, graded drafts, and portfolios that show progress.",
        "Teachers agree with the principle but ask a hard question: when will they find the time?",
      ],
      outcome: {
        immediate: ["A shared focus on what assessment is for."],
        unintended: ["Some teachers worry this is a way of making them responsible for a problem caused by technology companies."],
      },
      reactions: [
        { stakeholderId: "teachers", stance: "mixed", reaction: "Support the idea; worried about workload." },
        { stakeholderId: "students", stance: "concerned", reaction: "Some anxious about oral assessments." },
      ],
      metrics: { learning: 1, integrity: 1, equity: 0, workload: -1, trust: 0 },
      next: "redesign-pace",
    },
    "redesign-pace": {
      id: "redesign-pace",
      kind: "decision",
      title: "How fast?",
      timeLabel: "Planning",
      body: [
        "The board wants visible change by next term. Your teachers' union representative warns that staff are already stretched.",
      ],
      prompt: "How do you implement the redesign?",
      choices: [
        {
          id: "phased",
          label: "Phase it in with protected time",
          summary: "Start with the year groups most affected, give teachers paid planning days, and share what works between departments.",
          argumentsFor: ["Sustainable for teachers.", "Allows learning from early attempts."],
          argumentsAgainst: ["Slower.", "Costs money for planning time."],
          assumptions: ["Gradual change will stick."],
          next: "ending-redesign",
        },
        {
          id: "all-now",
          label: "Require every course to switch next term",
          summary: "Mandate redesigned assessment across all subjects and year groups immediately.",
          argumentsFor: ["Fast, consistent change.", "Shows the board decisive action."],
          argumentsAgainst: [
            "Overloads teachers.",
            "Rushed redesign may produce worse assessments.",
            "Students face many unfamiliar formats at once.",
          ],
          assumptions: ["Teachers can redesign everything quickly without extra time."],
          next: "ending-burnout",
        },
      ],
    },
    "ending-redesign": {
      id: "ending-redesign",
      kind: "ending",
      title: "Assessment that shows thinking",
      timeLabel: "End of the year",
      body: [
        "In the first two year groups, teachers report a clearer picture of what students actually understand. Students explain their projects aloud and submit drafts. AI use becomes something to discuss, not something to hide.",
        "The approach doesn't solve everything. External exams still set much of what students must do, and some students need adjustments for oral tasks. But your AI policy now rests on assessment design, not detection.",
      ],
      outcome: {
        immediate: ["Better evidence of real learning in redesigned courses."],
        longTerm: ["A sustainable, gradual shift.", "Less need for policing AI use."],
        unintended: ["Some parents worry the changes reduce written practice; you add more in-class writing to address it."],
      },
      reactions: [
        { stakeholderId: "teachers", stance: "supportive", reaction: "Feel ownership of the changes." },
        { stakeholderId: "eal", stance: "supportive", reaction: "Relieved that no one is scoring their writing with a detector." },
      ],
      metrics: { learning: 2, integrity: 2, equity: 1, workload: 0, trust: 1 },
      callout: {
        title: "Designing AI-resilient assessment",
        tone: "info",
        text: "Assess the process, not only the product: drafts, notes, in-class work and short conversations about the work. Make accommodations for students who find oral or timed tasks difficult. Give teachers time to redesign, and share what works between departments.",
      },
    },
    "ending-burnout": {
      id: "ending-burnout",
      kind: "ending",
      title: "Too much, too fast",
      timeLabel: "End of the year",
      body: [
        "Every course switches at once. Some redesigned assessments are excellent; others are rushed and confusing. Students face oral presentations in five subjects in the same week.",
        "Two experienced teachers resign, citing workload. The board sees change, but staff morale is at its lowest in years.",
      ],
      outcome: {
        immediate: ["Rapid, visible change."],
        longTerm: ["Staff exhaustion and turnover.", "Uneven assessment quality."],
        unintended: ["A good idea becomes associated with overwork, making future reforms harder."],
      },
      reactions: [
        { stakeholderId: "teachers", stance: "opposed", reaction: "Feel the reform was imposed without support." },
        { stakeholderId: "students", stance: "concerned", reaction: "Stressed by unfamiliar formats piling up." },
        { stakeholderId: "board", stance: "mixed", reaction: "Pleased with speed; worried about resignations." },
      ],
      metrics: { learning: 0, integrity: 1, equity: -1, workload: -2, trust: -1 },
      callout: {
        title: "Change needs capacity",
        tone: "info",
        text: "Assessment redesign can reduce reliance on AI detection and policing, but it depends on teacher time and training. Plan for both from the start, and phase changes in so students don't face many unfamiliar formats at once.",
      },
    },
  },
  reflection: [
    "Which assumption mattered most in your choice of policy? What evidence would change your mind?",
    "Who bore the costs of your policy, and who benefited?",
    "Why might relying on AI detectors be unfair even if they are \"usually right\"?",
  ],
  discussion: [
    "Is it the school's job to teach students how to use AI, or to protect time for learning without it?",
    "Should AI detectors ever be used in schools? If so, under what conditions?",
    "If take-home essays can be outsourced to AI, what should replace them, and what would be lost?",
  ],
  sources: [weberWulff, nycBan, nycReversal, ...pick("unescoGenAi", "liangDetectors", "openaiClassifier")],
  related: { scenarios: ["fake-academic-references", "ai-hiring-system"] },
};
