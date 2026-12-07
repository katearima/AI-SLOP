import type { Scenario, Source } from "@/lib/types";
import { pick } from "../sources";

/* Sources defined inline for this scenario (verified 2026-12-06). */
const bisRescission: Source = {
  id: "bis-rescission-2025",
  title: "Department of Commerce Announces Rescission of Biden-Era Artificial Intelligence Diffusion Rule, Strengthens Chip-Related Export Controls",
  publisher: "U.S. Bureau of Industry and Security",
  url: "https://www.bis.gov/press-release/department-commerce-announces-rescission-biden-era-artificial-intelligence-diffusion-rule-strengthens",
  date: "2025-05-13",
  kind: "government",
  note: "Also issued guidance on Huawei Ascend chips, on U.S. chips being used to train Chinese models, and on diversion tactics.",
};
const nvidia10k: Source = {
  id: "nvidia-10k-fy2026",
  title: "NVIDIA Corporation Form 10-K for the fiscal year ended January 25, 2026",
  publisher: "U.S. Securities and Exchange Commission (EDGAR)",
  url: "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm",
  date: "2026-02-25",
  kind: "company",
  note: "Risk factors describe the April 2025 H20 licence requirement, August 2025 H20 licences and a February 2026 H200 licence.",
};
const heimCloud: Source = {
  id: "heim-cloud",
  title: "Governing Through the Cloud: The Intermediary Role of Compute Providers in AI Regulation",
  publisher: "Heim, Fist, Egan, Huang et al. (arXiv)",
  url: "https://arxiv.org/abs/2403.08501",
  date: "2024-03",
  kind: "academic",
  note: "Argues compute providers can act as securers, record keepers, verifiers and enforcers.",
};
const epochTrends: Source = {
  id: "epoch-compute-trends",
  title: "Training compute of frontier AI models grows by 4-5x per year",
  publisher: "Epoch AI",
  url: "https://epoch.ai/publications/training-compute-of-frontier-ai-models-grows-by-4-5x-per-year",
  date: "2024-05-28",
  kind: "analysis",
};

const metrics = [
  { key: "lead", label: "Frontier lead", higherMeans: "Your country's labs stay further ahead of rivals at the cutting edge" },
  { key: "industry", label: "Chip industry health", higherMeans: "Domestic chipmakers sell more and can invest more in research" },
  { key: "allies", label: "Allied trust", higherMeans: "Allies and partners see your rules as fair and predictable" },
  { key: "access", label: "Global access", higherMeans: "More countries, universities and companies can obtain advanced compute" },
  { key: "visibility", label: "Government visibility", higherMeans: "Officials know more about where large amounts of compute go (not inherently good or bad)" },
  { key: "evasion", label: "Evasion and smuggling", higherMeans: "More chips reach restricted users through diversion or loopholes" },
  { key: "rivalSelfReliance", label: "Rival self-reliance", higherMeans: "Rivals build their own chip supply chain faster" },
];

export const whoControlsCompute: Scenario = {
  id: "who-controls-compute",
  title: "Who Controls the Compute?",
  subtitle: "Advanced chips are the scarcest input to frontier AI. Who should get them?",
  description:
    "You are a senior commerce official responsible for advanced-chip export policy. Choose how tightly to control the most powerful AI chips, then follow the consequences for allies, chipmakers, rivals and the global spread of AI over four illustrative years.",
  track: "futures",
  category: "geopolitics",
  audience: ["all", "high-school", "university", "adult", "researcher", "educator"],
  difficulty: "advanced",
  minutes: 25,
  roleLabel: "Senior commerce official for chip export policy",
  objectives: [
    "Explain why researchers consider compute an unusually governable input to AI.",
    "Summarise the major U.S. chip export rules from 2022 onward, as documented in official sources.",
    "Compare broad, targeted and licence-based approaches to chip export control.",
    "Weigh the trade-offs of verification tools such as cloud oversight and on-chip mechanisms.",
  ],
  tags: ["compute governance", "export controls", "semiconductors", "geopolitics", "verification"],
  status: "possible-future",
  publication: "published",
  version: 1,
  lastReviewed: "2026-12-06",
  cover: "compute",
  chapters: [
    {
      id: "desk",
      title: "On your desk",
      status: "hypothetical",
      body: [
        "This is an illustrative future. You lead the office that decides which advanced AI chips can be sold abroad, and to whom. A new generation of accelerators is about to ship.",
        "Your national security colleagues want the tightest possible rules. Your chipmakers want to sell everywhere they legally can. Allies want predictability. Rivals are watching for gaps.",
        "Whatever you choose will shape who can build frontier AI for years.",
      ],
    },
    {
      id: "why-compute",
      title: "Why compute is a lever",
      status: "research",
      sourceIds: ["sastry-compute", "sevilla-compute", "epoch-compute-trends"],
      body: [
        "Training a frontier AI model takes enormous amounts of computation. Researchers at Epoch AI estimated that the compute used to train frontier models grew four to five times per year from 2010 to May 2024.",
        "A 2024 paper by Sastry, Heim, Belfield and colleagues argues that compute is an unusually effective point of intervention. Unlike data or algorithms, it is detectable, excludable and quantifiable, and it is made through an extremely concentrated supply chain.",
        "The same paper warns that poorly designed compute policies carry risks to privacy, the economy, and the concentration of power.",
      ],
      points: [
        "Detectable: large data centres use a lot of power and space.",
        "Excludable: physical chips can be withheld in a way that software cannot.",
        "Quantifiable: chips and computation can be counted and measured.",
      ],
    },
    {
      id: "rulebook",
      title: "The real rulebook so far",
      status: "documented",
      sourceIds: ["bis-2022", "bis-diffusion", "bis-rescission-2025", "nvidia-10k-fy2026"],
      body: [
        "In October 2022 the U.S. Bureau of Industry and Security restricted exports of advanced computing chips and chipmaking equipment to China. The rules have been revised repeatedly since.",
        "In January 2025 it published the AI Diffusion framework, which, as Nvidia's filing describes it, would have divided the world into three tiers and imposed a worldwide licensing requirement on advanced data center chips. In May 2025 the Commerce Department announced it would rescind the rule and later issue a replacement.",
        "Nvidia's February 2026 annual report describes later steps. In April 2025 the government required a licence to export its H20 chip to China. In August 2025 it granted some H20 licences; officials expressed an expectation that the government would receive 15% or more of revenue from licensed sales, though no regulation codifying this was published. In February 2026 it licensed small shipments of H200 chips to specific Chinese customers, with inspection in the United States first.",
      ],
      points: [
        "Approaches have swung between broad worldwide frameworks and targeted, licence-by-licence decisions.",
        "As of the sources cited, the replacement for the AI Diffusion rule had not been described in detail.",
      ],
    },
    {
      id: "verification",
      title: "Beyond export bans: the cloud and the chip",
      status: "research",
      sourceIds: ["shavit-chinchilla", "heim-cloud", "sastry-compute"],
      body: [
        "Export rules only cover chips that cross borders. A company can also rent computing power remotely through the cloud, wherever the data centre sits.",
        "Heim and colleagues argue that cloud providers could act as securers, record keepers, verifiers of customer activity and enforcers of rules. That would give governments visibility without banning hardware outright.",
        "Shavit proposed a more ambitious idea: chips whose firmware records information that inspectors could later check, combined with supply-chain monitoring, so that no one could secretly assemble a huge untracked cluster. These ideas are mostly proposals, not deployed systems.",
      ],
    },
  ],
  stakeholders: [
    { id: "secretary", name: "Your cabinet secretary", role: "Head of the commerce ministry", priorities: ["Economic growth", "National security", "Political defensibility"], perspective: "Wants a policy that protects the frontier lead without damaging domestic industry." },
    { id: "chipfirms", name: "Domestic chip designers", role: "Companies that design AI accelerators", priorities: ["Global sales", "Research budgets", "Stable rules"], perspective: "Argue that lost sales fund rivals' research and shrink their own." },
    { id: "security", name: "National security agencies", role: "Defence and intelligence", priorities: ["Keeping advanced AI from military rivals", "Preventing diversion"], perspective: "Prefer to err on the side of tighter control." },
    { id: "allies", name: "Allied governments", role: "Countries with key chip and equipment industries", priorities: ["Predictability", "Protecting their own firms", "Being consulted"], perspective: "Will cooperate if rules are clear and burdens are shared." },
    { id: "partners", name: "Emerging AI nations", role: "Countries building their first large data centres", priorities: ["Access to compute", "Investment", "Not being treated as second-class"], perspective: "Will buy from whoever offers reliable access on acceptable terms." },
    { id: "rival", name: "Rival government", role: "The main target of controls", priorities: ["Domestic chip self-sufficiency", "Access to frontier capability"], perspective: "Treats controls as containment and invests heavily in alternatives." },
    { id: "researchers", name: "Compute governance researchers and privacy advocates", role: "Academia and civil society", priorities: ["Effective oversight", "Privacy", "Avoiding concentration of power"], perspective: "Support some compute oversight but warn about surveillance and overreach." },
  ],
  metrics,
  startNode: "decide",
  nodes: {
    decide: {
      id: "decide",
      kind: "decision",
      title: "A new generation ships",
      timeLabel: "Day 0",
      body: [
        "The newest accelerators are several times faster than the last generation for training large models. Orders are coming in from cloud providers at home, partners abroad, and intermediaries whose final customers are hard to identify.",
        "Your secretary asks for a single, clear policy within a month.",
      ],
      callout: { title: "Illustrative future", text: "The events from here on are a possible future, written to explore trade-offs. They are not predictions and did not happen.", tone: "warning" },
      prompt: "What export policy do you recommend for the new chips?",
      choices: [
        {
          id: "broad",
          label: "A. A broad worldwide licensing framework",
          summary: "Require licences for advanced chips almost everywhere, with countries grouped into tiers by trust and security commitments.",
          argumentsFor: [
            "Closes routes for diversion through third countries.",
            "Gives the government visibility into where frontier compute goes.",
            "Creates leverage: access becomes a reward for security commitments.",
          ],
          argumentsAgainst: [
            "Partners placed in lower tiers may feel insulted and look elsewhere.",
            "Large compliance burden for companies and the licensing office.",
            "A similar framework was announced in January 2025 and rescinded within months.",
          ],
          assumptions: ["Your licensing office can process demand quickly.", "Partners have no attractive alternative supplier."],
          next: "broad-y1",
        },
        {
          id: "targeted",
          label: "B. Targeted controls on countries of concern",
          summary: "Restrict sales only to a short list of countries and entities, and allow everyone else to buy freely, backed by enforcement against diversion.",
          argumentsFor: [
            "Simple, predictable, and friendly to allies and partners.",
            "Maximises sales that fund domestic research.",
            "Focuses enforcement on the actors that matter most.",
          ],
          argumentsAgainst: [
            "Chips can be resold or smuggled through permitted countries.",
            "Remote cloud access can bypass country-based rules.",
            "Less visibility into where frontier compute ends up.",
          ],
          assumptions: ["Enforcement can catch large-scale diversion.", "The main risk comes from a few identifiable actors."],
          next: "targeted-y1",
        },
        {
          id: "licensed",
          label: "C. Licensed sales of slightly less capable chips",
          summary: "Allow sales of reduced-capability chips to restricted markets under licence, with conditions such as inspection and reporting.",
          argumentsFor: [
            "Keeps domestic firms in a large market and slows rivals' homegrown alternatives.",
            "Maintains a gap at the very frontier.",
            "Creates dependence that could be leverage later.",
          ],
          argumentsAgainst: [
            "Still adds to rivals' computing capacity.",
            "Rival governments may discourage purchases anyway.",
            "Critics may see it as trading security for revenue.",
          ],
          assumptions: ["A modest capability gap is enough to matter.", "Rivals will keep buying rather than build their own."],
          next: "licensed-y1",
        },
      ],
      sourceIds: ["bis-diffusion", "bis-rescission-2025"],
    },

    /* ----------------------------- A. BROAD ----------------------------- */
    "broad-y1": {
      id: "broad-y1",
      kind: "outcome",
      title: "Tiers and tempers",
      timeLabel: "Year 1",
      body: [
        "Close allies receive near-automatic approval. Dozens of other countries face caps on how many chips they can import without special approval.",
        "Several fast-growing economies publicly object to their tier. Data-centre investors pause projects in capped countries while they wait for clarity. Your office receives thousands of licence applications and falls months behind.",
      ],
      events: [
        { when: "Month 1", text: "Framework published with three country tiers." },
        { when: "Month 4", text: "Two partner governments summon your ambassadors in protest." },
        { when: "Month 9", text: "Licence backlog passes six months." },
      ],
      reactions: [
        { stakeholderId: "security", stance: "supportive", reaction: "Report clearer visibility into large chip shipments." },
        { stakeholderId: "partners", stance: "opposed", reaction: "Call the tiers a new form of technological hierarchy." },
        { stakeholderId: "chipfirms", stance: "opposed", reaction: "Warn that customers are delaying orders." },
      ],
      outcome: {
        immediate: ["Better tracking of advanced chips.", "Diplomatic friction with many partners."],
        unintended: ["Some partners begin talks with alternative suppliers."],
      },
      metrics: { lead: 1, industry: -1, allies: -1, access: -1, visibility: 2, evasion: -1, rivalSelfReliance: 1 },
      next: "broad-y2",
    },
    "broad-y2": {
      id: "broad-y2",
      kind: "decision",
      title: "A partner's offer",
      timeLabel: "Year 2",
      body: [
        "A lower-tier partner government proposes a deal. It wants to host a very large AI data centre and offers strict conditions: only approved cloud providers, no access for entities from countries of concern, and on-site audits by your officials.",
        "Other capped countries are watching to see whether the tiers can be negotiated.",
      ],
      prompt: "Do you grant a special authorisation?",
      choices: [
        {
          id: "authorise",
          label: "Grant it, with audits",
          summary: "Approve the data centre as a validated end user, conditional on audits, approved operators and customer screening.",
          argumentsFor: [
            "Turns compute access into a tool of diplomacy.",
            "Audited data centres abroad may be safer than unmonitored ones.",
            "Keeps the partner from turning to rival suppliers.",
          ],
          argumentsAgainst: [
            "Every special deal invites more requests and weakens the tiers.",
            "Audits are only as good as the access you actually get.",
            "Concentrates frontier compute where your influence may change with politics.",
          ],
          assumptions: ["The partner will honour its conditions.", "Audits can detect meaningful misuse."],
          next: "broad-y3-authorise",
        },
        {
          id: "hold",
          label: "Hold the line",
          summary: "Decline. Keep the tier caps uniform so the framework stays credible.",
          argumentsFor: [
            "Consistency makes rules harder to game.",
            "Avoids building huge clusters outside your direct jurisdiction.",
            "Signals that security, not bargaining, decides access.",
          ],
          argumentsAgainst: [
            "The partner may turn to a rival's chips and cloud services.",
            "Reinforces the perception of a rigid hierarchy.",
            "Loses an opportunity to shape how compute abroad is governed.",
          ],
          assumptions: ["Partners have no comparable alternative.", "Uniform rules are worth diplomatic costs."],
          next: "broad-y3-hold",
        },
      ],
      sourceIds: ["heim-cloud"],
    },
    "broad-y3-authorise": {
      id: "broad-y3-authorise",
      kind: "outcome",
      title: "Compute for commitments",
      timeLabel: "Year 3",
      body: [
        "The data centre opens. Audits find minor problems, which are fixed. Within a year, five more countries negotiate similar arrangements. Your office now spends as much time on diplomacy as on licensing.",
      ],
      events: [
        { when: "Month 28", text: "Audited data centre comes online." },
        { when: "Month 33", text: "Five more countries apply for similar status." },
      ],
      reactions: [
        { stakeholderId: "partners", stance: "supportive", reaction: "See a path to frontier compute through negotiation." },
        { stakeholderId: "security", stance: "concerned", reaction: "Worry that audits are becoming routine box-ticking." },
      ],
      outcome: {
        immediate: ["Compute access becomes a bargaining tool.", "More partners inside your system."],
        unintended: ["The tier system turns into a patchwork of individual deals."],
      },
      metrics: { lead: 1, industry: 1, allies: 1, access: 1, visibility: 1, evasion: 0, rivalSelfReliance: 1 },
      next: "broad-y4-authorise",
    },
    "broad-y4-authorise": {
      id: "broad-y4-authorise",
      kind: "ending",
      title: "Compute as diplomacy",
      timeLabel: "Year 4",
      body: [
        "Advanced chips have become an instrument of foreign policy. Countries that accept audits and security conditions get frontier compute; others wait.",
        "Supporters say this spreads AI's benefits while keeping control. Critics say it gives one government enormous influence over who can build advanced AI, and that the conditions change with each election.",
      ],
      outcome: {
        longTerm: ["Broad but conditional access.", "High government visibility into global compute."],
        unintended: ["Access depends on diplomatic relationships, which makes long-term investment risky for partners."],
      },
      metrics: { lead: 1, industry: 1, allies: 1, access: 1, visibility: 2, evasion: 0, rivalSelfReliance: 1 },
    },
    "broad-y3-hold": {
      id: "broad-y3-hold",
      kind: "outcome",
      title: "The partner walks",
      timeLabel: "Year 3",
      body: [
        "The partner builds its data centre anyway, using a mix of older chips and hardware from a rival supplier. Its leaders say they will not ask again.",
        "Your framework remains intact on paper. Fewer countries are applying for licences, partly because some have stopped trying.",
      ],
      events: [
        { when: "Month 27", text: "Partner announces data centre with alternative hardware." },
        { when: "Month 34", text: "Licence applications from capped countries fall." },
      ],
      reactions: [
        { stakeholderId: "rival", stance: "supportive", reaction: "Expands sales and financing for its own chips abroad." },
        { stakeholderId: "chipfirms", stance: "opposed", reaction: "Report lost contracts in growth markets." },
      ],
      outcome: {
        immediate: ["Uniform rules preserved.", "A partner moves toward a rival's ecosystem."],
        unintended: ["Your visibility falls as compute grows outside your system."],
      },
      metrics: { lead: 1, industry: -1, allies: -1, access: -1, visibility: 0, evasion: 0, rivalSelfReliance: 2 },
      next: "broad-y4-hold",
    },
    "broad-y4-hold": {
      id: "broad-y4-hold",
      kind: "ending",
      title: "The fortress",
      timeLabel: "Year 4",
      body: [
        "Your country and its closest allies keep the most advanced compute among themselves. The frontier lead holds.",
        "But much of the world's new AI infrastructure is being built on other hardware. Whether the lead at the top outweighs losing the middle of the market is fiercely debated.",
      ],
      outcome: {
        longTerm: ["Strong control at the frontier.", "A shrinking share of global AI infrastructure."],
        unintended: ["Controls designed to slow a rival helped it find customers."],
      },
      metrics: { lead: 1, industry: -1, allies: 0, access: -2, visibility: 0, evasion: 0, rivalSelfReliance: 2 },
    },

    /* ---------------------------- B. TARGETED ---------------------------- */
    "targeted-y1": {
      id: "targeted-y1",
      kind: "outcome",
      title: "Open for business",
      timeLabel: "Year 1",
      body: [
        "Sales boom. Universities and start-ups in dozens of countries gain access to frontier chips. Allies praise the clarity.",
        "Then enforcement agents uncover a network of shell companies that bought thousands of chips in permitted countries and shipped them onward. Separately, a rival lab is reported to be training on chips rented from a cloud data centre in a third country.",
      ],
      events: [
        { when: "Month 2", text: "Short list of restricted destinations published." },
        { when: "Month 6", text: "Record quarterly chip exports." },
        { when: "Month 10", text: "Diversion network exposed." },
      ],
      reactions: [
        { stakeholderId: "partners", stance: "supportive", reaction: "Accelerate data-centre plans." },
        { stakeholderId: "security", stance: "concerned", reaction: "Argue the diversion network is only the one they caught." },
        { stakeholderId: "chipfirms", stance: "supportive", reaction: "Increase research spending on the next generation." },
      ],
      outcome: {
        immediate: ["Wide access and strong sales.", "Evidence of diversion and remote access loopholes."],
        unintended: ["Cloud rental becomes the easiest way around country-based rules."],
      },
      metrics: { lead: 0, industry: 2, allies: 2, access: 2, visibility: -1, evasion: 2, rivalSelfReliance: -1 },
      next: "targeted-y2",
    },
    "targeted-y2": {
      id: "targeted-y2",
      kind: "decision",
      title: "Closing the gaps",
      timeLabel: "Year 2",
      body: [
        "Congress demands action on diversion. Two proposals reach your desk. One builds verification into the chips themselves. The other places obligations on the cloud providers that rent compute.",
      ],
      prompt: "Which approach do you champion?",
      choices: [
        {
          id: "onchip",
          label: "Require on-chip location verification",
          summary: "Mandate that advanced chips include features that let them prove roughly where they are operating, with export licences tied to compliance.",
          argumentsFor: [
            "Works even after chips are resold or smuggled.",
            "Builds toward the kind of hardware verification researchers have proposed for international agreements.",
            "Hard for diverters to evade at scale.",
          ],
          argumentsAgainst: [
            "Foreign buyers may fear backdoors or remote shutdown.",
            "Technically immature; may be bypassed or spoofed.",
            "Raises privacy and security questions at home too.",
          ],
          assumptions: ["The mechanisms can be made secure and tamper-resistant.", "Customers will accept them."],
          next: "targeted-y3-onchip",
        },
        {
          id: "cloud",
          label: "Regulate the cloud",
          summary: "Require cloud providers to verify large customers, report very large training runs, and refuse service to restricted entities.",
          argumentsFor: [
            "Most frontier training happens in large data centres run by a few providers.",
            "Builds on existing know-your-customer practices.",
            "Gives visibility without changing the hardware.",
          ],
          argumentsAgainst: [
            "Does not cover chips already sold and running privately.",
            "Creates new data about customers that could be misused.",
            "Foreign cloud providers may not comply.",
          ],
          assumptions: ["Large training runs mostly happen through identifiable providers.", "Providers will report honestly."],
          next: "targeted-y3-cloud",
        },
      ],
      sourceIds: ["shavit-chinchilla", "heim-cloud"],
    },
    "targeted-y3-onchip": {
      id: "targeted-y3-onchip",
      kind: "outcome",
      title: "Chips that check in",
      timeLabel: "Year 3",
      body: [
        "Your chipmakers ship location-verification features in the next generation. Diversion becomes harder: several smuggled batches are identified within weeks.",
        "Some foreign governments ban the chips from sensitive facilities, citing fears of remote control. Security researchers publish a partial bypass, which is patched.",
      ],
      events: [
        { when: "Month 26", text: "Verification requirement takes effect." },
        { when: "Month 30", text: "Smuggled batch identified through location checks." },
        { when: "Month 34", text: "Researchers disclose and help patch a bypass." },
      ],
      reactions: [
        { stakeholderId: "researchers", stance: "mixed", reaction: "Welcome a real-world test of hardware verification but demand independent audits of what the chips report." },
        { stakeholderId: "partners", stance: "concerned", reaction: "Ask for guarantees that the features cannot be used to switch chips off." },
      ],
      outcome: {
        immediate: ["Diversion falls sharply.", "Trust questions from foreign buyers."],
        unintended: ["Rival suppliers market their chips as free from foreign monitoring."],
      },
      metrics: { lead: 1, industry: 0, allies: 0, access: 1, visibility: 2, evasion: -1, rivalSelfReliance: 1 },
      next: "targeted-y4-onchip",
    },
    "targeted-y4-onchip": {
      id: "targeted-y4-onchip",
      kind: "ending",
      title: "Chips that report home",
      timeLabel: "Year 4",
      body: [
        "Hardware verification has moved from research papers into products. It makes export rules far more enforceable, and could one day support international agreements on AI.",
        "It also means the government of one country can verify where much of the world's advanced compute is running. Whether that is reassuring or alarming depends on who you are.",
      ],
      outcome: {
        longTerm: ["Enforceable controls with wide access.", "A technical foundation for future verification regimes."],
        unintended: ["Monitoring features become a selling point for rivals' unmonitored chips."],
      },
      metrics: { lead: 1, industry: 0, allies: 0, access: 1, visibility: 2, evasion: -1, rivalSelfReliance: 1 },
    },
    "targeted-y3-cloud": {
      id: "targeted-y3-cloud",
      kind: "outcome",
      title: "Know your customer",
      timeLabel: "Year 3",
      body: [
        "Major domestic and allied cloud providers adopt customer verification and report very large training runs. Remote access by restricted entities through these providers drops.",
        "Chips already sold abroad keep running outside the system, and some smaller providers in permissive jurisdictions advertise “no questions asked” compute.",
      ],
      events: [
        { when: "Month 25", text: "Cloud reporting rule finalised." },
        { when: "Month 29", text: "First reports of large training runs received." },
        { when: "Month 35", text: "Offshore providers advertise unmonitored capacity." },
      ],
      reactions: [
        { stakeholderId: "researchers", stance: "mixed", reaction: "Support targeted reporting but warn against collecting more customer data than needed." },
        { stakeholderId: "allies", stance: "supportive", reaction: "Adopt similar rules for their own providers." },
      ],
      outcome: {
        immediate: ["Remote-access loophole narrowed.", "Better visibility into large training runs."],
        unintended: ["Evasion shifts to privately owned clusters and offshore providers."],
      },
      metrics: { lead: 0, industry: 1, allies: 1, access: 2, visibility: 1, evasion: 1, rivalSelfReliance: 0 },
      next: "targeted-y4-cloud",
    },
    "targeted-y4-cloud": {
      id: "targeted-y4-cloud",
      kind: "ending",
      title: "Governing through the cloud",
      timeLabel: "Year 4",
      body: [
        "Cloud providers have become the main checkpoint for frontier compute. Access is broad, oversight is real but partial, and allies use similar rules.",
        "The approach works as long as frontier training stays concentrated in large data centres. If that changes, the checkpoint will need to move.",
      ],
      outcome: {
        longTerm: ["Wide access with targeted oversight.", "A model allies can copy."],
        unintended: ["Private cloud companies now hold a quasi-regulatory role with limited public accountability."],
      },
      metrics: { lead: 0, industry: 1, allies: 1, access: 2, visibility: 1, evasion: 1, rivalSelfReliance: 0 },
    },

    /* ---------------------------- C. LICENSED ---------------------------- */
    "licensed-y1": {
      id: "licensed-y1",
      kind: "outcome",
      title: "Selling to a rival",
      timeLabel: "Year 1",
      body: [
        "Licensed sales of reduced-capability chips begin. Your chipmakers report strong demand at first.",
        "Within months, the rival government tells its large tech companies to prefer domestic chips, and opens investigations into foreign suppliers. Sales fall well short of forecasts.",
      ],
      events: [
        { when: "Month 1", text: "First licences issued with reporting conditions." },
        { when: "Month 5", text: "Rival government urges firms to buy domestic chips." },
        { when: "Month 11", text: "Sales well below forecasts." },
      ],
      reactions: [
        { stakeholderId: "chipfirms", stance: "mixed", reaction: "Glad of the licences, frustrated by the rival's counter-measures." },
        { stakeholderId: "security", stance: "opposed", reaction: "Argue that any sales add to a rival's AI capacity." },
        { stakeholderId: "rival", stance: "mixed", reaction: "Lets some purchases happen while promoting its own industry." },
      ],
      outcome: {
        immediate: ["Some revenue from a restricted market.", "Political criticism at home."],
        unintended: ["The rival government's own policies limit how much dependence your sales can create."],
      },
      metrics: { lead: 0, industry: 1, allies: 0, access: 1, visibility: 1, evasion: 0, rivalSelfReliance: 1 },
      sourceIds: ["nvidia-10k-fy2026"],
      next: "licensed-y2",
    },
    "licensed-y2": {
      id: "licensed-y2",
      kind: "decision",
      title: "The domestic alternative",
      timeLabel: "Year 2",
      body: [
        "The rival's domestic accelerators are improving. They remain behind your best chips but now outperform the reduced versions you allow for export.",
        "Your chipmakers ask to sell a more capable chip to stay competitive. Security agencies want to end the licences altogether.",
      ],
      prompt: "What do you do with the licence programme?",
      choices: [
        {
          id: "loosen",
          label: "Allow a more capable chip",
          summary: "Raise the capability ceiling for licensed exports so your chips stay ahead of the rival's domestic alternatives.",
          argumentsFor: [
            "Keeps rival developers dependent on your ecosystem and software.",
            "Revenue funds the next generation of research.",
            "Slows investment in the rival's own chips.",
          ],
          argumentsAgainst: [
            "Directly increases a rival's frontier capacity.",
            "The rival government may still restrict purchases.",
            "Hard to reverse once chips are installed.",
          ],
          assumptions: ["Dependence is more valuable than the capability you give away.", "Rival firms will buy when allowed."],
          next: "licensed-y3-loosen",
        },
        {
          id: "close",
          label: "Close the licence window",
          summary: "End licensed sales of advanced chips to the rival and focus on allied markets.",
          argumentsFor: [
            "Stops adding to a rival's compute.",
            "Simple to explain and enforce.",
            "Allies may find it easier to match.",
          ],
          argumentsAgainst: [
            "Hands the rival's whole market to its domestic suppliers.",
            "Lost revenue reduces your firms' research budgets.",
            "Increases incentives for smuggling.",
          ],
          assumptions: ["The rival's domestic chips will stay behind for years.", "Allied markets can replace lost demand."],
          next: "licensed-y3-close",
        },
      ],
    },
    "licensed-y3-loosen": {
      id: "licensed-y3-loosen",
      kind: "outcome",
      title: "A bigger slice",
      timeLabel: "Year 3",
      body: [
        "Sales of the more capable chip recover some lost ground, though the rival government still steers its largest companies toward domestic suppliers.",
        "Rival labs train capable models on your hardware. Domestic critics hold hearings asking whether those models are being used by the rival's military.",
      ],
      events: [
        { when: "Month 26", text: "Higher capability ceiling approved." },
        { when: "Month 31", text: "Rival lab releases a model trained partly on licensed chips." },
      ],
      reactions: [
        { stakeholderId: "security", stance: "opposed", reaction: "Call the decision a strategic mistake." },
        { stakeholderId: "chipfirms", stance: "supportive", reaction: "Report recovered revenue and steady research investment." },
      ],
      outcome: {
        immediate: ["Revenue and influence partly restored.", "Rival compute capacity increases."],
        unintended: ["The rival's chipmakers keep improving anyway, now with a clear target to beat."],
      },
      metrics: { lead: -1, industry: 2, allies: 0, access: 1, visibility: 1, evasion: -1, rivalSelfReliance: 1 },
      next: "licensed-y4-loosen",
    },
    "licensed-y4-loosen": {
      id: "licensed-y4-loosen",
      kind: "ending",
      title: "Dependence as leverage?",
      timeLabel: "Year 4",
      body: [
        "Your chips remain widely used in the rival's market, and your industry is strong. The frontier gap is narrower than it would otherwise be.",
        "Supporters call this leverage: you could tighten again in a crisis. Sceptics doubt that leverage you are reluctant to use is leverage at all.",
      ],
      outcome: {
        longTerm: ["A strong domestic industry.", "A smaller capability lead."],
        unintended: ["Policy swings make it harder for anyone to plan."],
      },
      metrics: { lead: -1, industry: 2, allies: -1, access: 1, visibility: 1, evasion: -1, rivalSelfReliance: 1 },
    },
    "licensed-y3-close": {
      id: "licensed-y3-close",
      kind: "outcome",
      title: "The window shuts",
      timeLabel: "Year 3",
      body: [
        "Licensed sales end. Rival companies switch to domestic accelerators, accepting lower performance. Their governments fund massive orders to build volume.",
        "Enforcement agencies report a rise in attempted smuggling of your chips.",
      ],
      events: [
        { when: "Month 25", text: "Licence programme ended." },
        { when: "Month 30", text: "Rival announces large state-backed chip orders." },
        { when: "Month 34", text: "Smuggling cases increase." },
      ],
      reactions: [
        { stakeholderId: "security", stance: "supportive", reaction: "Welcome a clear line." },
        { stakeholderId: "rival", stance: "opposed", reaction: "Accelerates its self-sufficiency programme." },
        { stakeholderId: "allies", stance: "mixed", reaction: "Support the goal but resist matching rules that hurt their equipment exporters." },
      ],
      outcome: {
        immediate: ["No legal sales to the rival.", "Rival self-reliance accelerates."],
        unintended: ["Smuggling becomes a larger share of the problem."],
      },
      metrics: { lead: 1, industry: -1, allies: 0, access: -1, visibility: 0, evasion: 1, rivalSelfReliance: 2 },
      next: "licensed-y4-close",
    },
    "licensed-y4-close": {
      id: "licensed-y4-close",
      kind: "ending",
      title: "A closed door, a growing rival",
      timeLabel: "Year 4",
      body: [
        "Your country holds a clear lead at the frontier, and its most advanced chips no longer flow legally to the rival.",
        "The rival now has a fast-growing chip industry of its own and a captive domestic market. How long the lead lasts depends on whether that industry can close the gap.",
      ],
      outcome: {
        longTerm: ["A clear frontier lead, for now.", "A permanent rival chip ecosystem."],
        unintended: ["The policy's success depends on a gap that the policy itself gives the rival every reason to close."],
      },
      metrics: { lead: 1, industry: -1, allies: 0, access: -1, visibility: 0, evasion: 1, rivalSelfReliance: 2 },
    },
  },
  reflection: [
    "Which goal did you prioritise: the frontier lead, industry health, allied trust or global access? What did you give up?",
    "Did any of your decisions increase the very thing they were meant to prevent?",
    "How much visibility into the world's compute should any single government have?",
  ],
  discussion: [
    "Is it fair for a few countries to decide who gets the chips needed to build frontier AI?",
    "Would you accept on-chip verification if your own government's chips were monitored by another country?",
    "Do export controls buy time for safety, or mainly accelerate rivals' independence?",
  ],
  sources: [...pick("bis2022", "bisDiffusion", "sastryCompute", "sevillaCompute", "shavitChinchilla"), bisRescission, nvidia10k, heimCloud, epochTrends],
  related: {
    scenarios: ["ai-compute-nvidia", "us-china-ai-deal", "ai-nuclear-arms-race", "government-control-of-labs"],
  },
};
