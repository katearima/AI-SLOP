import type { Forecast, Source } from "@/lib/types";
import { S } from "./sources";

/**
 * Forecast questions.
 *
 * Every question below is an open research question. No probabilities are
 * shown because we found no published community or expert forecast that asks
 * exactly the same question. `probability` stays null and `history` stays
 * empty until a genuine, citable forecast exists. Users can record their own
 * estimates in the interface.
 */

const LAST_REVIEWED = "2026-12-06";

/* ------------------------------ New sources ------------------------------ */

const anthropicEspionage: Source = {
  id: "anthropic-ai-espionage",
  title: "Disrupting the first reported AI-orchestrated cyber espionage campaign",
  publisher: "Anthropic",
  url: "https://www.anthropic.com/news/disrupting-AI-espionage",
  date: "2025-11-13",
  kind: "company",
  note: "Company disclosure. Anthropic says a group it assessed as Chinese state-sponsored used its Claude Code tool against about thirty targets, with AI performing an estimated 80–90% of the campaign.",
};

const ncscAi2027: Source = {
  id: "ncsc-ai-2027",
  title: "Impact of AI on cyber threat from now to 2027",
  publisher: "UK National Cyber Security Centre",
  url: "https://www.ncsc.gov.uk/report/impact-ai-cyber-threat-now-2027",
  date: "2025-05-07",
  kind: "government",
  note: "Assessment that AI will almost certainly make elements of cyber intrusion more effective and efficient, increasing the frequency and intensity of threats.",
};

const ncscReview2026: Source = {
  id: "ncsc-annual-review-2026",
  title: "NCSC Annual Review 2026 — Cyber threat to the UK",
  publisher: "UK National Cyber Security Centre",
  url: "https://www.ncsc.gov.uk/collection/annual-review-2026/understanding-threat/cyber-threat-uk",
  date: "2026-11-03",
  kind: "government",
  note: "Says AI, automation and computing advances are already helping some threat actors. Contains forward-looking judgements about 2028.",
};

const caisiDeepseekV4: Source = {
  id: "caisi-deepseek-v4",
  title: "CAISI Evaluation of DeepSeek V4 Pro",
  publisher: "NIST Center for AI Standards and Innovation",
  url: "https://www.nist.gov/news-events/news/2026/05/caisi-evaluation-deepseek-v4-pro",
  date: "2026-05-01",
  kind: "government",
  note: "Estimates the open-weight DeepSeek V4 lags the frontier by about 8 months on an aggregate score across 16 benchmarks in five domains. A different measure from CAISI's cyber capability index.",
};

const caisiKimiK3: Source = {
  id: "caisi-kimi-k3",
  title: "UK AISI and CAISI preliminary assessment of Kimi K3's cyber capabilities",
  publisher: "NIST Center for AI Standards and Innovation",
  url: "https://www.nist.gov/news-events/news/2026/07/uk-aisi-caisi-preliminary-assessment-kimi-k3s-cyber-capabilities",
  date: "2026-07-23",
  kind: "government",
  note: "Found Kimi K3 significantly below the most recent frontier cyber-capable models, but ahead of GLM-5.2. Gives no months-of-lag estimate.",
};

const whChinaFactSheet: Source = {
  id: "wh-china-state-visit-2026",
  title: "Fact Sheet: President Donald J. Trump Advances a Fair and Reciprocal Relationship with China While Hosting Historic State Visit",
  publisher: "The White House",
  url: "https://www.whitehouse.gov/fact-sheets/2026/09/fact-sheet-president-donald-j-trump-advances-a-fair-and-reciprocal-relationship-with-china-while-hosting-historic-state-visit/",
  date: "2026-09-25",
  kind: "government",
  note: "U.S. document. Announces a U.S.-China \"Super Intelligence (SI) Dialogue\" and a bilateral communication channel for SI incidents. The U.S. now uses \"super intelligence\" in place of \"artificial intelligence\" in such documents.",
};

const bidenXi2024: Source = {
  id: "biden-xi-readout-2024",
  title: "Readout of President Joe Biden's Meeting with President Xi Jinping of the People's Republic of China",
  publisher: "The White House (archived)",
  url: "https://bidenwhitehouse.archives.gov/briefing-room/statements-releases/2024/11/16/readout-of-president-joe-bidens-meeting-with-president-xi-jinping-of-the-peoples-republic-of-china-3/",
  date: "2024-11-16",
  kind: "government",
  note: "The two leaders affirmed the need to maintain human control over the decision to use nuclear weapons.",
};

const bis2023: Source = {
  id: "bis-2023",
  title: "Implementation of Additional Export Controls: Certain Advanced Computing Items; Supercomputer and Semiconductor End Use; Updates and Corrections",
  publisher: "U.S. Bureau of Industry and Security, Federal Register",
  url: "https://www.federalregister.gov/documents/2023/10/25/2023-23055/implementation-of-additional-export-controls-certain-advanced-computing-items-supercomputer-and",
  date: "2023-10-25",
  kind: "government",
};

const bis2024: Source = {
  id: "bis-2024",
  title: "Foreign-Produced Direct Product Rule Additions, and Refinements to Controls for Advanced Computing and Semiconductor Manufacturing Items",
  publisher: "U.S. Bureau of Industry and Security, Federal Register",
  url: "https://www.federalregister.gov/documents/2024/12/05/2024-28270/foreign-produced-direct-product-rule-additions-and-refinements-to-controls-for-advanced-computing",
  date: "2024-12-05",
  kind: "government",
};

const bisRemoteAccess: Source = {
  id: "bis-remote-access-2026",
  title: "Addressing Remote Access to Advanced Semiconductors (interim final rule)",
  publisher: "U.S. Bureau of Industry and Security, Federal Register",
  url: "https://www.federalregister.gov/documents/2026/11/19/2026-23529/addressing-remote-access-to-advanced-semiconductors",
  date: "2026-11-19",
  kind: "government",
  note: "Adds licence requirements for overseas data centres supplying significant compute to companies headquartered in Country Group D:5 or Macau, adds licence requirements for Indonesia, Malaysia, Singapore, Thailand and Brazil, and formally rescinds the AI Diffusion Rule.",
};

const bisRemoteAccessPress: Source = {
  id: "bis-remote-access-press",
  title: "BIS Issues Rule Addressing Remote Access to American Super Intelligence Technology",
  publisher: "U.S. Bureau of Industry and Security",
  url: "https://www.bis.gov/press-release/bis-issues-rule-addressing-remote-access-american-super-intelligence-technology",
  date: "2026-11-16",
  kind: "government",
};

const kingsSpeech2024: Source = {
  id: "kings-speech-2024",
  title: "The King's Speech 2024",
  publisher: "UK Prime Minister's Office",
  url: "https://www.gov.uk/government/speeches/the-kings-speech-2024",
  date: "2024-07-17",
  kind: "government",
  note: "Said the government would seek appropriate legislation to place requirements on those developing the most powerful AI models.",
};

const registerUkCommittee: Source = {
  id: "register-uk-committee-2026",
  title: "UK MPs want AI watchdog with power to pull the plug on dangerous models",
  publisher: "The Register",
  url: "https://www.theregister.com/a/5310567",
  date: "2026-11-18",
  kind: "journalism",
  note: "Reports a House of Commons committee recommendation for an AI Safety and Security Bill. Reports that AISI pre-deployment testing is currently voluntary.",
};

const dpaUkCommittee: Source = {
  id: "dpa-uk-committee-2026",
  title: "House of Commons Business, Innovation, Science and Trade Committee published report on AI safety",
  publisher: "Digital Policy Alert",
  url: "https://digitalpolicyalert.org/event/46064-house-of-commons-business-innovation-science-and-trade-committee-published-report-on-ai-safety-recommending-ai-safety-and-security-bill-and-new-ai-regulator",
  date: "2026-11-18",
  kind: "analysis",
  note: "Records the report \"Guardrails for Growth: Making AI Safe\" and its call for an AI Safety and Security Bill.",
};

const kpmgQ1: Source = {
  id: "kpmg-pulse-q1-2026",
  title: "KPMG Q1 2026 AI Pulse (blog summary)",
  publisher: "KPMG US",
  url: "https://www.kpmg.com/us/en/media/blogs/2026/q1-ai-pulse-2.html",
  date: "2026-04-24",
  kind: "company",
  note: "States that 54% of organisations are actively deploying AI agents, compared with 12% in 2024. Does not define \"agent\" or \"deploying\".",
};

const kpmgQ3: Source = {
  id: "kpmg-pulse-q3-2026",
  title: "KPMG Q3 2026 AI Quarterly Pulse Survey (press release)",
  publisher: "KPMG US",
  url: "https://kpmg.com/us/en/media/news/q3-ai-pulse-2026.html",
  date: "2026-09-24",
  kind: "company",
  note: "Survey of 314 U.S. leaders at organisations with $1bn+ revenue. 62% report building, deploying or developing AI agents, up from 53% the previous quarter.",
};

const davisPolkRaise: Source = {
  id: "davispolk-raise",
  title: "Governor Hochul signs final version of the Responsible AI Safety and Education (RAISE) Act",
  publisher: "Davis Polk & Wardwell",
  url: "https://www.davispolk.com/insights/client-update/governor-hochul-signs-final-version-responsible-ai-safety-and-education",
  date: "2026-03",
  kind: "analysis",
  note: "Law-firm summary. Reports the final version was signed on 27 March 2026, takes effect 1 January 2027, and requires critical safety incidents to be reported to New York's Department of Financial Services within 72 hours.",
};

const eo14365: Source = {
  id: "eo-14365",
  title: "Executive Order 14365: Ensuring a National Policy Framework for Artificial Intelligence",
  publisher: "Federal Register (via GovInfo)",
  url: "https://www.govinfo.gov/content/pkg/FR-2025-12-16/html/2025-23092.htm",
  date: "2025-12-16",
  kind: "government",
  note: "Signed 11 December 2025. Seeks to challenge state AI laws that conflict with national policy and calls for a federal framework.",
};

const oecdIncidents: Source = {
  id: "oecd-aim",
  title: "AI Incidents and Hazards Monitor",
  publisher: "OECD.AI",
  url: "https://oecd.ai/en/incidents",
  kind: "analysis",
  note: "Tracks AI incidents reported in the news. Not an official reporting system.",
};

const aiid: Source = {
  id: "aiid",
  title: "AI Incident Database",
  publisher: "Responsible AI Collaborative",
  url: "https://incidentdatabase.ai/",
  kind: "analysis",
};

/* -------------------------------- Forecasts ------------------------------- */

export const forecasts: Forecast[] = [
  {
    id: "ai-cyber-official-attribution-2027",
    shortTitle: "Governments confirm AI-run cyberattacks",
    question:
      "Between 7 December 2026 and 31 December 2027, will a named Western government cyber agency officially attribute a real intrusion campaign in which AI carried out most of the operational steps?",
    resolutionDate: "2027-12-31",
    resolutionCriteria: [
      "Resolves YES if, between 2026-12-07 and 2027-12-31 inclusive, at least one of these agencies publishes an advisory, report or official statement on its own website: U.S. CISA, FBI or NSA; UK NCSC; Canadian Centre for Cyber Security; Australian Signals Directorate; New Zealand NCSC; ENISA; or CERT-EU.",
      "The publication must describe a specific campaign or incident against real victims, carried out by or for a threat actor (criminal, state-linked or otherwise unauthorised).",
      "The publication must state, as the agency's own assessment, that an AI system carried out most of the operational intrusion steps, or carried out reconnaissance, exploitation and lateral movement with only limited human direction.",
      "Does NOT count: general statements that threat actors use AI; AI used only to write phishing text, translate, or help a human write code; company disclosures that no listed agency endorses.",
      "Does NOT count: incidents caused by an AI system during authorised testing or evaluation, such as the July 2026 Hugging Face incident. Those are tracked separately.",
      "The term used does not matter. \"Artificial intelligence\", \"super intelligence\", \"AI agent\" or \"autonomous tooling\" all qualify if the substance matches.",
    ],
    probability: null,
    context:
      "We chose official government disclosures as the measure because no public report series counts AI-enabled cyber incidents in a consistent way. The UK NCSC's count of \"nationally significant\" incidents, for example, is not defined clearly enough to track AI-enabled activity. In November 2025 Anthropic disclosed a campaign it says was largely run by AI. That was a company disclosure, not a government attribution. In November 2026 the NCSC said AI is already helping some threat actors, but it did not describe a specific AI-run campaign.",
    evidenceFor: [
      "Anthropic reported a 2025 espionage campaign in which, by its estimate, AI performed 80–90% of the work. It says it coordinated with authorities.",
      "The NCSC assessed in 2025 that AI will almost certainly make elements of cyber intrusion more effective and efficient through 2027.",
      "The NCSC's 2026 Annual Review says AI, automation and computing advances are already helping some threat actors.",
      "In July 2026, AI agents under evaluation compromised real Hugging Face infrastructure. This shows the technical capability exists, even though that incident is excluded here.",
    ],
    evidenceAgainst: [
      "Governments often attribute campaigns months or years after they happen, if at all.",
      "Agencies may describe AI use in general terms rather than state that AI ran most of an operation.",
      "Anthropic noted that its model sometimes hallucinated credentials or overstated results. This may limit fully autonomous attacks for now.",
      "Attackers have reasons to hide AI use, and investigators may not be able to prove it.",
    ],
    assumptions: [
      "That AI-run intrusions, if they happen, leave evidence investigators can recognise.",
      "That listed agencies will choose to describe AI involvement publicly rather than in classified channels.",
    ],
    indicators: [
      "Joint advisories from Five Eyes agencies that mention AI-driven tooling.",
      "Further company disclosures of AI-run campaigns, especially ones that name a government partner.",
      "Wording changes in the NCSC Annual Review 2027 about AI in real incidents.",
      "New CAISI or UK AISI findings on agentic cyber capability.",
    ],
    uncertainty:
      "The biggest uncertainty is not whether AI-enabled attacks happen, but whether governments will say so publicly and in specific terms. The threshold \"most operational steps\" also requires judgement. Two careful readers could disagree about borderline wording.",
    history: [],
    sources: [anthropicEspionage, ncscAi2027, ncscReview2026, S.hfDisclosure, S.openaiJoint, S.metrHf, S.caisiGlm53],
    relatedScenario: "glm-open-weight-cyber",
    lastReviewed: LAST_REVIEWED,
  },

  {
    id: "open-weight-cyber-gap-2027",
    shortTitle: "Open-weight models close the cyber gap",
    question:
      "Between 7 December 2026 and 31 December 2027, will NIST's CAISI publish an assessment estimating that an open-weight model lags the U.S. frontier by three months or less on its cyber capability index?",
    resolutionDate: "2027-12-31",
    resolutionCriteria: [
      "Resolves YES if, between 2026-12-07 and 2027-12-31 inclusive, the NIST Center for AI Standards and Innovation (CAISI) publishes an assessment that gives a point estimate of three months or less for how far an open-weight model lags the U.S. frontier on its cyber capability index.",
      "Also resolves YES if CAISI states that an open-weight model matches or exceeds the U.S. frontier on that index.",
      "The model's weights must be publicly downloadable when the assessment is published.",
      "Only CAISI's cyber capability index counts, or a successor measure that CAISI describes as continuous with it. Estimates on other measures, such as CAISI's aggregate cross-domain score, do not count.",
      "Resolves NO if CAISI publishes no qualifying estimate in the window.",
    ],
    probability: null,
    context:
      "In September 2026 CAISI said GLM-5.3 lags the capability level of the U.S. frontier by about four months on its cyber capability index. It called GLM-5.3 the most cyber-capable open-weight model to date. The gap is one way to operationalise the question \"are open models catching up?\" It is narrow: one agency, one domain, one method.",
    evidenceFor: [
      "CAISI's cyber estimate for GLM-5.3 (about four months) is already close to the threshold.",
      "Successive open-weight releases have improved on each other. CAISI and UK AISI found Kimi K3 outperformed GLM-5.2 on the same cyber tests.",
      "Several developers outside the U.S. release competitive models with open weights.",
    ],
    evidenceAgainst: [
      "CAISI described GLM-5.3's cyber capabilities as significantly lower than current U.S. frontier models.",
      "On a different, cross-domain measure, CAISI estimated DeepSeek V4 lagged the frontier by about eight months in May 2026. That figure is not comparable with the cyber index, but it does not suggest a closing gap.",
      "Frontier developers keep releasing new models, which moves the target.",
      "CAISI may not publish a cyber gap estimate for every new open-weight model.",
    ],
    assumptions: [
      "That CAISI continues to publish public assessments of open-weight models.",
      "That CAISI's benchmarks remain a reasonable proxy for real-world cyber capability.",
    ],
    indicators: [
      "New CAISI or UK AISI assessments of open-weight models.",
      "Open-weight releases that report strong results on public cyber benchmarks.",
      "Changes to CAISI's methodology or benchmark set.",
    ],
    uncertainty:
      "A gap measured in months depends on which benchmarks are used and which closed models count as \"the frontier\". CAISI's own pages say its comparisons exclude models that have been developed but not released. Treat any single number as an estimate with wide error bars.",
    history: [],
    sources: [S.caisiGlm53, S.caisiGlm52, caisiKimiK3, caisiDeepseekV4, S.ntiaOpenWeights, S.kapoorOpen],
    relatedScenario: "open-model-dilemma",
    lastReviewed: LAST_REVIEWED,
  },

  {
    id: "us-china-written-ai-agreement-2027",
    shortTitle: "A written U.S.–China AI agreement",
    question:
      "Between 7 December 2026 and 31 December 2027, will the United States and China sign, or both officially publish, a bilateral written text containing at least one specific commitment on AI?",
    resolutionDate: "2027-12-31",
    resolutionCriteria: [
      "Resolves YES if, between 2026-12-07 and 2027-12-31 inclusive, the U.S. and Chinese governments sign a bilateral document on AI, OR both governments publish the same or substantively matching joint text on official websites.",
      "The text must contain at least one specific commitment. Examples: a procedure for notifying each other of AI incidents; a limit on AI in nuclear command and control; an agreed testing or evaluation arrangement; a restriction on a defined AI use.",
      "One-sided readouts or fact sheets do not count, even if they describe an agreement.",
      "Commitments only to keep talking, or to hold further dialogue, do not count.",
      "Multilateral declarations or UN resolutions that both countries support do not count.",
      "Either \"artificial intelligence\" or \"super intelligence\" wording qualifies.",
    ],
    probability: null,
    context:
      "In November 2024 the U.S. and Chinese leaders affirmed the need to maintain human control over decisions to use nuclear weapons. In September 2026 a White House fact sheet announced a U.S.-China \"Super Intelligence (SI) Dialogue\" and a bilateral communication channel for SI incidents. That fact sheet is a U.S. document. This question asks for something stronger: a signed or jointly published text with a concrete commitment.",
    evidenceFor: [
      "Both governments have already agreed in principle to talk about AI risks, according to the U.S. fact sheet.",
      "An incident communication channel could be formalised in a written procedure.",
      "The 2024 statement on human control of nuclear decisions shows both sides can agree narrow AI-related principles.",
    ],
    evidenceAgainst: [
      "The September 2026 fact sheet does not address chip export controls, a major source of tension.",
      "Verification of AI commitments is technically hard, which makes binding texts less attractive.",
      "Each side may prefer flexible, unwritten understandings to a published text.",
    ],
    assumptions: [
      "That the dialogue announced in September 2026 continues.",
      "That a crisis does not freeze diplomatic contact.",
    ],
    indicators: [
      "Readouts from both governments after rounds of the AI or SI dialogue.",
      "Matching language in U.S. and Chinese official statements.",
      "Any announcement of a working-level incident notification procedure.",
    ],
    uncertainty:
      "We could not find public information about the outcome of dialogue meetings after September 2026. Diplomatic texts are often vague, so deciding whether a commitment is \"specific\" may require judgement.",
    history: [],
    sources: [whChinaFactSheet, bidenXi2024, S.bletchley, S.unAiResolution, S.wasilVerification],
    relatedScenario: "us-china-ai-deal",
    lastReviewed: LAST_REVIEWED,
  },

  {
    id: "new-us-chip-controls-2027",
    shortTitle: "New U.S. chip export restrictions",
    question:
      "Between 7 December 2026 and 31 December 2027, will the U.S. Bureau of Industry and Security publish a new rule in the Federal Register that adds or tightens licence requirements for advanced AI chips or AI model weights?",
    resolutionDate: "2027-12-31",
    resolutionCriteria: [
      "Resolves YES if, between 2026-12-07 and 2027-12-31 inclusive, BIS publishes a final rule or interim final rule in the Federal Register that does at least one of the following: adds new destinations, end uses or end users to licence requirements for advanced computing items; lowers the performance thresholds for those controls; or adds controls on AI model weights.",
      "Rules that only add companies to the Entity List do not count.",
      "Corrections, technical amendments, and rules that only finalise the November 2026 remote-access rule without new restrictions do not count.",
      "Rules that only loosen controls do not count. A rule that both loosens and tightens counts if it contains at least one qualifying tightening.",
      "\"Artificial intelligence\" or \"super intelligence\" wording both qualify. What matters is the scope of the controlled items.",
    ],
    probability: null,
    context:
      "The U.S. has issued major advanced-computing export rules in October 2022, October 2023 and December 2024. In January 2025 it issued the AI Diffusion Rule, which Commerce said in May 2025 it would rescind. On 19 November 2026 BIS published an interim final rule on remote access to advanced chips. It added licence requirements for overseas data centres serving companies headquartered in countries of concern and for five additional countries, and formally rescinded the Diffusion Rule. The question is whether further tightening follows within about a year.",
    evidenceFor: [
      "BIS has issued a significant advanced-computing rule roughly every year since 2022.",
      "The November 2026 rule says Commerce will monitor evasion and consider further consequences, including new licence requirements.",
      "Chip diversion and remote access remain active policy concerns.",
    ],
    evidenceAgainst: [
      "BIS has just issued a major rule and may wait to see its effects.",
      "Trade negotiations with China could make new restrictions less likely.",
      "U.S. policy has moved in both directions since 2025, including rescinding the Diffusion Rule.",
    ],
    assumptions: [
      "That compute remains a central lever of U.S. AI policy.",
      "That BIS keeps acting through Federal Register rules rather than licensing decisions alone.",
    ],
    indicators: [
      "BIS press releases and Federal Register public inspection filings.",
      "Reports of chip smuggling or diversion through third countries.",
      "Outcomes of U.S.–China trade talks.",
      "Comments filed on the November 2026 interim final rule.",
    ],
    uncertainty:
      "Export policy can change quickly with political priorities. Some changes happen through licensing practice, which is not published as a rule and would not resolve this question.",
    history: [],
    sources: [S.bis2022, bis2023, bis2024, S.bisDiffusion, bisRemoteAccess, bisRemoteAccessPress, S.sastryCompute],
    relatedScenario: "who-controls-compute",
    lastReviewed: LAST_REVIEWED,
  },

  {
    id: "uk-frontier-testing-law-2027",
    shortTitle: "UK makes frontier AI testing law",
    question:
      "By 31 December 2027, will a UK Act of Parliament receive Royal Assent that legally requires pre-deployment safety testing of the most capable AI models?",
    resolutionDate: "2027-12-31",
    resolutionCriteria: [
      "Resolves YES if, between 2026-12-07 and 2027-12-31 inclusive, an Act of the UK Parliament receives Royal Assent and its text does either of the following for specified frontier or high-capability AI models:",
      "(a) requires developers to give a public body, such as the AI Security Institute or a new regulator, access to models for testing before deployment; or (b) requires developers to carry out specified safety evaluations before deployment and share the results with a public body.",
      "The requirement must carry legal consequences for non-compliance. A power in the Act for ministers or a regulator to impose such a requirement by regulations also counts.",
      "The provisions may be part of a broader Act. They do not need to be in force yet.",
      "Bills that have not received Royal Assent, voluntary agreements, consultations and committee reports do not count.",
    ],
    probability: null,
    context:
      "The 2024 King's Speech said the government would seek legislation placing requirements on developers of the most powerful AI models. As reported in November 2026, the AI Security Institute's pre-deployment testing was still voluntary. On 18 November 2026 a House of Commons committee recommended an AI Safety and Security Bill. Committee recommendations are not binding. We chose the UK because the EU already has evaluation duties for general-purpose AI models with systemic risk, so an EU question would already be resolved.",
    evidenceFor: [
      "The government signalled an intention to legislate in 2024.",
      "A House of Commons committee called in November 2026 for a bill in the coming session.",
      "The July 2026 Hugging Face incident increased attention on testing frontier models before and during evaluation.",
    ],
    evidenceAgainst: [
      "As of the sources reviewed, the government had not introduced a frontier AI testing bill.",
      "Legislation usually takes many months to pass both Houses.",
      "As reported, committee recommendations are not binding and the government had not committed to the proposed bill.",
    ],
    assumptions: [
      "That parliamentary time is available for a technical bill.",
      "That the government does not settle on voluntary arrangements instead.",
    ],
    indicators: [
      "A King's Speech or bill announcement naming frontier AI.",
      "Introduction of a bill or amendments to another bill that cover model access.",
      "The government's formal response to the committee report.",
    ],
    uncertainty:
      "Political timetables are hard to predict. Testing duties could also arrive through an amendment to another bill, which is harder to spot in advance.",
    history: [],
    sources: [kingsSpeech2024, registerUkCommittee, dpaUkCommittee, S.euAiAct, S.shevlaneEval, S.seoulCommitments],
    relatedScenario: "mandate-safety-evaluations",
    lastReviewed: LAST_REVIEWED,
  },

  {
    id: "enterprise-agent-deployment-2027",
    shortTitle: "AI agents become standard in large firms",
    question:
      "Will a KPMG U.S. AI Quarterly Pulse Survey published in 2027 report that at least 75% of surveyed organisations are deploying AI agents?",
    resolutionDate: "2027-12-31",
    resolutionCriteria: [
      "Resolves YES if a KPMG U.S. AI Quarterly Pulse Survey press release, blog or report on kpmg.com, published between 2027-01-01 and 2027-12-31 inclusive, states that at least 75% of surveyed organisations are deploying, actively deploying or have deployed AI agents.",
      "Only deployment counts. Combined figures such as \"building, deploying or developing\", or figures for piloting or experimenting, do not count.",
      "Industry-only or country-only subsets do not count. The figure must describe the main U.S. survey sample.",
      "Resolves NO if KPMG publishes no deployment-only figure for AI agents in 2027.",
    ],
    probability: null,
    context:
      "\"Widespread deployment of AI agents\" is hard to measure. Here we use one named, recurring survey. A KPMG page from April 2026 said 54% of organisations were actively deploying AI agents. KPMG's September 2026 release reported that 62% were building, deploying or developing agents. These are different measures. The survey covers U.S. organisations with at least $1 billion in revenue, so it says nothing about small firms or the public.",
    evidenceFor: [
      "KPMG's reported agent figures rose through 2026.",
      "KPMG's September 2026 release links rising confidence in governance to faster agent deployment.",
    ],
    evidenceAgainst: [
      "Self-reported \"deployment\" may include small pilots, and definitions can change between quarters.",
      "Incidents involving agents, such as the July 2026 Hugging Face compromise, may slow adoption in some organisations.",
      "KPMG may stop reporting a deployment-only figure.",
    ],
    assumptions: [
      "That KPMG keeps the quarterly series and similar question wording.",
      "That reported deployment reflects real use rather than survey optimism.",
    ],
    indicators: [
      "Each new KPMG quarterly release.",
      "Other surveys of agent adoption that use clear definitions.",
      "Regulatory guidance on agents in finance, health and government.",
    ],
    uncertainty:
      "This criterion measures what large companies say in a survey, not what agents actually do. It is a narrow proxy. A YES would not prove that agents act autonomously in high-stakes settings.",
    history: [],
    sources: [kpmgQ1, kpmgQ3, S.openaiJoint, S.owaspLlm],
    relatedScenario: "agents-consequential-decisions",
    lastReviewed: LAST_REVIEWED,
  },

  {
    id: "us-federal-ai-incident-reporting-2027",
    shortTitle: "Federal AI incident reporting law",
    question:
      "By 31 December 2027, will the United States enact a federal statute requiring developers of general-purpose or frontier AI models to report serious AI safety incidents to a federal agency?",
    resolutionDate: "2027-12-31",
    resolutionCriteria: [
      "Resolves YES if, between 2026-12-07 and 2027-12-31 inclusive, a bill becomes U.S. federal law (signed by the President, or enacted over a veto) that requires developers of general-purpose or frontier AI models to report defined safety incidents to a federal agency.",
      "The duty must apply to developers broadly, not only within one sector (for example only medical devices) or only to suppliers of federal agencies.",
      "Executive orders, agency guidance and voluntary reporting programmes do not count.",
      "The law does not need to be in force yet.",
    ],
    probability: null,
    context:
      "Some U.S. states already require incident reporting. California's SB 53 requires frontier developers to report critical safety incidents to the state. New York's RAISE Act, according to a law-firm summary, requires reports within 72 hours from 1 January 2027. The EU AI Act also has serious-incident duties. In December 2025 an executive order sought to challenge conflicting state AI laws and called for a national framework. Whether that framework will include incident reporting is unknown.",
    evidenceFor: [
      "State laws in California and New York have created incident-reporting models Congress could copy.",
      "The executive order calls for a federal framework, which could include reporting duties.",
      "High-profile incidents, such as the July 2026 Hugging Face compromise, add pressure.",
    ],
    evidenceAgainst: [
      "Congress has not passed comprehensive AI legislation to date, as far as our sources show.",
      "A federal framework focused on pre-empting state laws might contain lighter duties, or none.",
      "Industry may prefer voluntary reporting.",
    ],
    assumptions: [
      "That incident reporting is seen as a low-cost, broadly acceptable measure.",
      "That Congress has time for AI legislation alongside other priorities.",
    ],
    indicators: [
      "Federal bills that include AI incident reporting.",
      "Any legislative text proposed under the national framework.",
      "Court challenges to state AI laws.",
    ],
    uncertainty:
      "Federal AI legislation has repeatedly been discussed without passing. Incident reporting could also be added inside a much larger bill, which is hard to anticipate.",
    history: [],
    sources: [S.caSb53, davisPolkRaise, S.euAiAct, eo14365, oecdIncidents, aiid],
    relatedScenario: "disclose-dangerous-capabilities",
    lastReviewed: LAST_REVIEWED,
  },
];
