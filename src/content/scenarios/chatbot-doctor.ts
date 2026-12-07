import type { Scenario, Source } from "@/lib/types";
import { pick } from "../sources";

const whoLmmNews: Source = {
  id: "who-lmm-news",
  title: "WHO releases AI ethics and governance guidance for large multi-modal models",
  publisher: "World Health Organization (news release)",
  url: "https://www.who.int/news/item/18-01-2024-who-releases-ai-ethics-and-governance-guidance-for-large-multi-modal-models",
  date: "2024-01-18",
  kind: "government",
  note: "Notes documented risks of LMMs 'producing false, inaccurate, biased, or incomplete statements' and of 'automation bias'.",
};

const singhalMedPalm: Source = {
  id: "singhal-medpalm",
  title: "Large language models encode clinical knowledge",
  publisher: "Singhal et al., Nature",
  url: "https://doi.org/10.1038/s41586-023-06291-2",
  date: "2023-07",
  kind: "academic",
  note: "A medically tuned model scored well on exam-style questions, but human evaluation revealed key gaps and it remained inferior to clinicians.",
};

const metrics = [
  { key: "health", label: "Health outcome", higherMeans: "You get the right level of care at the right time" },
  { key: "wellbeing", label: "Peace of mind", higherMeans: "Less unnecessary fear and stress" },
  { key: "trust", label: "Calibrated trust", higherMeans: "You use AI for what it is good at, and not for what it isn't" },
];

export const chatbotDoctor: Scenario = {
  id: "chatbot-doctor",
  title: "The AI chatbot doctor",
  subtitle: "It's late, you feel unwell, and a chatbot is the easiest thing to ask. What can it really tell you?",
  description:
    "You feel ill late at night and ask a general-purpose AI chatbot about your symptoms. It reassures you, or alarms you, depending on how you ask. Decide when to trust it, when to dig deeper, and when to contact a real health professional.",
  track: "life",
  category: "healthcare",
  audience: ["all", "high-school", "university", "adult"],
  difficulty: "introductory",
  minutes: 12,
  roleLabel: "You, a university student living away from home",
  objectives: [
    "Explain why a general chatbot can be confidently wrong about health, in either direction: false reassurance or over-alarm.",
    "Identify what a chatbot cannot do that a clinician or nurse advice line can: examine you, ask follow-up questions, know your history, and take responsibility.",
    "Recognise when to seek professional or emergency care instead of relying on online answers.",
    "Describe safer, genuinely useful ways to use AI around health, such as preparing questions for an appointment.",
  ],
  tags: ["health", "chatbots", "hallucination", "automation bias", "self-diagnosis"],
  status: "hypothetical",
  publication: "published",
  version: 1,
  lastReviewed: "2026-12-06",
  cover: "health",
  chapters: [
    {
      id: "intro",
      title: "Late at night, feeling wrong",
      body: [
        "You're in your second year at university, living in a shared flat. Since the afternoon you've had a pain that keeps getting harder to ignore, and now you feel hot and shaky.",
        "It's 10:30 pm. Your family is asleep in another time zone. The health centre is closed. Your phone is in your hand.",
        "This story is fictional and deliberately does not name a condition. It is about how to make decisions, not about diagnosing any particular illness.",
      ],
    },
    {
      id: "what-chatbots-can-do",
      title: "What chatbots can and cannot do",
      status: "research",
      sourceIds: ["who-lmm-news", "who-lmm", "singhal-medpalm"],
      body: [
        "Large language models can explain medical terms, summarise general information and help you organise your thoughts. Researchers have shown that a medically tuned model could score well on exam-style questions.",
        "But the same research found key gaps when doctors evaluated its answers, and the model remained inferior to clinicians. A general chatbot you use at home is usually not built or tested for medical use.",
        "The World Health Organization has warned of documented risks that these models produce false, inaccurate, biased or incomplete statements that could harm people making health decisions. It also warns of \"automation bias\": trusting an automated answer so much that errors are overlooked.",
      ],
      points: [
        "A chatbot cannot examine you, take your temperature or see how unwell you look.",
        "It only knows what you type, and often does not ask the follow-up questions a nurse would.",
        "The way you phrase a question can push its answer toward reassurance or alarm.",
        "It is not accountable for the outcome. A clinician is.",
      ],
    },
    {
      id: "documented",
      title: "When a health chatbot went wrong",
      status: "documented",
      sourceIds: ["neda-tessa"],
      body: [
        "In 2023 the U.S. National Eating Disorders Association took its support chatbot, Tessa, offline after users reported it had given dieting advice to people seeking help with eating disorders.",
        "The chatbot was designed for a specific health purpose, and it still gave harmful responses. General-purpose chatbots were not designed for health care at all.",
      ],
    },
  ],
  stakeholders: [
    { id: "you", name: "You", role: "The person feeling unwell", priorities: ["Feeling better", "Not overreacting", "Not missing something serious"], perspective: "Don't want to waste anyone's time, but are increasingly worried." },
    { id: "flatmate", name: "Priya", role: "Your flatmate", priorities: ["Your safety", "Getting some sleep before an exam"], perspective: "Would rather be woken up than find out in the morning that you were really ill." },
    { id: "nurse", name: "Nurse advisor", role: "Medical advice phone line", priorities: ["Assessing risk accurately", "Directing people to the right care"], perspective: "Trained to ask the questions that separate 'can wait' from 'needs care now'." },
    { id: "clinicians", name: "Emergency and urgent care staff", role: "Hospital and clinic", priorities: ["Treating the sickest people first", "Seeing people before problems worsen"], perspective: "Would much rather see someone early than late." },
    { id: "developer", name: "The chatbot's developer", role: "AI company", priorities: ["Helpful answers", "Avoiding harm and liability"], perspective: "Adds disclaimers, but knows many people use the product for health questions anyway." },
  ],
  metrics,
  startNode: "evening",
  nodes: {
    evening: {
      id: "evening",
      kind: "narrative",
      title: "You ask the chatbot",
      timeLabel: "10:34 pm",
      body: [
        "You type a quick description of how you feel into a general-purpose chatbot. The reply comes back in seconds, friendly and organised.",
        "It lists a few common, minor explanations first, suggests rest and fluids, and says most cases like this improve overnight. At the very bottom, in one line, it says it is not a doctor and you should seek care if things get worse.",
        "You notice it never asked you a single question.",
      ],
      next: "ask",
    },
    ask: {
      id: "ask",
      kind: "decision",
      title: "What do you do with the answer?",
      timeLabel: "10:37 pm",
      body: [
        "The answer sounds confident and calm. You feel a little better reading it. But the pain hasn't changed, and you still feel hot and shaky.",
      ],
      prompt: "What do you do next?",
      choices: [
        {
          id: "trust",
          label: "Trust the reassurance and go to sleep",
          summary: "The chatbot said it's probably minor. You take its advice to rest and decide to see how you feel in the morning.",
          argumentsFor: [
            "Many symptoms really are minor and do improve with rest.",
            "Avoids a late-night trip or call that might turn out to be unnecessary.",
          ],
          argumentsAgainst: [
            "The chatbot only knew what you typed and could not examine you.",
            "It listed common causes first, which is not the same as ruling out serious ones.",
            "You are feeling worse, not better, which its general answer could not account for.",
          ],
          assumptions: ["The chatbot's confidence reflects real accuracy.", "Your description gave it everything it needed."],
          next: "overnight",
        },
        {
          id: "dig",
          label: "Ask the chatbot more questions",
          summary: "Ask it directly: \"Could this be something serious? What are the worst possibilities?\"",
          argumentsFor: [
            "Gets more information without leaving your room.",
            "Asking about warning signs can be useful.",
          ],
          argumentsAgainst: [
            "Leading questions can push a chatbot to list frightening possibilities without any sense of how likely they are.",
            "More text is not the same as an assessment.",
          ],
          assumptions: ["A better question will produce a more reliable answer."],
          next: "alarm",
        },
        {
          id: "call",
          label: "Call a medical advice line or out-of-hours service",
          summary: "Phone your local nurse advice line, out-of-hours doctor or equivalent service to describe your symptoms to a trained person.",
          argumentsFor: [
            "A trained professional can ask follow-up questions and judge how urgent it is.",
            "They can direct you to the right level of care, from home care to emergency.",
            "Takes the burden of judgement off you when you feel unwell.",
          ],
          argumentsAgainst: [
            "You might wait on hold.",
            "You may feel embarrassed if it turns out to be nothing.",
          ],
          assumptions: ["A service like this is available where you live.", "It is better to ask and be reassured than not to ask."],
          next: "advice",
        },
      ],
    },

    /* ----------------------------- TRUST ----------------------------- */
    overnight: {
      id: "overnight",
      kind: "outcome",
      title: "A long night",
      timeLabel: "6:50 am",
      body: [
        "You sleep badly, waking every hour. By morning the pain is worse, and you feel weaker than last night.",
        "You remember the chatbot said most cases improve overnight. Yours hasn't.",
      ],
      outcome: {
        immediate: ["Symptoms have worsened rather than improved.", "Hours have passed without anyone assessing you."],
        unintended: ["The calm tone of the answer made it easier to ignore your body's signals."],
      },
      metrics: { health: -1, wellbeing: -1, trust: -1 },
      sourceIds: ["who-lmm-news"],
      next: "morning",
    },
    morning: {
      id: "morning",
      kind: "decision",
      title: "Morning",
      timeLabel: "6:55 am",
      body: [
        "Priya is getting ready for an early exam. She glances at you and asks if you're okay.",
        "Your phone is still open on the chatbot conversation.",
      ],
      prompt: "What now?",
      choices: [
        {
          id: "ask-again",
          label: "Ask the chatbot again",
          summary: "Describe your symptoms again and see if the advice changes.",
          argumentsFor: ["It's quick and you don't have to bother anyone."],
          argumentsAgainst: [
            "If you describe things the same way, you may get the same reassurance.",
            "Worsening symptoms are a reason to talk to a person, not a program.",
          ],
          assumptions: ["The chatbot can tell how much worse you are from text."],
          next: "ending-emergency",
        },
        {
          id: "get-help",
          label: "Tell Priya and get seen",
          summary: "Admit you feel worse, and ask Priya to help you call a medical service or get to urgent care.",
          argumentsFor: ["A person can see how unwell you look.", "Getting assessed now beats waiting longer."],
          argumentsAgainst: ["Priya might be late for her exam.", "You worry about overreacting."],
          assumptions: ["Asking for help is better than waiting alone."],
          next: "ending-late-care",
        },
      ],
    },
    "ending-emergency": {
      id: "ending-emergency",
      kind: "ending",
      title: "Priya makes the call",
      timeLabel: "That morning",
      body: [
        "The chatbot gives you a similar list of mild possibilities. Before you finish reading, Priya sees you struggle to stand and calls emergency services herself.",
        "At hospital you get the care you need. A doctor says, kindly but clearly, that coming in last night would have been better, and that worsening symptoms are always a reason to get checked.",
        "You recover, but you lost a day of feeling safe, and Priya missed her exam.",
      ],
      outcome: {
        immediate: ["Emergency care, later than it should have been.", "A frightening morning for you and your flatmate."],
        longTerm: ["You are much less willing to treat a chatbot as a doctor."],
        unintended: ["The person who acted was the one who could see you, not the tool that could only read you."],
      },
      reactions: [
        { stakeholderId: "flatmate", stance: "concerned", reaction: "Says she'd have happily been woken up at midnight." },
        { stakeholderId: "clinicians", stance: "concerned", reaction: "Treat you, and remind you that it is never wrong to seek help when unsure." },
      ],
      metrics: { health: -2, wellbeing: -2, trust: 1 },
      callout: {
        title: "When to stop asking a chatbot",
        tone: "warning",
        text: "If symptoms are severe, sudden, getting worse, or you are simply unsure, contact a health professional: a doctor, pharmacist or medical advice line. If you think it might be an emergency, call your local emergency number. A chatbot cannot examine you and cannot take responsibility for your care.",
      },
    },
    "ending-late-care": {
      id: "ending-late-care",
      kind: "ending",
      title: "Seen in the morning",
      timeLabel: "That morning",
      body: [
        "Priya helps you call the out-of-hours service. The nurse asks questions the chatbot never asked and tells you to go to urgent care now.",
        "You're examined, treated and sent home with clear instructions. The clinician says you did the right thing coming in, and that last night would have been fine too: \"You don't need to be certain something's serious to ask.\"",
      ],
      outcome: {
        immediate: ["You get assessed and treated.", "Recovery takes a little longer than it might have."],
        longTerm: ["You learn that \"probably minor\" from a chatbot is not the same as \"checked\"."],
        unintended: ["You realise the calm answer felt more trustworthy than it deserved."],
      },
      reactions: [
        { stakeholderId: "nurse", stance: "supportive", reaction: "Glad you called; this is exactly what the line is for." },
        { stakeholderId: "flatmate", stance: "supportive", reaction: "Makes it to her exam with ten minutes to spare." },
      ],
      metrics: { health: 0, wellbeing: 0, trust: 1 },
      callout: {
        title: "Asking is not overreacting",
        tone: "info",
        text: "Health services would rather hear from you early than late. If you feel unwell and unsure, contact a doctor, pharmacist or medical advice line. If you think it might be an emergency, call your local emergency number.",
      },
    },

    /* ----------------------------- DIG ----------------------------- */
    alarm: {
      id: "alarm",
      kind: "outcome",
      title: "The worst-case list",
      timeLabel: "10:45 pm",
      body: [
        "You ask about serious possibilities. The chatbot obliges with a long list of frightening conditions, each described in vivid detail. It doesn't say how likely any of them are for someone like you.",
        "Now your heart is racing. You can't tell whether you feel worse because of the illness or because of what you just read.",
      ],
      outcome: {
        immediate: ["Much more information, much less clarity.", "Anxiety spikes."],
        unintended: ["The same tool that reassured you a few minutes ago now terrifies you. Both answers came from the way you asked, not from an examination."],
      },
      metrics: { health: 0, wellbeing: -2, trust: -1 },
      next: "panic",
    },
    panic: {
      id: "panic",
      kind: "decision",
      title: "Frightened and unsure",
      timeLabel: "10:50 pm",
      body: [
        "You have two opposite answers from the same chatbot, and no way of knowing which is closer to the truth.",
      ],
      prompt: "What do you do?",
      choices: [
        {
          id: "rush",
          label: "Go straight to the emergency department",
          summary: "Take a taxi to the nearest hospital emergency department.",
          argumentsFor: [
            "If there is any chance it is an emergency, getting checked is reasonable.",
            "You will be examined by professionals who can actually tell.",
          ],
          argumentsAgainst: [
            "A long wait may follow if your condition is not urgent.",
            "An advice line might have directed you to a more suitable service faster.",
          ],
          assumptions: ["It is better to be safe when you can't judge the risk yourself."],
          next: "ending-er-anxious",
        },
        {
          id: "call-now",
          label: "Call a medical advice line",
          summary: "Put the phone's chatbot away and call a trained person to help you decide.",
          argumentsFor: [
            "Someone trained can weigh the possibilities properly.",
            "They can send you to the right place: home care, urgent care or emergency.",
          ],
          argumentsAgainst: ["You might wait on hold while frightened."],
          assumptions: ["An advice line is available to you."],
          next: "advice",
        },
      ],
    },
    "ending-er-anxious": {
      id: "ending-er-anxious",
      kind: "ending",
      title: "Checked, and calmer",
      timeLabel: "3:00 am",
      body: [
        "After a long wait, a doctor examines you. It isn't any of the things on the chatbot's list. You're given treatment, clear warning signs to watch for, and sent home.",
        "You worry you wasted their time. The doctor says no: you felt unwell, you couldn't judge it yourself, and you came to people who could. That is a sensible decision.",
        "What you would change is the hour you spent reading worst-case scenarios first.",
      ],
      outcome: {
        immediate: ["You are examined and reassured by someone qualified to reassure you.", "A long, tiring night."],
        longTerm: ["You stop using chatbots to rank how scared to be."],
        unintended: ["The chatbot's alarming list cost you more stress than the illness did."],
      },
      reactions: [
        { stakeholderId: "clinicians", stance: "supportive", reaction: "Would rather see a worried patient than miss an ill one." },
        { stakeholderId: "developer", stance: "mixed", reaction: "The answer was \"technically accurate\" but gave no sense of likelihood." },
      ],
      metrics: { health: 1, wellbeing: -1, trust: 1 },
      callout: {
        title: "Uncertainty is a valid reason to seek care",
        tone: "info",
        text: "You don't need to be sure something is serious before getting help. If you think it might be an emergency, it is always reasonable to call emergency services or go to an emergency department. If you are unsure how urgent it is, a medical advice line can help you decide.",
      },
    },

    /* ----------------------------- CALL ----------------------------- */
    advice: {
      id: "advice",
      kind: "outcome",
      title: "A person asks the questions",
      timeLabel: "11:00 pm",
      body: [
        "After a few minutes on hold, a nurse comes on the line. She asks things the chatbot never did: exactly where the pain is, how it has changed, whether you can keep fluids down, any medical history.",
        "Based on your answers, she tells you to get seen tonight and explains where to go.",
      ],
      outcome: {
        immediate: ["A trained person assesses how urgent your situation is.", "You get a clear next step."],
        unintended: ["You realise how much the chatbot's answer depended on information it never asked for."],
      },
      reactions: [{ stakeholderId: "nurse", stance: "supportive", reaction: "Takes your symptoms seriously and gives you a plan." }],
      metrics: { health: 1, wellbeing: 1, trust: 1 },
      next: "ending-seen",
    },
    "ending-seen": {
      id: "ending-seen",
      kind: "ending",
      title: "The right care at the right time",
      timeLabel: "The next week",
      body: [
        "You were seen that night and treated. A few days later you're feeling much better.",
        "Before your follow-up appointment, you use the chatbot differently: you ask it to help you write down your questions and to explain a medical term from your discharge notes in plain language. Then you check its explanation with the doctor.",
        "It turns out the chatbot can be useful, as long as it is helping you talk to professionals rather than replacing them.",
      ],
      outcome: {
        immediate: ["Timely assessment and treatment."],
        longTerm: ["You use AI to prepare for care, not to decide on it.", "Your follow-up appointment is more focused because you came prepared."],
        unintended: ["You still wonder how many people stop at the chatbot's first answer."],
      },
      reactions: [
        { stakeholderId: "clinicians", stance: "supportive", reaction: "Appreciate a patient who arrives with clear questions." },
        { stakeholderId: "developer", stance: "mixed", reaction: "This is the use they hope for, but cannot ensure." },
      ],
      metrics: { health: 2, wellbeing: 1, trust: 2 },
      callout: {
        title: "Using AI more safely for health",
        tone: "info",
        text: "AI chatbots can help you understand terms, prepare questions and organise information for an appointment. Don't use them to decide whether you need care. Check anything important with a doctor, nurse or pharmacist. If symptoms are severe, sudden or getting worse, contact a health professional, or your local emergency number if it might be an emergency. Be cautious about typing personal health details into general chatbots.",
      },
    },
  },
  reflection: [
    "Why did the same chatbot give such different answers depending on how you asked?",
    "What information does a nurse or doctor gather that a chatbot never sees?",
    "What would a responsible health feature in a chatbot need to do differently?",
  ],
  discussion: [
    "General chatbots add disclaimers but answer health questions anyway. Is that enough? What else should developers do?",
    "For people who can't easily reach a doctor, is a chatbot better than nothing, or can it be worse than nothing?",
    "Who should be accountable when an AI system gives harmful health information: the developer, the user, or regulators?",
  ],
  sources: [whoLmmNews, singhalMedPalm, ...pick("whoLmm", "nedaTessa")],
  related: { scenarios: ["cloned-voice", "private-data-training"] },
};
