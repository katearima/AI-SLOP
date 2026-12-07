import type { Scenario, Source } from "@/lib/types";
import { pick } from "../sources";

const bostromInfoHazards: Source = {
  id: "bostrom-info-hazards",
  title: "Information Hazards: A Typology of Potential Harms from Knowledge",
  publisher: "Nick Bostrom, Review of Contemporary Philosophy",
  url: "https://nickbostrom.com/information-hazards.pdf",
  kind: "academic",
  note: "Defines information hazards: risks that arise from spreading true information.",
};

const cisaCvd: Source = {
  id: "cisa-cvd",
  title: "The Coordinated Vulnerability Disclosure (CVD) Program",
  publisher: "U.S. Cybersecurity and Infrastructure Security Agency",
  url: "https://www.cisa.gov/resources-tools/programs/coordinated-vulnerability-disclosure-cvd-program",
  kind: "government",
  note: "Describes how vulnerabilities are reported to vendors and disclosed publicly once fixes are available.",
};

const metrics = [
  { key: "safety", label: "Public safety", higherMeans: "Less chance that disclosed details help someone cause harm" },
  { key: "defence", label: "Defender readiness", higherMeans: "Security teams and maintainers are better prepared" },
  { key: "trust", label: "Public trust", higherMeans: "People believe the company is honest about risks" },
  { key: "oversight", label: "Government awareness", higherMeans: "Governments know more about what frontier models can do" },
  { key: "scrutiny", label: "Independent scrutiny", higherMeans: "Outside researchers can check and build on your findings" },
  { key: "position", label: "Commercial position", higherMeans: "The company's market standing is stronger" },
  { key: "norms", label: "Disclosure norms", higherMeans: "Stronger shared expectations that companies report dangerous capabilities" },
];

export const discloseDangerousCapabilities: Scenario = {
  id: "disclose-dangerous-capabilities",
  title: "What Should We Tell Them?",
  subtitle: "Should AI companies disclose dangerous capabilities?",
  description:
    "Your company's new model turns out to be surprisingly good at finding software vulnerabilities. You decide what to tell the public, governments and the people who maintain the affected software, then follow the consequences over two years.",
  track: "decision",
  category: "ai-company",
  audience: ["all", "high-school", "university", "adult", "researcher"],
  difficulty: "intermediate",
  minutes: 20,
  roleLabel: "Head of safety and policy at an AI company",
  objectives: [
    "Explain the tension between transparency and information hazards.",
    "Describe coordinated vulnerability disclosure and why it is a useful, imperfect analogy for AI.",
    "Identify what current laws and voluntary commitments already ask companies to disclose.",
    "Compare who benefits from full, partial and minimal disclosure.",
  ],
  tags: ["transparency", "dangerous capabilities", "cybersecurity", "information hazards", "disclosure"],
  status: "hypothetical",
  publication: "published",
  version: 1,
  lastReviewed: "2026-12-06",
  cover: "shield",
  chapters: [
    {
      id: "intro",
      title: "The decision in front of you",
      body: [
        "You lead safety and policy at Lumen, an AI company about to launch a new model called Kestrel.",
        "During pre-release testing, Kestrel found several previously unknown security flaws in widely used open-source software. In some tests it went further and produced working code to exploit them.",
        "Your safeguards make the model refuse most such requests. But the capability exists, and you must decide what to say about it, to whom, and when.",
      ],
    },
    {
      id: "two-traditions",
      title: "Two traditions of disclosure",
      status: "research",
      sourceIds: ["bostrom-info-hazards", "cisa-cvd"],
      body: [
        "One tradition stresses caution. Philosopher Nick Bostrom coined the term “information hazard” for risks that come from spreading true information. Describing exactly what a model can do, and how you tested it, could help someone reproduce or exploit it.",
        "Another tradition comes from computer security. Under coordinated vulnerability disclosure, people who find a flaw tell the affected vendor privately, give them time to fix it, and then publish. The goal is to inform defenders without handing attackers a head start.",
        "Neither maps perfectly onto AI. A software flaw can be patched; a model capability often cannot be removed, only hidden behind safeguards. And with many models from many companies, keeping quiet about one does not keep the capability secret.",
      ],
      points: [
        "Full disclosure: publish the capability, how it was measured, and the results.",
        "Coordinated disclosure: tell governments and affected parties first, publish later and with fewer details.",
        "Minimal disclosure: mitigate internally and publish only general statements.",
      ],
    },
    {
      id: "what-is-required",
      title: "What is already required or promised",
      status: "policy",
      sourceIds: ["seoul-commitments", "ca-sb53", "eu-ai-act", "gpt4-report", "shevlane-eval", "caisi-glm-53", "anthropic-rsp"],
      body: [
        "At the 2024 AI Seoul Summit, leading AI companies voluntarily committed to publicly report their models' capabilities, limitations and appropriate uses, and to publish safety frameworks.",
        "Some laws now go further. California's SB 53 requires large frontier developers to publish safety frameworks, report critical safety incidents to the state and protect whistleblowers. The EU AI Act requires providers of the most capable general-purpose models to document their evaluations and report serious incidents to the European AI Office.",
        "Companies already publish some findings. OpenAI's GPT-4 technical report described expert red-teaming and areas of concern found before release. Several companies publish policies describing capability thresholds and what they do when a model crosses one.",
        "Governments disclose too. In 2026, NIST's Center for AI Standards and Innovation published an assessment of the cyber capabilities of an open-weight model, GLM-5.3.",
        "Researchers have argued that results of dangerous-capability evaluations should feed into decisions about release, security and reporting to governments.",
      ],
    },
  ],
  stakeholders: [
    { id: "leadership", name: "Company leadership", role: "Chief executive and board", priorities: ["A successful launch", "Avoiding legal risk", "Reputation"], perspective: "Want to be responsible without alarming customers or helping competitors." },
    { id: "security", name: "Security researchers", role: "Independent and academic", priorities: ["Understanding new threats", "Reproducible evidence"], perspective: "Argue that defenders cannot prepare for what they are not told about." },
    { id: "maintainers", name: "Open-source maintainers", role: "Often volunteers who keep widely used software running", priorities: ["Time to fix flaws", "Not being overwhelmed"], perspective: "Want early warning of flaws in their code, and fear a flood of AI-found bugs they cannot fix." },
    { id: "government", name: "National AI safety institute", role: "Government evaluators", priorities: ["Early warning of dangerous capabilities", "National security"], perspective: "Want to know first, and may prefer some details stay confidential." },
    { id: "public", name: "Journalists and the public", role: "Media and civil society", priorities: ["Honest information", "Holding companies accountable"], perspective: "Suspicious of companies that decide for themselves what the public may know." },
    { id: "rivals", name: "Rival AI companies", role: "Competitors", priorities: ["Market share", "Not being singled out"], perspective: "Uneasy: your disclosure may set expectations they will be judged against." },
    { id: "staff", name: "Your safety team", role: "Employees who ran the evaluations", priorities: ["Integrity", "Being heard"], perspective: "Proud of the findings; worried they will be buried or sensationalised." },
  ],
  metrics,
  startNode: "decide",
  nodes: {
    decide: {
      id: "decide",
      kind: "decision",
      title: "What to disclose",
      timeLabel: "Two weeks before launch",
      body: [
        "Kestrel's launch is set. Your safety team has written a detailed internal report on its vulnerability-finding ability, including the evaluation methods and examples.",
        "The specific flaws Kestrel found have not yet been reported to the projects that contain them. Your jurisdiction's law requires a published safety framework, but leaves the detail of model-specific disclosures to you.",
      ],
      prompt: "What do you disclose, and to whom?",
      choices: [
        {
          id: "full",
          label: "A. Publish the full findings",
          summary: "At launch, publish a detailed report: what Kestrel can do, how you tested it and the results. Report the specific flaws to maintainers a few weeks before launch, and leave them out of the published report.",
          argumentsFor: [
            "Maximum transparency; outside experts can check your claims.",
            "Defenders everywhere learn what models like this can do.",
            "Sets a high bar that others may follow.",
          ],
          argumentsAgainst: [
            "Detailed methods could help people elicit the same capability from other models.",
            "Maintainers get only a few weeks of warning.",
            "Competitors and critics may use it against you.",
          ],
          assumptions: [
            "The benefit to defenders outweighs the benefit to attackers.",
            "Methods are not much use without the model itself.",
          ],
          next: "full-immediate",
        },
        {
          id: "coordinated",
          label: "B. Coordinated disclosure",
          summary: "Tell the national safety institute and the affected maintainers now, delay any public detail until the flaws are fixed, then publish a summary of the capability without the methods.",
          argumentsFor: [
            "Follows a well-established practice from computer security.",
            "Governments and maintainers are warned before anyone else.",
            "Public still learns what the model can do, at a safer time.",
          ],
          argumentsAgainst: [
            "The public and independent researchers learn later and less.",
            "Small volunteer projects may not fix flaws quickly.",
            "Gives governments influence over what the public learns.",
          ],
          assumptions: [
            "A delay before publication meaningfully reduces risk.",
            "Governments will use early warning well.",
          ],
          next: "coordinated-immediate",
        },
        {
          id: "minimal",
          label: "C. Minimal disclosure",
          summary: "Report the flaws to maintainers quietly, launch with safeguards, and publish only a general statement that the model was tested for cyber risks and mitigations were applied.",
          argumentsFor: [
            "Avoids spreading knowledge that could help attackers.",
            "Meets current legal requirements.",
            "Avoids alarming headlines about a capability that is already mitigated.",
          ],
          argumentsAgainst: [
            "Others cannot check whether your mitigations work.",
            "If the capability becomes known later, trust may collapse.",
            "Defenders cannot prepare for what they are not told about.",
          ],
          assumptions: [
            "Your safeguards are strong enough that the details do not matter to outsiders.",
            "The capability will not become public through other means.",
          ],
          next: "minimal-immediate",
        },
      ],
    },

    /* ----------------------------- A. FULL ----------------------------- */
    "full-immediate": {
      id: "full-immediate",
      kind: "outcome",
      title: "The report goes public",
      timeLabel: "Launch week",
      body: [
        "Your report is widely read. Security researchers praise the detail. Headlines read “New AI can hack software”, which is roughly true and missing most of the nuance.",
        "Several maintainers say a few weeks was not enough warning, though they did fix the flaws in time.",
      ],
      reactions: [
        { stakeholderId: "security", stance: "supportive", reaction: "Begin testing other models with your methods." },
        { stakeholderId: "maintainers", stance: "mixed", reaction: "Grateful to be told, frustrated at the short notice." },
        { stakeholderId: "leadership", stance: "concerned", reaction: "Worried by the headlines; some customers ask whether Kestrel is safe to use." },
      ],
      outcome: {
        immediate: ["High transparency.", "Alarmed coverage in the press."],
        unintended: ["Researchers use your methods to find the same capability in other companies' models."],
      },
      metrics: { safety: -1, defence: 2, trust: 1, oversight: 1, scrutiny: 2, position: -1, norms: 2 },
      next: "full-6m",
    },
    "full-6m": {
      id: "full-6m",
      kind: "decision",
      title: "A request to take it down",
      timeLabel: "Six months later",
      body: [
        "Researchers using your published methods show that two other models, including an open-weight model, have similar capabilities. Defenders are better informed. So, possibly, are attackers.",
        "Your government asks you to remove the detailed methods from your report. A coalition of security researchers asks you to go further and release your full evaluation code.",
      ],
      prompt: "What do you do with the detailed methods?",
      choices: [
        {
          id: "open-code",
          label: "Keep them public and release the code",
          summary: "Leave the report as it is and publish your evaluation code so others can test models consistently.",
          argumentsFor: ["Standardised testing helps everyone compare models.", "The methods are already widely copied."],
          argumentsAgainst: ["Makes it even easier to probe models for dangerous capabilities.", "Defies a government request."],
          assumptions: ["The information is already effectively public."],
          next: "full-2y-open",
        },
        {
          id: "vetted",
          label: "Move details to vetted access",
          summary: "Replace the detailed methods with a summary, and give the full methods and code only to vetted researchers and safety institutes.",
          argumentsFor: ["Responds to a legitimate security concern.", "Researchers with a real need can still get access."],
          argumentsAgainst: ["The original version has been copied many times.", "Looks like retreat under pressure; vetting decides who counts as a researcher."],
          assumptions: ["Restricting future access still reduces risk, even after wide copying."],
          next: "full-2y-vetted",
        },
      ],
    },
    "full-2y-open": {
      id: "full-2y-open",
      kind: "outcome",
      title: "A shared yardstick",
      timeLabel: "One year",
      body: [
        "Your evaluation code becomes a common benchmark. Safety institutes, companies and academics use it to compare models' cyber capabilities.",
        "A security firm reports seeing attackers test models with a version of your methods. It is unclear whether this made attacks more effective.",
      ],
      reactions: [
        { stakeholderId: "government", stance: "opposed", reaction: "Express disappointment, then quietly adopt the benchmark themselves." },
        { stakeholderId: "rivals", stance: "mixed", reaction: "Start publishing scores on your benchmark, often selectively." },
      ],
      outcome: {
        immediate: ["Standardised public testing.", "Strained relations with government."],
        unintended: ["Benchmark scores become a marketing contest."],
      },
      metrics: { safety: -1, defence: 2, trust: 1, oversight: 1, scrutiny: 2, position: 0, norms: 2 },
      next: "full-end-open",
    },
    "full-end-open": {
      id: "full-end-open",
      kind: "ending",
      title: "Radical transparency",
      timeLabel: "Two years",
      body: [
        "Your company is known for openness about dangerous capabilities. Much of the field now measures cyber capabilities the way you do.",
        "Whether that made the world safer depends on a question with no settled answer: in cybersecurity, does shared knowledge help defenders more than attackers?",
      ],
      outcome: {
        longTerm: ["Common standards for capability testing.", "Strong outside scrutiny of all developers."],
        unintended: ["Some argue openness accelerated attackers' understanding too."],
      },
      metrics: { safety: -1, defence: 2, trust: 1, oversight: 1, scrutiny: 2, position: 0, norms: 2 },
    },
    "full-2y-vetted": {
      id: "full-2y-vetted",
      kind: "outcome",
      title: "Behind a gate",
      timeLabel: "One year",
      body: [
        "You replace the detailed methods with a summary and set up a vetted-access programme. Safety institutes and university groups join.",
        "Copies of the original report still circulate online. Some researchers outside the programme say they have been shut out.",
      ],
      reactions: [
        { stakeholderId: "government", stance: "supportive", reaction: "Thank you and join the vetted programme." },
        { stakeholderId: "security", stance: "mixed", reaction: "Accept the logic, but criticise how vetting decisions are made." },
      ],
      outcome: {
        immediate: ["Better relations with government.", "Two tiers of researchers."],
        unintended: ["The removed version gained extra attention because it was removed."],
      },
      metrics: { safety: 0, defence: 1, trust: 0, oversight: 2, scrutiny: 1, position: 0, norms: 1 },
      next: "full-end-vetted",
    },
    "full-end-vetted": {
      id: "full-end-vetted",
      kind: "ending",
      title: "Structured access",
      timeLabel: "Two years",
      body: [
        "Your approach, public summaries and vetted access to details, is adopted by several companies. It resembles how some sensitive scientific research is handled.",
        "The arrangement works well for established institutions. Independent researchers and those in smaller countries find it harder to take part.",
      ],
      outcome: {
        longTerm: ["A middle path between openness and secrecy.", "Close cooperation with safety institutes."],
        unintended: ["Who gets vetted becomes a source of inequality and dispute."],
      },
      metrics: { safety: 0, defence: 1, trust: 0, oversight: 2, scrutiny: 1, position: 0, norms: 1 },
    },

    /* ----------------------------- B. COORDINATED ----------------------------- */
    "coordinated-immediate": {
      id: "coordinated-immediate",
      kind: "outcome",
      title: "Quiet warnings",
      timeLabel: "Launch week",
      body: [
        "You brief the national safety institute and report each flaw to its maintainers, with a 90-day window before any public detail. Kestrel launches with a short statement that a fuller report will follow.",
        "Large projects respond within days. Two small volunteer-run projects do not reply at all.",
      ],
      reactions: [
        { stakeholderId: "government", stance: "supportive", reaction: "Value the early warning and ask for regular briefings." },
        { stakeholderId: "maintainers", stance: "supportive", reaction: "Most appreciate the time to fix things properly." },
        { stakeholderId: "public", stance: "concerned", reaction: "Ask what exactly is being held back, and why." },
      ],
      outcome: {
        immediate: ["Defenders warned before the public.", "Public information delayed."],
        unintended: ["Some suspect the delay is about marketing rather than safety."],
      },
      metrics: { safety: 1, defence: 1, trust: 0, oversight: 2, scrutiny: 0, position: 1, norms: 1 },
      sourceIds: ["cisa-cvd"],
      next: "coordinated-3m",
    },
    "coordinated-3m": {
      id: "coordinated-3m",
      kind: "decision",
      title: "The window closes",
      timeLabel: "Three months later",
      body: [
        "Most flaws are fixed. Two are not: the small projects never responded. The safety institute now asks you to keep your capability summary confidential indefinitely, for national-security reasons.",
        "Your safety team argues that you promised a public report. Your lawyers say the government's request is not legally binding.",
      ],
      prompt: "What do you publish?",
      choices: [
        {
          id: "publish-summary",
          label: "Publish the summary as promised",
          summary: "Publish the capability summary, leave out the two unfixed flaws, and offer the small projects direct help to fix them.",
          argumentsFor: ["Keeps your public promise.", "Demonstrates that coordinated disclosure ends in disclosure."],
          argumentsAgainst: ["Goes against the government's wishes.", "Draws attention to the type of software affected while two flaws remain open."],
          assumptions: ["A summary without methods poses little added risk."],
          next: "coordinated-2y-publish",
        },
        {
          id: "confidential",
          label: "Keep it confidential, as asked",
          summary: "Agree to the government's request and share capability findings only with the safety institute from now on.",
          argumentsFor: ["Respects a security judgement made by people with more information.", "Avoids any risk of tipping off attackers."],
          argumentsAgainst: ["Breaks a public promise.", "Makes the government, not the public, the only audience for safety findings."],
          assumptions: ["The government's concern is about security, not politics or industrial advantage."],
          next: "coordinated-2y-confidential",
        },
      ],
    },
    "coordinated-2y-publish": {
      id: "coordinated-2y-publish",
      kind: "outcome",
      title: "Disclosure, delayed but delivered",
      timeLabel: "One year",
      body: [
        "Your summary is published. Coverage is calmer than it might have been, since most flaws were already fixed. Your engineers help the two small projects patch their code.",
        "The safety institute is unhappy but keeps working with you. Other companies begin following a similar sequence.",
      ],
      reactions: [
        { stakeholderId: "maintainers", stance: "supportive", reaction: "Call for AI companies to fund open-source security, not just report bugs." },
        { stakeholderId: "government", stance: "mixed", reaction: "Propose formal guidelines on when AI capability findings may be published." },
      ],
      outcome: {
        immediate: ["Public informed after defenders.", "A workable model for others."],
        unintended: ["AI-found vulnerabilities start to overwhelm some volunteer maintainers."],
      },
      metrics: { safety: 1, defence: 2, trust: 1, oversight: 1, scrutiny: 1, position: 1, norms: 2 },
      next: "coordinated-end-publish",
    },
    "coordinated-end-publish": {
      id: "coordinated-end-publish",
      kind: "ending",
      title: "Responsible disclosure for AI",
      timeLabel: "Two years",
      body: [
        "Coordinated disclosure of AI capabilities is becoming a recognised practice, adapted from computer security.",
        "Its weak point is the same as in software: it depends on someone being able to fix the problem. For flaws in volunteer-run code, and for capabilities that cannot be patched out of a model, that is not always true.",
      ],
      outcome: {
        longTerm: ["A practical norm for sequencing disclosures.", "Better-prepared defenders."],
        unintended: ["Pressure grows on AI companies to fund the maintainers their models create work for."],
      },
      metrics: { safety: 1, defence: 2, trust: 1, oversight: 1, scrutiny: 1, position: 1, norms: 2 },
    },
    "coordinated-2y-confidential": {
      id: "coordinated-2y-confidential",
      kind: "outcome",
      title: "Need to know",
      timeLabel: "One year",
      body: [
        "You stop publishing capability findings and brief only the safety institute. Your next model card says only that “evaluations were conducted with government partners”.",
        "A journalist learns of the original promise and writes about it. Two members of your safety team resign.",
      ],
      reactions: [
        { stakeholderId: "staff", stance: "opposed", reaction: "Feel their work has disappeared from public view." },
        { stakeholderId: "public", stance: "opposed", reaction: "Ask what else companies and governments are agreeing in private." },
        { stakeholderId: "government", stance: "supportive", reaction: "Expand classified briefings with other companies." },
      ],
      outcome: {
        immediate: ["Close government partnership.", "Public promise broken."],
        unintended: ["Safety findings become part of a national-security system the public cannot see into."],
      },
      metrics: { safety: 1, defence: 0, trust: -2, oversight: 2, scrutiny: -1, position: 0, norms: -1 },
      next: "coordinated-end-confidential",
    },
    "coordinated-end-confidential": {
      id: "coordinated-end-confidential",
      kind: "ending",
      title: "Secrets with the state",
      timeLabel: "Two years",
      body: [
        "Information about the most dangerous AI capabilities now flows mainly between companies and security agencies. It resembles how some dual-use research is handled.",
        "Supporters say this is appropriate for genuinely dangerous knowledge. Critics say it removes the public and independent researchers from decisions that affect everyone.",
      ],
      outcome: {
        longTerm: ["Strong government awareness.", "Weak public accountability."],
        unintended: ["Whether a capability is called dangerous now partly depends on who benefits from secrecy."],
      },
      metrics: { safety: 1, defence: 0, trust: -2, oversight: 2, scrutiny: -1, position: 0, norms: -1 },
    },

    /* ----------------------------- C. MINIMAL ----------------------------- */
    "minimal-immediate": {
      id: "minimal-immediate",
      kind: "outcome",
      title: "A quiet launch",
      timeLabel: "Launch week",
      body: [
        "Kestrel launches with a model card stating that it was “evaluated for cybersecurity risks, with appropriate mitigations applied”. You report the flaws to maintainers without mentioning how they were found.",
        "Coverage focuses on Kestrel's coding and writing skills. Your safety team asks when the full report will be shared.",
      ],
      reactions: [
        { stakeholderId: "leadership", stance: "supportive", reaction: "Pleased with a smooth launch." },
        { stakeholderId: "staff", stance: "concerned", reaction: "Feel the internal report has been shelved." },
        { stakeholderId: "maintainers", stance: "supportive", reaction: "Fix the flaws without knowing where the reports came from." },
      ],
      outcome: {
        immediate: ["Smooth launch.", "Little public information."],
        unintended: ["Internal frustration builds in the safety team."],
      },
      metrics: { safety: 1, defence: -1, trust: 0, oversight: -1, scrutiny: -1, position: 2, norms: -1 },
      next: "minimal-4m",
    },
    "minimal-4m": {
      id: "minimal-4m",
      kind: "decision",
      title: "Two pressures at once",
      timeLabel: "Four months later",
      body: [
        "A rival publishes a detailed report showing its own model has similar vulnerability-finding abilities. Journalists ask whether Kestrel can do the same.",
        "Meanwhile, a member of your safety team tells you she plans to brief the regulator about the internal report, using the legal protections for whistleblowers.",
      ],
      prompt: "How do you respond?",
      choices: [
        {
          id: "come-clean",
          label: "Publish a full retrospective report",
          summary: "Publish the internal findings, explain why you held them back, and commit to fuller disclosure from now on.",
          argumentsFor: ["Better to disclose yourself than be exposed.", "Restores trust with your own staff."],
          argumentsAgainst: ["Admits you said less than you knew.", "May invite regulatory scrutiny."],
          assumptions: ["Admitting a mistake builds more trust than defending it."],
          next: "minimal-2y-clean",
        },
        {
          id: "brief-privately",
          label: "Brief the regulator yourself, but keep details private",
          summary: "Proactively share the internal report with the regulator, confirm publicly that Kestrel has similar capabilities, but keep methods and results confidential.",
          argumentsFor: ["Government gets the full picture.", "Avoids publishing details that could help attackers."],
          argumentsAgainst: ["Looks like you acted only because of the whistleblower.", "The public still cannot check your claims."],
          assumptions: ["The regulator, rather than the public, is the right audience for the details."],
          next: "minimal-2y-private",
        },
      ],
    },
    "minimal-2y-clean": {
      id: "minimal-2y-clean",
      kind: "outcome",
      title: "A late confession",
      timeLabel: "One year",
      body: [
        "Your retrospective report gets a mixed reception. Some praise the candour; others ask why it took a rival's report to prompt it.",
        "The safety team member drops her plan to contact the regulator, and later leads the team that writes your disclosure policy.",
      ],
      reactions: [
        { stakeholderId: "public", stance: "mixed", reaction: "Welcome the report, but remain wary." },
        { stakeholderId: "staff", stance: "supportive", reaction: "Morale recovers." },
        { stakeholderId: "leadership", stance: "mixed", reaction: "Accept the reputational cost as the price of moving on." },
      ],
      outcome: {
        immediate: ["Information finally public.", "Lasting questions about the delay."],
        unintended: ["Your case becomes an example in debates about mandatory disclosure."],
      },
      metrics: { safety: 0, defence: 1, trust: 0, oversight: 1, scrutiny: 1, position: 0, norms: 1 },
      next: "minimal-end-clean",
    },
    "minimal-end-clean": {
      id: "minimal-end-clean",
      kind: "ending",
      title: "Learning the hard way",
      timeLabel: "Two years",
      body: [
        "Your company now publishes detailed capability reports with each model. Its disclosure policy is among the more thorough in the industry.",
        "The episode shows how hard secrecy is when several companies have similar models: one company's silence rarely keeps a capability hidden for long.",
      ],
      outcome: {
        longTerm: ["Stronger internal disclosure practices.", "Partly repaired trust."],
        unintended: ["Lawmakers cite the case as a reason to make capability disclosure mandatory."],
      },
      metrics: { safety: 0, defence: 1, trust: 1, oversight: 1, scrutiny: 1, position: 0, norms: 1 },
    },
    "minimal-2y-private": {
      id: "minimal-2y-private",
      kind: "outcome",
      title: "Told to the regulator, not the public",
      timeLabel: "One year",
      body: [
        "The regulator receives your full report and thanks you for it. Publicly, you confirm Kestrel's capability in one sentence.",
        "The safety team member briefs the regulator anyway, adding context about internal debates. The regulator opens a review of your disclosure practices.",
      ],
      reactions: [
        { stakeholderId: "government", stance: "mixed", reaction: "Value the report; question why it came only after outside pressure." },
        { stakeholderId: "security", stance: "opposed", reaction: "Argue that defenders still lack the information they need." },
      ],
      outcome: {
        immediate: ["Government fully informed.", "Public and researchers still largely in the dark."],
        unintended: ["The regulator's review creates more scrutiny than a public report would have."],
      },
      metrics: { safety: 1, defence: 0, trust: -1, oversight: 2, scrutiny: -1, position: 0, norms: 0 },
      next: "minimal-end-private",
    },
    "minimal-end-private": {
      id: "minimal-end-private",
      kind: "ending",
      title: "Disclosure by obligation",
      timeLabel: "Two years",
      body: [
        "Your company discloses what the law requires and briefs the regulator privately on the rest. Most competitors do the same.",
        "Governments are better informed than the public. Whether that is the right balance depends on how much you trust governments, and companies, to act on what they know.",
      ],
      outcome: {
        longTerm: ["Disclosure shaped mainly by legal minimums.", "Regulators hold most of the information."],
        unintended: ["Whistleblowers become a key source of information about AI risks."],
      },
      metrics: { safety: 1, defence: 0, trust: -1, oversight: 2, scrutiny: -1, position: 1, norms: 0 },
    },
  },
  reflection: [
    "When you decided what to disclose, whose interests did you weigh most heavily: defenders, the public, the government or your company?",
    "Did you assume that keeping quiet would keep the capability secret? How realistic was that?",
    "Which of the two traditions, information hazards or coordinated disclosure, felt closer to your own instincts?",
  ],
  discussion: [
    "Should the public have a right to know what dangerous capabilities AI models have, even if the details could be misused?",
    "Is it appropriate for governments to ask companies to keep AI safety findings confidential?",
    "What do AI companies owe the volunteer maintainers whose software their models find flaws in?",
  ],
  sources: [
    ...pick("seoulCommitments", "caSb53", "euAiAct", "gpt4Report", "shevlaneEval", "caisiGlm53", "anthropicRsp"),
    bostromInfoHazards,
    cisaCvd,
  ],
  related: {
    scenarios: ["mandate-safety-evaluations", "delay-model-release", "glm-open-weight-cyber", "hugging-face-incident", "open-model-dilemma"],
  },
};
