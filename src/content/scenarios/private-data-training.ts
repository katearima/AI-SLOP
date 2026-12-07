import type { Scenario, Source } from "@/lib/types";
import { pick } from "../sources";

const gdpr: Source = {
  id: "gdpr",
  title: "Regulation (EU) 2016/679 — the General Data Protection Regulation (GDPR)",
  publisher: "Official Journal of the European Union",
  url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
  date: "2016-04-27",
  kind: "government",
  note: "Gives people in the EU rights including access (Art. 15), erasure (Art. 17) and objection to certain processing (Art. 21).",
};

const carliniDiffusion: Source = {
  id: "carlini-diffusion",
  title: "Extracting Training Data from Diffusion Models",
  publisher: "Carlini et al., USENIX Security (arXiv)",
  url: "https://arxiv.org/abs/2301.13188",
  date: "2023-01",
  kind: "academic",
  note: "Extracted over a thousand training images from image generators, ranging from photographs of individual people to trademarked logos.",
};

const hrwLaion: Source = {
  id: "hrw-laion-children",
  title: "Brazil: Children's Personal Photos Misused to Power AI Tools",
  publisher: "Human Rights Watch",
  url: "https://www.hrw.org/news/2024/06/10/brazil-childrens-personal-photos-misused-power-ai-tools",
  date: "2024-06-10",
  kind: "analysis",
  note: "Found links to identifiable photos of Brazilian children in the LAION-5B training data set, after reviewing less than 0.0001% of it.",
};

const metrics = [
  { key: "privacy", label: "Privacy", higherMeans: "More control over how your personal data is used" },
  { key: "convenience", label: "Convenience", higherMeans: "You keep using the services you value with less effort" },
  { key: "awareness", label: "Awareness", higherMeans: "You understand where your data goes and what you can do about it" },
];

export const privateDataTraining: Scenario = {
  id: "private-data-training",
  title: "Your private data and AI training",
  subtitle: "Years of your photos, posts and chats could become training data. What can you actually control?",
  description:
    "A privacy-policy update says your public posts may be used to train AI. Meanwhile, you've been telling a chatbot things you'd never post. Decide how to respond, and learn what opt-outs, memorisation research and data-protection law can and cannot do for you.",
  track: "life",
  category: "privacy",
  audience: ["all", "high-school", "university", "adult"],
  difficulty: "intermediate",
  minutes: 14,
  roleLabel: "You, a 19-year-old who has posted online since age 13",
  objectives: [
    "Explain how personal content can end up in AI training data, through platform policies and web scraping.",
    "Describe research showing that AI models can sometimes memorise and reproduce training data.",
    "Identify practical controls: privacy settings, training opt-outs, chat-history settings, and data-protection rights.",
    "Recognise the limits of those controls, especially for data already collected or already used in training.",
  ],
  tags: ["privacy", "training data", "opt-out", "GDPR", "memorisation", "consent"],
  status: "hypothetical",
  publication: "published",
  version: 1,
  lastReviewed: "2026-12-06",
  cover: "data",
  chapters: [
    {
      id: "intro",
      title: "Six years of you",
      body: [
        "You've used Loop, a photo-sharing app, since you were 13: holidays, friends, your art, a few posts you'd rather forget. Most of your account is public.",
        "You also use a chatbot almost every day. You've asked it to help with a cover letter, a difficult message to a friend, and questions you felt awkward asking anyone else.",
        "Loop and its policy are fictional. The practices and research in this scenario are real.",
      ],
    },
    {
      id: "how-data-is-used",
      title: "How personal data ends up in AI",
      status: "documented",
      sourceIds: ["hrw-laion-children"],
      body: [
        "AI models learn from very large collections of text and images. Some of that comes from web scraping: automated tools that copy publicly reachable pages. Some comes from platforms using content their own users posted, under their terms of service.",
        "In 2024, Human Rights Watch reported that LAION-5B, a public data set used to train popular image generators, contained links to identifiable photos of Brazilian children, sometimes with names in captions. It reviewed less than 0.0001% of the data set, so the true number is likely far higher.",
        "Conversations with chatbots can also be stored and, depending on the service and your settings, used to improve future models.",
      ],
      points: [
        "\"Public\" online often means \"collectable\", even if you never imagined that use.",
        "Platform policies can change after you have posted.",
        "Chatbot defaults differ: some use conversations for training unless you opt out.",
      ],
    },
    {
      id: "memorisation-and-law",
      title: "Can models remember you? And what does the law say?",
      status: "research",
      sourceIds: ["carlini-extract", "carlini-diffusion", "gdpr", "eu-ai-act"],
      body: [
        "Most of the time, models learn general patterns rather than storing exact copies. But researchers have shown that memorisation happens. In 2020 a team extracted hundreds of verbatim text sequences from GPT-2's training data, including names, phone numbers and email addresses, and found larger models were more vulnerable.",
        "In 2023 researchers extracted over a thousand training images from image generators, including photographs of individual people.",
        "In the EU, the GDPR gives people rights to access and erase their personal data and to object to certain processing. How these rights apply to AI training is still being worked out by regulators and courts. The EU AI Act separately requires providers of general-purpose AI models to publish a summary of the content used to train them.",
      ],
    },
  ],
  stakeholders: [
    { id: "you", name: "You", role: "Long-time user", priorities: ["Keeping your community and memories", "Control over your personal life"], perspective: "Didn't sign up to be training data, but doesn't want to lose years of connections." },
    { id: "platform", name: "Loop", role: "Social media platform", priorities: ["Building competitive AI features", "Keeping users"], perspective: "Argues that using public posts improves products everyone uses." },
    { id: "chatbot", name: "The chatbot company", role: "AI developer", priorities: ["Improving its model", "User trust"], perspective: "Offers privacy controls but relies on data to get better." },
    { id: "regulators", name: "Data protection authorities", role: "Regulators", priorities: ["Enforcing data rights", "Clarifying how law applies to AI"], perspective: "Still testing how existing privacy law applies to training." },
    { id: "friends", name: "Your friends", role: "People in your photos", priorities: ["Their own privacy"], perspective: "Never agreed for their faces to appear in your public posts, let alone in training data." },
  ],
  metrics,
  startNode: "notice",
  nodes: {
    notice: {
      id: "notice",
      kind: "narrative",
      title: "\"We've updated our privacy policy\"",
      timeLabel: "Monday morning",
      body: [
        "A pop-up appears when you open Loop. Starting next month, the app will use public posts, photos and captions to train its AI models. There's a link to \"manage your choices\", and a big blue button that says \"Continue\".",
        "You remember a photo from three years ago: you and two friends at a birthday party, with your school's name visible in the background.",
      ],
      next: "policy",
    },
    policy: {
      id: "policy",
      kind: "decision",
      title: "How do you respond?",
      timeLabel: "Monday morning",
      body: [
        "Following the \"manage your choices\" link leads to a form. The text says objections will be reviewed, and that the setting applies to future training.",
      ],
      prompt: "What do you do?",
      choices: [
        {
          id: "continue",
          label: "Tap \"Continue\" and carry on",
          summary: "It's just public posts, and you don't have time to read the policy.",
          argumentsFor: [
            "Your public posts are already visible to anyone.",
            "AI features might make the app better for you.",
            "Opting out takes time and may not change much.",
          ],
          argumentsAgainst: [
            "Being visible to people is different from being used to train a commercial model.",
            "Friends in your photos never agreed to this.",
            "Memorisation research shows training data can sometimes be reproduced.",
          ],
          assumptions: ["Public means fair game.", "Nothing harmful can come from training on your posts."],
          next: "accepted",
        },
        {
          id: "opt-out",
          label: "Use the opt-out and tighten privacy settings",
          summary: "Submit the objection form and make your account private.",
          argumentsFor: [
            "Uses the control the platform offers.",
            "Private accounts are harder to scrape.",
            "Keeps your community and memories.",
          ],
          argumentsAgainst: [
            "Opt-outs generally apply to future training, not models already trained.",
            "Your posts may already have been scraped by others.",
          ],
          assumptions: ["The platform will honour your choice.", "Future use matters even if past use can't be undone."],
          next: "opted-out",
        },
        {
          id: "leave",
          label: "Delete your account",
          summary: "Download your photos, then delete your Loop account entirely.",
          argumentsFor: [
            "The strongest signal you can send.",
            "Stops new data being collected through this account.",
          ],
          argumentsAgainst: [
            "You lose your community and years of shared memories on the app.",
            "Copies already scraped or used in training may remain.",
            "Friends' posts that include you remain.",
          ],
          assumptions: ["Leaving actually removes your data.", "The cost of losing your community is worth it."],
          next: "left",
        },
      ],
    },

    /* ----------------------------- CONTINUE ----------------------------- */
    accepted: {
      id: "accepted",
      kind: "outcome",
      title: "Business as usual",
      timeLabel: "Four months later",
      body: [
        "Nothing seems to change. Then a friend sends you a link: a website that lets anyone search a public image data set used to train AI.",
        "You search your username. Two of your old public photos are there, including the birthday party photo with your friends and your school's name.",
      ],
      outcome: {
        immediate: ["Your photos are in a public training data set."],
        unintended: ["It is unclear whether they came from Loop or from someone scraping the web years ago."],
      },
      reactions: [{ stakeholderId: "friends", stance: "concerned", reaction: "One friend asks you to do something about the photo." }],
      metrics: { privacy: -2, convenience: 1, awareness: 1 },
      sourceIds: ["hrw-laion-children"],
      next: "found",
    },
    found: {
      id: "found",
      kind: "decision",
      title: "Your photo in a data set",
      timeLabel: "Four months later",
      body: [
        "The data set's website has a removal request form. Your country's data protection law also gives you rights to request access to, and erasure of, your personal data.",
      ],
      prompt: "What do you do?",
      choices: [
        {
          id: "use-rights",
          label: "Request removal and use your data rights",
          summary: "Submit a removal request to the data set, object to Loop's training use, and make your account private.",
          argumentsFor: [
            "Uses legal and practical tools available to you.",
            "Protects your friends as well as yourself.",
            "Requests create a record and pressure for better practice.",
          ],
          argumentsAgainst: [
            "Removal from a data set does not remove anything a model has already learned.",
            "Rights and enforcement vary by country.",
            "It takes time and persistence.",
          ],
          assumptions: ["The organisations will respond to requests.", "Partial protection is still worth having."],
          next: "ending-rights",
        },
        {
          id: "shrug",
          label: "Accept it and move on",
          summary: "It's already out there. Trying to undo it feels pointless.",
          argumentsFor: ["Saves time and stress.", "You can't fully reverse it anyway."],
          argumentsAgainst: [
            "Future data sets may still include your new posts.",
            "Your friends' request goes unanswered.",
          ],
          assumptions: ["Nothing you do now will make a difference."],
          next: "ending-default",
        },
      ],
    },
    "ending-rights": {
      id: "ending-rights",
      kind: "ending",
      title: "Partial control",
      timeLabel: "One year later",
      body: [
        "The data set removes the links to your photos from future versions. Loop confirms your objection. Your account is private.",
        "Nobody can tell you whether any model learned anything from those photos before. You accept that some of the past can't be undone, but your future posts are better protected.",
      ],
      outcome: {
        immediate: ["Your images are removed from future versions of the data set.", "Loop stops using your posts for new training."],
        longTerm: ["You post more thoughtfully, especially about other people."],
        unintended: ["Copies downloaded before the removal may still exist."],
      },
      reactions: [
        { stakeholderId: "friends", stance: "supportive", reaction: "Grateful you acted on their request." },
        { stakeholderId: "regulators", stance: "mixed", reaction: "Individual requests help, but systemic rules are still being settled." },
      ],
      metrics: { privacy: 1, convenience: 0, awareness: 2 },
      sourceIds: ["gdpr"],
      callout: {
        title: "Your data rights",
        tone: "info",
        text: "In the EU and UK, data protection law gives you rights to access your personal data, ask for it to be erased, and object to some kinds of processing. Many other countries have similar laws. Look for a platform's privacy settings or data request forms, and contact your national data protection authority if a company doesn't respond. Rights work best for future use: they generally can't make a model \"forget\" what it already learned.",
      },
    },
    "ending-default": {
      id: "ending-default",
      kind: "ending",
      title: "Data by default",
      timeLabel: "One year later",
      body: [
        "You keep posting publicly. Loop's AI features are genuinely useful: better search, automatic captions.",
        "Your friend who asked you to remove the photo stops tagging you in posts. Your newer posts, including some about your new job, are now part of what Loop trains on.",
      ],
      outcome: {
        immediate: ["Maximum convenience."],
        longTerm: ["A growing share of your personal life feeds systems you don't control."],
        unintended: ["Your choices affected friends who made different ones."],
      },
      reactions: [
        { stakeholderId: "platform", stance: "supportive", reaction: "Most users, like you, clicked \"Continue\"." },
        { stakeholderId: "friends", stance: "opposed", reaction: "Feel their privacy was treated as yours to give away." },
      ],
      metrics: { privacy: -2, convenience: 2, awareness: 0 },
      callout: {
        title: "Defaults are decisions",
        tone: "info",
        text: "When a service changes its policy, the default option is usually the one it prefers. Taking a few minutes to check privacy and training settings, and thinking about other people in your photos, gives you more control than doing nothing.",
      },
    },

    /* ----------------------------- OPT OUT ----------------------------- */
    "opted-out": {
      id: "opted-out",
      kind: "outcome",
      title: "Objection submitted",
      timeLabel: "Two weeks later",
      body: [
        "Loop confirms your objection. Your account is private. You feel more in control.",
        "Then you realise you've told a chatbot far more personal things than you've ever posted on Loop. You check its settings: conversations are used to improve its models unless you switch that off.",
      ],
      outcome: {
        immediate: ["Your future Loop posts are excluded from training."],
        unintended: ["You discover your most personal data was somewhere else entirely."],
      },
      reactions: [{ stakeholderId: "platform", stance: "mixed", reaction: "Honours the request; notes very few users made one." }],
      metrics: { privacy: 1, convenience: 0, awareness: 1 },
      next: "chat",
    },
    chat: {
      id: "chat",
      kind: "decision",
      title: "What you've told the chatbot",
      timeLabel: "Two weeks later",
      body: [
        "Your chat history includes a cover letter with your address, messages about a friend's personal crisis, and questions about your health.",
        "Memorisation research suggests rare, specific details are the kind that could, occasionally, be reproduced by a model trained on them.",
      ],
      prompt: "How do you use the chatbot from now on?",
      choices: [
        {
          id: "carry-on",
          label: "Keep using it as before",
          summary: "It's incredibly useful, and the company says it protects your data.",
          argumentsFor: [
            "Real usefulness: writing help, explanations, a judgement-free place to ask questions.",
            "Companies apply some filtering to training data.",
          ],
          argumentsAgainst: [
            "Sensitive details about you and others may be stored and used for training.",
            "Stored conversations could be exposed in a data breach.",
          ],
          assumptions: ["The company's safeguards are enough.", "Your friend wouldn't mind."],
          next: "ending-leaky",
        },
        {
          id: "settings-and-care",
          label: "Change settings and share less",
          summary: "Turn off training on your chats, delete old sensitive conversations, and stop including identifying details about yourself or others.",
          argumentsFor: [
            "Reduces what is stored and what could be used for training.",
            "Protects people who never agreed to be discussed with an AI.",
            "You keep most of the benefit.",
          ],
          argumentsAgainst: [
            "Takes some effort to change habits.",
            "Some features may work less well without history.",
          ],
          assumptions: ["The settings do what they say."],
          next: "ending-controlled",
        },
      ],
    },
    "ending-leaky": {
      id: "ending-leaky",
      kind: "ending",
      title: "Convenience first",
      timeLabel: "One year later",
      body: [
        "Nothing bad happens that you know of. The chatbot keeps helping you every day.",
        "But your conversations, including details about your friend's crisis, sit on a company's servers, available for training and exposed to any future breach. Your friend doesn't know.",
      ],
      outcome: {
        immediate: ["Full usefulness of the chatbot."],
        longTerm: ["A detailed record of your life, and parts of others', held by a third party."],
        unintended: ["You protected your public photos but not your most private words."],
      },
      reactions: [{ stakeholderId: "chatbot", stance: "supportive", reaction: "Your conversations help improve the model." }],
      metrics: { privacy: -1, convenience: 2, awareness: 1 },
      callout: {
        title: "Treat chatbots like a semi-public space",
        tone: "info",
        text: "Avoid typing passwords, ID numbers, addresses, health details, or other people's private information into general chatbots. Check whether your conversations are used for training and turn that off if you prefer. Use temporary or no-history modes where available, and delete conversations you no longer need.",
      },
    },
    "ending-controlled": {
      id: "ending-controlled",
      kind: "ending",
      title: "Useful, with boundaries",
      timeLabel: "One year later",
      body: [
        "You still use the chatbot most days, but with training switched off and without names, addresses or other people's private details. When you need help with something sensitive, you describe it in general terms.",
        "You also show two friends how to change the same settings. One of them hadn't realised her conversations were used for training at all.",
      ],
      outcome: {
        immediate: ["Less personal data stored and used for training."],
        longTerm: ["Privacy habits that carry over to new tools.", "Friends become more aware too."],
        unintended: ["You notice how much effort privacy takes when defaults point the other way."],
      },
      reactions: [
        { stakeholderId: "friends", stance: "supportive", reaction: "Change their settings after seeing yours." },
        { stakeholderId: "regulators", stance: "mixed", reaction: "Argue that privacy shouldn't depend on users finding settings." },
      ],
      metrics: { privacy: 2, convenience: 1, awareness: 2 },
      sourceIds: ["carlini-extract"],
      callout: {
        title: "Practical privacy checklist",
        tone: "info",
        text: "Review privacy and AI-training settings on the apps you use, especially after policy updates. Make accounts private if you don't need them public. Think before posting photos of other people. In chatbots, turn off training on your conversations if you prefer, and leave out identifying or sensitive details.",
      },
    },

    /* ----------------------------- LEAVE ----------------------------- */
    left: {
      id: "left",
      kind: "outcome",
      title: "Account deleted",
      timeLabel: "One month later",
      body: [
        "You download your photos and delete your account. It feels like closing a door on six years of your life.",
        "A friend later shows you that your old public photos still appear in an image data set compiled from the web years ago. Deleting the account didn't reach that copy.",
      ],
      outcome: {
        immediate: ["No new data collected through Loop.", "Loss of your community and shared history."],
        unintended: ["Data scraped before you left remains in other people's data sets."],
      },
      reactions: [
        { stakeholderId: "platform", stance: "opposed", reaction: "Sends three emails asking you to come back." },
        { stakeholderId: "friends", stance: "mixed", reaction: "Respect your decision; miss your posts." },
      ],
      metrics: { privacy: 1, convenience: -2, awareness: 1 },
      sourceIds: ["hrw-laion-children"],
      next: "ending-left",
    },
    "ending-left": {
      id: "ending-left",
      kind: "ending",
      title: "Off the platform, not out of the data",
      timeLabel: "One year later",
      body: [
        "You've found other ways to keep in touch, but some friendships have faded. You submit a removal request to the data set that still holds your old photos.",
        "Leaving was a real choice with real effects. But it showed you that individual action has limits when data has already been copied, and that rules for the whole system matter too.",
      ],
      outcome: {
        immediate: ["Strong control over future data from this platform."],
        longTerm: ["Social cost of leaving.", "You become interested in how privacy law applies to AI."],
        unintended: ["Leaving one service doesn't remove data already spread across others."],
      },
      reactions: [{ stakeholderId: "regulators", stance: "mixed", reaction: "Say individual exits are no substitute for clear rules on training data." }],
      metrics: { privacy: 1, convenience: -2, awareness: 2 },
      sourceIds: ["gdpr", "eu-ai-act"],
      callout: {
        title: "Deleting is not the only option",
        tone: "info",
        text: "Before deleting an account, check whether privacy settings, a training opt-out, or a data-protection request would meet your goals. Deleting stops future collection through that account, but copies made earlier may remain elsewhere. Removal requests to data set maintainers and your national data protection authority can help with those.",
      },
    },
  },
  reflection: [
    "Is posting something publicly the same as agreeing for it to train an AI model? Explain your reasoning.",
    "Why do opt-outs work better for the future than for the past?",
    "When you post a photo of other people, whose privacy decision is it?",
  ],
  discussion: [
    "Should AI training on personal data be opt-in rather than opt-out? What would change for companies and users?",
    "Is it fair to expect individuals to manage dozens of privacy settings, or should the law set stronger defaults?",
    "Research shows models can sometimes memorise training data. How much risk of reproduction is acceptable, and who should decide?",
  ],
  sources: [gdpr, carliniDiffusion, hrwLaion, ...pick("carliniExtract", "euAiAct")],
  related: { scenarios: ["cloned-voice", "chatbot-doctor", "ai-hiring-system"] },
};
