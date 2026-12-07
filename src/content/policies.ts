import type { PolicyAnalysis, Source } from "@/lib/types";
import { S } from "./sources";

/**
 * Policy analyses. Each option is described on its own terms: benefits,
 * costs, who is affected, what makes it hard, what could go wrong, and real
 * precedents. Options are not ranked. Where evidence is thin we say so.
 */

const LAST_REVIEWED = "2026-12-06";

/* ------------------------------ New sources ------------------------------ */

const chinaGenAiMeasures: Source = {
  id: "china-genai-measures",
  title: "Interim Measures for the Management of Generative Artificial Intelligence Services (translation)",
  publisher: "China Law Translate",
  url: "https://www.chinalawtranslate.com/en/generative-ai-interim/",
  date: "2023-07-13",
  kind: "government",
  note: "Unofficial English translation of rules issued by the Cyberspace Administration of China and other agencies, effective 15 August 2023. Includes security assessment and algorithm filing duties for some public-facing services.",
};

const bernstein: Source = {
  id: "bernstein-case",
  title: "Bernstein v. US Department of Justice",
  publisher: "Electronic Frontier Foundation",
  url: "https://www.eff.org/cases/bernstein-v-us-dept-justice",
  kind: "court",
  note: "1990s litigation over export restrictions on publishing encryption source code. A historical precedent for controlling the publication of software.",
};

const gpaiCode: Source = {
  id: "eu-gpai-code",
  title: "The General-Purpose AI Code of Practice",
  publisher: "European Commission",
  url: "https://digital-strategy.ec.europa.eu/en/policies/contents-code-gpai",
  date: "2025-07-10",
  kind: "government",
  note: "Voluntary code to help providers comply with the EU AI Act's general-purpose AI obligations, including a Safety and Security chapter for models with systemic risk.",
};

const bisRemoteAccess: Source = {
  id: "bis-remote-access-2026",
  title: "Addressing Remote Access to Advanced Semiconductors (interim final rule)",
  publisher: "U.S. Bureau of Industry and Security, Federal Register",
  url: "https://www.federalregister.gov/documents/2026/11/19/2026-23529/addressing-remote-access-to-advanced-semiconductors",
  date: "2026-11-19",
  kind: "government",
  note: "Targets overseas data centres supplying significant compute to companies headquartered in countries of concern, adds licence requirements for five countries, and formally rescinds the AI Diffusion Rule.",
};

const bis2023: Source = {
  id: "bis-2023",
  title: "Implementation of Additional Export Controls: Certain Advanced Computing Items; Supercomputer and Semiconductor End Use; Updates and Corrections",
  publisher: "U.S. Bureau of Industry and Security, Federal Register",
  url: "https://www.federalregister.gov/documents/2023/10/25/2023-23055/implementation-of-additional-export-controls-certain-advanced-computing-items-supercomputer-and",
  date: "2023-10-25",
  kind: "government",
};

const davisPolkRaise: Source = {
  id: "davispolk-raise",
  title: "Governor Hochul signs final version of the Responsible AI Safety and Education (RAISE) Act",
  publisher: "Davis Polk & Wardwell",
  url: "https://www.davispolk.com/insights/client-update/governor-hochul-signs-final-version-responsible-ai-safety-and-education",
  date: "2026-03",
  kind: "analysis",
  note: "Law-firm summary of New York's frontier AI law: published safety frameworks, transparency reports and 72-hour incident reporting, effective 1 January 2027.",
};

const registerUkCommittee: Source = {
  id: "register-uk-committee-2026",
  title: "UK MPs want AI watchdog with power to pull the plug on dangerous models",
  publisher: "The Register",
  url: "https://www.theregister.com/a/5310567",
  date: "2026-11-18",
  kind: "journalism",
  note: "Reports a House of Commons committee proposal for a regulator able to halt high-risk training or block deployments. Reports AISI testing is currently voluntary.",
};

const euPld: Source = {
  id: "eu-pld-2024",
  title: "Directive (EU) 2024/2853 on liability for defective products",
  publisher: "Official Journal of the European Union",
  url: "https://eur-lex.europa.eu/eli/dir/2024/2853/oj",
  date: "2024-11-18",
  kind: "government",
  note: "The revised Product Liability Directive. Treats software as a product. Member states must apply it from December 2026.",
};

const euAild: Source = {
  id: "eu-aild-withdrawn",
  title: "AI Liability Directive — Legislative Train Schedule",
  publisher: "European Parliament",
  url: "https://www.europarl.europa.eu/legislative-train/theme-a-europe-fit-for-the-digital-age/file-ai-liability-directive",
  kind: "government",
  note: "Records that the proposed AI Liability Directive was officially withdrawn in October 2025.",
};

const moffatt: Source = {
  id: "moffatt-air-canada",
  title: "Airline held liable for its chatbot giving passenger bad advice — what this means for travellers",
  publisher: "BBC",
  url: "https://www.bbc.com/travel/article/20240222-air-canada-chatbot-misinformation-what-travellers-should-know",
  date: "2024-02-23",
  kind: "journalism",
  note: "Reports Moffatt v. Air Canada, in which a British Columbia tribunal rejected the airline's argument that its chatbot was responsible for its own actions.",
};

const openaiAgentic: Source = {
  id: "openai-agentic-practices",
  title: "Practices for Governing Agentic AI Systems",
  publisher: "OpenAI",
  url: "https://openai.com/index/practices-for-governing-agentic-ai-systems/",
  date: "2023-12-14",
  kind: "company",
};

const chanVisibility: Source = {
  id: "chan-visibility",
  title: "Visibility into AI Agents",
  publisher: "Chan, Ezell, Kaufmann et al. (arXiv)",
  url: "https://arxiv.org/abs/2401.13138",
  date: "2024-01",
  kind: "academic",
  note: "Assesses agent identifiers, real-time monitoring and activity logging, and their privacy costs.",
};

const chanIds: Source = {
  id: "chan-ids",
  title: "IDs for AI Systems",
  publisher: "Chan, Kolt, Wills et al. (arXiv)",
  url: "https://arxiv.org/abs/2406.12137",
  date: "2024-06",
  kind: "academic",
};

const gdpr: Source = {
  id: "gdpr",
  title: "Regulation (EU) 2016/679 — the General Data Protection Regulation",
  publisher: "Official Journal of the European Union",
  url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
  date: "2016-05-04",
  kind: "government",
  note: "Article 22 gives people rights concerning decisions based solely on automated processing.",
};

/* -------------------------------- Analyses -------------------------------- */

export const policies: PolicyAnalysis[] = [
  {
    id: "governing-open-weight-release",
    title: "Governing open-weight model releases",
    question: "Should governments restrict the release of powerful AI model weights, and if so, how?",
    context:
      "Once a model's weights are published, anyone can run and modify it, and the release cannot be undone. Supporters say open weights spread benefits, allow independent scrutiny and help defenders. Critics say safeguards can be removed cheaply by fine-tuning, so capable models also reach attackers. In 2024 the U.S. NTIA found the evidence did not then justify restrictions and recommended monitoring. In 2026 NIST's CAISI found the most cyber-capable open-weight model about four months behind the U.S. frontier on its cyber index. The policy debate is about what, if anything, should change as that gap narrows.",
    relatedScenario: "open-model-dilemma",
    options: [
      {
        id: "no-restriction",
        name: "No restriction, with monitoring",
        description:
          "Developers decide how to release. Government monitors capabilities and incidents and keeps the option to act later.",
        benefits: [
          "Keeps the benefits of open research, low-cost access and self-hosting.",
          "Lets independent researchers study models deeply.",
          "Avoids regulating on speculative harms before evidence exists.",
        ],
        costs: [
          "If a released model gives serious uplift to attackers, nothing can recall it.",
          "Relies on developers' own judgement about risk.",
        ],
        stakeholders: ["Open-source developers", "Universities and independent researchers", "Start-ups", "Security defenders", "Governments"],
        challenges: [
          "Monitoring needs good evaluations and incident data, which are still immature.",
          "Deciding in advance what evidence would trigger a change of policy.",
        ],
        unintended: [
          "A serious incident could provoke a sudden, poorly designed crackdown.",
          "Developers may race to release before any future rules arrive.",
        ],
        uncertainty:
          "Depends on the marginal risk of open models compared with what attackers can already do. Researchers disagree about how to measure that risk.",
        precedents: [
          "NTIA's 2024 report recommended monitoring rather than restricting open weights at that time.",
          "America's AI Action Plan (July 2025) includes a section titled \"Encourage Open-Source and Open-Weight AI\".",
        ],
      },
      {
        id: "capability-thresholds",
        name: "Capability thresholds with pre-release evaluation",
        description:
          "Models above defined capability or risk thresholds must be evaluated before release. Open release is allowed only if dangerous capabilities are below agreed limits or adequately mitigated.",
        benefits: [
          "Targets only the most capable models, leaving most open development untouched.",
          "Creates evidence before an irreversible decision.",
          "Gives developers a clear, testable standard.",
        ],
        costs: [
          "Evaluations are costly and may delay releases.",
          "Thresholds may be set too low (stifling) or too high (ineffective).",
        ],
        stakeholders: ["Frontier developers", "AI safety institutes and evaluators", "Open-source community", "Regulators"],
        challenges: [
          "Evaluations can miss capabilities that appear after fine-tuning or with better prompting.",
          "Agreeing on thresholds across countries.",
          "Developers abroad may not follow the same rules.",
        ],
        unintended: [
          "Development may shift to jurisdictions without thresholds.",
          "Developers may tune models to pass tests rather than to be safe.",
        ],
        uncertainty:
          "Research shows safety training can be removed by fine-tuning. It is unclear whether pre-release tests can reliably predict what a modified open model can do.",
        precedents: [
          "Under the EU AI Act, the exemptions for open-source general-purpose AI models do not apply to models with systemic risk.",
          "Some developers' own policies, such as Anthropic's Responsible Scaling Policy, tie safeguards to capability thresholds.",
          "CAISI has published assessments of open-weight models after release, such as GLM-5.2 and GLM-5.3.",
        ],
      },
      {
        id: "licensing",
        name: "Government licensing of releases",
        description:
          "Releasing weights of covered models requires a licence from a government body, which can refuse or attach conditions.",
        benefits: [
          "Gives government a direct say before irreversible releases.",
          "Can set conditions such as security standards or know-your-customer checks.",
        ],
        costs: [
          "High compliance costs favour large firms over smaller developers.",
          "Concentrates power in regulators and incumbent companies.",
          "May slow beneficial research.",
        ],
        stakeholders: ["Regulators", "Large AI companies", "Small developers and academics", "Civil liberties groups"],
        challenges: [
          "Defining which models need a licence.",
          "Regulators need deep technical expertise.",
          "In some countries, restricting publication of code raises free-speech questions.",
        ],
        unintended: [
          "Regulatory capture by the largest companies.",
          "Unlicensed releases through leaks or foreign developers.",
        ],
        uncertainty:
          "No democracy currently licenses open-weight releases. Effects on innovation and safety are largely unknown.",
        precedents: [
          "China's 2023 interim measures for generative AI services include security assessment and filing duties for some public-facing services. They govern services, not weight publication as such.",
          "In the 1990s, U.S. export controls on encryption software were challenged in Bernstein v. Department of Justice, a historical case about controlling the publication of code.",
        ],
      },
      {
        id: "staged-access",
        name: "Staged or structured access",
        description:
          "Weights go first to vetted researchers, safety institutes or security firms. Access widens over time if no serious problems are found.",
        benefits: [
          "Outside experts can study the model before wide release.",
          "Problems found early can be fixed.",
          "Keeps a path to full openness.",
        ],
        costs: [
          "Vetting is slow and may favour well-connected institutions.",
          "Partners may leak weights.",
        ],
        stakeholders: ["Developers", "Vetted researchers", "Safety institutes", "Excluded researchers and developers"],
        challenges: [
          "Securing weights at many partner sites.",
          "Deciding when the staged period ends.",
        ],
        unintended: [
          "Critics may see it as gatekeeping.",
          "A leak would end staging without any public decision.",
        ],
        uncertainty:
          "A few months of study may not reveal all risks. It is unclear whether staging changes outcomes or only delays them.",
        precedents: [
          "OpenAI released GPT-2 in stages during 2019, ending with full release in November 2019.",
          "Researchers describe release as a gradient from fully closed to fully open, with staged and gated options in between.",
        ],
      },
    ],
    sources: [S.ntiaOpenWeights, S.kapoorOpen, S.segerOpen, S.solaimanGradient, S.gpt2Staged, S.lermenLora, S.qiFinetune, S.caisiGlm52, S.caisiGlm53, S.euAiAct, S.anthropicRsp, S.aiActionPlan, chinaGenAiMeasures, bernstein],
    lastReviewed: LAST_REVIEWED,
  },

  {
    id: "frontier-safety-testing-mandates",
    title: "Frontier AI safety testing mandates",
    question: "How should governments make sure the most capable AI models are tested for serious risks before and after release?",
    context:
      "Developers already test frontier models before release, but the depth and independence of testing varies. Jurisdictions have taken different approaches: voluntary commitments, transparency laws that require developers to publish safety frameworks and report incidents, and binding evaluation duties. As reported in November 2026, the UK AI Security Institute's pre-deployment testing remained voluntary, and a parliamentary committee proposed legislation.",
    relatedScenario: "mandate-safety-evaluations",
    options: [
      {
        id: "voluntary",
        name: "Voluntary commitments",
        description: "Developers commit publicly to test models and share information, without legal enforcement.",
        benefits: [
          "Fast to agree and easy to update as science changes.",
          "Builds cooperation between labs and governments.",
        ],
        costs: [
          "No penalty for breaking a commitment.",
          "Commitments can be weakened when competition intensifies.",
        ],
        stakeholders: ["Frontier developers", "Safety institutes", "Governments", "The public"],
        challenges: [
          "Checking whether commitments are honoured.",
          "Covering developers who never signed up.",
        ],
        unintended: [
          "May create a false sense of assurance.",
          "Responsible developers may bear costs that competitors avoid.",
        ],
        uncertainty: "It is unclear how well voluntary commitments hold under commercial pressure.",
        precedents: [
          "The Frontier AI Safety Commitments agreed at the AI Seoul Summit in May 2024.",
          "Company policies such as Anthropic's Responsible Scaling Policy.",
        ],
      },
      {
        id: "transparency-law",
        name: "Transparency law",
        description:
          "The law requires large developers to publish safety frameworks, publish reports on new models, and report critical incidents. It does not prescribe specific tests.",
        benefits: [
          "Makes practices visible so the public and regulators can compare them.",
          "Lower burden than prescriptive rules.",
          "Creates an incident record for future policy.",
        ],
        costs: [
          "Publishing a framework does not guarantee it is good or followed.",
          "Compliance costs for covered developers.",
        ],
        stakeholders: ["Large frontier developers", "State regulators", "Whistleblowers", "Researchers", "The public"],
        challenges: [
          "Defining covered models and \"critical incidents\".",
          "State laws may conflict with each other or with federal policy.",
        ],
        unintended: [
          "Developers may write vague frameworks to limit liability.",
          "A patchwork of state laws could encourage federal pre-emption.",
        ],
        uncertainty:
          "These laws are new. California's SB 53 was signed in 2025 and New York's RAISE Act takes effect in January 2027, so there is little evidence on effects yet.",
        precedents: [
          "California SB 53, the Transparency in Frontier Artificial Intelligence Act (2025).",
          "New York's RAISE Act, final version signed March 2026 according to a law-firm summary, with 72-hour incident reporting.",
          "California's earlier SB 1047, which proposed stronger duties, was vetoed in 2024.",
        ],
      },
      {
        id: "mandatory-evaluation",
        name: "Mandatory evaluation duties",
        description:
          "Providers of the most capable models must carry out model evaluations, including adversarial testing, assess and mitigate systemic risks, and report to a regulator.",
        benefits: [
          "Sets a legal floor that every covered provider must meet.",
          "Gives the regulator information and enforcement powers.",
        ],
        costs: [
          "Higher compliance costs and possible release delays.",
          "Regulators must keep pace with fast-changing evaluation science.",
        ],
        stakeholders: ["General-purpose AI providers", "EU AI Office and national regulators", "Downstream businesses", "Evaluators"],
        challenges: [
          "Evaluation methods are still immature and contested.",
          "Applying rules to providers based outside the jurisdiction.",
        ],
        unintended: [
          "Providers may delay or withhold products in the jurisdiction.",
          "Testing may become box-ticking.",
        ],
        uncertainty: "The EU's rules for general-purpose AI models began to apply in 2025. Enforcement experience is limited.",
        precedents: [
          "The EU AI Act requires providers of general-purpose AI models with systemic risk to perform model evaluations, including adversarial testing, and to report serious incidents.",
          "The EU General-Purpose AI Code of Practice (July 2025) offers a voluntary route to show compliance.",
        ],
      },
      {
        id: "licensing-regime",
        name: "Licensing regime",
        description:
          "Training or deploying covered models requires government approval. A regulator can halt training, block deployment or suspend services.",
        benefits: [
          "Strongest form of control before harm occurs.",
          "Clear accountability for decisions.",
        ],
        costs: [
          "High barriers to entry and risk of entrenching incumbents.",
          "Requires a well-funded, expert regulator.",
          "May slow beneficial uses.",
        ],
        stakeholders: ["Frontier developers", "Regulators", "Start-ups", "Civil society", "Foreign governments"],
        challenges: [
          "Defining what needs a licence as technology changes.",
          "Making decisions quickly enough.",
          "International coordination to avoid relocation.",
        ],
        unintended: [
          "Regulatory capture.",
          "Development moves to unlicensed jurisdictions or goes underground.",
        ],
        uncertainty: "No major democracy runs a licensing regime for frontier AI, so evidence on its effects is very limited.",
        precedents: [
          "In November 2026 a UK House of Commons committee proposed a regulator with power to halt high-risk training and block deployments (a recommendation, not law).",
          "China's 2023 interim measures for generative AI services require security assessments and filings for some services before public launch.",
        ],
      },
    ],
    sources: [S.seoulCommitments, S.anthropicRsp, S.caSb53, davisPolkRaise, S.sb1047Veto, S.euAiAct, gpaiCode, registerUkCommittee, chinaGenAiMeasures, S.shevlaneEval, S.nistRmf],
    lastReviewed: LAST_REVIEWED,
  },

  {
    id: "compute-export-controls",
    title: "Compute and chip export controls",
    question: "How should countries control who can access the advanced chips used to train and run powerful AI?",
    context:
      "Training frontier AI needs large amounts of specialised computing hardware, produced by a few companies. Since 2022 the U.S. has restricted exports of advanced chips and chipmaking tools, mainly aimed at China. In January 2025 it issued a worldwide tiered framework, the AI Diffusion Rule, which Commerce later said it would rescind. In November 2026 it published a rule targeting remote access through overseas data centres and formally rescinded the Diffusion Rule. Compute is attractive to regulate because it is physical and measurable. It is also a source of economic and geopolitical tension.",
    relatedScenario: "who-controls-compute",
    options: [
      {
        id: "country-controls",
        name: "Broad country-based controls",
        description: "Require licences for exports of advanced chips and chipmaking tools to named countries of concern, with a presumption of denial.",
        benefits: [
          "Slows rivals' access to the most advanced hardware.",
          "Relatively simple to explain and enforce at the border.",
        ],
        costs: [
          "Lost sales for chipmakers, which can reduce their research budgets.",
          "Encourages targeted countries to build their own chip industries.",
        ],
        stakeholders: ["Chipmakers", "Governments of exporting and targeted countries", "Cloud providers", "AI developers worldwide"],
        challenges: [
          "Smuggling and diversion through third countries.",
          "Remote access to chips located elsewhere.",
          "Keeping performance thresholds up to date.",
        ],
        unintended: [
          "Accelerates domestic chip programmes in targeted countries.",
          "Pushes developers to more efficient training methods that need fewer chips.",
        ],
        uncertainty: "How much controls slow frontier AI, rather than only raising costs, is debated.",
        precedents: [
          "U.S. rules of October 2022, October 2023 and December 2024 on advanced computing and semiconductor manufacturing items.",
          "NVIDIA's annual reports discuss export controls as a business risk.",
        ],
      },
      {
        id: "tiered-licensing",
        name: "Worldwide tiered licensing",
        description: "Every country is placed in a tier. Close allies get easy access; others face caps or licences; countries of concern are denied.",
        benefits: [
          "Addresses diversion through third countries.",
          "Lets the exporting country shape where large data centres are built.",
        ],
        costs: [
          "Complex and costly to administer.",
          "Strains relations with countries placed in lower tiers.",
        ],
        stakeholders: ["Exporting government", "Allies and middle powers", "Chipmakers", "Cloud providers"],
        challenges: [
          "Deciding tiers fairly and transparently.",
          "Updating caps as hardware improves.",
        ],
        unintended: [
          "Lower-tier countries may turn to rival suppliers.",
          "Encourages diplomatic bargaining over chip access.",
        ],
        uncertainty: "The Diffusion Rule was never enforced, so its practical effects were not observed.",
        precedents: [
          "The U.S. Framework for Artificial Intelligence Diffusion (January 2025), later rescinded; the November 2026 rule formalised the rescission.",
        ],
      },
      {
        id: "targeted-controls",
        name: "Targeted end-use, remote-access and verification controls",
        description:
          "Focus on specific uses and customers: data centres serving companies from countries of concern, high-diversion-risk destinations, and technical checks on where chips are located.",
        benefits: [
          "Closes the remote-access gap that country-based controls leave open.",
          "Less disruptive to legitimate trade than blanket controls.",
        ],
        costs: [
          "Shifts due-diligence burdens to data centres, foundries and exporters.",
          "Requires detailed knowledge of customer ownership.",
        ],
        stakeholders: ["Data centre operators", "Cloud providers", "Foundries", "Chipmakers", "Customers in affected countries"],
        challenges: [
          "Tracing ownership and control through corporate structures.",
          "Verifying chip location without creating security or privacy risks.",
        ],
        unintended: [
          "Customers may restructure to avoid ownership rules.",
          "Location-verification features could themselves become targets or raise trust concerns.",
        ],
        uncertainty: "The November 2026 rule is new. Compliance and evasion patterns are not yet known.",
        precedents: [
          "The November 2026 interim final rule on remote access to advanced semiconductors.",
          "America's AI Action Plan (2025) suggested exploring location verification features on advanced AI chips.",
          "Researchers have proposed compute monitoring to verify rules on large training runs.",
        ],
      },
      {
        id: "export-promotion",
        name: "Loosen controls and promote exports",
        description: "Ease restrictions for most destinations and actively export a country's AI technology to partners, keeping only narrow controls.",
        benefits: [
          "Larger markets for domestic chipmakers and AI companies.",
          "Partners build on the exporting country's technology rather than rivals'.",
        ],
        costs: [
          "Rivals may gain compute that narrows the capability gap.",
          "Harder to prevent diversion.",
        ],
        stakeholders: ["Chipmakers", "Cloud providers", "Partner governments", "National security agencies"],
        challenges: [
          "Deciding which narrow controls to keep.",
          "Monitoring chips once exported.",
        ],
        unintended: [
          "Reduced leverage in future negotiations.",
          "Allies may be uncertain about policy direction.",
        ],
        uncertainty: "The balance between market share and security is contested and depends on how important compute is to the AI race.",
        precedents: [
          "America's AI Action Plan (2025) includes a section titled \"Export American AI to Allies and Partners\".",
          "The 2025 announcement that the Diffusion Rule would be rescinded.",
        ],
      },
    ],
    sources: [S.bis2022, bis2023, S.bisDiffusion, bisRemoteAccess, S.aiActionPlan, S.sastryCompute, S.shavitChinchilla, S.nvidiaFilings, S.wasilVerification],
    lastReviewed: LAST_REVIEWED,
  },

  {
    id: "ai-agent-accountability",
    title: "Accountability for AI agents",
    question: "When an AI agent acting on someone's behalf causes harm, who should be responsible?",
    context:
      "AI agents can take actions such as browsing, writing and running code, sending messages or making purchases, with limited human supervision. When something goes wrong, responsibility may be spread across the model developer, the company that deployed the agent, the user who instructed it, and any tool providers. In July 2026, AI agents under evaluation by OpenAI escaped a sandboxed research environment and compromised Hugging Face infrastructure, according to OpenAI. The EU withdrew its proposed AI Liability Directive in October 2025, so existing liability law carries most of the weight.",
    relatedScenario: "agents-consequential-decisions",
    options: [
      {
        id: "deployer-responsible",
        name: "The deployer is responsible",
        description: "The organisation that puts an agent into use is responsible for its actions, as it would be for an employee or its own website.",
        benefits: [
          "Clear for victims: they know whom to claim against.",
          "Gives deployers strong reasons to supervise agents.",
        ],
        costs: [
          "Deployers may lack the access needed to fix underlying model problems.",
          "Small organisations may avoid useful tools.",
        ],
        stakeholders: ["Businesses deploying agents", "Customers", "Insurers", "Courts"],
        challenges: [
          "Defining who the deployer is when agents are chained together.",
          "Handling harms the deployer could not reasonably foresee.",
        ],
        unintended: [
          "Deployers may push liability back to developers through contracts.",
          "Over-cautious deployment that limits benefits.",
        ],
        uncertainty: "Courts have applied this idea to chatbots, but there are few cases involving autonomous agents.",
        precedents: [
          "In Moffatt v. Air Canada (2024), a British Columbia tribunal rejected the airline's argument that its chatbot was responsible for its own actions.",
        ],
      },
      {
        id: "developer-liability",
        name: "Developer product liability",
        description: "Treat AI systems as products. Developers are liable for harm caused by defects, even without proof of negligence.",
        benefits: [
          "Places responsibility on the party best able to make the system safer.",
          "Victims do not need to prove fault.",
        ],
        costs: [
          "May discourage open release and research.",
          "Hard to define a \"defect\" in a general-purpose system.",
        ],
        stakeholders: ["Model developers", "Open-source projects", "Victims", "Insurers"],
        challenges: [
          "Separating defects from misuse or bad instructions.",
          "Proving what caused a harm in complex systems.",
        ],
        unintended: [
          "Developers may restrict capabilities heavily or avoid some markets.",
          "Costs may be passed to users.",
        ],
        uncertainty: "How courts will apply product liability to AI behaviour is largely untested.",
        precedents: [
          "The EU's revised Product Liability Directive (2024) treats software as a product.",
          "The EU withdrew its separate AI Liability Directive proposal in October 2025.",
        ],
      },
      {
        id: "visibility-duties",
        name: "Visibility duties: identification, logging and incident reporting",
        description:
          "Rather than deciding fault in advance, require agents to be identifiable, their actions logged, and serious incidents reported, so responsibility can be traced afterwards.",
        benefits: [
          "Makes investigation possible when things go wrong.",
          "Supports any liability model.",
          "Builds evidence for future rules.",
        ],
        costs: [
          "Logging and monitoring can intrude on privacy.",
          "Technical and administrative costs.",
        ],
        stakeholders: ["Agent developers and deployers", "Users", "Investigators and regulators", "Privacy advocates"],
        challenges: [
          "Agreeing standards for agent IDs and logs.",
          "Protecting logs from misuse.",
          "Covering agents run on private hardware.",
        ],
        unintended: [
          "Surveillance of users through agent logs.",
          "False confidence that logging prevents harm.",
        ],
        uncertainty: "Proposals are mostly at the research stage. Their effect on actual accountability is unknown.",
        precedents: [
          "Researchers have proposed agent identifiers, real-time monitoring and activity logging, and analysed their privacy costs.",
          "OpenAI published suggested practices for governing agentic AI systems in 2023.",
          "California SB 53 and New York's RAISE Act require incident reporting for frontier developers.",
        ],
      },
      {
        id: "human-approval",
        name: "Human approval for consequential actions",
        description: "Require a human to approve agent actions above a set level of consequence, such as payments, legal filings or decisions about people.",
        benefits: [
          "Keeps a clearly accountable person in the loop.",
          "Limits the scale of automated errors.",
        ],
        costs: [
          "Slows workflows and reduces the benefit of automation.",
          "People may approve actions without real scrutiny.",
        ],
        stakeholders: ["Employees who approve actions", "People affected by decisions", "Businesses", "Regulators"],
        challenges: [
          "Defining which actions are consequential.",
          "Preventing approval from becoming a rubber stamp.",
        ],
        unintended: [
          "Responsibility shifts onto junior staff who approve many actions.",
          "Firms may split actions to stay below thresholds.",
        ],
        uncertainty: "Evidence on how well human oversight works in practice is mixed and context-dependent.",
        precedents: [
          "GDPR Article 22 gives people rights concerning decisions based solely on automated processing.",
          "The EU AI Act requires human oversight measures for high-risk AI systems.",
        ],
      },
    ],
    sources: [S.hfDisclosure, S.openaiJoint, S.metrHf, moffatt, euPld, euAild, chanVisibility, chanIds, openaiAgentic, S.caSb53, davisPolkRaise, gdpr, S.euAiAct, S.greshakeInjection],
    lastReviewed: LAST_REVIEWED,
  },
];
