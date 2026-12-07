import type { LessonPlan } from "@/lib/types";

/**
 * Ready-made lesson plans. Each sequence adds up to the lesson's minutes.
 * All activities work without students sharing personal information.
 */

export const lessonPlans: LessonPlan[] = [
  {
    id: "ms-cloned-voice",
    title: "Is that really you? Cloned voices and staying safe",
    level: "middle-school",
    minutes: 45,
    scenarioId: "cloned-voice",
    summary:
      "Students explore how AI can copy a voice, play through a scam-call scenario, and design a simple verification plan. The focus is calm, practical safety, not fear.",
    objectives: [
      "Explain in simple terms how AI can imitate a person's voice.",
      "Recognise common pressure tactics in scam calls, such as urgency and secrecy.",
      "Describe at least two safe ways to check whether a call is genuine.",
    ],
    materials: [
      "Projector or shared screen with the Cloned Voice scenario",
      "Printed worksheet (one per student or pair)",
      "Sticky notes or mini whiteboards",
      "Optional: FTC consumer alert on voice-cloning scams, for teacher background",
    ],
    sequence: [
      { minutes: 5, title: "Hook", activity: "Ask: \"How do you know a phone call is really from who it says?\" Collect ideas on the board without judging." },
      { minutes: 8, title: "How voice cloning works", activity: "Explain that AI can learn patterns in a voice from short recordings and then produce new speech. Stress that the voice itself is no longer proof of identity." },
      { minutes: 12, title: "Play the scenario", activity: "Play the Cloned Voice scenario as a class. At each decision, pairs vote with sticky notes and give one reason." },
      { minutes: 8, title: "Spot the tactics", activity: "In pairs, students list the pressure tactics they noticed (urgency, secrecy, emotion, unusual payment requests)." },
      { minutes: 8, title: "Design a check", activity: "Pairs design a general verification plan, such as hanging up and calling back on a known number. Students do not write down real family code words or phone numbers." },
      { minutes: 4, title: "Exit ticket", activity: "Each student writes one thing they would do if they got a suspicious call." },
    ],
    discussion: [
      "Why might a scammer want you to act quickly?",
      "Why is calling back on a number you already know safer than asking questions on the call?",
      "Who could you tell if you were unsure about a call?",
    ],
    assessment: [
      "Exit ticket names at least one valid verification step.",
      "Pairs correctly identify at least two pressure tactics.",
    ],
    differentiation: [
      "Dyslexia support: provide the worksheet in a large, clear sans-serif font with short lines; read scenario text aloud.",
      "EAL support: pre-teach key words (voice, copy, scam, urgent, verify) with pictures; allow answers in drawings or first language.",
      "Accessibility: offer captions for any audio; let students vote verbally or with cards instead of moving around the room.",
      "Extension: students write a short advice card for younger children.",
      "Support: give a word bank and sentence starters (\"I would check by…\").",
    ],
    worksheet: {
      title: "Stop, think, check",
      instructions: "Work with a partner. Do not write any real names, phone numbers or family code words.",
      prompts: [
        "List three warning signs that a call might be a scam.",
        "What could you do instead of sending money straight away?",
        "Write a general family plan for checking an urgent call (no real details).",
        "Who is a trusted adult you could ask for help? (You do not need to write their name.)",
      ],
    },
    safeguarding:
      "Some students or families may have experienced scams. Never ask students to share personal experiences, family details, phone numbers or code words. Keep examples fictional. Tell students who they can talk to privately if the topic worries them.",
  },

  {
    id: "hs-ai-hiring",
    title: "Who gets the interview? Bias in automated hiring",
    level: "high-school",
    minutes: 50,
    scenarioId: "ai-hiring-system",
    summary:
      "Students run a fictional company's hiring process with an automated screening tool, then examine documented cases of bias and debate what fair use would require.",
    objectives: [
      "Explain how training on past decisions can reproduce bias.",
      "Describe how proxy variables can stand in for protected characteristics.",
      "Evaluate safeguards such as bias audits and human review.",
    ],
    materials: [
      "Devices or projector for the AI Hiring System scenario",
      "Printed case cards: Amazon recruiting tool (Reuters, 2018), iTutorGroup (EEOC, 2023), NYC Local Law 144",
      "Worksheet",
    ],
    sequence: [
      { minutes: 5, title: "Starter", activity: "Ask: \"Would a computer be fairer than a person at choosing job candidates?\" Quick show of hands, then two reasons each way." },
      { minutes: 15, title: "Scenario", activity: "Small groups play the AI Hiring System scenario, recording each choice and their reasons." },
      { minutes: 12, title: "Case cards", activity: "Groups each read one documented case card and summarise: what happened, why, and what changed." },
      { minutes: 10, title: "Structured debate", activity: "Two sides: \"Automated screening should be allowed with audits\" versus \"Automated screening should not decide who is rejected.\" Each side must use evidence from the case cards." },
      { minutes: 8, title: "Reflection", activity: "Individually complete the worksheet's final two prompts." },
    ],
    discussion: [
      "If past hiring was unfair, what happens when a tool learns from it?",
      "Can removing gender or age from the data guarantee fairness? Why or why not?",
      "Who should check that a hiring tool is fair: the company, an auditor, or a regulator?",
      "What rights should a rejected candidate have?",
    ],
    assessment: [
      "Worksheet explains proxy bias with a correct example.",
      "Debate contributions cite at least one documented case accurately.",
    ],
    differentiation: [
      "Dyslexia support: case cards use short paragraphs, bold key terms and are available as audio.",
      "EAL support: glossary of terms (bias, proxy, audit, discrimination) with simple definitions and examples.",
      "Accessibility: all scenario text is screen-reader compatible; offer printed versions.",
      "Extension: research what a bias audit under NYC Local Law 144 must include.",
      "Support: provide a partially completed summary table for case cards.",
    ],
    worksheet: {
      title: "Fair or not?",
      instructions: "Use the scenario and case cards to answer. Use evidence, not just opinion.",
      prompts: [
        "Describe one way an automated hiring tool could become biased.",
        "What is a proxy variable? Give an example from hiring.",
        "Choose one documented case. What went wrong, and what was the consequence?",
        "List two safeguards you would require before a company uses such a tool.",
        "Would you be comfortable being screened by this tool? Explain using the evidence.",
      ],
    },
    safeguarding:
      "Discussion of discrimination can touch on students' identities. Do not ask students to disclose personal characteristics or experiences of discrimination. Keep examples to the documented cases and the fictional scenario. Set ground rules for respectful debate.",
  },

  {
    id: "uni-open-model-simulation",
    title: "The Open Model Dilemma: a stakeholder simulation",
    level: "university",
    minutes: 90,
    scenarioId: "open-model-dilemma",
    summary:
      "Students take on the roles of AI company executives, government policymakers, independent researchers and civil society representatives. They negotiate a release decision for a powerful fictional model, then compare their outcome with the scenario's branching futures and real 2026 evidence.",
    objectives: [
      "Analyse the trade-offs between open, staged, API-only and delayed release.",
      "Represent a stakeholder position using evidence, while recognising its limits.",
      "Negotiate toward a decision under uncertainty and justify it publicly.",
      "Distinguish documented evidence, hypothetical outcomes and open forecasts.",
    ],
    materials: [
      "The Open Model Dilemma scenario, plus the policy analysis on governing open-weight releases",
      "Printed role briefs (one per group)",
      "Evidence pack: NTIA open-weights report (2024), CAISI assessments of GLM-5.2 and GLM-5.3 (2026), research on fine-tuning away safeguards",
      "Worksheet and a timer visible to all",
    ],
    groupRoles: [
      {
        name: "AI company executives",
        brief:
          "You lead the company that trained the model. You must protect the company's position and reputation while avoiding a serious incident. Your board expects a decision.",
        considerations: [
          "Competitors are months behind; delay could cost your lead.",
          "Open release can build goodwill and an ecosystem, but cannot be reversed.",
          "Your safety team's cyber results were mixed.",
          "What commitments could you offer to reassure others?",
        ],
      },
      {
        name: "Government policymakers",
        brief:
          "You represent a national government. You are under pressure to protect the public and also to support domestic industry and competitiveness.",
        considerations: [
          "What evidence would justify intervening, and what would not?",
          "In 2024 NTIA recommended monitoring rather than restricting open weights.",
          "Rules at home may not bind developers abroad.",
          "Which policy options (thresholds, licensing, staged access) are realistic?",
        ],
      },
      {
        name: "Independent researchers",
        brief:
          "You work at universities and non-profit labs. You want deep access to study the model, reproduce results and find problems that internal teams miss.",
        considerations: [
          "API access limits what you can study.",
          "Staged access may favour well-connected institutions.",
          "Research shows fine-tuning can remove safeguards in open models.",
          "What access conditions would you accept?",
        ],
      },
      {
        name: "Civil society representatives",
        brief:
          "You represent public-interest groups concerned with safety, civil liberties and fair access. You want accountability and a voice for people affected by the decision.",
        considerations: [
          "Who bears the costs if the model is misused?",
          "Concentrating powerful models in a few companies has its own risks.",
          "What transparency and incident reporting should be required?",
          "How can affected communities be heard?",
        ],
      },
    ],
    sequence: [
      { minutes: 10, title: "Briefing", activity: "Introduce the fictional model and release options using the scenario's opening chapters. Clarify what open weights do and do not make open." },
      { minutes: 15, title: "Group preparation", activity: "Groups read their brief and the evidence pack, then agree a position, two red lines and one possible compromise." },
      { minutes: 10, title: "Opening statements", activity: "Each group gives a two-minute statement of its position and evidence." },
      { minutes: 20, title: "Negotiation", activity: "Open negotiation toward a joint release decision. The executives group makes the final call but must respond to every group." },
      { minutes: 15, title: "Play the futures", activity: "Run the agreed option through the scenario and compare its outcomes with at least one option the class rejected." },
      { minutes: 15, title: "Debrief", activity: "Step out of role. Discuss which assumptions drove the decision, what evidence was documented versus hypothetical, and how the open forecast on the open-weight gap relates." },
      { minutes: 5, title: "Wrap-up", activity: "Students note one view they changed or strengthened, for the worksheet." },
    ],
    discussion: [
      "Which assumptions mattered most to the final decision?",
      "Which claims in the debate were documented, and which were speculative?",
      "Did any group have too much or too little power in the negotiation? What does that suggest about real decisions?",
      "How would your decision change if the open-weight gap closed to zero?",
    ],
    assessment: [
      "Group statement uses at least two pieces of evidence accurately.",
      "Individual worksheet distinguishes documented evidence from hypothetical outcomes.",
      "Optional follow-up: 800-word policy memo recommending a release approach with a stated uncertainty.",
    ],
    differentiation: [
      "Dyslexia support: role briefs are one page, with bullet points and clear headings; evidence pack has summaries before full texts.",
      "EAL support: glossary (weights, fine-tuning, API, staged release, threshold); allow written rather than spoken opening statements.",
      "Accessibility: provide digital briefs compatible with screen readers; allow a group spokesperson so no one must speak publicly.",
      "Extension: add a fifth role, international competitors, for larger classes.",
      "Support: offer a sentence frame for statements (\"We support… because… but we need…\").",
    ],
    worksheet: {
      title: "Release decision record",
      instructions: "Complete during and after the simulation. Separate evidence from assumptions.",
      prompts: [
        "Your group's position and two red lines.",
        "The final decision and the main compromise reached.",
        "One documented piece of evidence used, and its source.",
        "One assumption that, if wrong, would change the decision.",
        "Out of role: what is your own view now, and why?",
      ],
    },
    safeguarding:
      "Role-play positions are assigned, not personal views. Make clear that students may disagree with their role. Do not grade students on the views they express, only on use of evidence and reasoning. Keep personal political affiliations out of assessment.",
  },

  {
    id: "adult-chatbot-doctor",
    title: "Asking a chatbot about your health: benefits and limits",
    level: "adult",
    minutes: 60,
    scenarioId: "chatbot-doctor",
    summary:
      "Adult learners explore when AI chatbots can help with health information and when they can mislead, using a fictional scenario and documented cases. The session builds a personal checklist for safer use.",
    objectives: [
      "Describe what health chatbots can and cannot reliably do.",
      "Identify warning signs of unreliable health advice.",
      "Build a checklist for verifying AI health information with professionals.",
    ],
    materials: [
      "The Chatbot Doctor scenario on a shared screen",
      "Handout: WHO guidance on large multi-modal models in health (2024), summary",
      "Case summary: the NEDA eating-disorder chatbot (NPR, 2023)",
      "Worksheet",
    ],
    sequence: [
      { minutes: 5, title: "Welcome", activity: "Explain the session's aims and ground rules. Make clear no one needs to share any health information." },
      { minutes: 10, title: "What chatbots do", activity: "Short explanation of how chatbots generate fluent text, why they can sound confident when wrong, and what guidance bodies such as WHO recommend." },
      { minutes: 15, title: "Scenario", activity: "Play the Chatbot Doctor scenario together. At each decision, small groups discuss what a fictional person should do." },
      { minutes: 10, title: "Case study", activity: "Read the NEDA case summary. Groups list what went wrong and what safeguards might have helped." },
      { minutes: 15, title: "Build a checklist", activity: "Groups write a five-point checklist for using AI health information safely, then share and merge into a class version." },
      { minutes: 5, title: "Close", activity: "Signpost to reliable health services and remind learners that urgent symptoms need professional or emergency care." },
    ],
    discussion: [
      "When could a chatbot be genuinely helpful, for example preparing questions for a doctor?",
      "What makes confident-sounding advice risky?",
      "Who is responsible when a health chatbot gives harmful advice?",
    ],
    assessment: [
      "Group checklist includes verification with a qualified professional.",
      "Learners can name at least one warning sign of unreliable advice.",
    ],
    differentiation: [
      "Dyslexia support: handouts in clear fonts with key points highlighted; facilitator reads case summaries aloud.",
      "EAL support: plain-language versions of handouts; allow group discussion in shared languages.",
      "Accessibility: large-print and screen-reader-friendly materials; seated activities only; captions on any video.",
      "Digital confidence: pair less confident learners with a supportive partner; no devices required.",
      "Extension: compare privacy settings of two health or wellness apps using fictional accounts.",
    ],
    worksheet: {
      title: "My checklist for AI health information",
      instructions: "Use the scenario and case study. Do not write any personal health information.",
      prompts: [
        "Two ways a chatbot could help me prepare for a medical appointment.",
        "Three warning signs that advice might be unreliable.",
        "Who I would check with before acting on AI health advice.",
        "When I should seek urgent professional help instead of using a chatbot.",
      ],
    },
    safeguarding:
      "Never ask learners to disclose health conditions or experiences, including eating disorders. Use only fictional examples. Have contact details for local health services and support lines available. If a learner raises a personal concern, speak privately and signpost to professional support.",
  },

  {
    id: "uni-us-china-deal",
    title: "Could the U.S. and China agree on AI? A negotiation workshop",
    level: "university",
    minutes: 75,
    scenarioId: "us-china-ai-deal",
    summary:
      "Students analyse the 2024 and 2026 U.S.–China statements on AI, play the U.S.–China AI deal scenario, and draft a narrow agreement text. They then link their draft to an open forecast question and record their own estimates.",
    objectives: [
      "Describe what U.S. and Chinese leaders have publicly stated about AI cooperation, using primary sources.",
      "Explain why verification makes AI agreements difficult.",
      "Draft a specific, checkable commitment and assess its feasibility.",
      "Distinguish a one-sided readout from a jointly agreed text.",
    ],
    materials: [
      "The U.S.–China AI deal scenario",
      "Primary sources: White House readout (November 2024) and White House fact sheet (September 2026)",
      "Research reading: Wasil et al., Verification methods for international AI agreements (2024)",
      "The forecast \"A written U.S.–China AI agreement\"",
      "Worksheet",
    ],
    sequence: [
      { minutes: 10, title: "Source reading", activity: "Pairs read the two White House documents and list exactly what each says about AI. Note that both are U.S. documents." },
      { minutes: 20, title: "Scenario", activity: "Groups play the U.S.–China AI deal scenario, noting where verification problems arise." },
      { minutes: 20, title: "Drafting", activity: "Mixed groups, half representing each side, draft one specific commitment (for example an incident notification procedure) with a way to check compliance." },
      { minutes: 15, title: "Forecast link", activity: "Compare drafts against the forecast's resolution criteria. Each student records a private estimate with a one-sentence reason." },
      { minutes: 10, title: "Debrief", activity: "Discuss which drafts were specific enough to verify, and why vague texts are easier to agree but less useful." },
    ],
    discussion: [
      "What is the difference between agreeing to talk and agreeing to act?",
      "Which AI commitments could be verified, and which could not?",
      "Why might each government prefer a vague statement?",
      "How should we treat claims that appear in only one side's readout?",
    ],
    assessment: [
      "Group draft contains a specific, checkable commitment.",
      "Worksheet accurately reports what the primary sources say, without overstatement.",
    ],
    differentiation: [
      "Dyslexia support: highlight key sentences in source documents; provide audio of readings.",
      "EAL support: glossary of diplomatic terms (readout, fact sheet, joint statement, verification).",
      "Accessibility: digital, screen-reader-friendly texts; roles can contribute in writing.",
      "Extension: compare with arms-control verification precedents and explain where the analogy fails.",
      "Support: provide a drafting template with blanks for commitment, scope and verification.",
    ],
    worksheet: {
      title: "From statement to agreement",
      instructions: "Quote or paraphrase sources accurately. Mark anything you infer as an inference.",
      prompts: [
        "What did the November 2024 readout say about AI and nuclear weapons?",
        "What did the September 2026 fact sheet announce?",
        "Your group's draft commitment, in one sentence.",
        "How could compliance be checked?",
        "Your private estimate for the forecast question, and your main reason.",
      ],
    },
    safeguarding:
      "Some students may have personal or family connections to the countries discussed. Focus on governments and policies, never on nationalities or ethnic groups. Do not ask students to share political affiliations or personal connections.",
  },
];
