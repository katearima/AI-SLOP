import type { Scenario, Source } from "@/lib/types";
import { pick } from "../sources";

/* Sources defined inline for this scenario (verified 2026-12-06). */
const nvidia10k: Source = {
  id: "nvidia-10k-fy2026",
  title: "NVIDIA Corporation Form 10-K for the fiscal year ended January 25, 2026",
  publisher: "U.S. Securities and Exchange Commission (EDGAR)",
  url: "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm",
  date: "2026-02-25",
  kind: "company",
  note: "Figures quoted in this investigation come from this filing: revenue, Data Center revenue, customer concentration, suppliers, competitors and export-control disclosures.",
};
const bisRescission: Source = {
  id: "bis-rescission-2025",
  title: "Department of Commerce Announces Rescission of Biden-Era Artificial Intelligence Diffusion Rule, Strengthens Chip-Related Export Controls",
  publisher: "U.S. Bureau of Industry and Security",
  url: "https://www.bis.gov/press-release/department-commerce-announces-rescission-biden-era-artificial-intelligence-diffusion-rule-strengthens",
  date: "2025-05-13",
  kind: "government",
};
const epochTrends: Source = {
  id: "epoch-compute-trends",
  title: "Training compute of frontier AI models grows by 4-5x per year",
  publisher: "Epoch AI",
  url: "https://epoch.ai/publications/training-compute-of-frontier-ai-models-grows-by-4-5x-per-year",
  date: "2024-05-28",
  kind: "analysis",
};
const deepseekV3: Source = {
  id: "deepseek-v3",
  title: "DeepSeek-V3 Technical Report",
  publisher: "DeepSeek-AI (arXiv)",
  url: "https://arxiv.org/abs/2412.19437",
  date: "2024-12",
  kind: "company",
  note: "States that full training required 2.788M H800 GPU hours.",
};
const jouppiTpu: Source = {
  id: "jouppi-tpu",
  title: "In-Datacenter Performance Analysis of a Tensor Processing Unit",
  publisher: "Jouppi et al., Google (arXiv / ISCA 2017)",
  url: "https://arxiv.org/abs/1704.04760",
  date: "2017-04",
  kind: "academic",
  note: "Evaluates a custom ASIC deployed in Google data centres since 2015.",
};
const googleTpu: Source = {
  id: "google-tpu-intro",
  title: "Introduction to Cloud TPU",
  publisher: "Google Cloud documentation",
  url: "https://docs.cloud.google.com/tpu/docs/intro-to-tpu",
  kind: "company",
};
const awsTrainium: Source = {
  id: "aws-trainium",
  title: "AWS Trainium",
  publisher: "Amazon Web Services",
  url: "https://aws.amazon.com/ai/machine-learning/trainium/",
  kind: "company",
};
const heimCloud: Source = {
  id: "heim-cloud",
  title: "Governing Through the Cloud: The Intermediary Role of Compute Providers in AI Regulation",
  publisher: "Heim, Fist, Egan, Huang et al. (arXiv)",
  url: "https://arxiv.org/abs/2403.08501",
  date: "2024-03",
  kind: "academic",
};

const metrics = [
  { key: "pace", label: "Frontier progress", higherMeans: "Frontier AI capabilities advance faster" },
  { key: "concentration", label: "Supplier concentration", higherMeans: "AI computing depends on fewer chip suppliers" },
  { key: "access", label: "Access for smaller players", higherMeans: "Universities, start-ups and smaller countries can obtain more advanced compute" },
  { key: "diversity", label: "Hardware diversity", higherMeans: "More viable alternatives to a single type of accelerator" },
  { key: "affordability", label: "Compute affordability", higherMeans: "Training and running models becomes cheaper" },
  { key: "stability", label: "Geopolitical stability", higherMeans: "Less tension and fewer flashpoints over chips and supply chains" },
];

export const aiComputeNvidia: Scenario = {
  id: "ai-compute-nvidia",
  title: "AI and Nvidia: The Compute Bottleneck",
  subtitle: "How much does frontier AI depend on one kind of chip — and one company?",
  description:
    "A research-driven investigation into the hardware behind modern AI: why frontier models depend on advanced accelerators, what Nvidia's own filings say about its role, how export restrictions are reshaping competition, and which alternatives exist. It ends with a short exploration of what could happen if access to advanced chips became more restricted.",
  track: "investigation",
  category: "compute",
  audience: ["all", "high-school", "university", "adult", "researcher", "educator"],
  difficulty: "intermediate",
  minutes: 25,
  roleLabel: "Analyst at an AI policy research institute",
  objectives: [
    "Explain why training frontier AI models requires specialised accelerators in very large numbers.",
    "Summarise what Nvidia's own annual report says about its business, suppliers, customers and export-control exposure.",
    "Describe how export restrictions have affected chip competition, citing documented sources.",
    "Identify alternatives to GPUs and the limits of what is publicly known about them.",
  ],
  tags: ["compute", "semiconductors", "Nvidia", "export controls", "supply chains", "TPUs"],
  status: "research",
  publication: "published",
  version: 1,
  lastReviewed: "2026-12-06",
  cover: "compute",
  chapters: [
    {
      id: "bottleneck",
      title: "The bottleneck",
      status: "research",
      sourceIds: ["epoch-compute-trends", "sevilla-compute", "sastry-compute"],
      body: [
        "Modern AI models learn by performing an enormous number of calculations over huge datasets. The amount of computation used is often called “compute”.",
        "Sevilla and colleagues traced how the compute used to train machine-learning models has grown across three eras. Epoch AI later estimated that training compute for frontier models grew four to five times per year from 2010 to May 2024.",
        "That growth means frontier AI depends on access to very large numbers of specialised chips. Sastry and colleagues argue that this makes compute a key point of leverage for governing AI — and a potential bottleneck.",
      ],
      points: [
        "Training: building a model, which needs the largest concentrations of chips.",
        "Inference: running a trained model for users, which also needs substantial compute at scale.",
      ],
    },
    {
      id: "why-gpus",
      title: "Why GPUs?",
      status: "research",
      sourceIds: ["nvidia-10k-fy2026", "google-tpu-intro"],
      body: [
        "Neural networks rely heavily on matrix multiplication: many simple calculations that can be done at the same time. Graphics processing units (GPUs) were built to perform many calculations in parallel for rendering images, which made them well suited to this work.",
        "In its annual report, Nvidia says it introduced its CUDA platform in 2006 to open GPUs to general computing, and that the AlexNet neural network, trained on Nvidia GPUs, won the ImageNet competition in 2012. That moment is widely seen as a turning point for deep learning.",
        "Nvidia describes CUDA and its hundreds of software libraries as foundational to its technology stack. Whether that software ecosystem makes it hard for customers to switch to other hardware is a matter of debate.",
      ],
    },
    {
      id: "nvidia-own-words",
      title: "Nvidia, in its own words",
      status: "documented",
      sourceIds: ["nvidia-10k-fy2026", "nvidia-filings"],
      body: [
        "Public companies must file annual reports with the U.S. Securities and Exchange Commission. Nvidia's report for fiscal year 2026, which ended on 25 January 2026, gives a picture of its role in AI as the company itself describes it.",
        "Nvidia reported revenue of $215.9 billion for fiscal year 2026, up 65% from the year before. Of that, $193.7 billion came from its Data Center segment — the chips, systems and networking used for AI and other large-scale computing.",
        "The company also reported that sales to one direct customer made up 22% of total revenue, and sales to another made up 14%. It warns that losing or being prevented from selling to such customers could harm its business.",
      ],
      points: [
        "These are the company's own reported figures for one fiscal year, not market-share estimates.",
        "Nvidia generated 31% of fiscal-year-2026 revenue from sales outside the United States, according to the filing.",
        "Direct customers include distributors and system builders, so the end users behind those percentages are not always named.",
      ],
    },
    {
      id: "supply-chain",
      title: "A concentrated supply chain",
      status: "documented",
      sourceIds: ["nvidia-10k-fy2026", "sastry-compute"],
      body: [
        "Nvidia designs chips but does not manufacture them. Its filing says it uses foundries such as TSMC and Samsung to make its semiconductor wafers, buys memory from SK Hynix, Micron and Samsung, and relies on an advanced packaging technology called CoWoS.",
        "The company describes its supply chain as currently concentrated in Asia, and warns that export controls could limit alternative manufacturing locations.",
        "Researchers describe the AI chip supply chain as extremely concentrated, with a few firms controlling key steps. That concentration is part of why governments see chips as a lever, and part of why disruptions could be severe.",
      ],
    },
    {
      id: "export-controls",
      title: "How export restrictions changed competition",
      status: "documented",
      sourceIds: ["bis-2022", "bis-diffusion", "bis-rescission-2025", "nvidia-10k-fy2026", "deepseek-v3"],
      body: [
        "Since October 2022 the United States has restricted exports of advanced AI chips to China, revising the rules several times. A broader worldwide framework published in January 2025 was announced for rescission in May 2025.",
        "Nvidia's filing describes the effects. In April 2025 the U.S. government required a licence to export its H20 chip to China, and the company recorded a $4.5 billion charge for excess inventory and purchase obligations. Licences granted in August 2025 produced about $60 million in H20 revenue. A February 2026 licence for small amounts of H200 chips had not yet produced revenue.",
        "The filing also states that the Chinese government has encouraged customers to buy from China-based competitors, and that Nvidia's competitive position has been harmed by export controls.",
        "Restrictions have also shaped how labs work. DeepSeek reported that its V3 model required 2.788 million GPU hours on H800 chips, a product Nvidia's filing lists among those subject to U.S. licence requirements for China. Analysts disagree about how far such efficiency gains offset limited access to the most advanced chips.",
      ],
      points: [
        "Export-control facts here are stated as of Nvidia's February 2026 filing and the government sources cited.",
        "Nvidia's filing notes that USG officials expressed an expectation of receiving 15% or more of revenue from licensed H20 sales, but that no regulation codifying this was published.",
      ],
    },
    {
      id: "alternatives",
      title: "Alternatives to GPUs",
      status: "research",
      sourceIds: ["jouppi-tpu", "google-tpu-intro", "aws-trainium", "nvidia-10k-fy2026"],
      body: [
        "GPUs are not the only option. Google describes its Tensor Processing Units (TPUs) as custom-developed application-specific integrated circuits for machine learning. A 2017 Google paper evaluated a TPU that had been deployed in its data centres since 2015.",
        "Amazon Web Services describes Trainium as a family of purpose-built AI chips, now in its fourth generation, for training and inference.",
        "Nvidia's own filing lists its competitors, including AMD, Huawei and Intel, and large cloud companies with internal chip teams such as Alibaba, Alphabet, Amazon, Baidu, Huawei and Microsoft.",
        "Public information about the relative performance and cost of these alternatives is limited and often comes from the companies themselves. Independent comparisons are scarce.",
      ],
    },
  ],
  stakeholders: [
    { id: "nvidia", name: "Nvidia", role: "Leading AI chip designer", priorities: ["Selling globally", "Maintaining its software ecosystem", "Securing supply"], perspective: "Its filings describe export controls as harmful to its competitive position and warn of further restrictions." },
    { id: "cloud", name: "Cloud providers", role: "Large data-centre operators, some designing their own chips", priorities: ["Capacity", "Cost", "Reducing dependence on a single supplier"], perspective: "Buy large volumes of GPUs while developing in-house alternatives." },
    { id: "labs", name: "Frontier AI labs", role: "Model developers", priorities: ["Access to as much compute as possible", "Speed", "Cost"], perspective: "See compute as their single biggest constraint." },
    { id: "foundries", name: "Foundries and suppliers", role: "Chip manufacturers, memory makers and packaging firms", priorities: ["Capacity planning", "Stable demand", "Geopolitical risk management"], perspective: "A small number of firms sit at critical steps of the supply chain." },
    { id: "rivalIndustry", name: "Chinese chipmakers and labs", role: "Developers working under export restrictions", priorities: ["Domestic alternatives", "Efficient training", "Access to compute"], perspective: "Have strong incentives to build alternatives and to do more with less." },
    { id: "governments", name: "Export-control authorities", role: "Governments regulating chip trade", priorities: ["National security", "Industrial strength", "Allied coordination"], perspective: "Treat advanced chips as a strategic resource." },
    { id: "academia", name: "Universities and independent researchers", role: "Public-interest research", priorities: ["Affordable access", "Open science"], perspective: "Often cannot afford frontier-scale compute, which limits independent research." },
  ],
  metrics,
  startNode: "what-if",
  nodes: {
    "what-if": {
      id: "what-if",
      kind: "decision",
      title: "Stress-testing the bottleneck",
      timeLabel: "Today",
      status: "possible-future",
      body: [
        "Your institute asks you to explore a question: what if access to advanced chips became more restricted than it is today? You sketch three ways that could happen.",
        "None of these is a prediction. Each is a way to test how dependent AI has become on a narrow set of chips and suppliers.",
      ],
      callout: { title: "Illustrative futures", text: "The chapters above describe documented facts. The paths below are possible futures, written to explore consequences. They did not happen.", tone: "warning" },
      prompt: "What if access to advanced chips became more restricted? Choose a scenario to explore.",
      choices: [
        {
          id: "controls",
          label: "A. Much tighter export controls",
          summary: "Governments extend controls to more countries and to cloud access, and close loopholes for reduced-capability chips.",
          argumentsFor: [
            "Export controls have tightened repeatedly since 2022.",
            "Security concerns about AI are rising.",
            "Cloud access is a known gap in chip-based rules.",
          ],
          argumentsAgainst: [
            "Policy has also swung toward loosening, as with the rescinded 2025 framework.",
            "Chipmakers and allies lobby against costly restrictions.",
            "Rivals' domestic chips reduce the leverage of controls.",
          ],
          assumptions: ["Governments prioritise security over industry revenue.", "Allies follow suit."],
          next: "controls-y1",
        },
        {
          id: "shock",
          label: "B. A supply shock",
          summary: "A prolonged disruption at key manufacturing and packaging sites in Asia cuts the supply of advanced chips for many months.",
          argumentsFor: [
            "Nvidia's filing describes its supply chain as concentrated in Asia.",
            "A few firms control critical manufacturing and packaging steps.",
            "Natural disasters and geopolitical crises can disrupt concentrated industries.",
          ],
          argumentsAgainst: [
            "Companies and governments are investing in new manufacturing locations.",
            "Firms hold inventory and can prioritise critical customers.",
            "Severe disruptions are rare.",
          ],
          assumptions: ["Alternative capacity cannot be brought online quickly.", "Demand stays high during the disruption."],
          next: "shock-y1",
        },
        {
          id: "licensing",
          label: "C. Safety-driven compute licensing",
          summary: "Several governments require licences for very large training clusters, citing safety risks from frontier AI.",
          argumentsFor: [
            "Researchers have proposed compute-based oversight as a practical safety lever.",
            "Large clusters are visible and countable.",
            "Cloud providers could help enforce rules.",
          ],
          argumentsAgainst: [
            "Governments are reluctant to slow domestic AI industries.",
            "Thresholds may become outdated as efficiency improves.",
            "Raises concerns about privacy and concentration of power.",
          ],
          assumptions: ["Safety concerns gain political weight.", "Major AI nations coordinate thresholds."],
          next: "licensing-y1",
        },
      ],
    },

    /* --------------------------- A. CONTROLS --------------------------- */
    "controls-y1": {
      id: "controls-y1",
      kind: "outcome",
      title: "A narrower market",
      timeLabel: "Year 1",
      status: "possible-future",
      body: [
        "New rules require licences for advanced chips in many more countries and restrict remote cloud access for entities from countries of concern. Chipmakers write down inventory designed for restricted markets.",
        "Cloud providers in allied countries become the main gateway to frontier compute. Restricted labs turn to domestic chips and to software that squeezes more out of older hardware.",
      ],
      events: [
        { when: "Month 1", text: "Expanded export and cloud-access rules announced." },
        { when: "Month 4", text: "Chipmakers report charges tied to restricted-market inventory." },
        { when: "Month 9", text: "A restricted lab releases a model trained mainly on domestic chips." },
      ],
      reactions: [
        { stakeholderId: "nvidia", stance: "opposed", reaction: "Warns that restrictions hand markets to foreign competitors." },
        { stakeholderId: "rivalIndustry", stance: "opposed", reaction: "Accelerates domestic chip programmes with state support." },
        { stakeholderId: "cloud", stance: "mixed", reaction: "Gain importance as gatekeepers, at the cost of compliance burdens." },
      ],
      outcome: {
        immediate: ["Fewer advanced chips reach restricted countries.", "Cloud providers take on a gatekeeping role."],
        unintended: ["Demand for alternative, non-U.S. accelerators grows."],
      },
      metrics: { pace: 0, concentration: 1, access: -1, diversity: 1, affordability: -1, stability: -1 },
      sourceIds: ["heim-cloud"],
      next: "controls-end",
    },
    "controls-end": {
      id: "controls-end",
      kind: "ending",
      title: "Two hardware worlds",
      timeLabel: "Year 3",
      status: "possible-future",
      body: [
        "Advanced AI compute is now split between two ecosystems: one built around U.S.-designed chips and allied manufacturing, and another around domestic chips in restricted countries.",
        "The frontier remains in the first ecosystem. The second is less capable but growing, cheaper for some customers, and free from foreign export controls. Software tools for each world diverge.",
      ],
      outcome: {
        longTerm: ["A clear lead at the frontier for controlling countries.", "A permanent alternative hardware ecosystem."],
        unintended: ["Restrictions designed to slow rivals also reduced the dominance of the leading chip supplier."],
      },
      metrics: { pace: 0, concentration: -1, access: -1, diversity: 2, affordability: -1, stability: -1 },
    },

    /* ----------------------------- B. SHOCK ----------------------------- */
    "shock-y1": {
      id: "shock-y1",
      kind: "outcome",
      title: "The shortage",
      timeLabel: "Year 1",
      status: "possible-future",
      body: [
        "Production of the most advanced chips falls sharply for several months. Prices for remaining capacity spike. Cloud providers ration access, prioritising their largest customers.",
        "Frontier labs delay training runs. Universities and start-ups lose access to rented compute almost entirely.",
      ],
      events: [
        { when: "Week 1", text: "Disruption halts output at key sites." },
        { when: "Month 2", text: "Cloud providers ration advanced compute." },
        { when: "Month 6", text: "Governments announce emergency funding for new manufacturing capacity." },
      ],
      reactions: [
        { stakeholderId: "labs", stance: "concerned", reaction: "Postpone new training runs and focus on efficiency." },
        { stakeholderId: "academia", stance: "concerned", reaction: "Report research projects halted for lack of compute." },
        { stakeholderId: "foundries", stance: "mixed", reaction: "Accelerate plans for new sites in other regions." },
        { stakeholderId: "governments", stance: "concerned", reaction: "Treat chip supply as a national emergency." },
      ],
      outcome: {
        immediate: ["Frontier progress slows.", "Smaller players are squeezed out first."],
        unintended: ["Labs that already owned large clusters gain a lasting advantage."],
      },
      metrics: { pace: -2, concentration: 1, access: -2, diversity: 0, affordability: -2, stability: -1 },
      next: "shock-end",
    },
    "shock-end": {
      id: "shock-end",
      kind: "ending",
      title: "Rebuilding resilience",
      timeLabel: "Year 3",
      status: "possible-future",
      body: [
        "Production recovers, and governments fund new manufacturing and packaging capacity in several regions. Efficiency research, accelerated by the shortage, makes models cheaper to train and run.",
        "But the shortage reshuffled the industry. The largest labs and cloud providers, which could secure scarce chips, emerge stronger. Concentration at the top increases even as supply becomes more geographically diverse.",
      ],
      outcome: {
        longTerm: ["A more geographically diverse supply chain.", "Greater efficiency in AI software."],
        unintended: ["Scarcity entrenched the biggest players."],
      },
      metrics: { pace: -1, concentration: 1, access: -1, diversity: 1, affordability: 0, stability: 0 },
    },

    /* --------------------------- C. LICENSING --------------------------- */
    "licensing-y1": {
      id: "licensing-y1",
      kind: "outcome",
      title: "Licences for large clusters",
      timeLabel: "Year 1",
      status: "possible-future",
      body: [
        "Several major governments require a licence to build or rent clusters above a set size, along with safety evaluations for models trained on them. Cloud providers verify customers and report large training runs.",
        "Frontier labs comply but complain of delays. Some researchers argue the thresholds are already too high to catch the most efficient developers.",
      ],
      events: [
        { when: "Month 3", text: "First compute licensing rules take effect." },
        { when: "Month 7", text: "Cloud providers begin reporting large training runs." },
        { when: "Month 11", text: "Efficient training methods reach strong results below the threshold." },
      ],
      reactions: [
        { stakeholderId: "governments", stance: "supportive", reaction: "Gain visibility into frontier development." },
        { stakeholderId: "labs", stance: "mixed", reaction: "Accept licensing but lobby for faster approvals." },
        { stakeholderId: "academia", stance: "concerned", reaction: "Worry that compliance costs and reporting will chill research." },
      ],
      outcome: {
        immediate: ["Government visibility into the largest training runs.", "Slower expansion of the very largest clusters."],
        unintended: ["Developers optimise to stay just below licensing thresholds."],
      },
      metrics: { pace: -1, concentration: 0, access: 0, diversity: 0, affordability: 0, stability: 1 },
      sourceIds: ["sastry-compute", "heim-cloud", "shavit-chinchilla"],
      next: "licensing-end",
    },
    "licensing-end": {
      id: "licensing-end",
      kind: "ending",
      title: "Compute under watch",
      timeLabel: "Year 3",
      status: "possible-future",
      body: [
        "Compute licensing is established in several countries, and thresholds have been revised once to keep pace with efficiency gains. Governments know where the largest training runs happen.",
        "Supporters say this gives society a chance to test dangerous capabilities before they spread. Critics say it adds bureaucracy, favours incumbents and gives governments a new tool that could be misused. Whether it reduced risk is hard to measure.",
      ],
      outcome: {
        longTerm: ["Visible, governable frontier compute.", "Ongoing debate over thresholds and privacy."],
        unintended: ["Licensing raised the cost of entry, reinforcing concentration among large labs."],
      },
      metrics: { pace: -1, concentration: 1, access: 0, diversity: 0, affordability: 0, stability: 1 },
    },
  },
  reflection: [
    "Before this investigation, how dependent did you think AI was on a few companies' chips? Has your view changed?",
    "Which fact from Nvidia's own filing surprised you most, and why?",
    "In the future you explored, who gained and who lost from restricted access to chips?",
  ],
  discussion: [
    "Is it a problem for society if a small number of companies supply most of the hardware for frontier AI?",
    "Do export restrictions on chips slow rivals, or mainly push them to build their own industries?",
    "Should governments treat advanced AI chips like a strategic resource, such as oil or uranium? What would that mean in practice?",
  ],
  sources: [
    ...pick("sevillaCompute", "sastryCompute", "shavitChinchilla", "bis2022", "bisDiffusion", "nvidiaFilings"),
    nvidia10k,
    bisRescission,
    epochTrends,
    deepseekV3,
    jouppiTpu,
    googleTpu,
    awsTrainium,
    heimCloud,
  ],
  related: {
    scenarios: ["who-controls-compute", "us-china-ai-deal", "ai-nuclear-arms-race", "glm-open-weight-cyber", "government-control-of-labs"],
  },
};
