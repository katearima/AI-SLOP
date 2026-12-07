import type { Scenario, Source } from "@/lib/types";
import { pick } from "../sources";

const fbiGenAiFraud: Source = {
  id: "fbi-genai-fraud-psa",
  title: "Criminals Use Generative Artificial Intelligence to Facilitate Financial Fraud (PSA I-120324-PSA)",
  publisher: "FBI Internet Crime Complaint Center (IC3)",
  url: "https://www.ic3.gov/PSA/2024/PSA241203",
  date: "2024-12-03",
  kind: "government",
  note: "Describes AI voice cloning of 'a close relative in a crisis situation' and advises families to create a secret word or phrase.",
};

const metrics = [
  { key: "money", label: "Money protected", higherMeans: "Your savings are safer from loss" },
  { key: "wellbeing", label: "Wellbeing", higherMeans: "Less stress, fear and guilt for you and your family" },
  { key: "trust", label: "Family readiness", higherMeans: "Your family is better prepared to spot the next attempt together" },
];

export const clonedVoice: Scenario = {
  id: "cloned-voice",
  title: "Your family member's cloned voice",
  subtitle: "A late-night call sounds exactly like someone you love. They need money, right now.",
  description:
    "Your phone rings near midnight. It is your younger brother's voice, panicked, asking for urgent money. Decide what to do in the first few minutes, then see how verification, payment and preparation lead to very different nights.",
  track: "life",
  category: "financial-scams",
  audience: ["all", "high-school", "university", "adult"],
  difficulty: "introductory",
  minutes: 12,
  roleLabel: "You, an adult whose younger brother is travelling",
  objectives: [
    "Explain how AI voice cloning makes a familiar scam (the family emergency call) more convincing.",
    "Recognise the pressure tactics that signal a scam: urgency, secrecy and hard-to-reverse payment methods.",
    "Use verification steps that do not depend on recognising a voice, such as calling back on a known number or a family safe word.",
    "Know what to do quickly if money has already been sent.",
  ],
  tags: ["voice cloning", "scams", "deepfakes", "fraud", "family safety"],
  status: "hypothetical",
  publication: "published",
  version: 1,
  lastReviewed: "2026-12-06",
  cover: "voice",
  chapters: [
    {
      id: "intro",
      title: "A voice you trust",
      body: [
        "Your younger brother, Theo, is on a trip with friends in another city. You last spoke two days ago.",
        "Tonight your phone rings from a number you don't recognise. When you answer, you hear Theo. He sounds scared, out of breath, and he is begging you for help.",
        "This story is fictional. The technique behind it is not.",
      ],
    },
    {
      id: "how-it-works",
      title: "How voice cloning is used in scams",
      status: "documented",
      sourceIds: ["fbi-genai-fraud-psa"],
      body: [
        "Voice cloning tools can produce speech that sounds like a specific person after learning from recordings of them. Short clips from social media videos or voicemail greetings can be enough raw material for some tools.",
        "In December 2024 the FBI warned that criminals were generating short audio clips of a loved one's voice to impersonate a close relative in a crisis, asking for immediate money or demanding a ransom.",
        "The cloned voice usually only has to work for a few seconds. Often a second person, claiming to be a lawyer, police officer or doctor, then takes over the call and handles the details.",
      ],
      points: [
        "Urgency: you must act right now, before you can think or check.",
        "Secrecy: \"Don't tell Mum and Dad\" or \"the judge said not to discuss it\".",
        "Hard-to-reverse payment: gift cards, cryptocurrency, wire transfers or instant payment apps.",
      ],
    },
    {
      id: "rules",
      title: "What the law and the authorities say",
      status: "documented",
      sourceIds: ["fcc-ai-voices", "fbi-genai-fraud-psa"],
      body: [
        "In February 2024 the U.S. Federal Communications Commission ruled that AI-generated voices in robocalls count as \"artificial\" voices under existing telephone consumer law, making such calls illegal without prior consent.",
        "Laws like this give regulators tools to act against callers, but they cannot stop a criminal who ignores them. Your best protection is a habit of verifying, not your ear.",
        "The FBI's advice includes creating a secret word or phrase with your family, hanging up and calling back on a number you already know, and limiting how much of your voice and image is public online.",
      ],
    },
  ],
  stakeholders: [
    { id: "you", name: "You", role: "The person receiving the call", priorities: ["Helping your brother if he is really in trouble", "Not being tricked"], perspective: "Torn between the fear of ignoring a real emergency and the fear of being scammed." },
    { id: "theo", name: "Theo", role: "Your younger brother", priorities: ["Being safe", "Not having his voice misused"], perspective: "Has posted videos of himself online for years without imagining they could be used like this." },
    { id: "parents", name: "Your parents", role: "Family members", priorities: ["Keeping everyone safe", "Being told the truth"], perspective: "Would much rather be woken at midnight than kept in the dark." },
    { id: "bank", name: "Your bank", role: "Payment provider", priorities: ["Stopping fraud", "Following payment rules"], perspective: "Can sometimes stop or recover a payment if told very quickly, but often cannot." },
    { id: "scammers", name: "The callers", role: "Organised fraudsters", priorities: ["Getting paid before you check"], perspective: "Depend entirely on panic and speed." },
  ],
  metrics,
  startNode: "the-call",
  nodes: {
    "the-call": {
      id: "the-call",
      kind: "narrative",
      title: "\"Please, I need your help\"",
      timeLabel: "11:42 pm",
      body: [
        "\"It's me. I've been in a car accident. Someone got hurt and the police have taken my phone.\" The voice is Theo's: his pitch, the way he says your name.",
        "Before you can ask anything, a calm man comes on the line. He says he is Theo's lawyer. Theo can be released tonight if a $2,000 \"bail deposit\" is paid within the hour, by instant transfer or gift cards.",
        "\"Theo asked me not to involve your parents,\" he adds. \"He's embarrassed. Please keep this between us.\"",
      ],
      sourceIds: ["fbi-genai-fraud-psa"],
      next: "first-minute",
    },
    "first-minute": {
      id: "first-minute",
      kind: "decision",
      title: "The first minute",
      timeLabel: "11:43 pm",
      body: [
        "Your heart is pounding. The man is polite but keeps repeating the deadline.",
        "Notice what is happening: a familiar voice, a deadline, a request for secrecy, and a payment method that is hard to reverse.",
      ],
      prompt: "What do you do?",
      choices: [
        {
          id: "pay",
          label: "Send the money now",
          summary: "It sounds exactly like Theo. You transfer the $2,000 through a payment app so he isn't left in a cell overnight.",
          argumentsFor: [
            "If this really is Theo, he gets help immediately.",
            "The voice is a strong signal: you have known it all your life.",
          ],
          argumentsAgainst: [
            "Voices can now be cloned from short recordings, so recognising one is not proof.",
            "Instant transfers and gift cards are very hard to reverse once sent.",
            "Real legal processes rarely require secret payments within an hour.",
          ],
          assumptions: ["A familiar voice proves who is speaking.", "There is no time to check, even for two minutes."],
          next: "paid",
        },
        {
          id: "test",
          label: "Ask a question only Theo would know",
          summary: "Ask to speak to Theo again and quiz him on something personal, like the name of your childhood pet.",
          argumentsFor: [
            "Quick, and does not require hanging up.",
            "A pre-recorded clip cannot answer an unexpected question.",
          ],
          argumentsAgainst: [
            "Many personal details are discoverable from social media.",
            "The callers can simply refuse to put \"Theo\" back on, or claim he is too upset.",
            "You stay on the call, inside the pressure they are creating.",
          ],
          assumptions: ["The answer to your question is not findable online.", "You will be able to judge the reply calmly."],
          next: "tested",
        },
        {
          id: "hang-up",
          label: "Hang up and call Theo's own number",
          summary: "Say you will call back, end the call, and phone Theo on the number saved in your contacts. If he doesn't answer, call a friend he is travelling with or your parents.",
          argumentsFor: [
            "Verification does not depend on your ear or the caller's story.",
            "Recommended by the FBI: hang up and call a number you already know.",
            "Takes only a few minutes.",
          ],
          argumentsAgainst: [
            "If Theo's phone really was taken, he may not answer.",
            "You may feel guilty about \"wasting\" time if the emergency were real.",
          ],
          assumptions: ["A few minutes of checking will not cause real harm.", "You have other ways to reach Theo or people near him."],
          next: "callback",
        },
      ],
    },

    /* ----------------------------- PAY ----------------------------- */
    paid: {
      id: "paid",
      kind: "outcome",
      title: "Payment sent",
      timeLabel: "11:51 pm",
      body: [
        "The transfer goes through. The \"lawyer\" thanks you and says he will call back with an update.",
        "Twenty minutes later he does. There has been a complication: the injured person's family is threatening to sue, and another $5,000 would settle it tonight.",
      ],
      outcome: {
        immediate: ["The money has left your account.", "The callers now know you will pay."],
        unintended: ["Paying once makes you a target for a bigger second request."],
      },
      reactions: [{ stakeholderId: "scammers", stance: "supportive", reaction: "Move straight to a larger demand." }],
      metrics: { money: -1, wellbeing: -1, trust: 0 },
      next: "second-ask",
    },
    "second-ask": {
      id: "second-ask",
      kind: "decision",
      title: "They want more",
      timeLabel: "12:14 am",
      body: [
        "Something feels off. A real lawyer would usually explain the process, give a firm name and an office number. This man only talks about deadlines.",
        "But if you stop now, has the money you already sent been wasted?",
      ],
      prompt: "What do you do now?",
      choices: [
        {
          id: "send-more",
          label: "Send the extra $5,000",
          summary: "You have already paid once. Stopping now feels like abandoning Theo halfway.",
          argumentsFor: ["If it is real, this ends the crisis tonight."],
          argumentsAgainst: [
            "Escalating demands are a classic sign of fraud.",
            "Money already sent is not a reason to send more (the \"sunk cost\" trap).",
          ],
          assumptions: ["The second request is as genuine as the first seemed."],
          next: "ending-big-loss",
        },
        {
          id: "stop-verify",
          label: "Stop, verify, and call your bank",
          summary: "Refuse to pay more, call Theo's real number and your parents, and contact your bank's fraud line straight away.",
          argumentsFor: [
            "Limits the loss to what has already gone.",
            "Banks and payment providers can sometimes stop or recover a payment if told quickly.",
          ],
          argumentsAgainst: ["Admitting you may have been tricked is embarrassing.", "Recovery is not guaranteed."],
          assumptions: ["It is not too late to reduce the damage."],
          next: "ending-reported",
        },
      ],
    },
    "ending-big-loss": {
      id: "ending-big-loss",
      kind: "ending",
      title: "Thousands gone",
      timeLabel: "The next morning",
      body: [
        "At 8 am Theo calls from his own phone, cheerful and confused by your messages. He was asleep in the hostel all night. He was never in an accident.",
        "Your bank says the payments were authorised by you, so getting the money back will be difficult. You file reports anyway. The number that called you no longer works.",
        "The hardest part is not the money. It is the feeling that you should have known. You couldn't have known from the voice alone, and that is exactly what the scam relies on.",
      ],
      outcome: {
        immediate: ["A large financial loss that may not be recoverable.", "Shock and embarrassment."],
        longTerm: ["Your family talks openly about scams for the first time.", "You are more cautious, sometimes anxious, about unexpected calls."],
        unintended: ["Theo deletes years of public videos, unsure what else could be misused."],
      },
      reactions: [
        { stakeholderId: "parents", stance: "concerned", reaction: "Wish you had called them. They are not angry; they are worried." },
        { stakeholderId: "bank", stance: "mixed", reaction: "Open a fraud case but warn that authorised push payments are hard to claw back." },
      ],
      metrics: { money: -2, wellbeing: -2, trust: 1 },
      callout: {
        title: "If you have already paid",
        tone: "warning",
        text: "Contact your bank or payment provider immediately; speed matters. Report the scam to your national fraud reporting service (in the U.S., ReportFraud.ftc.gov or the FBI's IC3 at ic3.gov). Keep call logs, numbers and receipts. Being scammed is not a sign of stupidity: these schemes are designed to beat careful people.",
      },
      sourceIds: ["fbi-genai-fraud-psa"],
    },
    "ending-reported": {
      id: "ending-reported",
      kind: "ending",
      title: "Caught it halfway",
      timeLabel: "That night",
      body: [
        "Theo answers on the second ring, half-asleep and fine. Your bank's fraud team freezes your card and opens a claim on the money you sent. They can't promise you'll get it back.",
        "You lost money, but you stopped the bleeding. In the morning your family agrees on a plan so nobody has to rely on recognising a voice again.",
      ],
      outcome: {
        immediate: ["The money already sent is at risk, but further loss is prevented.", "Report filed while details were fresh."],
        longTerm: ["Your family agrees a safe word and a call-back rule."],
        unintended: ["The callers may try other relatives with the same voice clip."],
      },
      reactions: [
        { stakeholderId: "bank", stance: "supportive", reaction: "Fast reporting gives the best chance of recovery." },
        { stakeholderId: "parents", stance: "supportive", reaction: "Glad you told them; agree to warn grandparents too." },
      ],
      metrics: { money: -1, wellbeing: -1, trust: 2 },
      callout: {
        title: "Set up a family safe word",
        tone: "info",
        text: "The FBI recommends creating a secret word or phrase with your family to verify identity. Choose something not findable online, share it in person, and agree that anyone asking for urgent money must give it. Also agree on a rule: hang up and call back on a number you already have.",
      },
      sourceIds: ["fbi-genai-fraud-psa"],
    },

    /* ----------------------------- TEST ----------------------------- */
    tested: {
      id: "tested",
      kind: "outcome",
      title: "\"He's too upset to talk\"",
      timeLabel: "11:45 pm",
      body: [
        "You ask to speak to Theo. The man says Theo is with an officer and can't come back to the phone. After you insist, you hear a short, tearful \"Please just do what he says\" in Theo's voice, and nothing that answers your question.",
        "The lawyer's tone sharpens. \"Every minute you delay, this gets harder for him.\"",
      ],
      outcome: {
        immediate: ["Your question went unanswered.", "Pressure on you increases."],
        unintended: ["A short clip that does not respond to you is a warning sign, but it is easy to miss when you are frightened."],
      },
      metrics: { money: 0, wellbeing: -1, trust: 0 },
      next: "pressure",
    },
    pressure: {
      id: "pressure",
      kind: "decision",
      title: "The pressure rises",
      timeLabel: "11:47 pm",
      body: [
        "Part of you is now suspicious. Another part is terrified of being wrong.",
        "The man offers a compromise: send just $500 now as a sign of good faith, and he will put Theo on properly afterwards.",
      ],
      prompt: "How do you respond?",
      choices: [
        {
          id: "verify-now",
          label: "Hang up and call Theo directly",
          summary: "The unanswered question is enough. End the call and verify through numbers you already know.",
          argumentsFor: ["Stops the pressure immediately.", "Verification does not depend on the callers cooperating."],
          argumentsAgainst: ["If something is genuinely wrong, you may lose a few minutes."],
          assumptions: ["Real emergencies survive a two-minute check."],
          next: "callback",
        },
        {
          id: "small-payment",
          label: "Send a smaller amount, just in case",
          summary: "$500 feels like a reasonable hedge between ignoring Theo and losing everything.",
          argumentsFor: ["Limits the possible loss.", "Feels like a middle path."],
          argumentsAgainst: [
            "Any payment confirms you will pay, inviting bigger demands.",
            "A \"good faith\" payment is a common scam tactic.",
          ],
          assumptions: ["Paying a little will make the caller more honest."],
          next: "paid",
        },
      ],
    },

    /* --------------------------- CALL BACK --------------------------- */
    callback: {
      id: "callback",
      kind: "outcome",
      title: "Theo picks up",
      timeLabel: "11:50 pm",
      body: [
        "You call Theo's saved number. It rings four times. Then: \"Hello? Why are you calling so late?\" He is fine, back at the hostel, and has no idea what you are talking about.",
        "The unknown number calls back twice more. You don't answer.",
      ],
      outcome: {
        immediate: ["No money lost.", "The scam is exposed in minutes."],
        unintended: ["You realise the callers had Theo's voice and knew he was travelling. That information came from somewhere."],
      },
      reactions: [
        { stakeholderId: "theo", stance: "concerned", reaction: "Unsettled that his voice was used. Wonders which video it came from." },
        { stakeholderId: "scammers", stance: "opposed", reaction: "Move on to the next number." },
      ],
      metrics: { money: 2, wellbeing: 0, trust: 0 },
      sourceIds: ["fbi-genai-fraud-psa"],
      next: "aftermath",
    },
    aftermath: {
      id: "aftermath",
      kind: "decision",
      title: "What now?",
      timeLabel: "The next day",
      body: [
        "You didn't lose anything. But the callers know your number, Theo's voice, and that your family has someone who travels.",
        "Your grandparents, who are less used to this technology, could be next.",
      ],
      prompt: "What do you do with what you've learned?",
      choices: [
        {
          id: "family-plan",
          label: "Set up a family verification plan",
          summary: "Agree on a family safe word, a call-back rule, and warn older relatives. Report the number.",
          argumentsFor: [
            "Protects the people most likely to be targeted next.",
            "A safe word works even if a voice clone is perfect.",
            "Reporting helps authorities see patterns.",
          ],
          argumentsAgainst: [
            "Takes time and some awkward conversations.",
            "A safe word only works if everyone remembers it and keeps it private.",
          ],
          assumptions: ["Your family will take the plan seriously."],
          next: "ending-prepared",
        },
        {
          id: "move-on",
          label: "Feel relieved and move on",
          summary: "You spotted it. It's over. You mention it to Theo and leave it there.",
          argumentsFor: ["Avoids worrying relatives unnecessarily.", "You handled it well without any special plan."],
          argumentsAgainst: [
            "Others in the family may not react the same way.",
            "Scammers often retry the same family with a new story.",
          ],
          assumptions: ["The callers won't try anyone else you know."],
          next: "ending-relieved",
        },
      ],
    },
    "ending-prepared": {
      id: "ending-prepared",
      kind: "ending",
      title: "A family that checks",
      timeLabel: "Three months later",
      body: [
        "Your grandmother gets a call: a young man crying, saying he is Theo and needs money for a hospital bill. She asks for the family word. The caller hangs up.",
        "She tells you afterwards that she was shaken, but she knew exactly what to do. Theo has made his social media accounts private and limited who can see his videos.",
      ],
      outcome: {
        immediate: ["A second attempt fails at the first question."],
        longTerm: ["Verification becomes a normal family habit, not an insult.", "Less of your family's voice and personal detail is public."],
        unintended: ["Some relatives feel the safe word is a bit paranoid, until they need it."],
      },
      reactions: [
        { stakeholderId: "parents", stance: "supportive", reaction: "Share the plan with friends and neighbours." },
        { stakeholderId: "theo", stance: "supportive", reaction: "Relieved that something practical came out of it." },
      ],
      metrics: { money: 2, wellbeing: 1, trust: 2 },
      callout: {
        title: "Protect your family from voice-clone scams",
        tone: "info",
        text: "Agree a secret family word or phrase, shared in person and never posted online. If anyone calls asking for urgent money, hang up and call them back on a number you already know, or contact another family member. Treat requests for gift cards, cryptocurrency or wire transfers as a red flag. Consider making accounts with voice and video private. (Advice based on the FBI's December 2024 public service announcement.)",
      },
      sourceIds: ["fbi-genai-fraud-psa"],
    },
    "ending-relieved": {
      id: "ending-relieved",
      kind: "ending",
      title: "Safe this time",
      timeLabel: "Three months later",
      body: [
        "Your grandfather gets a call in Theo's voice. He doesn't know about the earlier attempt. He goes to buy gift cards, and only a shop assistant's question about why he needs so many makes him stop and phone your mother.",
        "Nobody lost money, but it was much closer than it needed to be.",
      ],
      outcome: {
        immediate: ["You were safe; a relative nearly wasn't."],
        longTerm: ["The family sets up a plan after the second attempt."],
        unintended: ["Knowledge that stays with one person doesn't protect the people around them."],
      },
      reactions: [{ stakeholderId: "parents", stance: "concerned", reaction: "Wish they had heard about the first call." }],
      metrics: { money: 1, wellbeing: 0, trust: 0 },
      callout: {
        title: "Share what you spot",
        tone: "info",
        text: "When you notice a scam, tell the people around you, especially relatives who may be targeted next. A family safe word and a hang-up-and-call-back rule protect everyone, not just the person who spotted the first attempt.",
      },
    },
  },
  reflection: [
    "Which part of the call made it most convincing: the voice, the story, or the pressure? Why?",
    "What signal would make you stop and verify, even when you feel sure?",
    "Why does a safe word work even when a voice clone is perfect?",
  ],
  discussion: [
    "Should people limit how much of their voice they post online? What would that cost them?",
    "Who should be responsible for preventing voice-clone fraud: tool makers, phone networks, banks, or individuals?",
    "Is it fair that banks often treat payments made under deception as \"authorised\"? What would a better rule look like?",
  ],
  sources: [fbiGenAiFraud, ...pick("fccAiVoices")],
  related: { scenarios: ["chatbot-doctor", "private-data-training"] },
};
