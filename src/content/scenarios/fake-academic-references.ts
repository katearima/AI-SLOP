import type { Scenario, Source } from "@/lib/types";
import { pick } from "../sources";

const mataDocket: Source = {
  id: "mata-v-avianca-docket",
  title: "Mata v. Avianca, Inc., No. 1:22-cv-01461 (S.D.N.Y.) — Opinion and Order on Sanctions (ECF No. 54)",
  publisher: "U.S. District Court for the Southern District of New York, via CourtListener RECAP archive",
  url: "https://storage.courtlistener.com/recap/gov.uscourts.nysd.575368/gov.uscourts.nysd.575368.54.0.pdf",
  date: "2023-06-22",
  kind: "court",
  note: "Judge P. Kevin Castel imposed a $5,000 penalty and ordered letters to the client and to each judge falsely identified as the author of a fake opinion. Docket: https://www.courtlistener.com/docket/63107798/mata-v-avianca-inc/",
};

const metrics = [
  { key: "integrity", label: "Academic integrity", higherMeans: "Your work honestly represents what you did and what sources say" },
  { key: "learning", label: "Learning", higherMeans: "You understand the topic and the research better" },
  { key: "trust", label: "Teacher trust", higherMeans: "Your teacher is more confident in your work" },
];

export const fakeAcademicReferences: Scenario = {
  id: "fake-academic-references",
  title: "The fake academic references",
  subtitle: "Your AI-assisted essay looks polished. Some of its sources don't exist.",
  description:
    "You used an AI assistant to help with an essay, including its reference list. The citations look perfect. Decide how much to check before you submit, and see why fabricated references have led to failing grades and even court sanctions for lawyers.",
  track: "life",
  category: "education",
  audience: ["all", "high-school", "university", "educator"],
  difficulty: "introductory",
  minutes: 12,
  roleLabel: "You, a final-year high-school student",
  objectives: [
    "Explain why language models can produce realistic-looking citations to sources that do not exist.",
    "Describe what happened in Mata v. Avianca and why fabricated citations are taken seriously.",
    "Use practical steps to verify a reference: that it exists, and that it says what you claim.",
    "Reason about honest disclosure of AI use under a school or university policy.",
  ],
  tags: ["hallucination", "citations", "academic integrity", "research skills", "law"],
  status: "hypothetical",
  publication: "published",
  version: 1,
  lastReviewed: "2026-12-06",
  cover: "education",
  chapters: [
    {
      id: "intro",
      title: "The night before the deadline",
      body: [
        "Your 2,000-word research essay is due at 9 am. Your school allows AI tools for brainstorming and editing, as long as you say how you used them and your sources are real.",
        "You used an AI assistant to help structure the essay. At the end you asked it to \"add academic references\". It produced eight neat citations, each with authors, a year, a journal, page numbers and a link.",
        "This story is fictional. The problem it describes is well documented.",
      ],
    },
    {
      id: "why-it-happens",
      title: "Why AI invents references",
      status: "research",
      sourceIds: ["walters-citations"],
      body: [
        "Language models generate text by predicting what words are likely to come next. A reference list has a very predictable shape, so a model can produce something that looks exactly like a citation even when no such paper exists.",
        "In a 2023 study, researchers asked ChatGPT to write short literature reviews on 42 topics and checked all 636 references. 55% of the GPT-3.5 references and 18% of the GPT-4 references were fabricated. Many of the real ones contained substantive errors.",
        "Newer tools that search the web can reduce this problem but do not eliminate it. A real link can still be attached to a claim the source never makes.",
      ],
      points: [
        "A citation can look perfect and still be invented.",
        "A real paper can be cited for something it doesn't say.",
        "Checking means confirming both: the source exists, and it supports your point.",
      ],
    },
    {
      id: "lawyers",
      title: "When lawyers did the same thing",
      status: "documented",
      sourceIds: ["mata-v-avianca-docket", "hallucination-cases"],
      body: [
        "In Mata v. Avianca, a personal-injury case in a U.S. federal court in New York, lawyers filed a brief that cited court decisions that did not exist. A lawyer had used ChatGPT for legal research and did not verify the results.",
        "On 22 June 2023, Judge P. Kevin Castel sanctioned the lawyers and their firm. He imposed a $5,000 penalty and ordered them to send letters to their client and to each real judge who had been falsely named as the author of a fake opinion.",
        "Since then, courts around the world have dealt with a growing number of filings containing AI-fabricated citations. Researchers maintain public databases tracking these decisions.",
      ],
    },
  ],
  stakeholders: [
    { id: "you", name: "You", role: "Student", priorities: ["Getting a good grade", "Finishing on time", "Not getting in trouble"], perspective: "Tired, and the references look completely professional." },
    { id: "teacher", name: "Ms. Okafor", role: "Your teacher", priorities: ["Honest work", "Students learning to research"], perspective: "Checks a sample of references in every essay. Would rather see fewer real sources than many fake ones." },
    { id: "panel", name: "Academic integrity panel", role: "School committee", priorities: ["Fair, consistent decisions", "Deterring misconduct"], perspective: "Treats fabricated sources seriously, but considers honesty and intent." },
    { id: "researchers", name: "Real researchers", role: "Authors whose names appear", priorities: ["Being cited accurately"], perspective: "Do not want their names attached to papers they never wrote or claims they never made." },
    { id: "classmates", name: "Your classmates", role: "Peers", priorities: ["Fair grading"], perspective: "Some spent hours finding real sources." },
  ],
  metrics,
  startNode: "deadline",
  nodes: {
    deadline: {
      id: "deadline",
      kind: "narrative",
      title: "Eight perfect references",
      timeLabel: "10:15 pm",
      body: [
        "The essay reads well. The reference list looks like the ones in real journal articles: author surnames, initials, years, volume numbers, page ranges.",
        "You click the first link. It goes to a journal's homepage, not to a specific article. That's probably fine, you think. Journals reorganise their websites all the time.",
      ],
      next: "first-check",
    },
    "first-check": {
      id: "first-check",
      kind: "decision",
      title: "How much do you check?",
      timeLabel: "10:20 pm",
      body: [
        "Checking all eight references properly could take an hour or more. You are exhausted.",
      ],
      prompt: "What do you do?",
      choices: [
        {
          id: "submit",
          label: "Submit as it is",
          summary: "The references look professional. You submit the essay and go to bed.",
          argumentsFor: ["You meet the deadline and get some sleep.", "Most of the essay is your own thinking."],
          argumentsAgainst: [
            "Research shows AI tools often fabricate citations.",
            "Your name is on every reference you submit.",
            "Your school's policy says sources must be real.",
          ],
          assumptions: ["A professional-looking citation is probably real.", "Nobody will check."],
          next: "submitted",
        },
        {
          id: "spot-check",
          label: "Spot-check a few",
          summary: "Search for two or three of the references in the library database and a scholarly search engine.",
          argumentsFor: ["Faster than checking everything.", "Gives you a sense of whether the list is trustworthy."],
          argumentsAgainst: [
            "A few real references don't prove the others are real.",
            "Finding that a paper exists doesn't confirm it says what your essay claims.",
          ],
          assumptions: ["If the first few are real, the rest probably are."],
          next: "spot",
        },
        {
          id: "check-all",
          label: "Verify every reference",
          summary: "Look up each one, confirm it exists, and read enough of it to confirm it supports your point.",
          argumentsFor: [
            "The only way to be sure your references are honest.",
            "You'll understand your own essay better.",
          ],
          argumentsAgainst: ["Takes a long time the night before a deadline.", "You may have to rewrite parts of the essay."],
          assumptions: ["It's worth losing sleep to submit honest work."],
          next: "audit",
        },
      ],
    },

    /* ----------------------------- SUBMIT ----------------------------- */
    submitted: {
      id: "submitted",
      kind: "outcome",
      title: "An email from Ms. Okafor",
      timeLabel: "One week later",
      body: [
        "Ms. Okafor asks to see you after class. She tried to look up four of your references. Three don't exist anywhere: not in the journals listed, not in any database. The DOIs lead nowhere.",
        "She is calm but serious. Under school policy, fabricated sources are an academic integrity issue, whether or not you meant to deceive.",
      ],
      outcome: {
        immediate: ["Your essay is flagged.", "A meeting is scheduled."],
        unintended: ["Your genuine work in the essay is now under suspicion too."],
      },
      reactions: [{ stakeholderId: "teacher", stance: "concerned", reaction: "Wants to understand what happened before deciding anything." }],
      metrics: { integrity: -1, learning: -1, trust: -1 },
      next: "meeting",
    },
    meeting: {
      id: "meeting",
      kind: "decision",
      title: "The meeting",
      timeLabel: "The next day",
      body: [
        "Ms. Okafor asks you directly: \"Where did these references come from?\"",
      ],
      prompt: "What do you say?",
      choices: [
        {
          id: "deflect",
          label: "Say you found them online",
          summary: "Admitting you used AI for the references feels worse. You say you found them on websites you can't remember.",
          argumentsFor: ["Avoids admitting how much you relied on the AI tool."],
          argumentsAgainst: [
            "It isn't true, and the references can't be found online.",
            "Being dishonest about the process usually makes integrity cases more serious.",
          ],
          assumptions: ["The panel will accept a vague explanation."],
          next: "ending-misconduct",
        },
        {
          id: "own-it",
          label: "Explain honestly what happened",
          summary: "Tell her you asked an AI tool to add references and didn't check them, and that you understand why that's a problem.",
          argumentsFor: [
            "Honesty is usually treated as a mitigating factor.",
            "Lets your teacher help you fix your research process.",
          ],
          argumentsAgainst: ["You will still face consequences.", "It feels embarrassing."],
          assumptions: ["The school distinguishes carelessness from deliberate deception."],
          next: "ending-learned",
        },
      ],
    },
    "ending-misconduct": {
      id: "ending-misconduct",
      kind: "ending",
      title: "A formal integrity case",
      timeLabel: "One month later",
      body: [
        "The integrity panel asks you to show where you found the sources. You can't. Your browser history shows the AI conversation that generated them.",
        "The panel records a misconduct finding. You receive a zero for the essay and a note on your school record. The panel's report says the dishonesty in the meeting weighed more heavily than the original mistake.",
      ],
      outcome: {
        immediate: ["A failing grade and a formal finding."],
        longTerm: ["The record may need to be disclosed on some applications.", "Teachers check your work more closely."],
        unintended: ["A careless shortcut became a question about your honesty."],
      },
      reactions: [
        { stakeholderId: "panel", stance: "opposed", reaction: "Treats the false explanation as the more serious problem." },
        { stakeholderId: "teacher", stance: "concerned", reaction: "Disappointed; she would have preferred to work with you on it." },
      ],
      metrics: { integrity: -2, learning: -1, trust: -2 },
      sourceIds: ["mata-v-avianca-docket"],
      callout: {
        title: "Why the cover-up matters",
        tone: "evidence",
        text: "In Mata v. Avianca, the judge's sanctions opinion criticised not only the fake citations but how the lawyers responded once the problem was questioned. In schools, courts and workplaces, being open about a mistake early is usually treated very differently from defending it.",
      },
    },
    "ending-learned": {
      id: "ending-learned",
      kind: "ending",
      title: "A hard lesson, handled honestly",
      timeLabel: "Two weeks later",
      body: [
        "Ms. Okafor reports the issue as the policy requires, but notes that you were honest and that it was a first offence. You lose marks and must rewrite the essay with verified sources.",
        "Rewriting takes a weekend. You find four real studies on your topic. One of them actually contradicts a point you made in the first draft, so your argument changes and improves.",
      ],
      outcome: {
        immediate: ["A grade penalty and a rewrite."],
        longTerm: ["You learn to research properly.", "Your teacher trusts your future work because you were open."],
        unintended: ["You realise the AI's citations had shaped your argument, not just decorated it."],
      },
      reactions: [
        { stakeholderId: "teacher", stance: "supportive", reaction: "Offers a session on finding and checking sources for the whole class." },
        { stakeholderId: "panel", stance: "mixed", reaction: "Applies a lesser penalty because of your honesty." },
      ],
      metrics: { integrity: 0, learning: 1, trust: 0 },
      callout: {
        title: "How to check a reference",
        tone: "info",
        text: "Search the exact title in your library database or a scholarly search engine. Check that the DOI or link leads to that specific paper. Confirm the authors, year and journal match. Then read at least the abstract, and the relevant section, to check it supports what you say. If you used AI, follow your school's disclosure rules.",
      },
    },

    /* ----------------------------- SPOT CHECK ----------------------------- */
    spot: {
      id: "spot",
      kind: "outcome",
      title: "Two real, one missing",
      timeLabel: "10:35 pm",
      body: [
        "The first reference you search exists. So does the second. The third, a study that supports your main argument, doesn't appear anywhere. The journal is real, but no such article was ever published in it.",
        "So the list is a mix of real and invented sources, and they look identical.",
      ],
      outcome: {
        immediate: ["At least one fabricated reference found.", "You can no longer trust the rest without checking."],
        unintended: ["The fake reference was the one doing the most work in your argument."],
      },
      metrics: { integrity: 0, learning: 1, trust: 0 },
      sourceIds: ["walters-citations"],
      next: "how-far",
    },
    "how-far": {
      id: "how-far",
      kind: "decision",
      title: "Now what?",
      timeLabel: "10:40 pm",
      body: [
        "It's late. You have five unchecked references and one paragraph that relies on a study that doesn't exist.",
      ],
      prompt: "How do you fix it?",
      choices: [
        {
          id: "delete-fakes",
          label: "Delete the fake one and submit",
          summary: "Remove the reference you know is fake, soften the paragraph, and submit the rest unchecked.",
          argumentsFor: ["Fixes the problem you know about.", "You still get some sleep."],
          argumentsAgainst: [
            "The five unchecked references could have the same problem.",
            "Real references may still be cited for things they don't say.",
          ],
          assumptions: ["You found the only fake."],
          next: "ending-partial",
        },
        {
          id: "check-rest",
          label: "Check all the rest",
          summary: "Stay up and verify every remaining reference, then fix the essay accordingly.",
          argumentsFor: ["You'll know your work is honest.", "You found one fake; the chance of more is real."],
          argumentsAgainst: ["A late night before the deadline."],
          assumptions: ["Honest work is worth the lost sleep."],
          next: "audit",
        },
      ],
    },
    "ending-partial": {
      id: "ending-partial",
      kind: "ending",
      title: "Half fixed",
      timeLabel: "Two weeks later",
      body: [
        "Ms. Okafor checks your references. One more doesn't exist. Another is a real paper, but it studies a different age group and doesn't support the claim you attached to it.",
        "Because you removed one fake and can show your search history, she believes you weren't trying to deceive. You still lose significant marks and must correct the essay.",
      ],
      outcome: {
        immediate: ["A grade penalty and a correction.", "A conversation about your research process."],
        longTerm: ["You learn that \"mostly checked\" isn't checked."],
        unintended: ["A real researcher's work was misrepresented under your name."],
      },
      reactions: [
        { stakeholderId: "teacher", stance: "mixed", reaction: "Credits your partial check but holds you to the policy." },
        { stakeholderId: "researchers", stance: "concerned", reaction: "Their study was cited for a conclusion it never reached." },
      ],
      metrics: { integrity: -1, learning: 1, trust: -1 },
      sourceIds: ["walters-citations"],
      callout: {
        title: "Two kinds of citation error",
        tone: "info",
        text: "AI tools can invent sources that don't exist, and attach real sources to claims they don't make. Checking that a paper exists is only the first step. Read enough of it to confirm it supports your point.",
      },
    },

    /* ----------------------------- CHECK ALL ----------------------------- */
    audit: {
      id: "audit",
      kind: "outcome",
      title: "The full audit",
      timeLabel: "12:30 am",
      body: [
        "You check every reference. Three of the eight don't exist. Two are real but have the wrong year or authors. One real paper doesn't say what the AI claimed it said.",
        "You delete the fakes, correct the errors, find two genuine studies through the library database, and rewrite two paragraphs. In a note at the end, you explain how you used AI, as your school's policy asks.",
      ],
      outcome: {
        immediate: ["Every reference in your essay now exists and supports your point.", "A late night."],
        unintended: ["Your argument changes because the real evidence is more mixed than the AI's version."],
      },
      reactions: [{ stakeholderId: "you", stance: "mixed", reaction: "Exhausted, but confident in what you submit." }],
      metrics: { integrity: 2, learning: 2, trust: 1 },
      sourceIds: ["walters-citations"],
      next: "ending-verified",
    },
    "ending-verified": {
      id: "ending-verified",
      kind: "ending",
      title: "Real sources, real argument",
      timeLabel: "Two weeks later",
      body: [
        "Your essay gets a solid grade. Ms. Okafor's comments praise your use of sources and your honest note on AI use. She adds: \"Your conclusion is more careful than most. Good.\"",
        "Later, she asks if she can share your note, anonymously, as an example of how to disclose AI use well.",
      ],
      outcome: {
        immediate: ["A good grade earned honestly."],
        longTerm: ["You have a research habit that will matter at university and work.", "Your teacher trusts your future work."],
        unintended: ["You notice how often classmates submit AI references without checking."],
      },
      reactions: [
        { stakeholderId: "teacher", stance: "supportive", reaction: "Uses your process as a model for the class." },
        { stakeholderId: "classmates", stance: "mixed", reaction: "Some ask how you checked; others think it's too much effort." },
      ],
      metrics: { integrity: 2, learning: 2, trust: 2 },
      callout: {
        title: "A quick verification routine",
        tone: "info",
        text: "For every reference: (1) search the exact title in a library database or scholarly search engine; (2) confirm the link or DOI opens that paper; (3) check authors, year and journal; (4) read enough to confirm it supports your claim. Better still, find sources yourself first and use AI to help you understand them, not to produce them.",
      },
    },
  },
  reflection: [
    "Why might a fabricated reference be more convincing than a messy but real one?",
    "What is the difference between a mistake and dishonesty, and why did the response to the mistake matter so much in these stories?",
    "Which step in the verification routine do you think people are most likely to skip, and why?",
  ],
  discussion: [
    "Should schools allow AI tools to generate reference lists at all, if students check them? Why or why not?",
    "The lawyers in Mata v. Avianca were fined. Should students face the same standards as professionals? What would be fair?",
    "Who should share responsibility for fabricated citations: the user, the tool's developer, or the institution that allows the tool?",
  ],
  sources: [mataDocket, ...pick("walters", "hallucinationCases")],
  related: { scenarios: ["schools-ban-genai", "chatbot-doctor"] },
};
