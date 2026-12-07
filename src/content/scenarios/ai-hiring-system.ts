import type { Scenario } from "@/lib/types";
import { pick } from "../sources";

const metrics = [
  { key: "fairness", label: "Fairness", higherMeans: "Candidates are judged on job-relevant factors, with less risk of discrimination" },
  { key: "efficiency", label: "Efficiency", higherMeans: "Hiring is faster and less costly" },
  { key: "trust", label: "Trust", higherMeans: "Applicants and staff trust the process" },
  { key: "legal", label: "Legal exposure", higherMeans: "Lower risk of lawsuits and regulatory action" },
];

export const aiHiringSystem: Scenario = {
  id: "ai-hiring-system",
  title: "The AI hiring system",
  subtitle: "First you're rejected by an algorithm. Then you're asked to buy one.",
  description:
    "Play two roles. As a job applicant, you're rejected within minutes by an automated screening system and must decide what to do. Two years later, as an HR manager, you must decide whether to adopt, audit or reject an AI screening tool for your own company.",
  track: "life",
  category: "employment",
  audience: ["all", "high-school", "university", "adult"],
  difficulty: "intermediate",
  minutes: 16,
  roleLabel: "You, a job applicant, and later an HR manager",
  objectives: [
    "Explain how AI screening tools can reproduce bias from historical hiring data.",
    "Describe real cases: Amazon's scrapped recruiting tool and the EEOC's settlement with iTutorGroup.",
    "Identify safeguards such as bias audits, notice to candidates, human review and ongoing monitoring, including New York City's Local Law 144.",
    "Weigh efficiency against fairness and accountability from both the applicant's and the employer's side.",
  ],
  tags: ["hiring", "algorithmic bias", "discrimination", "audits", "employment law"],
  status: "hypothetical",
  publication: "published",
  version: 1,
  lastReviewed: "2026-12-06",
  cover: "hiring",
  chapters: [
    {
      id: "intro",
      title: "Two sides of the same system",
      body: [
        "Many employers now use software to sort, rank or filter job applicants before a person looks at them. Some tools scan CVs for keywords. Others score online tests or questionnaires.",
        "In this scenario you'll experience automated screening first as a candidate, then as the person deciding whether to use it.",
        "The people and companies are fictional. The cases and laws described in the background are real.",
      ],
    },
    {
      id: "bias-cases",
      title: "When hiring algorithms discriminated",
      status: "documented",
      sourceIds: ["amazon-hiring", "eeoc-itutor"],
      body: [
        "In 2018 Reuters reported that Amazon had scrapped an experimental AI recruiting tool. It had been trained on ten years of past applications, mostly from men, and learned to penalise CVs that included the word \"women's\". Amazon said the tool was never used by its recruiters to evaluate candidates.",
        "In 2023 iTutorGroup agreed to pay $365,000 to settle a lawsuit by the U.S. Equal Employment Opportunity Commission. According to the EEOC, the company's application software automatically rejected female applicants aged 55 or older and male applicants aged 60 or older, turning away more than 200 qualified applicants.",
        "The two cases show different failures: one system learned bias from historical data; the other had a discriminatory rule built in.",
      ],
      points: [
        "Training on past hiring decisions can teach a system past biases.",
        "Seemingly neutral factors (gaps in employment, certain postcodes, word choices) can stand in for protected characteristics.",
        "Automated rejection can affect hundreds of people before anyone notices.",
      ],
    },
    {
      id: "rules",
      title: "The rules taking shape",
      status: "policy",
      sourceIds: ["nyc-aedt", "eu-ai-act"],
      body: [
        "New York City's Local Law 144, enforced from July 2023, prohibits employers from using an automated employment decision tool unless it has had a bias audit within the past year, a summary of the results is public, and candidates have been given notice.",
        "The EU AI Act classifies AI systems used for recruitment and selection, such as filtering applications and evaluating candidates, as high-risk. That brings requirements including risk management, data governance, human oversight and record-keeping.",
        "Rules differ widely between countries and cities. In many places no specific law covers hiring algorithms, though general anti-discrimination law still applies.",
      ],
    },
  ],
  stakeholders: [
    { id: "applicant", name: "Applicants", role: "Job seekers", priorities: ["A fair chance", "Knowing why they were rejected"], perspective: "Want to be judged by a person who understands their circumstances." },
    { id: "hr-team", name: "Your HR team", role: "Recruiters", priorities: ["Handling thousands of applications", "Hiring quickly"], perspective: "Overwhelmed by volume and keen for help." },
    { id: "vendor", name: "SiftWell", role: "AI hiring vendor", priorities: ["Making the sale", "Protecting proprietary methods"], perspective: "Promises speed and \"objective\" ranking; reluctant to share how the model works." },
    { id: "legal", name: "Company lawyers", role: "Legal and compliance", priorities: ["Avoiding discrimination claims", "Regulatory compliance"], perspective: "Point out that the employer, not only the vendor, can be held responsible." },
    { id: "ceo", name: "Your CEO", role: "Leadership", priorities: ["Cost savings", "Reputation"], perspective: "Wants faster hiring but not a headline about discrimination." },
  ],
  metrics,
  startNode: "apply",
  nodes: {
    /* ----------------------------- PART 1: APPLICANT ----------------------------- */
    apply: {
      id: "apply",
      kind: "narrative",
      title: "Part 1: Rejected in 40 minutes",
      timeLabel: "Part 1 — Tuesday, 1:12 am",
      body: [
        "You're applying for a customer-service coordinator job. You have four years of relevant experience, and an 18-month gap when you cared for a family member.",
        "You submit your CV and an online questionnaire at 12:30 am. At 1:12 am an email arrives: \"After careful consideration, we have decided not to move forward with your application.\"",
        "No person could have read your application in 40 minutes in the middle of the night.",
      ],
      next: "applicant-choice",
    },
    "applicant-choice": {
      id: "applicant-choice",
      kind: "decision",
      title: "What do you do?",
      timeLabel: "Part 1 — the next morning",
      body: [
        "You suspect an automated system filtered you out, maybe because of the gap in your CV. You have no way of knowing for sure.",
      ],
      prompt: "How do you respond?",
      choices: [
        {
          id: "ask",
          label: "Ask the company how the decision was made",
          summary: "Email HR to ask whether an automated tool was used, what it assessed, and whether a person can review your application.",
          argumentsFor: [
            "You might get a human review.",
            "In some places, such as New York City, employers using these tools must give notice and publish bias audit results.",
            "Companies learn that candidates notice.",
          ],
          argumentsAgainst: [
            "Many employers won't respond, and in many places they aren't required to.",
            "It takes time you could spend on other applications.",
          ],
          assumptions: ["The company will answer honestly.", "Asking won't count against you."],
          next: "asked",
        },
        {
          id: "game",
          label: "Rewrite your CV to beat the filter",
          summary: "Copy keywords from the job ad, remove the dates that show your career gap, and apply elsewhere.",
          argumentsFor: [
            "May get you past automated filters to a human.",
            "Practical, and many career advisers suggest matching job-ad language.",
          ],
          argumentsAgainst: [
            "Hiding dates can look evasive to a human reader.",
            "Adapting yourself to an opaque system doesn't fix the system.",
          ],
          assumptions: ["You can guess what the filter rewards."],
          next: "gamed",
        },
        {
          id: "move-on",
          label: "Let it go and apply elsewhere",
          summary: "It might not have been the algorithm, and there are other jobs.",
          argumentsFor: ["Saves energy for opportunities that may go better.", "You can't prove anything."],
          argumentsAgainst: [
            "If the tool is unfair, it will keep rejecting people like you.",
            "You may face similar systems everywhere.",
          ],
          assumptions: ["Other employers screen differently."],
          next: "moved-on",
        },
      ],
    },
    asked: {
      id: "asked",
      kind: "outcome",
      title: "A reply, eventually",
      timeLabel: "Part 1 — three weeks later",
      body: [
        "After a follow-up email, HR replies: they use a third-party screening tool, and applications below a certain score aren't reviewed by a person. They offer to have a recruiter look at yours.",
        "The recruiter invites you to interview. You don't get the job, but you reach the final two.",
      ],
      outcome: {
        immediate: ["A human review, and an interview you would otherwise have missed."],
        unintended: ["You realise most rejected applicants never ask, so they never get a second look."],
      },
      reactions: [{ stakeholderId: "hr-team", stance: "mixed", reaction: "Surprised that a filtered-out candidate was so strong." }],
      metrics: { fairness: 1, efficiency: -1, trust: 1, legal: 0 },
      next: "two-years",
    },
    gamed: {
      id: "gamed",
      kind: "outcome",
      title: "Through the filter",
      timeLabel: "Part 1 — two months later",
      body: [
        "With your rewritten CV, you start getting interviews. In one, a manager asks about the missing dates, and you explain the caring role. She nods: \"I wish you'd just put that on.\"",
        "You get a job. You still don't know which version of your CV the algorithms liked, or why.",
      ],
      outcome: {
        immediate: ["You get past automated filters and land a job."],
        unintended: ["You learned to write for machines, not people. The tools themselves didn't change."],
      },
      metrics: { fairness: 0, efficiency: 0, trust: -1, legal: 0 },
      next: "two-years",
    },
    "moved-on": {
      id: "moved-on",
      kind: "outcome",
      title: "Another application, another silence",
      timeLabel: "Part 1 — three months later",
      body: [
        "You apply for 40 more jobs. Some reject you within minutes; others never reply. Eventually a small company where a manager reads every application hires you.",
        "You'll never know how many rejections came from people and how many from software.",
      ],
      outcome: {
        immediate: ["A job, after a long and discouraging search."],
        unintended: ["Opaque rejection made it impossible to learn what to improve."],
      },
      metrics: { fairness: -1, efficiency: 0, trust: -1, legal: 0 },
      next: "two-years",
    },

    /* ----------------------------- PART 2: HR MANAGER ----------------------------- */
    "two-years": {
      id: "two-years",
      kind: "narrative",
      title: "Part 2: The other side of the desk",
      timeLabel: "Part 2 — two years later",
      body: [
        "You're now HR manager at a regional healthcare company that receives about 30,000 applications a year. Your team is exhausted and good candidates wait weeks for replies.",
        "A vendor, SiftWell, pitches an AI screening tool. It ranks applicants by \"predicted job success\", trained on your company's last ten years of hiring and performance data. They promise to cut screening time by 70%.",
        "You remember the 1:12 am email.",
      ],
      reactions: [
        { stakeholderId: "hr-team", stance: "supportive", reaction: "Desperate for help with volume." },
        { stakeholderId: "legal", stance: "concerned", reaction: "Ask what the tool was trained on, and who is liable if it discriminates." },
      ],
      next: "adopt",
    },
    adopt: {
      id: "adopt",
      kind: "decision",
      title: "Do you buy it?",
      timeLabel: "Part 2 — the vendor meeting",
      body: [
        "SiftWell's slides say the tool is \"objective\" and \"bias-free\". When you ask for audit results by sex, race and age, the sales lead says the model is proprietary but \"fully compliant\".",
      ],
      prompt: "What do you recommend to your CEO?",
      choices: [
        {
          id: "adopt-fast",
          label: "Adopt it as offered",
          summary: "Roll the tool out across all hiring to relieve your team quickly, trusting the vendor's compliance claims.",
          argumentsFor: [
            "Immediate relief for an overwhelmed team.",
            "Faster replies for applicants.",
            "Human recruiters have biases too.",
          ],
          argumentsAgainst: [
            "Trained on your own past hiring, it may reproduce past biases, as Amazon's tool did.",
            "No independent evidence of fairness.",
            "Your company can be held responsible for a discriminatory tool, even one built by a vendor.",
          ],
          assumptions: ["The vendor's claims are accurate.", "Past hiring decisions were fair enough to learn from."],
          next: "adopted",
        },
        {
          id: "audit-first",
          label: "Pilot it with an independent audit and human review",
          summary: "Require an independent bias audit, run a pilot where people still review all applicants, and compare results before deciding.",
          argumentsFor: [
            "Tests the vendor's claims with evidence.",
            "An independent bias audit is what laws like NYC's Local Law 144 require before use.",
            "Humans stay accountable during the pilot.",
          ],
          argumentsAgainst: [
            "Slower and more expensive.",
            "The vendor may resist sharing data.",
            "Audits only measure what they test for.",
          ],
          assumptions: ["An audit can detect meaningful bias.", "The vendor will cooperate."],
          next: "pilot",
        },
        {
          id: "no-tool",
          label: "Don't use AI screening",
          summary: "Decline, and instead hire two more recruiters and simplify the application process.",
          argumentsFor: [
            "Avoids the risk of automated discrimination at scale.",
            "Every applicant is read by a person.",
          ],
          argumentsAgainst: [
            "Costly, and still slow.",
            "Human screeners are inconsistent and biased too.",
            "Candidates still wait weeks.",
          ],
          assumptions: ["Human review is fairer than the tool would be."],
          next: "ending-manual",
        },
      ],
    },
    adopted: {
      id: "adopted",
      kind: "outcome",
      title: "Faster, and then a complaint",
      timeLabel: "Part 2 — eight months later",
      body: [
        "Screening time falls dramatically. Your team is relieved. Then a rejected applicant files a discrimination complaint, and a journalist asks for comment.",
        "Your own data shows the tool advanced applicants over 50 at a much lower rate than younger applicants with similar experience. Nobody had checked.",
      ],
      outcome: {
        immediate: ["Big efficiency gains.", "Evidence of possible age discrimination."],
        unintended: ["The tool learned from a decade of decisions that had favoured younger hires."],
      },
      reactions: [
        { stakeholderId: "legal", stance: "concerned", reaction: "Warn that the iTutorGroup case involved age discrimination too." },
        { stakeholderId: "vendor", stance: "opposed", reaction: "Insist the model doesn't use age as an input." },
      ],
      metrics: { fairness: -2, efficiency: 2, trust: -1, legal: -2 },
      sourceIds: ["eeoc-itutor", "amazon-hiring"],
      next: "complaint",
    },
    complaint: {
      id: "complaint",
      kind: "decision",
      title: "The complaint",
      timeLabel: "Part 2 — eight months later",
      body: [
        "The vendor is right that age isn't an input. But graduation years, years of experience and gaps can act as stand-ins. The disparity is real either way.",
      ],
      prompt: "What do you do?",
      choices: [
        {
          id: "defend",
          label: "Defend the tool",
          summary: "Rely on the vendor's statement that age isn't used, and contest the complaint.",
          argumentsFor: ["Avoids admitting fault.", "The vendor says the model is compliant."],
          argumentsAgainst: [
            "Outcomes matter, not just inputs: a disparity can be discriminatory even if age isn't a variable.",
            "Keeps an unfair system running while you argue.",
          ],
          assumptions: ["Not using age directly means the tool can't discriminate by age."],
          next: "ending-defend",
        },
        {
          id: "suspend",
          label: "Suspend it and commission an audit",
          summary: "Pause automated rejections, have humans re-review recent rejections, and commission an independent audit.",
          argumentsFor: ["Stops further harm.", "Shows good faith to applicants and regulators.", "Gives you real evidence."],
          argumentsAgainst: ["Admits a problem publicly.", "Your team loses its time savings for now."],
          assumptions: ["Acting quickly matters more than avoiding embarrassment."],
          next: "ending-suspend",
        },
      ],
    },
    "ending-defend": {
      id: "ending-defend",
      kind: "ending",
      title: "Defending the indefensible",
      timeLabel: "Part 2 — two years later",
      body: [
        "The complaint becomes a regulatory investigation. Discovery shows your company accepted the vendor's word and never obtained independent audit results. The case settles, with payments to rejected applicants and a requirement for independent monitoring.",
        "Your CEO asks why nobody tested the tool before rolling it out. You remember asking for audit results in the first meeting, and accepting \"fully compliant\" as an answer.",
      ],
      outcome: {
        immediate: ["Settlement costs and monitoring obligations."],
        longTerm: ["Reputational damage with applicants and staff.", "The tool is withdrawn anyway."],
        unintended: ["The time saved was a fraction of the time and money lost."],
      },
      reactions: [
        { stakeholderId: "ceo", stance: "opposed", reaction: "Orders a review of every automated system the company uses." },
        { stakeholderId: "applicant", stance: "opposed", reaction: "Rejected applicants feel vindicated but receive little more than a payment." },
      ],
      metrics: { fairness: -2, efficiency: 0, trust: -2, legal: -2 },
      sourceIds: ["eeoc-itutor"],
      callout: {
        title: "Inputs aren't the whole story",
        tone: "evidence",
        text: "Removing a protected characteristic like age or sex from a model doesn't guarantee fairness, because other data can act as a proxy. That's why bias audits look at outcomes: who is advanced and who is rejected.",
      },
    },
    "ending-suspend": {
      id: "ending-suspend",
      kind: "ending",
      title: "Course correction",
      timeLabel: "Part 2 — one year later",
      body: [
        "Humans re-review six months of rejections and invite 140 people to interview. The audit confirms the age disparity and finds a smaller one by disability status.",
        "You relaunch with a different setup: the tool only sorts applications into a priority order, a person reviews everyone, and the audit is repeated every year. The complaint is resolved without litigation.",
      ],
      outcome: {
        immediate: ["Harm stopped and partly remedied.", "Efficiency gains reduced but not lost."],
        longTerm: ["A monitored, human-led process.", "Your company becomes cautious about every automated tool."],
        unintended: ["Some recruiters now trust their own judgement less, and others trust it too much."],
      },
      reactions: [
        { stakeholderId: "legal", stance: "supportive", reaction: "Prompt action greatly reduced the company's exposure." },
        { stakeholderId: "hr-team", stance: "mixed", reaction: "More work than before the tool, but less than before AI at all." },
      ],
      metrics: { fairness: 1, efficiency: 1, trust: 0, legal: 0 },
      callout: {
        title: "If you are an applicant",
        tone: "info",
        text: "You can ask an employer whether automated tools were used in your application and request human review. In some places, such as New York City, employers must give notice and publish bias audit summaries. If you believe you were discriminated against, contact your national or local equality or employment-rights body.",
      },
    },
    pilot: {
      id: "pilot",
      kind: "outcome",
      title: "The audit results",
      timeLabel: "Part 2 — six months later",
      body: [
        "After weeks of negotiation, SiftWell agrees to an independent audit. During the pilot, recruiters review every applicant as usual, and the tool's rankings are compared with their decisions.",
        "The audit finds the tool selected women at a noticeably lower rate than men for technical roles, and penalised long employment gaps, which disproportionately affected carers.",
      ],
      outcome: {
        immediate: ["Evidence of bias found before any applicant was harmed.", "A slower, costlier start."],
        unintended: ["The audit also revealed inconsistencies among your human recruiters."],
      },
      reactions: [
        { stakeholderId: "vendor", stance: "mixed", reaction: "Offers to retrain the model without the gap feature." },
        { stakeholderId: "legal", stance: "supportive", reaction: "Relieved this came out in a pilot, not a lawsuit." },
      ],
      metrics: { fairness: 1, efficiency: -1, trust: 1, legal: 1 },
      sourceIds: ["nyc-aedt", "amazon-hiring"],
      next: "finding",
    },
    finding: {
      id: "finding",
      kind: "decision",
      title: "Fix it or drop it?",
      timeLabel: "Part 2 — six months later",
      body: [
        "The vendor says a retrained model will fix the problems. Your team still needs help with volume.",
      ],
      prompt: "What do you decide?",
      choices: [
        {
          id: "fix",
          label: "Retrain, re-audit, and keep humans in charge",
          summary: "Adopt a retrained version only after a second audit, publish a summary, tell applicants, and let the tool prioritise but never auto-reject.",
          argumentsFor: [
            "Keeps efficiency gains with safeguards.",
            "Transparency builds applicant trust.",
            "Ongoing audits catch new problems.",
          ],
          argumentsAgainst: [
            "Retraining may hide bias rather than remove it.",
            "Ongoing audits cost money every year.",
          ],
          assumptions: ["Bias can be reduced enough to be acceptable.", "Annual audits will catch drift."],
          next: "ending-careful",
        },
        {
          id: "drop",
          label: "Drop the tool",
          summary: "The evidence of bias is enough. Invest in better human processes instead.",
          argumentsFor: ["Avoids any risk from this tool.", "Takes the audit findings seriously."],
          argumentsAgainst: [
            "Loses potential efficiency.",
            "Your human process had inconsistencies too.",
          ],
          assumptions: ["Human processes can be improved enough on their own."],
          next: "ending-manual",
        },
      ],
    },
    "ending-careful": {
      id: "ending-careful",
      kind: "ending",
      title: "Assisted, audited, accountable",
      timeLabel: "Part 2 — two years later",
      body: [
        "The retrained tool passes a second audit with much smaller disparities. It now ranks applications so recruiters see likely matches first, but every applicant is reviewed by a person.",
        "Applicants are told an automated tool is used and can ask for more information. Screening is 40% faster, not 70%. Annual audits continue, and one catches a new problem after a job description changes.",
      ],
      outcome: {
        immediate: ["Moderate efficiency gains with safeguards."],
        longTerm: ["A process that is monitored, explainable to applicants and correctable.", "Continuing audit costs."],
        unintended: ["Recruiters may still lean too heavily on the ranking; monitoring human use matters too."],
      },
      reactions: [
        { stakeholderId: "legal", stance: "supportive", reaction: "A defensible, documented process." },
        { stakeholderId: "applicant", stance: "mixed", reaction: "Appreciate the transparency; still wish more feedback were given." },
      ],
      metrics: { fairness: 1, efficiency: 1, trust: 1, legal: 1 },
      sourceIds: ["nyc-aedt", "eu-ai-act"],
      callout: {
        title: "Questions to ask before adopting a hiring tool",
        tone: "info",
        text: "What was it trained on? Has it had an independent bias audit, and can we see the results? Does it make or only support decisions? Can candidates be told and request human review? Who monitors it over time, and what happens when a problem is found?",
      },
    },
    "ending-manual": {
      id: "ending-manual",
      kind: "ending",
      title: "People, not software",
      timeLabel: "Part 2 — two years later",
      body: [
        "You invest in more recruiters, shorter applications and structured interviews with standard questions and scoring. Every applicant is read by a person.",
        "Hiring is still slower than competitors'. Candidates sometimes wait three weeks. But you have a training programme for recruiters and track outcomes by group, which reveals some human biases you then work on.",
      ],
      outcome: {
        immediate: ["No risk of automated discrimination at scale.", "Higher costs."],
        longTerm: ["Fairness depends on training and monitoring people instead."],
        unintended: ["Some strong candidates accept faster offers elsewhere."],
      },
      reactions: [
        { stakeholderId: "hr-team", stance: "mixed", reaction: "Value the extra staff; still feel stretched." },
        { stakeholderId: "ceo", stance: "concerned", reaction: "Questions the cost compared with competitors." },
      ],
      metrics: { fairness: 1, efficiency: -1, trust: 1, legal: 1 },
      callout: {
        title: "Humans need checks too",
        tone: "info",
        text: "Avoiding AI doesn't automatically make hiring fair. Structured interviews, consistent scoring criteria, diverse panels and tracking outcomes by group help reduce bias, whether decisions are made by people, software or both.",
      },
    },
  },
  reflection: [
    "How did experiencing rejection as an applicant affect your choices as an HR manager?",
    "Why can a tool discriminate by age or sex even when those characteristics aren't inputs?",
    "Which safeguard do you think matters most: audits, transparency to applicants, or human review? Why?",
  ],
  discussion: [
    "Should applicants have a legal right to know when AI was used to reject them, and to ask for human review?",
    "If a vendor's tool discriminates, who should be responsible: the vendor, the employer, or both?",
    "Is a biased algorithm worse than a biased human recruiter? Consider scale, consistency and the ability to audit.",
  ],
  sources: pick("amazonHiring", "eeocItutor", "nycAedt", "euAiAct"),
  related: { scenarios: ["private-data-training", "schools-ban-genai"] },
};
