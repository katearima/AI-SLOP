import type { Scenario, Source } from "@/lib/types";
import { pick } from "../sources";

/* Sources defined inline for this scenario (verified 2026-12-06). */
const genesisMission: Source = {
  id: "genesis-mission",
  title: "Executive Order 14363: Launching the Genesis Mission",
  publisher: "The White House",
  url: "https://www.whitehouse.gov/presidential-actions/2025/11/launching-the-genesis-mission/",
  date: "2025-11-24",
  kind: "government",
  note: "Directs the Department of Energy to build an integrated AI platform for scientific discovery using federal datasets and national laboratories.",
};
const intelStake: Source = {
  id: "intel-equity-2025",
  title: "Intel and Trump Administration Reach Historic Agreement to Accelerate American Technology and Manufacturing Leadership",
  publisher: "Intel Corporation (press release)",
  url: "https://www.intc.com/news-events/press-releases/detail/1748/intel-and-trump-administration-reach-historic-agreement-to",
  date: "2025-08-22",
  kind: "company",
  note: "Announces an $8.9 billion U.S. government investment in Intel common stock, funded from previously awarded CHIPS Act and Secure Enclave grants.",
};

const metrics = [
  { key: "control", label: "Government control", higherMeans: "The state directs more of what frontier labs build and release (not inherently good or bad)", polarity: "neutral" as const },
  { key: "safety", label: "Safety practice", higherMeans: "More consistent testing and safeguards before powerful systems are deployed" },
  { key: "innovation", label: "Innovation", higherMeans: "More experimentation, new companies and products" },
  { key: "security", label: "Security of model weights", higherMeans: "Frontier models are better protected from theft and espionage" },
  { key: "accountability", label: "Public accountability", higherMeans: "Decisions about frontier AI are more transparent and open to democratic scrutiny" },
  { key: "concentration", label: "Concentration of power", higherMeans: "Power over frontier AI sits with fewer actors, public or private", polarity: "lower-better" as const },
  { key: "talent", label: "Talent retention", higherMeans: "Top researchers stay in the country's frontier projects" },
];

export const governmentControlOfLabs: Scenario = {
  id: "government-control-of-labs",
  title: "Should Governments Take Greater Control of AI Labs?",
  subtitle: "From light-touch oversight to a national project: how much should the state run frontier AI?",
  description:
    "You advise a head of government after a sudden leap in AI capability. Choose how far the state should step in — from voluntary commitments to licensing, a public-private partnership, or a government-led national project — and see how each choice plays out over four illustrative years.",
  track: "futures",
  category: "geopolitics",
  audience: ["all", "high-school", "university", "adult", "researcher", "educator"],
  difficulty: "advanced",
  minutes: 25,
  roleLabel: "Senior AI policy adviser to the head of government",
  objectives: [
    "Describe the range of options for government involvement in frontier AI development.",
    "Distinguish enacted policies and real precedents from proposals and recommendations.",
    "Analyse trade-offs between safety, security, innovation, accountability and concentration of power.",
    "Recognise how each option shifts, rather than removes, the risk of concentrated power.",
  ],
  tags: ["AI governance", "nationalisation", "regulation", "national security", "public-private partnership"],
  status: "possible-future",
  publication: "published",
  version: 1,
  lastReviewed: "2026-12-06",
  cover: "scales",
  chapters: [
    {
      id: "situation",
      title: "The situation",
      status: "hypothetical",
      body: [
        "This is an illustrative future. A domestic lab's new model has surprised everyone, including its own staff. It can carry out long research tasks with little supervision, and its cyber capabilities have alarmed intelligence agencies.",
        "Your head of government asks a simple question with no simple answer: should the state take greater control of the companies building these systems?",
        "Some advisers say existing oversight is enough. Others want the most capable labs brought under direct government direction.",
      ],
    },
    {
      id: "spectrum",
      title: "The spectrum of options",
      status: "research",
      body: [
        "Government involvement is not a single switch. It runs from voluntary pledges, through binding rules, to partnership and finally to direct state control.",
        "Each step gives the government more power to direct AI development, and each step raises its own question: who then oversees the government?",
      ],
      points: [
        "Light-touch: voluntary commitments, transparency reports and incident disclosure.",
        "Licensing: mandatory evaluations and approval before deploying the most capable models.",
        "Partnership: security requirements, government investment or equity, and shared projects.",
        "National project: a government-led programme that directs or absorbs frontier development.",
      ],
    },
    {
      id: "real-world",
      title: "What governments have actually done",
      status: "documented",
      sourceIds: ["seoul-commitments", "ca-sb53", "eu-ai-act", "eo-14110", "intel-equity-2025", "genesis-mission"],
      body: [
        "At the AI Seoul Summit in May 2024, a group of leading AI companies signed voluntary Frontier AI Safety Commitments. In 2025 California enacted SB 53, a frontier AI transparency law. The EU AI Act places obligations on providers of general-purpose AI models, with extra duties for those posing systemic risk.",
        "In 2023, U.S. Executive Order 14110 used the Defense Production Act to require developers of certain powerful models to report on training and safety testing. It was revoked in January 2025.",
        "In August 2025 Intel announced that the U.S. government would make an $8.9 billion investment in its common stock, funded by previously awarded grants. In November 2025 an executive order launched the Genesis Mission, a Department of Energy platform using federal data and national laboratories for AI-driven science.",
      ],
      points: [
        "The Intel stake is government equity in a chipmaker, not in an AI lab.",
        "The Genesis Mission compares its urgency to the Manhattan Project, but it is an AI-for-science programme, not a nationalisation of AI labs.",
      ],
    },
    {
      id: "proposals",
      title: "Proposals, not policy",
      status: "documented",
      sourceIds: ["uscc-2024", "ai-action-plan", "intl-safety-report"],
      body: [
        "In its 2024 annual report, the U.S.-China Economic and Security Review Commission recommended that Congress establish a Manhattan Project-like programme for artificial general intelligence. That is a recommendation to Congress, not enacted policy.",
        "America's AI Action Plan, published in July 2025, emphasises private-sector leadership and removing regulatory barriers, alongside government roles in areas such as security and evaluation.",
        "The International AI Safety Report stresses that policymakers must act under deep uncertainty about how quickly capabilities and risks will develop. That uncertainty cuts both ways: it can justify caution or justify waiting for evidence.",
      ],
    },
  ],
  stakeholders: [
    { id: "leader", name: "Head of government", role: "Your principal", priorities: ["National security", "Economic strength", "Public trust"], perspective: "Wants to act decisively without being blamed for either an accident or a lost lead." },
    { id: "labs", name: "Frontier AI labs", role: "Leading private developers", priorities: ["Independence", "Capital", "Talent", "Speed"], perspective: "Accept some oversight, strongly resist state control of research and release decisions." },
    { id: "security", name: "Defence and intelligence agencies", role: "National security establishment", priorities: ["Protecting model weights", "Military advantage", "Counter-espionage"], perspective: "Want far stronger security at labs and early access to the most capable systems." },
    { id: "legislature", name: "Legislature", role: "Lawmakers and oversight committees", priorities: ["Accountability", "Constituents' jobs", "Budget"], perspective: "Divided between those who fear unaccountable companies and those who fear an unaccountable state." },
    { id: "researchers", name: "AI researchers", role: "Scientists inside and outside labs", priorities: ["Freedom to publish", "Safe development", "Good working conditions"], perspective: "Many would leave a heavily controlled programme; some would welcome a public-interest mission." },
    { id: "civil", name: "Civil liberties groups", role: "Civil society", priorities: ["Privacy", "Checks on state power", "Transparency"], perspective: "Worry that state-run AI could be turned toward surveillance or political control." },
    { id: "allies", name: "Allied governments", role: "Partners and competitors", priorities: ["Access to frontier AI", "Coordinated standards"], perspective: "Watch closely: a national project could exclude them, while light-touch rules could leave risks unmanaged." },
  ],
  metrics,
  verdictBasis:
    "Endings are ranked by whether frontier AI ends up safer, better protected and more open to public scrutiny, without power over it piling up in a few hands. How much the government controls is not scored as good or bad in itself.",
  startNode: "decide",
  nodes: {
    decide: {
      id: "decide",
      kind: "decision",
      title: "The briefing",
      timeLabel: "Day 0",
      body: [
        "Intelligence agencies report that foreign actors have tried to infiltrate the lab that built the new model. The lab's leaders say their security is improving but admit it is not designed to stop a determined state.",
        "Polls show the public is uneasy about both powerful private labs and a government running AI.",
      ],
      callout: { title: "Illustrative future", text: "The events from this point are a possible future, written to explore trade-offs. They are not predictions.", tone: "warning" },
      prompt: "What level of government control do you recommend?",
      choices: [
        {
          id: "light",
          label: "A. Light-touch oversight",
          summary: "Rely on voluntary safety commitments, transparency reporting and incident disclosure, with a government evaluation institute that tests models by agreement.",
          argumentsFor: [
            "Preserves the speed and talent of private labs.",
            "Builds on existing practice such as voluntary commitments and transparency laws.",
            "Avoids handing the state powerful new levers.",
          ],
          argumentsAgainst: [
            "Voluntary commitments can be dropped under competitive pressure.",
            "Leaves security of model weights mainly to companies.",
            "The public may see it as doing nothing.",
          ],
          assumptions: ["Labs will keep their commitments when it is costly.", "Serious risks will be visible before they cause harm."],
          next: "light-y1",
        },
        {
          id: "license",
          label: "B. Licensing and mandatory evaluation",
          summary: "Require frontier developers to obtain a licence, pass government-run evaluations and meet security standards before deploying the most capable models.",
          argumentsFor: [
            "Makes safety testing consistent and enforceable.",
            "Keeps development in private hands while setting firm rules.",
            "Similar to how other high-risk industries are regulated.",
          ],
          argumentsAgainst: [
            "Regulators may lack the expertise to evaluate frontier models.",
            "Compliance costs favour large incumbents.",
            "Thresholds can become outdated quickly.",
          ],
          assumptions: ["Evaluations can detect the risks that matter.", "Regulators can keep pace with the technology."],
          next: "license-y1",
        },
        {
          id: "partner",
          label: "C. Public-private partnership",
          summary: "Offer government investment, classified threat intelligence and compute in exchange for strict security, early government access and a seat on safety decisions.",
          argumentsFor: [
            "Gives labs the security help only a state can provide.",
            "Aligns private incentives with national priorities.",
            "Precedents exist for government equity in strategic industries.",
          ],
          argumentsAgainst: [
            "Blurs the line between company and state, weakening accountability for both.",
            "Can entrench a few favoured companies.",
            "Government priorities may shift toward military uses.",
          ],
          assumptions: ["Government involvement will improve, not politicise, decisions.", "Favoured labs will not crowd out others."],
          next: "partner-y1",
        },
        {
          id: "national",
          label: "D. A government-led national project",
          summary: "Bring the most capable frontier work into a state-directed programme, combining labs' teams with national laboratories and government compute.",
          argumentsFor: [
            "Maximum control over security and deployment.",
            "Puts decisions with democratically accountable officials rather than shareholders.",
            "Proposals for a Manhattan Project-style programme have been made, for example by the USCC in 2024.",
          ],
          argumentsAgainst: [
            "Concentrates unprecedented power in the state.",
            "Could trigger an international race, as rivals respond in kind.",
            "Risks losing talent and slowing innovation.",
          ],
          assumptions: ["A state programme can attract and keep top talent.", "Democratic oversight can keep pace with a secretive project."],
          next: "national-y1",
        },
      ],
      sourceIds: ["seoul-commitments", "uscc-2024", "intel-equity-2025"],
    },

    /* ------------------------------ A. LIGHT ------------------------------ */
    "light-y1": {
      id: "light-y1",
      kind: "outcome",
      title: "Trust, with reporting",
      timeLabel: "Year 1",
      body: [
        "The major labs sign updated safety commitments and publish transparency reports. The government evaluation institute tests three frontier models before release, by agreement.",
        "One smaller lab declines to participate, saying the tests would delay its launch. Its model ships without outside testing and quickly becomes popular.",
      ],
      events: [
        { when: "Month 2", text: "Updated voluntary commitments signed." },
        { when: "Month 6", text: "First pre-release evaluations completed." },
        { when: "Month 10", text: "A lab ships a frontier model without outside testing." },
      ],
      reactions: [
        { stakeholderId: "labs", stance: "supportive", reaction: "Praise a cooperative approach." },
        { stakeholderId: "security", stance: "concerned", reaction: "Report that lab security still falls short of state-level threats." },
        { stakeholderId: "legislature", stance: "mixed", reaction: "Some members draft bills to make testing mandatory." },
      ],
      outcome: {
        immediate: ["Cooperative testing for most labs.", "A visible gap where one lab opted out."],
        unintended: ["The lab that skipped testing gains market share, rewarding non-participation."],
      },
      metrics: { control: -1, safety: 0, innovation: 2, security: -1, accountability: 0, concentration: 0, talent: 1 },
      sourceIds: ["seoul-commitments", "ca-sb53"],
      next: "light-y2",
    },
    "light-y2": {
      id: "light-y2",
      kind: "decision",
      title: "The weights are stolen",
      timeLabel: "Year 2",
      body: [
        "Investigators confirm that a foreign intelligence service stole the weights of a frontier model from a domestic lab. The lab had met all its voluntary commitments.",
        "The stolen model is not the most dangerous system in existence, but the breach shows that private security cannot stop a determined state.",
      ],
      prompt: "The light-touch approach is under fire. What do you do?",
      choices: [
        {
          id: "security-mandate",
          label: "Mandate security, keep the rest voluntary",
          summary: "Impose binding security standards for frontier labs, backed by government support, but leave development and release decisions to companies.",
          argumentsFor: [
            "Targets the specific failure that occurred.",
            "Avoids over-reacting with sweeping controls.",
            "Security help from the state benefits labs too.",
          ],
          argumentsAgainst: [
            "May not address other risks, such as unsafe releases.",
            "Security clearances and controls may deter some researchers.",
            "Critics will call it too little, too late.",
          ],
          assumptions: ["Security is the main gap; safety practices are adequate.", "Labs will cooperate with security requirements."],
          next: "light-end-security",
        },
        {
          id: "stay-light",
          label: "Stay the course",
          summary: "Treat the theft as a law-enforcement and counter-intelligence matter and keep oversight voluntary.",
          argumentsFor: [
            "One incident does not prove the whole model has failed.",
            "Avoids a rushed expansion of state power.",
            "Keeps the country attractive to AI talent and investment.",
          ],
          argumentsAgainst: [
            "Leaves the vulnerability largely unaddressed.",
            "Public and allies may lose confidence.",
            "A second breach would force a far bigger reaction.",
          ],
          assumptions: ["Labs will improve security on their own after the incident.", "The next breach will not be worse."],
          next: "light-end-stay",
        },
      ],
    },
    "light-end-security": {
      id: "light-end-security",
      kind: "ending",
      title: "Guarded, not governed",
      timeLabel: "Year 4",
      body: [
        "Frontier labs now operate under binding security rules, with government help to vet staff and protect facilities. Development and release decisions remain private.",
        "There have been no further confirmed thefts. But two labs released models that outside experts later judged risky, and no rule required them to wait.",
      ],
      events: [
        { when: "Year 2", text: "Security standards become law." },
        { when: "Year 3", text: "Government-supported security audits begin." },
        { when: "Year 4", text: "Debate turns to whether release decisions also need rules." },
      ],
      outcome: {
        longTerm: ["Stronger security with private-sector leadership intact.", "Safety of releases still depends on company judgment."],
        unintended: ["Security vetting slowly brings labs and government closer, without a formal decision to do so."],
      },
      metrics: { control: 0, safety: 0, innovation: 1, security: 1, accountability: 0, concentration: 0, talent: 1 },
      verdict: {
        tier: "mixed",
        headline: "Model weights are now well protected, but nothing stops a lab from releasing a risky model.",
        gains: ["No further confirmed thefts of model weights.", "Private labs keep their speed, talent and independence."],
        losses: ["Release decisions still rest on company judgment alone.", "Two models that experts later judged risky were released with no rule to stop them."],
      },
    },
    "light-end-stay": {
      id: "light-end-stay",
      kind: "ending",
      title: "The second breach",
      timeLabel: "Year 4",
      body: [
        "Two years later a second, larger breach occurs. This time the public reaction is overwhelming, and the legislature passes sweeping controls in weeks, with little debate.",
        "The light-touch approach is replaced not by a carefully designed alternative but by an emergency law. Some of its provisions are later struck down or quietly abandoned.",
      ],
      events: [
        { when: "Year 3", text: "Second confirmed theft of frontier model weights." },
        { when: "Year 3", text: "Emergency AI security law passed." },
        { when: "Year 4", text: "Courts challenge parts of the new law." },
      ],
      outcome: {
        longTerm: ["Oversight arrives anyway, in a rushed form.", "Innovation disrupted by abrupt rules."],
        unintended: ["Avoiding regulation in calm times led to worse regulation in a crisis."],
      },
      metrics: { control: 2, safety: 0, innovation: -1, security: 0, accountability: -1, concentration: 1, talent: -1 },
      verdict: {
        tier: "worst",
        headline: "Doing nothing after the first theft led to a bigger one, and then to a rushed emergency law.",
        gains: ["Labs stayed lightly regulated for two more years."],
        losses: ["A second, larger theft of frontier model weights.", "Sweeping controls passed in weeks with little debate; parts were later struck down.", "Researchers and companies hit by sudden, poorly designed rules."],
      },
    },

    /* ----------------------------- B. LICENSE ----------------------------- */
    "license-y1": {
      id: "license-y1",
      kind: "outcome",
      title: "The licensing office opens",
      timeLabel: "Year 1",
      body: [
        "A new regulator begins licensing frontier developers. Its first evaluations take months longer than planned because there are few people qualified to run them.",
        "Large labs adapt, hiring compliance teams. Two start-ups announce they will move frontier work abroad.",
      ],
      events: [
        { when: "Month 3", text: "Licensing law enacted." },
        { when: "Month 8", text: "First licences issued after delays." },
        { when: "Month 11", text: "Start-ups relocate frontier research." },
      ],
      reactions: [
        { stakeholderId: "labs", stance: "mixed", reaction: "Large labs comply; smaller ones call it a barrier to entry." },
        { stakeholderId: "legislature", stance: "supportive", reaction: "See a familiar, accountable model of regulation." },
        { stakeholderId: "researchers", stance: "mixed", reaction: "Welcome consistent testing but worry about regulators' expertise." },
      ],
      outcome: {
        immediate: ["Consistent pre-deployment testing.", "Delays and relocation at the margins."],
        unintended: ["The rules favour labs large enough to afford compliance."],
      },
      metrics: { control: 1, safety: 1, innovation: -1, security: 1, accountability: 1, concentration: 1, talent: 0 },
      next: "license-end",
    },
    "license-end": {
      id: "license-end",
      kind: "ending",
      title: "The regulated frontier",
      timeLabel: "Year 4",
      body: [
        "Licensing has become routine. Evaluations are faster and better, and the regulator has blocked one release until a dangerous capability was fixed.",
        "The frontier is dominated by a few large licensed labs. Supporters call it responsible development. Critics call it a cartel with a government stamp. Both have evidence for their view.",
      ],
      events: [
        { when: "Year 2", text: "Evaluation times cut by half." },
        { when: "Year 3", text: "Regulator delays a release over a dangerous capability." },
        { when: "Year 4", text: "Allies adopt similar licensing rules." },
      ],
      outcome: {
        longTerm: ["Enforceable safety testing.", "Higher market concentration."],
        unintended: ["Regulators increasingly depend on the labs they oversee for expertise."],
      },
      metrics: { control: 1, safety: 2, innovation: -1, security: 1, accountability: 1, concentration: 1, talent: 0 },
      verdict: {
        tier: "mixed",
        headline: "Safety testing is enforceable and works, but the frontier now belongs to a few big licensed labs.",
        gains: ["The regulator held back a release until a dangerous capability was fixed.", "Evaluations got faster, and allies adopted the same rules."],
        losses: ["Start-ups priced out or pushed abroad by compliance costs.", "The regulator leans on the labs it oversees for expertise."],
      },
    },

    /* ----------------------------- C. PARTNER ----------------------------- */
    "partner-y1": {
      id: "partner-y1",
      kind: "outcome",
      title: "A seat at the table",
      timeLabel: "Year 1",
      body: [
        "Three frontier labs sign partnership agreements. The government takes minority equity stakes, provides threat intelligence and secure compute, and gains early access to new models and a voice in safety decisions.",
        "Labs outside the partnership complain that they face the same threats without the same help.",
      ],
      events: [
        { when: "Month 2", text: "Partnership framework announced." },
        { when: "Month 5", text: "Government security teams embedded at partner labs." },
        { when: "Month 10", text: "Non-partner labs petition for equal treatment." },
      ],
      reactions: [
        { stakeholderId: "security", stance: "supportive", reaction: "Finally have direct insight into frontier development." },
        { stakeholderId: "civil", stance: "concerned", reaction: "Ask what the government will do with early access to powerful models." },
        { stakeholderId: "labs", stance: "mixed", reaction: "Partners welcome the support; others call it picking winners." },
      ],
      outcome: {
        immediate: ["Much stronger security at partner labs.", "A two-tier industry emerges."],
        unintended: ["Government priorities begin to shape research agendas."],
      },
      metrics: { control: 1, safety: 1, innovation: 0, security: 2, accountability: -1, concentration: 1, talent: 1 },
      sourceIds: ["intel-equity-2025"],
      next: "partner-y2",
    },
    "partner-y2": {
      id: "partner-y2",
      kind: "decision",
      title: "The defence request",
      timeLabel: "Year 2",
      body: [
        "Defence officials ask partner labs to adapt their most capable model for military planning and cyber operations. One lab's staff protest publicly; several senior researchers resign.",
        "The lab's board asks you whether the partnership obliges them to agree.",
      ],
      prompt: "How do you define the partnership's limits?",
      choices: [
        {
          id: "civilian-firewall",
          label: "Set a civilian firewall",
          summary: "Clarify that partnership covers security and safety, and that military work requires separate, voluntary contracts with public oversight.",
          argumentsFor: [
            "Keeps researchers' trust and the partnership's legitimacy.",
            "Creates a clear, public rule.",
            "Military work proceeds through ordinary, accountable channels.",
          ],
          argumentsAgainst: [
            "Defence agencies may feel the partnership has failed its purpose.",
            "Rivals face no such limits.",
            "Firewalls between civilian and military uses are hard to maintain.",
          ],
          assumptions: ["Separating civilian and military uses is practical.", "Defence needs can be met in other ways."],
          next: "partner-end-firewall",
        },
        {
          id: "defence-priority",
          label: "Prioritise national defence",
          summary: "State that partner labs must support defence needs, with classified oversight by a small legislative committee.",
          argumentsFor: [
            "Ensures the country's most capable AI supports its security.",
            "Rivals are likely integrating AI into their militaries.",
            "Classified oversight still provides some accountability.",
          ],
          argumentsAgainst: [
            "May drive away researchers and erode public trust.",
            "Classified oversight is limited by design.",
            "Could accelerate military AI competition internationally.",
          ],
          assumptions: ["Talent losses will be manageable.", "Classified oversight is sufficient."],
          next: "partner-end-defence",
        },
      ],
    },
    "partner-end-firewall": {
      id: "partner-end-firewall",
      kind: "ending",
      title: "Partners with limits",
      timeLabel: "Year 4",
      body: [
        "The partnership survives with a clear civilian focus. Security at partner labs is strong, safety decisions involve government experts, and military contracts are negotiated separately and openly.",
        "The industry remains two-tiered. Partner labs are larger and better protected; others struggle to compete. The question of whether to extend the partnership to them never quite goes away.",
      ],
      events: [
        { when: "Year 2", text: "Civilian firewall published." },
        { when: "Year 3", text: "Two separate defence contracts signed under public rules." },
      ],
      outcome: {
        longTerm: ["Strong security with clearer boundaries.", "Persistent concentration among partner labs."],
        unintended: ["The firewall becomes a model other democracies adopt, and a target for defence critics."],
      },
      metrics: { control: 1, safety: 1, innovation: 0, security: 2, accountability: 1, concentration: 1, talent: 1 },
      verdict: {
        tier: "best",
        spotlight: true,
        headline: "Labs are well protected and share safety decisions with government experts, under a public rule that keeps the partnership civilian.",
        gains: ["The strongest protection of model weights on any path, without a talent exodus.", "Government experts take part in safety decisions.", "Military work happens only through separate, public contracts.", "Other democracies copy the civilian firewall."],
        losses: ["A two-tier industry: labs outside the partnership struggle to compete.", "A few partner labs hold a large share of frontier power."],
      },
    },
    "partner-end-defence": {
      id: "partner-end-defence",
      kind: "ending",
      title: "The national security lab",
      timeLabel: "Year 4",
      body: [
        "Partner labs now work closely with defence agencies. Their most capable systems are partly classified, and only a small committee knows what they can do.",
        "Some talent left; others joined because of the mission. Rival governments cite the arrangement to justify their own militarised AI programmes.",
      ],
      events: [
        { when: "Year 2", text: "Defence priority clause added to partnership agreements." },
        { when: "Year 3", text: "Wave of resignations at one partner lab." },
        { when: "Year 4", text: "Rival states announce expanded military AI programmes." },
      ],
      outcome: {
        longTerm: ["AI tightly integrated with national security.", "Limited public visibility into frontier capabilities."],
        unintended: ["A partnership designed for security became a driver of international competition."],
      },
      metrics: { control: 2, safety: 0, innovation: -1, security: 2, accountability: -2, concentration: 2, talent: -1 },
      verdict: {
        tier: "worst",
        headline: "Frontier AI became partly classified military technology, and rival states answered with programmes of their own.",
        gains: ["The country's most capable AI is tightly integrated with national security."],
        losses: ["Only a small committee knows what the most capable systems can do.", "A wave of resignations at a partner lab.", "Rival states expand military AI, speeding up an international race."],
      },
    },

    /* ---------------------------- D. NATIONAL ---------------------------- */
    "national-y1": {
      id: "national-y1",
      kind: "outcome",
      title: "The national programme",
      timeLabel: "Year 1",
      body: [
        "After a fierce legislative battle, a national AI programme is created. The leading lab's frontier team is brought under government direction through a mix of contracts, funding and new legal powers. National laboratories contribute compute and scientists.",
        "Roughly a third of the lab's senior researchers leave rather than join. Rival governments announce their own state-led programmes within months.",
      ],
      events: [
        { when: "Month 4", text: "National AI programme law passes narrowly." },
        { when: "Month 6", text: "Frontier team transfers to the programme." },
        { when: "Month 9", text: "Rival governments announce state-led AI efforts." },
      ],
      reactions: [
        { stakeholderId: "security", stance: "supportive", reaction: "Gain direct control over the most capable systems." },
        { stakeholderId: "researchers", stance: "opposed", reaction: "Many refuse to work under secrecy rules." },
        { stakeholderId: "allies", stance: "concerned", reaction: "Ask whether they will have any access to the programme's results." },
        { stakeholderId: "civil", stance: "opposed", reaction: "Warn that state-controlled AI could be used for surveillance." },
      ],
      outcome: {
        immediate: ["Direct state control of frontier development.", "Talent losses and international reactions."],
        unintended: ["Private labs that remain outside the programme race to fill the gap."],
      },
      metrics: { control: 2, safety: 1, innovation: -1, security: 2, accountability: 0, concentration: 2, talent: -1 },
      sourceIds: ["uscc-2024"],
      next: "national-y2",
    },
    "national-y2": {
      id: "national-y2",
      kind: "decision",
      title: "Who watches the programme?",
      timeLabel: "Year 2",
      body: [
        "The programme has made rapid progress. It is also almost entirely secret. Legislators complain they cannot assess its safety practices, and a whistleblower alleges that evaluations were rushed to meet a political deadline.",
      ],
      prompt: "How should the programme be overseen?",
      choices: [
        {
          id: "open-oversight",
          label: "Independent oversight and publication",
          summary: "Create an independent safety board with full access, and publish safety evaluations except for narrowly classified details.",
          argumentsFor: [
            "Restores public trust and accountability.",
            "Independent review catches problems insiders miss.",
            "Published evaluations help allies and researchers.",
          ],
          argumentsAgainst: [
            "Publication may reveal information useful to rivals.",
            "Slows the programme.",
            "Board members may be captured or sidelined.",
          ],
          assumptions: ["Most safety information can be published without serious harm.", "The board will have real power."],
          next: "national-end-open",
        },
        {
          id: "classified",
          label: "Keep oversight classified",
          summary: "Strengthen internal review and brief a small cleared committee, but keep the programme's details secret.",
          argumentsFor: [
            "Protects capabilities from rivals.",
            "Keeps the programme moving quickly.",
            "Classified oversight is used for other sensitive programmes.",
          ],
          argumentsAgainst: [
            "Few people can check whether safety claims are true.",
            "Whistleblower concerns remain unresolved.",
            "Public trust continues to erode.",
          ],
          assumptions: ["A small committee can effectively oversee a fast-moving technical programme.", "Secrecy provides real advantage."],
          next: "national-end-classified",
        },
      ],
    },
    "national-end-open": {
      id: "national-end-open",
      kind: "ending",
      title: "A public mission",
      timeLabel: "Year 4",
      body: [
        "The national programme now publishes safety evaluations and answers to an independent board. Some researchers who left return, drawn by a public-interest mission.",
        "Progress is slower than in the first year. Rivals' programmes are less transparent, and critics warn the country is tying its own hands. Supporters say legitimacy is a strategic asset too.",
      ],
      events: [
        { when: "Year 2", text: "Independent safety board established." },
        { when: "Year 3", text: "First public safety evaluation released." },
      ],
      outcome: {
        longTerm: ["A state-led model with meaningful accountability.", "Slower progress and persistent concentration of power."],
        unintended: ["Published evaluations become a global reference, used by allies and rivals alike."],
      },
      metrics: { control: 2, safety: 2, innovation: -1, security: 1, accountability: 1, concentration: 2, talent: 0 },
      verdict: {
        tier: "mixed",
        headline: "A state-run programme that publishes its safety evaluations and answers to an independent board, at the cost of speed.",
        gains: ["Safety evaluations are independent and public, and become a global reference.", "Some researchers who left come back for a public-interest mission."],
        losses: ["Progress is slower than rivals' secret programmes.", "Power over frontier AI sits almost entirely with the state."],
      },
    },
    "national-end-classified": {
      id: "national-end-classified",
      kind: "ending",
      title: "The black box",
      timeLabel: "Year 4",
      body: [
        "The programme is fast and secretive. A handful of officials know what its systems can do. Rivals respond with secret programmes of their own.",
        "No catastrophe has occurred. But no one outside the programme can say whether that reflects good safety practice or good fortune — and the public has stopped expecting to know.",
      ],
      events: [
        { when: "Year 2", text: "Oversight placed under a cleared committee." },
        { when: "Year 3", text: "Whistleblower case closed without public findings." },
        { when: "Year 4", text: "Rival states expand secret AI programmes." },
      ],
      outcome: {
        longTerm: ["Maximum state control with minimal public scrutiny.", "An international race in secret programmes."],
        unintended: ["Nationalisation, meant to reduce concentration of private power, created a different concentration of power."],
      },
      metrics: { control: 2, safety: 0, innovation: -1, security: 2, accountability: -2, concentration: 2, talent: -1 },
      verdict: {
        tier: "worst",
        spotlight: true,
        headline: "The state controls frontier AI in total secrecy, and no one outside can check whether it is safe.",
        gains: ["The programme moves fast, and its capabilities are well protected from rivals."],
        losses: ["Public accountability at its lowest: a handful of officials know what the systems can do.", "The whistleblower's warning about rushed safety tests was closed without public findings.", "Rival states launch secret programmes, starting a race no one can see.", "Concentrated private power was replaced by concentrated state power."],
      },
    },
  },
  reflection: [
    "Did your choices reduce concentration of power, or move it from companies to the state (or the reverse)?",
    "Which assumption about government competence or company behaviour shaped your path most?",
    "What would have to be true for the option you rejected to be the better choice?",
  ],
  discussion: [
    "Who should decide whether a frontier AI system is safe to release: companies, regulators, legislators, or the public?",
    "Is a government-led AI project more accountable than a private lab, or less? Why?",
    "Should AI labs that receive government money or equity be required to support defence work?",
  ],
  sources: [...pick("seoulCommitments", "caSb53", "euAiAct", "eo14110", "aiActionPlan", "usccReport2024", "intlSafetyReport"), intelStake, genesisMission],
  related: {
    scenarios: ["us-china-ai-deal", "ai-nuclear-arms-race", "mandate-safety-evaluations", "open-model-dilemma", "who-controls-compute"],
  },
};
