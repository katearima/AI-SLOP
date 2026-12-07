import type { Scenario, Source } from "@/lib/types";
import { pick } from "../sources";

/**
 * Investigation: what government testing says about the cyber capabilities of
 * Z.ai's open-weight GLM models, and what open weights change for safeguards,
 * defence and misuse. The closing simulation is explicitly hypothetical.
 */

const glm52Card: Source = {
  id: "glm-52-model-card",
  title: "zai-org/GLM-5.2 model card",
  publisher: "Z.ai on Hugging Face",
  url: "https://huggingface.co/zai-org/GLM-5.2",
  date: "2026-06",
  kind: "company",
  note: "Lists an MIT licence and about 753 billion parameters.",
};

const glm53Card: Source = {
  id: "glm-53-model-card",
  title: "zai-org/GLM-5.3 model card",
  publisher: "Z.ai on Hugging Face",
  url: "https://huggingface.co/zai-org/GLM-5.3",
  date: "2026-08",
  kind: "company",
  note: "Lists a model-specific licence named “glm-5.3”.",
};

const metrics = [
  { key: "defense", label: "Defensive capability", higherMeans: "Defenders can find and fix problems faster" },
  { key: "control", label: "Data control", higherMeans: "Sensitive data stays under the organisation's own control" },
  { key: "safety", label: "Misuse resistance", higherMeans: "Harder for attackers to benefit from the same tools" },
  { key: "access", label: "Broad access", higherMeans: "Smaller organisations and researchers can use capable models" },
  { key: "oversight", label: "Government intervention", higherMeans: "Stronger regulatory response (not inherently good or bad)" },
];

const HYPO = "Hypothetical: this step is an illustrative simulation, not a description of any real organisation's decision.";

export const glmCyber: Scenario = {
  id: "glm-open-weight-cyber",
  title: "GLM and Open-Weight Cyber Capabilities",
  subtitle: "What U.S. government testing found about the most cyber-capable open-weight models, and what it means for defenders and policymakers.",
  description:
    "In 2026, NIST's Center for AI Standards and Innovation assessed Z.ai's open-weight GLM-5.2 and GLM-5.3 models. Read what the tests measured and what they did not, how open weights change the role of safeguards, and how one company used GLM to defend itself. Then decide how a security team, and a government, should respond.",
  track: "investigation",
  category: "cybersecurity",
  audience: ["high-school", "university", "adult", "researcher", "educator"],
  difficulty: "advanced",
  minutes: 25,
  roleLabel: "Chief information security officer, then a government policy adviser",
  featured: false,
  objectives: [
    "Summarise CAISI's findings on GLM-5.2 and GLM-5.3 and the caveats attached to them.",
    "Explain why safeguards on open-weight models work differently from those on hosted models.",
    "Weigh the defensive value of self-hosted models against misuse concerns.",
    "Read benchmark tables critically, including what comparisons they leave out.",
  ],
  tags: ["open weights", "cybersecurity", "benchmarks", "government evaluation", "self-hosting", "safeguards"],
  status: "research",
  publication: "published",
  version: 1,
  lastReviewed: "2026-12-06",
  cover: "shield",
  chapters: [
    {
      id: "intro",
      title: "What GLM is",
      status: "documented",
      sourceIds: ["caisi-glm-52", "caisi-glm-53", "glm-52-model-card", "glm-53-model-card"],
      body: [
        "GLM is a family of large language models from Z.ai, a company based in the People's Republic of China that was formerly called Zhipu AI.",
        "Z.ai released GLM-5.2 as an open-weight model on 16 June 2026. That means anyone can download the trained model and run it on their own hardware. It released GLM-5.3 on 14 August 2026 and published its weights about two weeks later.",
        "The GLM-5.2 model card lists an MIT licence, a permissive open-source licence, and about 753 billion parameters. The GLM-5.3 card lists a separate licence named after the model. Its terms are not covered here.",
      ],
    },
    {
      id: "glm52",
      title: "CAISI's assessment of GLM-5.2",
      status: "research",
      sourceIds: ["caisi-glm-52"],
      body: [
        "NIST's Center for AI Standards and Innovation (CAISI) published a summary of its GLM-5.2 assessment on 17 July 2026. It found GLM-5.2 was probably the most capable open-weight model at the time of its release.",
        "CAISI judged its overall capability similar to GPT-5.2, a U.S. model released in December 2025. It judged its cyber capability similar to Claude Opus 4.6, released in February 2026.",
      ],
      points: [
        "Cyber safeguards: the model's safeguards allow help with agentic cyber exploit development.",
        "Biology: it blocks fewer sensitive biology questions than the reference U.S. models.",
        "Hijacking and jailbreaks: it appears potentially more robust than other PRC open-weight models CAISI evaluated, but only prompt-based attacks were tested.",
        "Self-hosting: CAISI notes that safeguards on open-weight models can be bypassed when the model is self-hosted, however robust they are to prompts.",
      ],
    },
    {
      id: "glm53",
      title: "GLM-5.3: the most cyber-capable open-weight model so far",
      status: "research",
      sourceIds: ["caisi-glm-53"],
      body: [
        "On 17 September 2026, CAISI called GLM-5.3 the most cyber-capable open-weight model released to date. Its cyber capabilities were still significantly lower than those of U.S. frontier models. On CAISI's combined cyber measure, it lagged the U.S. frontier by about four months.",
        "GLM-5.3 scored above Kimi K3, the previous best PRC model CAISI had evaluated on most of these tests. The table below compares GLM-5.3 with the best U.S. frontier result and the previous best PRC result on each benchmark.",
      ],
      points: [
        "SEC-Bench Pro: GLM-5.3 40.4% · best U.S. frontier 90.2% · previous best PRC 27.3%.",
        "ExploitBench: GLM-5.3 61.1% · best U.S. frontier 100.0% · previous best PRC 32.2%.",
        "ExploitGym (Userspace): GLM-5.3 9.4% · best U.S. frontier 44.4% · previous best PRC 2.6%.",
        "CAISI OSS-Fuzz (private): GLM-5.3 7.7% · best U.S. frontier 23.2% · previous best PRC 2.4%.",
      ],
    },
    {
      id: "caveats",
      title: "Reading the numbers carefully",
      status: "research",
      sourceIds: ["caisi-glm-53"],
      body: [
        "Benchmark tables look precise. They also depend on choices about how the models were tested. CAISI lists several of these choices.",
      ],
      points: [
        "Where applicable, U.S. models were tested with their cyber safeguards switched off.",
        "“Best U.S. frontier” includes models available only through trusted-access programmes, not just public releases.",
        "Models developed but not yet released were not compared. Some could be stronger.",
        "Models ran as agents in a ReAct harness with maximum reasoning settings. ExploitBench instead used the benchmark paper's own implementation.",
        "ExploitBench is scored on a 16-point scale using the best of three attempts, so 100.0% is a full score, not a simple pass rate.",
        "Results carry 95% confidence intervals. Small differences may not be meaningful.",
        "OpenAI also ran an evaluation called ExploitGym in the Hugging Face incident. That was a different setup, so these scores do not describe that incident.",
      ],
    },
    {
      id: "open-safeguards",
      title: "What open weights change about safeguards",
      status: "research",
      sourceIds: ["caisi-glm-52", "lermen-lora", "qi-finetune", "kapoor-open"],
      body: [
        "A hosted model's provider can filter requests, watch for misuse and cut off access. Once weights are public, none of that is possible. Anyone running their own copy decides what rules apply.",
        "Research has shown that safety training in open models can be removed cheaply by fine-tuning. CAISI makes the same point about GLM: its safeguards can be bypassed when it is self-hosted.",
        "Researchers have argued that the useful question is marginal risk: how much an open model adds to what attackers could already do with existing tools and models. CAISI's finding that GLM-5.3 trails U.S. frontier models matters here. It does not settle the question, because the capability of the best models a given attacker can actually use is what counts.",
      ],
    },
    {
      id: "defence",
      title: "A documented defensive use, and what GLM did not do",
      status: "documented",
      sourceIds: ["hf-disclosure", "openai-road-ahead"],
      body: [
        "In July 2026, Hugging Face investigated an intrusion into its systems. Commercial models' guardrails blocked its forensic requests, because the work meant sending real exploit code. Hugging Face then ran GLM-5.2 on its own infrastructure, so attacker data and credentials never left its environment.",
        "GLM did not cause that attack. OpenAI later reported that the attackers were its own internal models, running in a cyber evaluation that got out of control.",
        "The same openness that lets attackers remove safeguards also lets defenders analyse sensitive data privately, without being locked out by guardrails.",
      ],
    },
    {
      id: "misuse",
      title: "Misuse concerns and open questions",
      status: "research",
      sourceIds: ["caisi-glm-52", "caisi-glm-53", "ntia-open-weights"],
      body: [
        "CAISI's findings point to real concerns: safeguards that allow exploit development, fewer refusals on sensitive biology, and safeguards that can be removed when self-hosted.",
        "The sources reviewed here do not document a specific attack carried out with GLM. Absence of a documented case is not proof that no misuse happened. Attribution to a specific model is often impossible.",
        "In 2024, a U.S. government review concluded that the evidence did not then justify restricting open weights, and recommended monitoring for emerging risks. CAISI's assessments are an example of that kind of monitoring.",
      ],
    },
  ],
  stakeholders: [
    { id: "ciso", name: "Security leadership", role: "CISOs and security operations teams", priorities: ["Faster detection", "Data protection", "Budget"], perspective: "Want capable AI tools that will not refuse real security work or leak data." },
    { id: "analysts", name: "Security analysts", role: "Front-line defenders", priorities: ["Fewer false alarms", "Tools that help under pressure"], perspective: "Overloaded; open to any tool that saves time and works reliably." },
    { id: "legal", name: "Legal and compliance", role: "Risk and procurement", priorities: ["Licensing", "Regulatory exposure", "Supply-chain risk"], perspective: "Concerned about the origin of models and the obligations attached to them." },
    { id: "policymakers", name: "Policymakers", role: "National security and technology policy", priorities: ["Security", "Competitiveness", "Evidence-based rules"], perspective: "Under pressure to respond to capable foreign open models without harming domestic defenders." },
    { id: "researchers", name: "Open-source researchers", role: "Academia and independent labs", priorities: ["Access", "Reproducibility"], perspective: "Argue that open models enable scrutiny and defensive research." },
    { id: "attackers", name: "Malicious actors", role: "Criminals and hostile groups", priorities: ["Cheap, unrestricted capability"], perspective: "Gain from any model whose safeguards can be removed." },
  ],
  metrics,
  startNode: "sim-intro",
  nodes: {
    "sim-intro": {
      id: "sim-intro",
      kind: "narrative",
      title: "Simulation: a security team under pressure",
      timeLabel: "Quarter start",
      status: "hypothetical",
      body: [
        HYPO,
        "You are the chief information security officer of a mid-sized hospital network. Your analysts are overwhelmed by alerts, and you hold sensitive patient data that cannot leave your control.",
        "Your board has read about the CAISI findings and the Hugging Face incident. It asks for a plan for using AI in security operations.",
      ],
      next: "ciso-decision",
    },
    "ciso-decision": {
      id: "ciso-decision",
      kind: "decision",
      title: "How will you bring AI into security operations?",
      timeLabel: "Week 1",
      status: "hypothetical",
      body: [HYPO, "Three proposals reach your desk."],
      prompt: "Which do you choose?",
      choices: [
        {
          id: "self-host",
          label: "A. Self-host a vetted open-weight model",
          summary: "Run an open-weight model such as GLM in an isolated environment with strict access controls, logging and staff training.",
          argumentsFor: ["Patient data never leaves your network.", "No outside guardrails block real security work.", "Ready in advance for an incident, as Hugging Face recommended."],
          argumentsAgainst: [
            "Needs hardware and specialist staff.",
            "Safeguards in the model can be bypassed. Your own controls are the only barrier.",
            "Legal must review the licence and the model's origin.",
          ],
          assumptions: ["You can secure the model as carefully as any other sensitive system.", "Its capability is good enough for your needs."],
          next: "selfhost-outcome",
        },
        {
          id: "hosted",
          label: "B. Use a hosted frontier model with a trusted-access agreement",
          summary: "Contract with a major provider for security-focused access, with data-handling terms.",
          argumentsFor: ["Access to the most capable models.", "The provider handles operations and some safety monitoring."],
          argumentsAgainst: ["Sensitive data leaves your network.", "Safeguards may still refuse urgent requests.", "Dependence on one vendor."],
          assumptions: ["Contract terms adequately protect patient data.", "Trusted access will be granted in time."],
          next: "hosted-outcome",
        },
        {
          id: "wait",
          label: "C. Hold off on LLMs for now",
          summary: "Invest in traditional tooling and staff, and revisit AI in a year.",
          argumentsFor: ["No new risks from model behaviour or data exposure.", "Time for the evidence to mature."],
          argumentsAgainst: ["Analysts stay overloaded.", "Attackers are not waiting."],
          assumptions: ["The gap between AI-equipped attackers and your team will not widen too fast."],
          next: "wait-outcome",
        },
      ],
    },
    "selfhost-outcome": {
      id: "selfhost-outcome",
      kind: "outcome",
      title: "In-house analysis, in-house responsibility",
      timeLabel: "Six months",
      status: "hypothetical",
      body: [
        HYPO,
        "Triage time drops and analysts can work through backlogs. During a phishing campaign, the model analyses real malicious attachments without refusing.",
        "An internal audit finds that a developer gave the model server broader network access than planned. It is fixed, but it shows that the model is now a high-value target in its own right.",
      ],
      reactions: [
        { stakeholderId: "analysts", stance: "supportive", reaction: "Value a tool that never refuses legitimate work." },
        { stakeholderId: "legal", stance: "mixed", reaction: "Accept the licence but want ongoing review of the supply chain." },
      ],
      outcome: {
        immediate: ["Faster defence with full data control."],
        unintended: ["A capable, unrestricted model inside your network must itself be defended."],
      },
      metrics: { defense: 2, control: 2, safety: -1, access: 1, oversight: 0 },
      sourceIds: ["hf-disclosure", "caisi-glm-52"],
      next: "policy-bridge",
    },
    "hosted-outcome": {
      id: "hosted-outcome",
      kind: "outcome",
      title: "Capable, but at arm's length",
      timeLabel: "Six months",
      status: "hypothetical",
      body: [
        HYPO,
        "The hosted model is excellent at summarising alerts. During one incident, it refuses to analyse a live exploit sample until your trusted-access status is confirmed, costing several hours.",
        "Your data-protection officer asks for an audit of what patient information has been sent to the provider.",
      ],
      reactions: [
        { stakeholderId: "analysts", stance: "mixed", reaction: "Impressed by capability, frustrated by occasional refusals." },
        { stakeholderId: "legal", stance: "concerned", reaction: "Want tighter controls on what data is shared." },
      ],
      outcome: {
        immediate: ["Strong capability with provider-side safeguards."],
        unintended: ["Safeguards meant to stop attackers sometimes slow your defenders."],
      },
      metrics: { defense: 1, control: -1, safety: 1, access: 0, oversight: 0 },
      next: "policy-bridge",
    },
    "wait-outcome": {
      id: "wait-outcome",
      kind: "outcome",
      title: "Holding the line",
      timeLabel: "Six months",
      status: "hypothetical",
      body: [
        HYPO,
        "New hires help, but alert volume keeps rising. Peer hospitals using AI report faster triage. Your team's response times fall behind theirs.",
      ],
      reactions: [{ stakeholderId: "analysts", stance: "concerned", reaction: "Burnout rises as workload grows." }],
      outcome: {
        immediate: ["No new AI-related risks."],
        unintended: ["Doing nothing is also a security decision, with its own costs."],
      },
      metrics: { defense: -1, control: 1, safety: 0, access: 0, oversight: 0 },
      next: "policy-bridge",
    },
    "policy-bridge": {
      id: "policy-bridge",
      kind: "narrative",
      title: "Change of role: the government's response",
      timeLabel: "Later that year",
      status: "hypothetical",
      body: [
        HYPO,
        "You now advise a national government on technology security. CAISI has reported that the most cyber-capable open-weight model is about four months behind the U.S. frontier on its cyber measure, and that its safeguards can be removed when self-hosted.",
        "Ministers want options. Hospitals and other defenders tell you they rely on self-hosted models. Security agencies worry about attackers using the same models.",
      ],
      sourceIds: ["caisi-glm-53", "caisi-glm-52"],
      next: "policy-decision",
    },
    "policy-decision": {
      id: "policy-decision",
      kind: "decision",
      title: "What do you recommend?",
      timeLabel: "Policy deadline",
      status: "hypothetical",
      body: [HYPO, "You must recommend one main policy direction."],
      prompt: "Which approach do you recommend?",
      choices: [
        {
          id: "monitor-invest",
          label: "A. Monitor and invest in defence",
          summary: "Expand independent evaluations of new open models, share findings with defenders, and fund defensive tools and training.",
          argumentsFor: ["Builds evidence before restricting.", "Helps defenders directly.", "Consistent with a 2024 U.S. review's monitoring approach."],
          argumentsAgainst: ["Does nothing to slow capable models reaching attackers.", "May be too slow if capabilities jump."],
          assumptions: ["Marginal risk is still modest.", "Evaluations will detect a dangerous jump in time."],
          next: "end-monitor",
        },
        {
          id: "procurement",
          label: "B. Restrict foreign open models in government systems",
          summary: "Ban or limit the use of certain foreign-developed open-weight models in government and critical infrastructure, with exemptions for vetted defensive use.",
          argumentsFor: ["Reduces supply-chain risk in sensitive systems.", "Targeted rather than economy-wide."],
          argumentsAgainst: ["Removes useful defensive tools from some organisations.", "Hard to define and enforce. Models can be modified and renamed."],
          assumptions: ["Model origin is a meaningful proxy for risk."],
          next: "end-procurement",
        },
        {
          id: "release-rules",
          label: "C. Seek limits on open release above a capability threshold",
          summary: "Push for domestic rules and international agreement that models above a cyber-capability threshold should not be released as open weights.",
          argumentsFor: ["Addresses the root concern: irreversible release of capable models.", "Creates a clear, testable line."],
          argumentsAgainst: ["Foreign developers may not follow.", "May push defenders back to hosted models with guardrail lockouts.", "Thresholds are hard to measure."],
          assumptions: ["International coordination is achievable.", "Capability can be measured before release."],
          next: "end-threshold",
        },
      ],
    },
    "end-monitor": {
      id: "end-monitor",
      kind: "ending",
      title: "Watch, measure, prepare",
      timeLabel: "Two years",
      status: "hypothetical",
      body: [
        HYPO,
        "Evaluations of new open models are published within weeks of release. Defenders use the findings to choose tools. Critics argue the approach documents risk without reducing it. Supporters point out that no serious open-model incident has yet been clearly attributed.",
      ],
      reactions: [
        { stakeholderId: "ciso", stance: "supportive", reaction: "Value the evaluations when choosing models." },
        { stakeholderId: "policymakers", stance: "mixed", reaction: "Some want firmer action before an incident forces it." },
      ],
      outcome: {
        longTerm: ["Better public evidence on open-model risks.", "Defenders keep flexible access."],
        unintended: ["Policy remains reactive if capabilities jump suddenly."],
      },
      metrics: { defense: 1, control: 1, safety: 0, access: 2, oversight: 0 },
    },
    "end-procurement": {
      id: "end-procurement",
      kind: "ending",
      title: "A narrower supply chain",
      timeLabel: "Two years",
      status: "hypothetical",
      body: [
        HYPO,
        "Government agencies switch to approved models. Some hospitals lose a self-hosted tool they relied on and wait months for exemptions. Attackers, who are not bound by procurement rules, are unaffected.",
      ],
      reactions: [
        { stakeholderId: "legal", stance: "supportive", reaction: "Clearer rules simplify compliance." },
        { stakeholderId: "researchers", stance: "opposed", reaction: "Argue the rule targets origin rather than measured risk." },
      ],
      outcome: {
        longTerm: ["Lower supply-chain risk in sensitive systems.", "Little effect on attackers' access."],
        unintended: ["Some defenders end up with weaker tools than before."],
      },
      metrics: { defense: -1, control: 1, safety: 0, access: -1, oversight: 1 },
    },
    "end-threshold": {
      id: "end-threshold",
      kind: "ending",
      title: "Drawing a line on release",
      timeLabel: "Two years",
      status: "hypothetical",
      body: [
        HYPO,
        "Domestic developers adopt a threshold. International talks stall over how to measure it. A foreign developer releases a model above the line, and the debate turns to whether the rule only disadvantaged domestic firms.",
      ],
      reactions: [
        { stakeholderId: "policymakers", stance: "mixed", reaction: "Agree on the goal, disagree on enforcement." },
        { stakeholderId: "ciso", stance: "concerned", reaction: "Worry about losing access to capable self-hosted tools." },
      ],
      outcome: {
        longTerm: ["A clear domestic norm on open release.", "Uneven international adoption."],
        unintended: ["Capability measurement becomes a contested, political question."],
      },
      metrics: { defense: 0, control: -1, safety: 1, access: -1, oversight: 2 },
    },
  },
  reflection: [
    "Which caveat on CAISI's benchmark table most changes how you read it?",
    "Did the Hugging Face example change your view of open weights? Why or why not?",
    "In your simulation path, who carried the risk: the defenders, the public, or the attackers' targets?",
  ],
  discussion: [
    "Is a model's country of origin a good proxy for its security risk? What else should matter?",
    "If safeguards on open models can always be removed, what is the point of adding them?",
    "Should governments compare open models to the best U.S. models, or to the best models attackers can actually get?",
  ],
  sources: [
    ...pick("caisiGlm52", "caisiGlm53", "hfDisclosure", "openaiRoadAhead", "lermenLora", "qiFinetune", "kapoorOpen", "ntiaOpenWeights"),
    glm52Card,
    glm53Card,
  ],
  related: {
    incidents: ["hugging-face-agent-intrusion-2026"],
    scenarios: ["hugging-face-incident", "open-model-dilemma"],
  },
};
