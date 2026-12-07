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
  note: "The two leaders affirmed the need to maintain human control over the decision to use nuclear weapons.",
};
const politicalDeclaration: Source = {
  id: "political-declaration-military-ai",
  title: "Political Declaration on Responsible Military Use of Artificial Intelligence and Autonomy",
  publisher: "U.S. Department of State, Bureau of Arms Control, Deterrence, and Stability (archived)",
  url: "https://2021-2025.state.gov/political-declaration-on-responsible-military-use-of-artificial-intelligence-and-autonomy/",
  kind: "government",
  note: "A U.S.-led, non-binding set of principles for military AI.",
};
const genesisMission: Source = {
  id: "genesis-mission",
  title: "Executive Order 14363: Launching the Genesis Mission",
  publisher: "The White House",
  url: "https://www.whitehouse.gov/presidential-actions/2025/11/launching-the-genesis-mission/",
  date: "2025-11-24",
  kind: "government",
  note: "Compares the urgency of an AI-for-science effort to the Manhattan Project.",
};

const metrics = [
  { key: "stability", label: "Strategic stability", higherMeans: "Less incentive for any state to strike first or escalate in a crisis" },
  { key: "accidents", label: "Accident prevention", higherMeans: "Lower risk of serious AI accidents from rushed or poorly tested systems" },
  { key: "proliferation", label: "Proliferation control", higherMeans: "Dangerous capabilities spread more slowly to additional states and non-state actors" },
  { key: "verification", label: "Verification confidence", higherMeans: "States can better check whether others keep their commitments" },
  { key: "lead", label: "Relative capability lead", higherMeans: "Your country is further ahead of its main rival (not inherently good or bad)" },
  { key: "cooperation", label: "International cooperation", higherMeans: "More joint institutions, dialogue and shared rules" },
  { key: "benefits", label: "Shared civilian benefits", higherMeans: "More countries gain access to beneficial uses of AI" },
];

export const aiNuclearArmsRace: Scenario = {
  id: "ai-nuclear-arms-race",
  title: "Is AI a New Nuclear Arms Race?",
  subtitle: "The nuclear analogy shapes AI policy. Where does it hold, and where does it break?",
  description:
    "An analytical investigation into one of the most influential — and contested — comparisons in AI policy. Examine proliferation, verification, attribution, deterrence, accidents and competitive incentives, then advise a government choosing between a race, an arms-control regime, verification-first cooperation, or a deterrence posture.",
  track: "futures",
  category: "geopolitics",
  audience: ["high-school", "university", "adult", "researcher", "educator"],
  difficulty: "advanced",
  minutes: 35,
  roleLabel: "Strategic adviser to a national security council",
  objectives: [
    "Explain why policymakers and researchers compare AI to nuclear weapons, and why others reject the comparison.",
    "Compare how proliferation, verification and attribution work for nuclear weapons and for AI systems.",
    "Evaluate deterrence proposals for AI, including their assumptions and risks.",
    "Identify the key differences between nuclear weapons and AI that limit the analogy.",
  ],
  tags: ["arms control", "nuclear analogy", "deterrence", "verification", "geopolitics", "proliferation"],
  status: "possible-future",
  publication: "published",
  version: 1,
  lastReviewed: "2026-12-06",
  cover: "atom",
  chapters: [
    {
      id: "analogy",
      title: "Why the comparison keeps coming up",
      status: "research",
      sourceIds: ["superintelligence-strategy", "uscc-2024", "genesis-mission"],
      body: [
        "Nuclear history offers the most familiar model for a technology that could shift the global balance of power. So the analogy appears often in AI policy.",
        "In 2024 the U.S.-China Economic and Security Review Commission recommended a Manhattan Project-like programme for artificial general intelligence. In 2025 a U.S. executive order launching an AI-for-science effort compared its urgency to the Manhattan Project.",
        "In 2025 Dan Hendrycks, Eric Schmidt and Alexandr Wang proposed a strategy explicitly modelled on nuclear thinking, built on deterrence, nonproliferation and competitiveness. It is an influential proposal, and a contested one.",
      ],
      points: [
        "An analogy can clarify a problem, or smuggle in assumptions that do not fit.",
        "This investigation treats the nuclear comparison as a hypothesis to test, not a conclusion.",
      ],
    },
    {
      id: "proliferation",
      title: "Proliferation: atoms versus bits",
      status: "research",
      sourceIds: ["npt", "sastry-compute"],
      body: [
        "Building a nuclear weapon requires fissile material, which is scarce, physical and hard to produce. The Treaty on the Non-Proliferation of Nuclear Weapons is built around controlling that material.",
        "AI is different in one crucial way: a trained model is a file. Once model weights are published or stolen, they can be copied endlessly at almost no cost.",
        "But training a frontier model is physical. It needs huge numbers of specialised chips, made through a highly concentrated supply chain. Researchers argue this makes compute the closest thing AI has to fissile material — a chokepoint, though an imperfect one.",
      ],
      points: [
        "Nuclear: the main barrier is producing scarce fissile material.",
        "AI: the hard part is training compute; the result can spread like software.",
      ],
    },
    {
      id: "verification",
      title: "Verification: can anyone check?",
      status: "research",
      sourceIds: ["npt", "wasil-verification", "shavit-chinchilla"],
      body: [
        "Under the NPT, non-nuclear-weapon states accept safeguards administered by the International Atomic Energy Agency, designed to verify that nuclear material is not diverted to weapons.",
        "Wasil and colleagues examined ten possible methods for verifying AI agreements, grouped into national technical means, methods needing access to another country's facilities, and methods built into hardware. For each, they identified possible evasion techniques.",
        "Shavit proposed verifying rules on large training runs by monitoring chips: firmware that records evidence of what a chip was used for, plus tracking of the chip supply chain. These ideas are promising but largely untested at scale.",
      ],
    },
    {
      id: "attribution",
      title: "Attribution: who did it?",
      status: "research",
      body: [
        "A nuclear explosion is unmistakable, and only a small number of states could plausibly have caused it. That narrows the question of responsibility.",
        "Harms involving AI are usually far less clear. A cyberattack, a disinformation campaign or a failure in critical infrastructure might involve AI tools, but proving which model was used, by whom, and on whose orders is often impossible.",
        "Weak attribution undermines deterrence. It is hard to threaten retaliation for an act you cannot pin on anyone, and easy to blame the wrong party.",
      ],
    },
    {
      id: "deterrence",
      title: "Deterrence: does MAD translate?",
      status: "research",
      sourceIds: ["superintelligence-strategy"],
      body: [
        "Nuclear deterrence rests on mutual assured destruction: no state can strike first without facing devastating retaliation.",
        "Hendrycks, Schmidt and Wang propose an AI counterpart they call Mutual Assured AI Malfunction (MAIM): any state's aggressive bid for unilateral AI dominance would be met with preventive sabotage by rivals, from cyberattacks to, potentially, strikes on data centres. They argue this already describes the strategic picture.",
        "Critics raise several objections. It is unclear what counts as a destabilising project, so threats are hard to make credible and easy to misread. Preventive sabotage could itself trigger escalation. And unlike a nuclear arsenal, AI progress is gradual and diffuse, with no single line to deter.",
      ],
    },
    {
      id: "accidents",
      title: "Accidents and competitive incentives",
      status: "research",
      sourceIds: ["intl-safety-report", "lima-readout-2024", "political-declaration-military-ai"],
      body: [
        "Arms races create pressure to deploy before systems are fully understood. In AI, that pressure applies to companies competing for markets as well as states competing for advantage.",
        "The International AI Safety Report describes risks from malfunction and loss of control alongside malicious use, while stressing deep uncertainty about how severe they will become.",
        "Where AI meets nuclear weapons directly, governments have found some common ground. In November 2024 the U.S. and Chinese leaders affirmed the need to maintain human control over decisions to use nuclear weapons. The U.S. has also promoted a non-binding political declaration on responsible military use of AI.",
      ],
    },
    {
      id: "differences",
      title: "Where the analogy breaks",
      status: "research",
      body: [
        "The nuclear comparison captures something real about high stakes, rivalry and the need for restraint. But the differences are large enough that policies copied directly from nuclear arms control may fail.",
      ],
      points: [
        "AI is overwhelmingly civilian and commercial; nuclear weapons are purely military.",
        "Private companies, not governments, lead frontier AI development.",
        "AI benefits are broad and immediate; restricting it has real costs for health, science and the economy.",
        "There is no single, observable threshold like a nuclear test.",
        "AI capabilities can spread as software once created; nuclear material cannot.",
        "Capabilities improve continuously and quickly, so agreed limits may be outdated within months.",
        "Some nuclear tools — controlling a scarce physical input, verification, hotlines — may still adapt to AI via compute.",
      ],
    },
  ],
  stakeholders: [
    { id: "cabinet", name: "Your national security council", role: "Senior ministers and the head of government", priorities: ["National security", "Economic strength", "Avoiding catastrophe"], perspective: "Divided between those who see a race to win and those who see a risk to manage." },
    { id: "rival", name: "Rival power", role: "Your main strategic competitor", priorities: ["Not falling behind", "Security against coercion", "Economic growth"], perspective: "Assumes your country seeks dominance, and plans accordingly." },
    { id: "military", name: "Defence establishment", role: "Armed forces and defence planners", priorities: ["Military advantage", "Reliable systems", "Freedom of action"], perspective: "Want AI integrated into defence quickly but are wary of unreliable systems in high-stakes roles." },
    { id: "labs", name: "Frontier AI labs", role: "Private developers", priorities: ["Commercial growth", "Talent", "Avoiding heavy restrictions"], perspective: "Do not see themselves as weapons makers, but know their work has security implications." },
    { id: "allies", name: "Allied governments", role: "Treaty partners", priorities: ["Protection", "Access to technology", "A voice in the rules"], perspective: "Worry about being dragged into a race or left out of a deal." },
    { id: "experts", name: "Arms-control and AI researchers", role: "Academia and think tanks", priorities: ["Stability", "Verification", "Evidence-based policy"], perspective: "Split over whether nuclear lessons apply, but agree that miscalculation is a central risk." },
    { id: "nonaligned", name: "Non-aligned states", role: "Countries outside both blocs", priorities: ["Access to AI benefits", "Not being forced to choose sides", "A say in global rules"], perspective: "Fear that a superpower race or a superpower deal will both leave them behind." },
  ],
  metrics,
  startNode: "decide",
  nodes: {
    decide: {
      id: "decide",
      kind: "decision",
      title: "The strategy review",
      timeLabel: "Year 0",
      body: [
        "Your intelligence services assess that your rival is roughly a year behind your country's best AI labs, and closing. Your defence ministry wants a national AI strategy that treats frontier AI as a strategic technology.",
        "You have been asked to recommend an overall posture. Each draws on a different reading of nuclear history.",
      ],
      callout: { title: "Illustrative future", text: "The strategy choice and the events that follow are a possible future, written to explore trade-offs. The background chapters describe real research and policy.", tone: "warning" },
      prompt: "Which strategy do you recommend?",
      choices: [
        {
          id: "race",
          label: "A. Race to stay ahead",
          summary: "Pour public money into frontier AI, tighten controls on chips, and aim for a decisive and lasting lead.",
          argumentsFor: [
            "A clear lead may deter rivals and let you set global norms.",
            "Rivals are investing heavily regardless of your choice.",
            "Leading developers can shape safety standards from a position of strength.",
          ],
          argumentsAgainst: [
            "Races create pressure to cut safety corners.",
            "A rival who fears falling permanently behind may take risky steps.",
            "Unlike nuclear weapons, AI capabilities may diffuse quickly, making a lasting lead uncertain.",
          ],
          assumptions: ["A lead can be maintained for years.", "Your rival will accept being behind rather than escalate."],
          next: "race-y1",
        },
        {
          id: "regime",
          label: "B. An arms-control style regime",
          summary: "Propose a treaty limiting the scale of training runs and certain military uses, modelled on nuclear arms control.",
          argumentsFor: [
            "Arms control has reduced risks before, as the NPT shows.",
            "Clear limits reduce uncertainty about each side's intentions.",
            "Gives non-aligned states a framework to join.",
          ],
          argumentsAgainst: [
            "AI is mostly civilian; limits could block beneficial uses.",
            "Verification tools for AI are immature.",
            "Limits based on today's compute may be obsolete quickly as efficiency improves.",
          ],
          assumptions: ["Training scale is a good proxy for danger.", "Major powers will accept binding limits."],
          next: "regime-y1",
        },
        {
          id: "verify",
          label: "C. Verification first",
          summary: "Start small: build joint verification tools — compute reporting, chip tracking, shared evaluations — before negotiating any limits.",
          argumentsFor: [
            "Builds the trust and tools that any later agreement would need.",
            "Concrete technical cooperation is easier to start than a treaty.",
            "Draws on published research on verification methods.",
          ],
          argumentsAgainst: [
            "Slow; capabilities may advance faster than verification.",
            "Rivals may use it to learn about your capabilities.",
            "Could become a substitute for real restraint.",
          ],
          assumptions: ["Verification technology can mature in time.", "Both sides prefer some transparency to none."],
          next: "verify-y1",
        },
        {
          id: "deter",
          label: "D. A deterrence posture",
          summary: "Declare that you will act to disrupt any rival bid for unilateral AI dominance, and invest in the capabilities to do so.",
          argumentsFor: [
            "Some researchers argue mutual vulnerability already exists and should be made stable.",
            "May discourage reckless dashes for dominance.",
            "Does not require trust or treaties.",
          ],
          argumentsAgainst: [
            "Thresholds for action are vague, raising the risk of miscalculation.",
            "Preventive sabotage could itself trigger escalation.",
            "Weak attribution makes deterrent threats hard to target.",
          ],
          assumptions: ["Both sides can recognise a destabilising project.", "Threats will deter rather than provoke."],
          next: "deter-y1",
        },
      ],
      sourceIds: ["superintelligence-strategy", "npt", "wasil-verification"],
    },

    /* ------------------------------ A. RACE ------------------------------ */
    "race-y1": {
      id: "race-y1",
      kind: "outcome",
      title: "Full speed",
      timeLabel: "Year 1",
      body: [
        "Public funding for frontier AI rises sharply. Labs are given access to government compute and fast-tracked approvals. Chip controls tighten further.",
        "Your rival responds with its own national programme. Both sides' labs compress safety testing to keep pace, and two minor incidents involving rushed deployments are quietly reported.",
      ],
      events: [
        { when: "Month 2", text: "National AI acceleration programme announced." },
        { when: "Month 5", text: "Rival announces matching investment." },
        { when: "Month 11", text: "Two deployment incidents traced to shortened testing." },
      ],
      reactions: [
        { stakeholderId: "military", stance: "supportive", reaction: "Welcome rapid integration of AI into defence planning." },
        { stakeholderId: "experts", stance: "concerned", reaction: "Warn of classic arms-race dynamics." },
        { stakeholderId: "nonaligned", stance: "opposed", reaction: "Complain that both powers are hoarding compute." },
      ],
      outcome: {
        immediate: ["Your lead widens.", "Safety margins shrink on both sides."],
        unintended: ["Labs in both countries cite the race to justify skipping tests."],
      },
      metrics: { stability: -1, accidents: -1, proliferation: 0, verification: -1, lead: 2, cooperation: -2, benefits: 0 },
      next: "race-y2",
    },
    "race-y2": {
      id: "race-y2",
      kind: "decision",
      title: "Closing the gap",
      timeLabel: "Year 2",
      body: [
        "Despite your lead, intelligence suggests the rival has found efficiency gains that let it train strong models with fewer chips. The gap is narrowing.",
        "Your defence ministry argues for an even bigger push. Some officials suggest using your lead to negotiate while you still have one.",
      ],
      prompt: "What do you recommend now?",
      choices: [
        {
          id: "accelerate",
          label: "Accelerate further",
          summary: "Double investment and integrate frontier AI more deeply into military systems to lock in advantage.",
          argumentsFor: ["Maintains the lead that the strategy depends on.", "Signals determination to the rival."],
          argumentsAgainst: ["Intensifies the race and the pressure to cut corners.", "Integrating immature AI into military systems raises accident risk."],
          assumptions: ["More money will restore the gap.", "Military AI can be made reliable quickly."],
          next: "race-end-accelerate",
        },
        {
          id: "negotiate",
          label: "Negotiate from strength",
          summary: "Offer talks on testing standards and military AI limits while you still hold a lead.",
          argumentsFor: ["A lead is a bargaining asset that may not last.", "Shared testing would reduce accident risk on both sides."],
          argumentsAgainst: ["The rival may stall talks until it catches up.", "Domestic critics may see it as giving up the lead."],
          assumptions: ["The rival prefers some limits to an open-ended race.", "Agreed testing can be verified well enough."],
          next: "race-end-negotiate",
        },
      ],
    },
    "race-end-accelerate": {
      id: "race-end-accelerate",
      kind: "ending",
      title: "The tightening spiral",
      timeLabel: "Year 5",
      body: [
        "Both countries now field AI throughout their militaries and economies. The lead changes hands on different benchmarks every few months. Neither side trusts the other's systems or intentions.",
        "A false alarm in an AI-assisted early-warning system causes a tense day before humans override it. It is the closest call yet, and both sides keep racing.",
      ],
      events: [
        { when: "Year 3", text: "Military AI integration accelerates on both sides." },
        { when: "Year 4", text: "Rival matches your best model on key benchmarks." },
        { when: "Year 5", text: "AI-assisted early-warning false alarm." },
      ],
      outcome: {
        longTerm: ["No durable lead for anyone.", "High accident and escalation risk."],
        unintended: ["The race made the nuclear analogy more true by making AI more militarised."],
      },
      metrics: { stability: -2, accidents: -2, proliferation: -1, verification: -2, lead: 0, cooperation: -2, benefits: 0 },
    },
    "race-end-negotiate": {
      id: "race-end-negotiate",
      kind: "ending",
      title: "Talks from the top",
      timeLabel: "Year 5",
      body: [
        "After a year of hesitation, the rival agrees to talks on shared testing standards and limits on AI in nuclear command systems. A modest agreement follows.",
        "Competition continues, but with agreed testing and a crisis line. Some at home say the lead was wasted; others say it was spent wisely.",
      ],
      events: [
        { when: "Year 3", text: "Talks begin after months of preliminary contacts." },
        { when: "Year 4", text: "Agreement on testing standards and nuclear command limits." },
      ],
      outcome: {
        longTerm: ["Competition with guardrails.", "Reduced accident risk in the highest-stakes systems."],
        unintended: ["Labs outside the two countries are not bound by the agreed standards."],
      },
      metrics: { stability: 1, accidents: 1, proliferation: 0, verification: 0, lead: 1, cooperation: 1, benefits: 0 },
    },

    /* ----------------------------- B. REGIME ----------------------------- */
    "regime-y1": {
      id: "regime-y1",
      kind: "outcome",
      title: "A treaty on paper",
      timeLabel: "Year 1–2",
      body: [
        "After intense negotiation, major powers sign a treaty capping the size of training runs and banning AI control of nuclear launch decisions. Dozens of countries join.",
        "Verification relies on self-reporting and occasional inspections. Within a year, efficiency improvements let labs reach capped-scale capabilities with less compute than the treaty's threshold.",
      ],
      events: [
        { when: "Month 6", text: "Treaty opens for signature." },
        { when: "Month 14", text: "First self-reports submitted." },
        { when: "Month 20", text: "Researchers show capped capabilities reached below the threshold." },
      ],
      reactions: [
        { stakeholderId: "nonaligned", stance: "supportive", reaction: "Welcome a rule-based system with a seat at the table." },
        { stakeholderId: "labs", stance: "opposed", reaction: "Lobby against limits that also restrict civilian research." },
        { stakeholderId: "experts", stance: "mixed", reaction: "Praise the nuclear command provision; doubt the compute caps will last." },
      ],
      outcome: {
        immediate: ["A global framework exists.", "Its main limit is quickly outpaced by efficiency gains."],
        unintended: ["The treaty's compute threshold becomes a target to engineer around."],
      },
      metrics: { stability: 1, accidents: 1, proliferation: 1, verification: 0, lead: 0, cooperation: 2, benefits: -1 },
      next: "regime-end",
    },
    "regime-end": {
      id: "regime-end",
      kind: "ending",
      title: "A framework outpaced",
      timeLabel: "Year 5",
      body: [
        "The treaty survives, but its compute caps are renegotiated twice and still lag behind the technology. The provision banning AI control of nuclear launch decisions remains its most respected part.",
        "The experience shows both the value and the limits of the nuclear model: institutions and norms carry over, but limits tied to a fast-moving input do not.",
      ],
      outcome: {
        longTerm: ["Durable norms on the highest-stakes military uses.", "Weak limits on general capability growth."],
        unintended: ["Treaty limits restricted some civilian research in signatory states more than in non-signatories."],
      },
      metrics: { stability: 1, accidents: 1, proliferation: 0, verification: 0, lead: 0, cooperation: 1, benefits: -1 },
    },

    /* --------------------------- C. VERIFY FIRST --------------------------- */
    "verify-y1": {
      id: "verify-y1",
      kind: "outcome",
      title: "Building the instruments",
      timeLabel: "Year 1",
      body: [
        "Your government and your rival agree to a joint technical programme on verification. Scientists test methods for reporting large compute clusters, tracking chip shipments and running shared safety evaluations.",
        "There are no limits on anything yet. Critics on both sides call it a talking shop. Researchers call it the first serious attempt to find out what can actually be verified.",
      ],
      events: [
        { when: "Month 3", text: "Joint verification programme launched." },
        { when: "Month 8", text: "Pilot compute reporting for declared data centres." },
        { when: "Month 12", text: "First shared evaluation exercise." },
      ],
      reactions: [
        { stakeholderId: "experts", stance: "supportive", reaction: "See a chance to test ideas that have existed only on paper." },
        { stakeholderId: "military", stance: "concerned", reaction: "Worry about revealing capabilities to the rival." },
        { stakeholderId: "rival", stance: "mixed", reaction: "Participates but resists anything touching its chips directly." },
      ],
      outcome: {
        immediate: ["Practical verification research begins.", "No constraints on capabilities yet."],
        unintended: ["Joint work gives each side a clearer picture of the other's capabilities."],
      },
      metrics: { stability: 1, accidents: 0, proliferation: 0, verification: 1, lead: 0, cooperation: 1, benefits: 0 },
      sourceIds: ["wasil-verification", "shavit-chinchilla"],
      next: "verify-y2",
    },
    "verify-y2": {
      id: "verify-y2",
      kind: "decision",
      title: "Hardware on the table",
      timeLabel: "Year 2",
      body: [
        "The programme reaches its hardest question. Your experts say reliable verification requires mechanisms in the chips themselves. The rival will accept cloud and data-centre reporting, but refuses on-chip monitoring, calling it a backdoor.",
      ],
      prompt: "Do you accept partial verification or insist on hardware mechanisms?",
      choices: [
        {
          id: "partial",
          label: "Accept partial verification",
          summary: "Lock in data-centre and cloud reporting now, and keep researching hardware methods jointly.",
          argumentsFor: ["Something verifiable is better than nothing.", "Keeps the rival engaged."],
          argumentsAgainst: ["Undeclared facilities remain a blind spot.", "May lock in a weak standard."],
          assumptions: ["Most frontier training happens in identifiable large facilities."],
          next: "verify-end-partial",
        },
        {
          id: "insist",
          label: "Insist on hardware mechanisms",
          summary: "Make on-chip verification a condition for moving forward.",
          argumentsFor: ["Only hardware methods close the biggest loopholes.", "Sets a high bar for future agreements."],
          argumentsAgainst: ["The rival may walk away.", "Your own industry and allies may resist similar demands."],
          assumptions: ["The rival needs the programme more than you do.", "Hardware methods can be made secure."],
          next: "verify-end-insist",
        },
      ],
    },
    "verify-end-partial": {
      id: "verify-end-partial",
      kind: "ending",
      title: "Partial sight",
      timeLabel: "Year 5",
      body: [
        "A reporting regime for large data centres is in place, with shared evaluations for the most capable models. Both sides can see much of what the other is doing, though not all of it.",
        "Building on this, the two countries begin cautious talks on limits for the most dangerous military applications. Neither trusts the other, but both now have evidence to argue over rather than guesses.",
      ],
      events: [
        { when: "Year 3", text: "Data-centre reporting regime formalised." },
        { when: "Year 4", text: "Joint evaluations become routine." },
        { when: "Year 5", text: "Talks begin on military AI limits." },
      ],
      outcome: {
        longTerm: ["Verification good enough to support limited agreements.", "Blind spots remain."],
        unintended: ["Actors seeking to avoid scrutiny shift to smaller, distributed facilities."],
      },
      metrics: { stability: 1, accidents: 1, proliferation: 1, verification: 1, lead: 0, cooperation: 1, benefits: 1 },
    },
    "verify-end-insist": {
      id: "verify-end-insist",
      kind: "ending",
      title: "The stalled programme",
      timeLabel: "Year 5",
      body: [
        "The rival withdraws from the programme. Your country and its allies develop chip-level verification among themselves, and it works reasonably well inside the bloc.",
        "Between the blocs, there is no verification at all. The tools exist, but only for those who already trust each other.",
      ],
      events: [
        { when: "Year 2", text: "Rival leaves the joint programme." },
        { when: "Year 4", text: "Allied chip verification standard adopted." },
      ],
      outcome: {
        longTerm: ["Strong verification within one bloc.", "None between rivals."],
        unintended: ["The standard became a marker of bloc membership rather than a bridge."],
      },
      metrics: { stability: -1, accidents: 0, proliferation: 0, verification: 0, lead: 1, cooperation: -1, benefits: 0 },
    },

    /* ---------------------------- D. DETERRENCE ---------------------------- */
    "deter-y1": {
      id: "deter-y1",
      kind: "outcome",
      title: "Drawing red lines",
      timeLabel: "Year 1",
      body: [
        "Your government states that it will act to disrupt any attempt by another state to achieve unilateral dominance in AI, and invests in cyber capabilities aimed at large data centres. The rival announces a mirror-image policy.",
        "Both sides harden their data centres. Nobody can say precisely what would trigger action.",
      ],
      events: [
        { when: "Month 1", text: "Deterrence posture announced." },
        { when: "Month 3", text: "Rival declares a similar posture." },
        { when: "Month 9", text: "Data-centre security spending surges on both sides." },
      ],
      reactions: [
        { stakeholderId: "experts", stance: "mixed", reaction: "Some see stabilising mutual vulnerability; others see dangerous ambiguity." },
        { stakeholderId: "labs", stance: "concerned", reaction: "Realise their facilities are now potential military targets." },
        { stakeholderId: "allies", stance: "concerned", reaction: "Ask whether hosting data centres makes them targets too." },
      ],
      outcome: {
        immediate: ["Mutual deterrence declared.", "Data centres become strategic assets."],
        unintended: ["Civilian AI infrastructure is drawn into military planning."],
      },
      metrics: { stability: 0, accidents: 0, proliferation: 0, verification: -1, lead: 0, cooperation: -1, benefits: -1 },
      sourceIds: ["superintelligence-strategy"],
      next: "deter-y2",
    },
    "deter-y2": {
      id: "deter-y2",
      kind: "decision",
      title: "An ambiguous signal",
      timeLabel: "Year 2",
      body: [
        "Satellite imagery shows a new data centre in the rival country, larger than any known before. Some analysts think it could host a decisive training run. Others think it is ordinary commercial cloud capacity.",
        "Your posture says you will act against bids for dominance. You have no way to know what this facility is for.",
      ],
      prompt: "How do you respond?",
      choices: [
        {
          id: "signal",
          label: "Signal readiness to act",
          summary: "Issue a private warning, raise cyber readiness against the facility, and demand information.",
          argumentsFor: ["A posture never enforced loses credibility.", "Pressure may produce transparency."],
          argumentsAgainst: ["The rival may read it as a prelude to attack and escalate.", "You may be wrong about the facility."],
          assumptions: ["The rival will back down or explain.", "Escalation can be controlled."],
          next: "deter-end-signal",
        },
        {
          id: "clarify",
          label: "Seek clarification through a new channel",
          summary: "Propose a crisis line and a mutual exchange of information about large facilities.",
          argumentsFor: ["Reduces the chance of acting on a misreading.", "Could become the start of verification."],
          argumentsAgainst: ["The rival may refuse or mislead.", "Hawks may say it shows the posture was a bluff."],
          assumptions: ["The rival also fears miscalculation.", "Information exchange can be made credible."],
          next: "deter-end-clarify",
        },
      ],
    },
    "deter-end-signal": {
      id: "deter-end-signal",
      kind: "ending",
      title: "Brinkmanship",
      timeLabel: "Year 5",
      body: [
        "The rival responds to your warning by raising its own readiness. A cyber incident at one of your data centres — never clearly attributed — triggers a week-long crisis.",
        "The crisis ends without lasting damage. Both sides conclude that their posture worked. Analysts warn that the next crisis may not end so well.",
      ],
      events: [
        { when: "Year 2", text: "Private warning issued; rival raises readiness." },
        { when: "Year 3", text: "Unattributed cyber incident at a data centre." },
        { when: "Year 3", text: "Week-long crisis ends without strikes." },
      ],
      outcome: {
        longTerm: ["Deterrence holds, precariously.", "Periodic crises over ambiguous facilities."],
        unintended: ["Weak attribution turned an unrelated cyber incident into a near-confrontation."],
      },
      metrics: { stability: -2, accidents: -1, proliferation: 0, verification: -1, lead: 0, cooperation: -2, benefits: -1 },
    },
    "deter-end-clarify": {
      id: "deter-end-clarify",
      kind: "ending",
      title: "Deterrence with a phone line",
      timeLabel: "Year 5",
      body: [
        "The rival accepts a crisis line and, after months, a limited exchange of information about very large facilities. The new data centre turns out to be mostly commercial.",
        "Mutual deterrence remains, but now with a way to ask questions before acting. It echoes how nuclear rivals added hotlines and notifications to deterrence over time.",
      ],
      events: [
        { when: "Year 2", text: "AI crisis line established." },
        { when: "Year 3", text: "First exchange of information on large facilities." },
      ],
      outcome: {
        longTerm: ["Deterrence combined with communication.", "Lower risk of acting on misreadings."],
        unintended: ["The information exchange becomes a foundation for verification-first cooperation."],
      },
      metrics: { stability: 1, accidents: 0, proliferation: 0, verification: 1, lead: 0, cooperation: 1, benefits: 0 },
    },
  },
  reflection: [
    "Before this investigation, did you think AI was like nuclear weapons? Which chapter most challenged or confirmed your view?",
    "Which feature of AI — software diffusion, civilian benefits, weak attribution — mattered most in the path you chose?",
    "Did your strategy make AI more or less like a weapon over time?",
  ],
  discussion: [
    "Is the nuclear analogy more helpful or harmful for thinking about AI policy?",
    "Should there be an international agency for AI like the IAEA? What would it inspect?",
    "Can deterrence work for a technology where it is hard to tell who did what?",
  ],
  sources: [
    ...pick("superintelligenceStrategy", "npt", "wasilVerification", "shavitChinchilla", "sastryCompute", "usccReport2024", "intlSafetyReport"),
    limaReadout,
    politicalDeclaration,
    genesisMission,
  ],
  related: {
    scenarios: ["us-china-ai-deal", "who-controls-compute", "government-control-of-labs", "ai-compute-nvidia"],
  },
};
