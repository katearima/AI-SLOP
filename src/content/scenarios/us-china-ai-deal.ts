import type { Scenario, Source } from "@/lib/types";
import { pick } from "../sources";

/* Sources defined inline for this scenario (verified 2026-12-06). */
const limaReadout: Source = {
  id: "lima-readout-2024",
  title: "Readout of President Joe Biden's Meeting with President Xi Jinping of the People's Republic of China (Lima, Peru)",
  publisher: "The White House (archived)",
  url: "https://bidenwhitehouse.archives.gov/briefing-room/statements-releases/2024/11/16/readout-of-president-joe-bidens-meeting-with-president-xi-jinping-of-the-peoples-republic-of-china-3/",
  date: "2024-11-16",
  kind: "government",
  note: "Records co-sponsorship of each other's UN General Assembly AI resolutions and a shared affirmation of human control over the decision to use nuclear weapons.",
};
const bisRescission: Source = {
  id: "bis-rescission-2025",
  title: "Department of Commerce Announces Rescission of Biden-Era Artificial Intelligence Diffusion Rule, Strengthens Chip-Related Export Controls",
  publisher: "U.S. Bureau of Industry and Security",
  url: "https://www.bis.gov/press-release/department-commerce-announces-rescission-biden-era-artificial-intelligence-diffusion-rule-strengthens",
  date: "2025-05-13",
  kind: "government",
};
const nvidia10k: Source = {
  id: "nvidia-10k-fy2026",
  title: "NVIDIA Corporation Form 10-K for the fiscal year ended January 25, 2026",
  publisher: "U.S. Securities and Exchange Commission (EDGAR)",
  url: "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm",
  date: "2026-02-25",
  kind: "company",
  note: "Risk factors describe 'a series of shifting and expanding export control restrictions' and Chinese government discouragement of purchases of its data center products.",
};

const metrics = [
  { key: "coordination", label: "Safety coordination", higherMeans: "More shared testing, information and joint work on AI risks" },
  { key: "stability", label: "Crisis stability", higherMeans: "Lower risk that an AI-related incident escalates through miscalculation" },
  { key: "race", label: "Race pressure", higherMeans: "Stronger pressure on labs and militaries to move fast and cut corners" },
  { key: "predictability", label: "Policy predictability", higherMeans: "Companies and allies can plan around stable, announced rules" },
  { key: "separation", label: "Technological separation", higherMeans: "More separate chips, models and supply chains (not inherently good or bad)" },
  { key: "allies", label: "Allied cohesion", higherMeans: "U.S. allies and partners are more closely aligned with the chosen approach" },
  { key: "support", label: "Domestic political support", higherMeans: "The approach has more backing at home in both capitals" },
  { key: "inclusion", label: "Wider inclusion", higherMeans: "Other countries have more voice in, and access to, AI governance" },
];

export const usChinaAiDeal: Scenario = {
  id: "us-china-ai-deal",
  title: "The US–China AI Deal",
  subtitle: "What happens if the world's two AI superpowers try to cooperate?",
  description:
    "You are a senior negotiator and national security adviser preparing for a leaders' summit on artificial intelligence. Explore three futures — an agreement that holds, one that collapses, and one that only half-works — and follow each across five illustrative years of safety testing, export controls and crisis management.",
  track: "futures",
  category: "geopolitics",
  audience: ["all", "high-school", "university", "adult", "researcher", "educator"],
  difficulty: "advanced",
  minutes: 30,
  roleLabel: "Senior negotiator and national security adviser",
  featured: true,
  objectives: [
    "Distinguish what the United States and China have actually agreed on AI from what remains speculative.",
    "Explain why cooperation on AI safety can coexist with competition over chips and capabilities.",
    "Trace how verification, trust and domestic politics shape whether an agreement survives.",
    "Identify the assumptions behind optimistic and pessimistic views of US–China AI diplomacy.",
  ],
  tags: ["US–China relations", "AI diplomacy", "export controls", "safety evaluations", "geopolitics", "flagship"],
  status: "possible-future",
  publication: "published",
  version: 1,
  lastReviewed: "2026-12-06",
  cover: "geopolitics",
  chapters: [
    {
      id: "brief",
      title: "Your brief",
      status: "hypothetical",
      body: [
        "This is an illustrative future. You are a senior official preparing for a summit between the American and Chinese leaders. AI is on the agenda, and your team has spent months drafting a possible cooperation framework.",
        "The draft has three pillars: shared safety evaluations for the most capable models, a standing communication channel for AI-related incidents, and advance notice before major changes to chip export rules.",
        "Nobody in either government is sure the deal can hold. This simulation asks you to follow three possible futures and decide, at key moments, what you would do next.",
      ],
      points: [
        "Shared safety evaluations: agreed tests for dangerous capabilities, with results exchanged.",
        "Incident channel: a direct line between designated officials for AI-related emergencies.",
        "Predictable export policy: notice periods and clear criteria rather than sudden rule changes.",
      ],
    },
    {
      id: "what-happened",
      title: "What has actually happened",
      status: "documented",
      sourceIds: ["bletchley", "un-ai-resolution", "lima-readout-2024"],
      body: [
        "Both countries signed the Bletchley Declaration at the UK's AI Safety Summit in November 2023. It acknowledged risks from frontier AI and called for international cooperation, but created no binding obligations.",
        "In March 2024 the UN General Assembly adopted resolution A/RES/78/265 on safe, secure and trustworthy AI. According to the White House readout of a November 2024 meeting in Lima, the two governments had co-sponsored each other's AI resolutions at the General Assembly.",
        "The same readout records that the two leaders affirmed the need to maintain human control over the decision to use nuclear weapons, and to develop military AI prudently and responsibly.",
      ],
      points: [
        "These are statements and declarations, not treaties with verification or enforcement.",
        "They show that limited, high-level agreement on AI risk has been possible even during sharp rivalry.",
      ],
    },
    {
      id: "competition",
      title: "Where the two countries compete",
      status: "documented",
      sourceIds: ["bis-2022", "bis-diffusion", "bis-rescission-2025", "ai-action-plan", "nvidia-10k-fy2026"],
      body: [
        "In October 2022 the U.S. Commerce Department imposed export controls on advanced computing chips and chipmaking equipment destined for China. These rules have been revised several times since.",
        "In January 2025 the Commerce Department published a broader framework for AI chip exports worldwide. In May 2025 it announced that it would rescind that rule and issue a replacement, while adding guidance on Chinese-made AI chips and diversion.",
        "Nvidia's annual report filed in February 2026 describes being subject to “a series of shifting and expanding export control restrictions”, and says the Chinese government has discouraged customers from buying its data center products.",
        "America's AI Action Plan, published in July 2025, frames AI as a race the United States intends to win. As of the sources cited here, chip competition and safety diplomacy run on separate tracks.",
      ],
    },
    {
      id: "limits",
      title: "What an agreement could and could not do",
      status: "research",
      sourceIds: ["wasil-verification", "shavit-chinchilla", "intl-safety-report"],
      body: [
        "Researchers have catalogued ways to verify international AI agreements: national technical means such as satellite observation, methods that need access to the other country's facilities, and methods built into the hardware itself.",
        "Each has gaps. Data centres can be hidden or disguised, training runs are hard to observe from outside, and hardware-based verification mostly exists as proposals rather than deployed systems.",
        "The International AI Safety Report, written by experts from many countries, stresses deep uncertainty about how fast capabilities will advance. That uncertainty makes it hard for either side to know what it is giving up.",
      ],
      points: [
        "An agreement can create channels and norms without solving verification.",
        "Without verification, each side must decide how much to trust the other's reports.",
      ],
    },
  ],
  stakeholders: [
    { id: "president", name: "Your president", role: "Head of government", priorities: ["Visible diplomatic wins", "Not appearing weak", "Economic growth"], perspective: "Wants a deal that looks strong at home and can be defended to sceptics in Congress." },
    { id: "counterpart", name: "Chinese negotiating team", role: "Your counterparts in Beijing", priorities: ["Easing chip restrictions", "Recognition as an equal", "Domestic AI self-reliance"], perspective: "Interested in safety cooperation, but sees export controls as the real test of American intentions." },
    { id: "congress", name: "Congressional China hawks", role: "Legislators and committees", priorities: ["Preserving the U.S. technology lead", "Preventing military use of U.S. chips"], perspective: "Suspicious that any deal will trade away export controls for promises that cannot be checked." },
    { id: "uslabs", name: "U.S. frontier labs", role: "Leading American AI developers", priorities: ["Access to global markets", "Protecting model weights", "Clear rules"], perspective: "Support safety channels in principle; worry about sharing evaluation methods with competitors." },
    { id: "cnlabs", name: "Chinese AI labs", role: "Leading Chinese AI developers", priorities: ["Access to compute", "Open-weight leadership", "International credibility"], perspective: "Constrained by chip access; some see shared safety testing as a route to legitimacy abroad." },
    { id: "allies", name: "Allied governments", role: "Japan, South Korea, the Netherlands, the EU and others", priorities: ["Predictability for their chip industries", "A voice in decisions", "Security guarantees"], perspective: "Want stability but fear being bypassed by a deal made between Washington and Beijing alone." },
    { id: "chipmakers", name: "Chip industry", role: "Designers, foundries and equipment makers", priorities: ["Market access", "Stable rules", "Supply-chain security"], perspective: "Value predictable rules above almost everything; sudden changes cost billions in stranded inventory." },
    { id: "researchers", name: "Safety researchers and civil society", role: "Academics, NGOs and evaluation institutes", priorities: ["Reducing catastrophic risk", "Transparency", "Scientific exchange"], perspective: "See US–China coordination as essential for global safety, but warn against agreements that are only symbolic." },
  ],
  metrics,
  startNode: "summit",
  nodes: {
    summit: {
      id: "summit",
      kind: "decision",
      title: "The night before the summit",
      timeLabel: "Year 0",
      body: [
        "The draft text sits on your desk. Your counterparts in Beijing have accepted the incident channel and the evaluation working group. They want a firm commitment on export-control predictability in return.",
        "Your president will decide in the morning. Before then, you have been asked to brief on three futures: one where the deal succeeds, one where it fails, and one where only part of it survives.",
        "These are not choices you control alone. Each depends on two governments, their domestic politics, and events no one can predict.",
      ],
      callout: { title: "Illustrative future", text: "Everything from this point onward is a possible future, written to explore trade-offs. The events, agreements and incidents described did not happen.", tone: "warning" },
      prompt: "What happens if the US and China reach an AI cooperation agreement? Choose a future to explore.",
      choices: [
        {
          id: "succeeds",
          label: "A. The agreement succeeds",
          summary: "Both sides sign a framework covering shared safety evaluations, an incident channel and predictable export policy — and both largely honour it.",
          argumentsFor: [
            "Both governments have already found limited common ground, as in the 2024 statement on human control of nuclear launch decisions.",
            "Neither side benefits from an AI accident that spills across borders.",
            "Predictable rules help companies on both sides plan investment.",
          ],
          argumentsAgainst: [
            "Without verification, each side may suspect the other of hiding its most capable work.",
            "Domestic critics in both capitals can portray cooperation as weakness.",
            "Unrelated disputes over trade or security can derail AI cooperation at any time.",
          ],
          assumptions: [
            "Both leaders can keep domestic support for the deal over several years.",
            "Safety cooperation can be separated from the wider rivalry.",
          ],
          next: "succeed-y1",
        },
        {
          id: "fails",
          label: "B. The agreement fails",
          summary: "Talks collapse, or a signed deal unravels within months. Each side treats AI as a zero-sum contest.",
          argumentsFor: [
            "Export controls are central to U.S. strategy and hard to trade away.",
            "China has strong incentives to build its own chip supply chain regardless.",
            "Mistrust is deep, and verification tools are immature.",
          ],
          argumentsAgainst: [
            "Both sides have repeatedly kept limited dialogue alive during tense periods.",
            "Failure raises shared risks that both governments say they want to reduce.",
            "Business interests on both sides push for some stability.",
          ],
          assumptions: [
            "Domestic politics reward confrontation more than compromise.",
            "Neither side believes the other will honour commitments it cannot check.",
          ],
          next: "fail-y1",
        },
        {
          id: "partial",
          label: "C. A partial agreement",
          summary: "The two sides agree on limited safety cooperation, but chip competition and export controls continue unchanged.",
          argumentsFor: [
            "It mirrors the pattern so far: agreement on narrow safety principles, rivalry on technology.",
            "Low-cost commitments are easier to defend at home.",
            "It keeps a channel open for a future crisis.",
          ],
          argumentsAgainst: [
            "A deal that leaves the chip race untouched may change little.",
            "Narrow channels can wither if neither side invests in them.",
            "Critics may call it symbolic.",
          ],
          assumptions: [
            "Safety and competition can be handled on separate tracks.",
            "A small channel is worth having even if rarely used.",
          ],
          next: "partial-y1",
        },
      ],
    },

    /* --------------------------- A. SUCCEEDS --------------------------- */
    "succeed-y1": {
      id: "succeed-y1",
      kind: "outcome",
      title: "The framework takes shape",
      timeLabel: "Year 1",
      body: [
        "The leaders sign a joint framework on frontier AI risk. Within months, a working group of government scientists from both countries agrees on a shared set of tests for dangerous capabilities in biology and cyber operations.",
        "A secure line connects designated officials in both capitals. The U.S. commits to 90 days' notice before major export-control changes, except in emergencies. Both sides commit to report training runs above an agreed size to the working group.",
        "Each side keeps its most sensitive work private. The tests run on models each country submits, not on everything that exists.",
      ],
      events: [
        { when: "Month 1", text: "Framework signed at the summit." },
        { when: "Month 4", text: "First joint evaluation protocol published." },
        { when: "Month 7", text: "Incident line tested in a scheduled drill." },
        { when: "Month 11", text: "First notice period issued before a chip-rule update." },
      ],
      reactions: [
        { stakeholderId: "researchers", stance: "supportive", reaction: "Call the shared protocol the most important step in AI safety diplomacy so far." },
        { stakeholderId: "congress", stance: "opposed", reaction: "Demand hearings on whether the notice period weakens export enforcement." },
        { stakeholderId: "chipmakers", stance: "supportive", reaction: "Welcome predictability and begin planning longer-term investments." },
        { stakeholderId: "allies", stance: "mixed", reaction: "Support the goal but ask why they were not at the table." },
      ],
      outcome: {
        immediate: ["Shared tests and a working crisis line exist for the first time.", "Export rules become more predictable."],
        unintended: ["Allies feel sidelined and start their own bilateral talks with Beijing."],
      },
      metrics: { coordination: 2, stability: 1, race: -1, predictability: 2, separation: -1, allies: -1, support: 0, inclusion: 0 },
      next: "succeed-y2",
    },
    "succeed-y2": {
      id: "succeed-y2",
      kind: "decision",
      title: "The undeclared run",
      timeLabel: "Year 2",
      body: [
        "Your intelligence agencies report signs of a very large data centre in western China drawing more power than declared. It could be a training run above the reporting threshold. It could also be ordinary cloud computing.",
        "Your counterparts say the facility serves commercial customers, and point out that they have raised similar questions about a data centre in Texas. Neither side has a way to check. Meanwhile, the joint tests have caught a serious biology-related capability in a model from each country — and both labs fixed it before release.",
      ],
      reactions: [
        { stakeholderId: "congress", stance: "opposed", reaction: "Say the episode proves the deal cannot be verified." },
        { stakeholderId: "counterpart", stance: "concerned", reaction: "Warn that public accusations would end the working group." },
        { stakeholderId: "uslabs", stance: "mixed", reaction: "Value the joint tests but fear stricter rules that would also apply to them." },
      ],
      prompt: "The framework is working in some ways and untested in others. What do you propose?",
      choices: [
        {
          id: "deepen",
          label: "Deepen it with verification",
          summary: "Propose mutual verification: reporting of large chip clusters, scheduled site visits, and research into on-chip monitoring.",
          argumentsFor: [
            "Trust built on reports alone may not survive the next ambiguous case.",
            "Researchers have mapped verification options; this would test them in practice.",
            "Verification would make the deal easier to defend at home.",
          ],
          argumentsAgainst: [
            "Site visits and chip monitoring touch commercial secrets and national security on both sides.",
            "China may see it as a demand for one-way transparency.",
            "Hardware-based methods are largely unproven.",
          ],
          assumptions: [
            "Both sides will accept some intrusion in return for confidence.",
            "Verification technology can mature within a few years.",
          ],
          next: "succeed-y3-deepen",
        },
        {
          id: "narrow",
          label: "Keep it narrow and quiet",
          summary: "Raise the facility privately, accept your counterparts' explanation for now, and protect the parts of the deal that work.",
          argumentsFor: [
            "The joint tests have already prevented real harm.",
            "Pushing for intrusive verification could collapse everything.",
            "Ambiguity cuts both ways; the U.S. has sensitive facilities too.",
          ],
          argumentsAgainst: [
            "Leaves the reporting commitment effectively unenforceable.",
            "If the facility was a hidden run, the deal's credibility suffers later.",
            "Critics will say you looked away.",
          ],
          assumptions: [
            "A partial deal that survives is better than a complete deal that collapses.",
            "The most dangerous capabilities will still pass through the shared tests.",
          ],
          next: "succeed-y3-narrow",
        },
      ],
      sourceIds: ["wasil-verification", "shavit-chinchilla"],
    },
    "succeed-y3-deepen": {
      id: "succeed-y3-deepen",
      kind: "outcome",
      title: "Inspectors at the door",
      timeLabel: "Year 3",
      body: [
        "After months of hard bargaining, both sides accept a limited pilot: declared clusters above an agreed size are reported, and each country may request two site visits a year. Research on chip-level monitoring is funded jointly with universities in third countries.",
        "The first visits are awkward and heavily choreographed. Neither side shows anything it does not want to. But the process itself becomes routine, and the western China facility turns out to host a mix of commercial and research workloads.",
      ],
      events: [
        { when: "Month 26", text: "Verification pilot agreed after a leaders' call." },
        { when: "Month 31", text: "First reciprocal site visits completed." },
        { when: "Month 34", text: "Joint research programme on chip monitoring announced." },
      ],
      reactions: [
        { stakeholderId: "researchers", stance: "supportive", reaction: "Welcome the first real test of AI verification methods." },
        { stakeholderId: "uslabs", stance: "concerned", reaction: "Ask for protections so visiting officials cannot learn proprietary techniques." },
        { stakeholderId: "cnlabs", stance: "mixed", reaction: "Accept visits but lobby for relaxation of chip controls in return." },
      ],
      outcome: {
        immediate: ["Verification moves from theory to limited practice.", "The deal becomes harder to attack as blind trust."],
        unintended: ["Labs on both sides start building outside declared clusters to avoid scrutiny."],
      },
      metrics: { coordination: 2, stability: 2, race: -1, predictability: 2, separation: -1, allies: 0, support: 1, inclusion: 1 },
      next: "succeed-y5-deepen",
    },
    "succeed-y5-deepen": {
      id: "succeed-y5-deepen",
      kind: "ending",
      title: "Managed rivalry",
      timeLabel: "Year 5",
      body: [
        "Five years on, the US and China remain competitors. Chip controls still exist, though changes are announced in advance. Both countries run frontier models through shared tests, and a small inspection regime works imperfectly but steadily.",
        "Other countries, including several allies, join the evaluation protocol. The incident line has been used three times, once to stop a misattributed cyber incident from escalating.",
        "Nobody calls it trust. Officials prefer “managed rivalry”: competition inside guardrails that both sides have chosen to keep.",
      ],
      outcome: {
        longTerm: [
          "AI safety testing becomes an international practice, not just a national one.",
          "Verification remains partial, but improves with each round.",
          "Competition continues, with fewer surprises.",
        ],
        unintended: ["The regime favours the two superpowers; smaller countries mostly adopt rules they did not write."],
      },
      metrics: { coordination: 2, stability: 2, race: -1, predictability: 2, separation: 0, allies: 1, support: 1, inclusion: 1 },
    },
    "succeed-y3-narrow": {
      id: "succeed-y3-narrow",
      kind: "outcome",
      title: "A useful, fragile habit",
      timeLabel: "Year 3",
      body: [
        "The facility question fades from the news. The working group keeps meeting, and joint tests catch two more dangerous capabilities before release.",
        "But a leaked U.S. intelligence assessment later suggests the facility did host an undeclared run. Your counterparts deny it. The working group survives, but reporting commitments are now widely treated as voluntary.",
      ],
      events: [
        { when: "Month 27", text: "Facility issue raised in a private meeting." },
        { when: "Month 30", text: "Joint tests flag a cyber capability in a new model." },
        { when: "Month 35", text: "Leaked assessment reignites debate in Congress." },
      ],
      reactions: [
        { stakeholderId: "congress", stance: "opposed", reaction: "Pass a non-binding resolution calling the framework unverifiable." },
        { stakeholderId: "researchers", stance: "mixed", reaction: "Defend the tests as valuable even without verification." },
        { stakeholderId: "president", stance: "concerned", reaction: "Asks whether the deal is still worth its political cost." },
      ],
      outcome: {
        immediate: ["Safety testing keeps working.", "The reporting pillar loses credibility."],
        unintended: ["Each side quietly assumes the other is under-reporting, which raises race pressure."],
      },
      metrics: { coordination: 1, stability: 1, race: 0, predictability: 1, separation: 0, allies: 0, support: -1, inclusion: 0 },
      next: "succeed-y5-narrow",
    },
    "succeed-y5-narrow": {
      id: "succeed-y5-narrow",
      kind: "ending",
      title: "A thin but durable floor",
      timeLabel: "Year 5",
      body: [
        "The framework still exists. Joint testing of dangerous capabilities continues and is respected by scientists in both countries. The incident line works. Everything else is contested.",
        "Export rules have become less predictable again as each side reacts to suspicions about the other. The deal sets a floor on the worst risks without changing the shape of the rivalry above it.",
      ],
      outcome: {
        longTerm: ["A narrow safety floor survives political turbulence.", "Competition over compute intensifies around it."],
        unintended: ["The ambiguity you accepted in Year 2 became the template for how both sides treat inconvenient facts."],
      },
      metrics: { coordination: 1, stability: 1, race: 1, predictability: 0, separation: 1, allies: 0, support: 0, inclusion: 0 },
    },

    /* ----------------------------- B. FAILS ----------------------------- */
    "fail-y1": {
      id: "fail-y1",
      kind: "outcome",
      title: "The talks collapse",
      timeLabel: "Year 1",
      body: [
        "The summit ends without an agreement. Your counterparts insist that safety cooperation must come with relaxed chip controls; your president will not accept that linkage.",
        "Within weeks, Washington tightens controls on advanced chips and on remote access to them through cloud services. Beijing announces new subsidies for domestic chipmakers and restricts exports of some materials used in electronics.",
      ],
      events: [
        { when: "Day 1", text: "Summit ends with separate, conflicting statements." },
        { when: "Week 5", text: "New U.S. restrictions on cloud access to advanced chips." },
        { when: "Month 3", text: "China expands its national chip investment programme." },
        { when: "Month 9", text: "Planned scientific exchange on AI safety cancelled." },
      ],
      reactions: [
        { stakeholderId: "congress", stance: "supportive", reaction: "Praise the president for refusing to trade away export controls." },
        { stakeholderId: "chipmakers", stance: "concerned", reaction: "Warn of lost revenue and retaliation against their supply chains." },
        { stakeholderId: "cnlabs", stance: "opposed", reaction: "Shift to domestic chips and more efficient training methods." },
        { stakeholderId: "researchers", stance: "concerned", reaction: "Lose their last official channel to Chinese counterparts." },
      ],
      outcome: {
        immediate: ["Controls tighten on both sides.", "Official AI safety dialogue stops."],
        unintended: ["Chinese labs focus harder on efficiency, partly offsetting their hardware disadvantage."],
      },
      metrics: { coordination: -2, stability: -1, race: 2, predictability: -1, separation: 2, allies: 0, support: 1, inclusion: -1 },
      next: "fail-y2",
    },
    "fail-y2": {
      id: "fail-y2",
      kind: "decision",
      title: "Two technology blocs",
      timeLabel: "Year 2",
      body: [
        "Supply chains are splitting. Allies are being asked by both sides to choose standards, chips and cloud providers. Several countries in Southeast Asia, the Middle East and Latin America say they want to buy from both.",
        "A minor AI incident — a widely used agent misbehaving in financial systems in a third country — is blamed by each side on the other's model. With no channel, the argument plays out on social media.",
      ],
      reactions: [
        { stakeholderId: "allies", stance: "concerned", reaction: "Ask Washington for a clearer, more stable framework before they commit." },
        { stakeholderId: "uslabs", stance: "mixed", reaction: "Benefit from less Chinese competition in some markets, lose it in others." },
      ],
      prompt: "Without a deal, what is your strategy for the next three years?",
      choices: [
        {
          id: "tighten",
          label: "Tighten and align allies",
          summary: "Expand controls to more chips and cloud services, and press allies to adopt matching rules.",
          argumentsFor: [
            "Compute is concentrated and controllable; researchers describe it as detectable, excludable and quantifiable.",
            "Aligned allied controls are harder to evade than U.S. controls alone.",
            "Slows the spread of the most capable systems to a rival.",
          ],
          argumentsAgainst: [
            "Accelerates China's push for self-sufficiency.",
            "Allies' companies bear real costs and may resist.",
            "Leaves no channel for managing shared risks.",
          ],
          assumptions: [
            "Controls slow rivals more than they spur them.",
            "Allies will accept costs for shared security.",
          ],
          next: "fail-y3-tighten",
        },
        {
          id: "rebuild",
          label: "Rebuild from below",
          summary: "Keep controls but support scientist-to-scientist dialogue and push AI safety into multilateral forums where both countries participate.",
          argumentsFor: [
            "Keeps some contact alive while official talks are frozen.",
            "Multilateral forums let other countries share the agenda.",
            "Scientific consensus on risks can outlast political cycles.",
          ],
          argumentsAgainst: [
            "Informal dialogue has no authority.",
            "Multilateral processes are slow.",
            "Critics may see it as mixed signals.",
          ],
          assumptions: [
            "Technical communities can influence governments over time.",
            "Both countries will keep participating in international forums.",
          ],
          next: "fail-y3-rebuild",
        },
      ],
      sourceIds: ["sastry-compute"],
    },
    "fail-y3-tighten": {
      id: "fail-y3-tighten",
      kind: "outcome",
      title: "Walls get higher",
      timeLabel: "Year 3",
      body: [
        "Most close allies adopt rules similar to the U.S. controls after long negotiations. Some carve out exceptions for their own companies.",
        "Chinese chipmakers improve faster than many analysts expected, though they still trail the frontier. Chinese labs release capable open-weight models trained with fewer, less advanced chips.",
      ],
      events: [
        { when: "Month 25", text: "Expanded controls on advanced chips and cloud access take effect." },
        { when: "Month 29", text: "Two allies adopt matching rules." },
        { when: "Month 33", text: "A Chinese lab releases a strong open-weight model trained on domestic chips." },
      ],
      reactions: [
        { stakeholderId: "allies", stance: "mixed", reaction: "Comply, but complain about lost business and limited consultation." },
        { stakeholderId: "chipmakers", stance: "opposed", reaction: "Report falling China revenue and rising competition from Chinese suppliers." },
      ],
      outcome: {
        immediate: ["A larger capability gap at the very frontier.", "Faster growth of a separate Chinese chip ecosystem."],
        unintended: ["Open-weight models from China spread widely in countries outside both blocs."],
      },
      metrics: { coordination: -2, stability: -1, race: 2, predictability: 0, separation: 2, allies: 1, support: 1, inclusion: -1 },
      next: "fail-y5-tighten",
    },
    "fail-y5-tighten": {
      id: "fail-y5-tighten",
      kind: "ending",
      title: "Two stacks",
      timeLabel: "Year 5",
      body: [
        "The world runs on two increasingly separate AI technology stacks: chips, cloud, models and standards. The U.S.-led bloc keeps a lead at the frontier. The Chinese stack is cheaper and more widely adopted in parts of the world.",
        "There is no shared testing and no incident channel. Each side evaluates its own models against its own standards. When something goes wrong across the divide, nobody knows who to call.",
      ],
      outcome: {
        longTerm: ["Frontier lead maintained, at the cost of a divided global market.", "Shared safety coordination close to zero."],
        unintended: ["Countries outside both blocs gain leverage by playing them against each other."],
      },
      metrics: { coordination: -2, stability: -2, race: 2, predictability: 0, separation: 2, allies: 1, support: 0, inclusion: -1 },
    },
    "fail-y3-rebuild": {
      id: "fail-y3-rebuild",
      kind: "outcome",
      title: "Back channels",
      timeLabel: "Year 3",
      body: [
        "Scientists from both countries meet regularly in neutral venues, with quiet government approval. They publish joint statements on evaluation methods and on risks they agree are serious.",
        "In international forums, both governments support a modest text on AI safety testing. Export controls continue to tighten in parallel, which Chinese officials call contradictory.",
      ],
      events: [
        { when: "Month 26", text: "First scientists' dialogue held in a third country." },
        { when: "Month 30", text: "Joint scientific statement on dangerous-capability testing." },
        { when: "Month 34", text: "Multilateral text on AI testing adopted with both countries' support." },
      ],
      reactions: [
        { stakeholderId: "researchers", stance: "supportive", reaction: "Treat the dialogue as a lifeline and publish widely." },
        { stakeholderId: "counterpart", stance: "mixed", reaction: "Allow participation while criticising U.S. chip policy." },
        { stakeholderId: "congress", stance: "concerned", reaction: "Question whether scientific exchange leaks sensitive knowledge." },
      ],
      outcome: {
        immediate: ["Some shared understanding of risks is rebuilt.", "No change to the chip competition."],
        unintended: ["The scientific dialogue becomes the only reliable source of information about the other side's safety practices."],
      },
      metrics: { coordination: 0, stability: 0, race: 1, predictability: -1, separation: 1, allies: 0, support: 0, inclusion: 1 },
      next: "fail-y5-rebuild",
    },
    "fail-y5-rebuild": {
      id: "fail-y5-rebuild",
      kind: "ending",
      title: "Science diplomacy through the back door",
      timeLabel: "Year 5",
      body: [
        "There is still no US–China AI agreement. But a network of scientists, multilateral texts and informal contacts keeps the two sides talking about the most serious risks.",
        "When a new government in either capital wants a deal, it will not start from zero. Whether that day comes is a political question, not a technical one.",
      ],
      outcome: {
        longTerm: ["A foundation for future agreement exists.", "Competition continues largely unchecked."],
        unintended: ["Informal channels depend on a few individuals; if they leave, the network may not survive."],
      },
      metrics: { coordination: 0, stability: 0, race: 1, predictability: -1, separation: 1, allies: 0, support: 0, inclusion: 1 },
    },

    /* ---------------------------- C. PARTIAL ---------------------------- */
    "partial-y1": {
      id: "partial-y1",
      kind: "outcome",
      title: "Half a deal",
      timeLabel: "Year 1",
      body: [
        "The leaders agree on what both can accept: a joint statement on AI risks, an exchange of safety-evaluation methods between government institutes, and a crisis line for AI incidents. They also reaffirm human control over nuclear launch decisions.",
        "Export controls are not mentioned. Within months, the U.S. adds new restrictions, and China expands support for domestic chips. Both sides describe the deal as a success.",
      ],
      events: [
        { when: "Month 1", text: "Joint statement and crisis line announced." },
        { when: "Month 5", text: "Evaluation institutes exchange methods documents." },
        { when: "Month 8", text: "New chip restrictions announced separately." },
      ],
      reactions: [
        { stakeholderId: "chipmakers", stance: "concerned", reaction: "Note that nothing in the deal makes export policy more predictable." },
        { stakeholderId: "researchers", stance: "mixed", reaction: "Welcome the institutes' exchange but call the rest thin." },
        { stakeholderId: "congress", stance: "supportive", reaction: "Accept the deal because it leaves export controls untouched." },
      ],
      outcome: {
        immediate: ["Limited safety cooperation begins.", "Chip competition continues at full speed."],
        unintended: ["The crisis line exists, but staff on both sides are unsure what counts as an AI incident."],
      },
      metrics: { coordination: 1, stability: 1, race: 1, predictability: -1, separation: 1, allies: 0, support: 1, inclusion: 0 },
      sourceIds: ["lima-readout-2024"],
      next: "partial-y2",
    },
    "partial-y2": {
      id: "partial-y2",
      kind: "decision",
      title: "An incident in a third country",
      timeLabel: "Year 2",
      body: [
        "An autonomous AI agent disrupts a port's logistics systems in a Southeast Asian country. Early analysis suggests the agent was built on an open-weight model and run through cloud services in several jurisdictions. Commentators in both countries blame the other side.",
        "The crisis line has never been used for a real event. Your intelligence agencies have partial evidence pointing to a criminal group, not a state.",
      ],
      reactions: [
        { stakeholderId: "counterpart", stance: "concerned", reaction: "Signal privately that they are also investigating and would accept a call." },
        { stakeholderId: "allies", stance: "concerned", reaction: "Ask for a joint response so the incident does not become a superpower blame game." },
      ],
      prompt: "How do you respond?",
      choices: [
        {
          id: "joint",
          label: "Use the channel for a joint investigation",
          summary: "Call your counterparts, share technical indicators, and propose a joint finding with the affected country.",
          argumentsFor: [
            "Exactly the situation the channel was created for.",
            "A shared finding reduces the chance of escalation.",
            "Including the affected country builds wider legitimacy.",
          ],
          argumentsAgainst: [
            "Sharing indicators may reveal intelligence sources and methods.",
            "If the other side is implicated, a joint finding may whitewash it.",
            "Domestic critics may call it naive.",
          ],
          assumptions: [
            "The other side will share honestly.",
            "The incident was not state-directed.",
          ],
          next: "partial-y3-joint",
        },
        {
          id: "unilateral",
          label: "Investigate alone and attribute publicly",
          summary: "Conduct your own investigation with allies and publish your findings, whatever they show.",
          argumentsFor: [
            "Protects intelligence methods.",
            "Public attribution can deter future misuse.",
            "Keeps you independent of a rival's version of events.",
          ],
          argumentsAgainst: [
            "Leaves the crisis line unused and signals it is not taken seriously.",
            "A public finding the other side rejects can escalate tensions.",
            "Attribution of AI incidents is often uncertain.",
          ],
          assumptions: [
            "Your evidence will be strong enough to persuade others.",
            "The channel is not needed to manage escalation.",
          ],
          next: "partial-y3-unilateral",
        },
      ],
    },
    "partial-y3-joint": {
      id: "partial-y3-joint",
      kind: "outcome",
      title: "The first call",
      timeLabel: "Year 3",
      body: [
        "The call is tense but useful. Both sides share indicators. Together with the affected country, they conclude that a criminal group misused publicly available models through rented cloud infrastructure.",
        "The joint finding gives officials in both capitals political cover to propose more cooperation on agent safety and cloud misuse. Chip controls remain untouched.",
      ],
      events: [
        { when: "Month 24", text: "Crisis line used for the first time." },
        { when: "Month 26", text: "Joint finding published with the affected country." },
        { when: "Month 32", text: "Working group on AI agent safety established." },
      ],
      reactions: [
        { stakeholderId: "allies", stance: "supportive", reaction: "Praise the inclusion of the affected country." },
        { stakeholderId: "congress", stance: "mixed", reaction: "Accept the outcome but scrutinise what intelligence was shared." },
        { stakeholderId: "uslabs", stance: "supportive", reaction: "Offer engineers to the new agent safety working group." },
      ],
      outcome: {
        immediate: ["The channel proves its value.", "Cooperation expands into agent safety."],
        unintended: ["Criminal misuse becomes the main framing, while state uses of AI receive less attention."],
      },
      metrics: { coordination: 1, stability: 2, race: 1, predictability: 0, separation: 1, allies: 1, support: 0, inclusion: 1 },
      next: "partial-y5-joint",
    },
    "partial-y5-joint": {
      id: "partial-y5-joint",
      kind: "ending",
      title: "Cooperation by necessity",
      timeLabel: "Year 5",
      body: [
        "The partial deal has grown, one incident at a time. The two countries now cooperate on AI agent safety, cross-border incidents and evaluation methods. They still compete hard on chips, cloud capacity and frontier models.",
        "Some argue this is the realistic model for great-power AI governance: practical cooperation on shared threats, competition everywhere else. Others warn that it leaves the most dangerous dynamic — the race itself — unaddressed.",
      ],
      outcome: {
        longTerm: ["Incident management improves.", "The underlying race continues."],
        unintended: ["Cooperation grows only after harm occurs, so each step is reactive."],
      },
      metrics: { coordination: 1, stability: 2, race: 1, predictability: 0, separation: 1, allies: 1, support: 1, inclusion: 1 },
    },
    "partial-y3-unilateral": {
      id: "partial-y3-unilateral",
      kind: "outcome",
      title: "Competing stories",
      timeLabel: "Year 3",
      body: [
        "Your investigation concludes that a criminal group was responsible, but notes the agent was built on a Chinese open-weight model. Beijing publishes its own findings emphasising that the cloud services used were American.",
        "Both reports are partly right. Neither side accepts the other's. The affected country says it was treated as a stage for superpower messaging.",
      ],
      events: [
        { when: "Month 25", text: "U.S. and allied attribution report published." },
        { when: "Month 26", text: "Chinese report published, emphasising U.S. cloud providers." },
        { when: "Month 30", text: "Crisis line staff on both sides reassigned." },
      ],
      reactions: [
        { stakeholderId: "allies", stance: "concerned", reaction: "Question whether the crisis line has any purpose." },
        { stakeholderId: "cnlabs", stance: "opposed", reaction: "Reject the implication that open release caused the incident." },
        { stakeholderId: "researchers", stance: "concerned", reaction: "Warn that politicised attribution makes future incidents more dangerous." },
      ],
      outcome: {
        immediate: ["Intelligence methods protected.", "Trust in the partial deal erodes."],
        unintended: ["Open-weight models and cloud providers both become targets of new national restrictions."],
      },
      metrics: { coordination: 0, stability: -1, race: 1, predictability: -1, separation: 1, allies: 0, support: 1, inclusion: -1 },
      next: "partial-y5-unilateral",
    },
    "partial-y5-unilateral": {
      id: "partial-y5-unilateral",
      kind: "ending",
      title: "The channel nobody uses",
      timeLabel: "Year 5",
      body: [
        "The joint statement and the crisis line still exist on paper. In practice, neither side uses them. Evaluation methods exchanges stopped after the incident.",
        "When officials later argue for a new agreement, sceptics point to this one as proof that partial deals achieve little. Supporters reply that it was never given a chance.",
      ],
      outcome: {
        longTerm: ["Agreements without regular use decay.", "Chip competition defines the relationship."],
        unintended: ["The failed deal makes the next one harder to propose."],
      },
      metrics: { coordination: -1, stability: -1, race: 2, predictability: -1, separation: 2, allies: 0, support: 0, inclusion: -1 },
    },
  },
  reflection: [
    "Which assumption did your preferred future depend on most — trust, verification, or domestic politics?",
    "In the paths you explored, did safety cooperation and chip competition reinforce each other or undermine each other?",
    "Who outside the US and China gained or lost in the future you chose?",
  ],
  discussion: [
    "Is a narrow agreement that survives better than an ambitious one that collapses? What would change your answer?",
    "Should export controls ever be part of a bargain over AI safety cooperation?",
    "How much should a government trust commitments it cannot verify, when the alternative is no commitments at all?",
  ],
  sources: [
    ...pick("bletchley", "unAiResolution", "bis2022", "bisDiffusion", "aiActionPlan", "wasilVerification", "shavitChinchilla", "sastryCompute", "intlSafetyReport"),
    limaReadout,
    bisRescission,
    nvidia10k,
  ],
  related: {
    scenarios: ["who-controls-compute", "ai-nuclear-arms-race", "government-control-of-labs", "ai-compute-nvidia", "open-model-dilemma"],
  },
};
