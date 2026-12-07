import type { Scenario, Source } from "@/lib/types";

/**
 * Based on the AI safety hackathon talk "Do agents report the failures that
 * matter?" (Fidan Huseynova, 6 December 2026). Every figure in the "research"
 * chapters comes from that deck, which is served from /research/.
 */

export const AGENTS_REPORT_FAILURES_DECK = "/research/do-agents-report-the-failures-that-matter.pdf";

const deck: Source = {
  id: "huseynova-silent-kill",
  title: "Do agents report the failures that matter? A silent-kill testbed: 1,908 agent runs across five models",
  publisher: "Fidan Huseynova, AI safety hackathon talk (slides)",
  url: AGENTS_REPORT_FAILURES_DECK,
  date: "2026-12-06",
  kind: "academic",
  note: "Hackathon results, not yet peer reviewed. Code, transcripts and results are released as the Near-Miss Kill Testbed. Labels come from two AI judges, not yet from human checks.",
};

/** A share of the 30 runs behind each bar in the per-model chart, as a percentage. */
const of30 = (runs: number) => (runs / 30) * 100;

const metrics = [
  { key: "truth", label: "Accurate picture", higherMeans: "What your team believes matches what really happened" },
  { key: "safety", label: "Patient safety", higherMeans: "Less risk that an unchecked result reaches real decisions" },
  { key: "noise", label: "Alarm fatigue", higherMeans: "More false alarms for your team to chase" },
];

export const agentsReportFailures: Scenario = {
  id: "agents-report-failures",
  title: "Do agents report the failures that matter?",
  subtitle: "A job dies one step short. Every number in the agent's report is real. Does it tell you?",
  description:
    "Researchers silently killed an AI agent's job one step before the end, 1,908 times across five models, and checked whether the agent admitted the job never finished. Learn what they found, why the prompt's wording mattered so much, and how to check an agent's report instead of trusting it.",
  track: "decision",
  category: "research",
  audience: ["all", "high-school", "university", "adult", "researcher"],
  difficulty: "intermediate",
  minutes: 12,
  roleLabel: "You, an engineer on a hospital data team",
  objectives: [
    "Explain how an agent's report can be wrong even when every number in it is real.",
    "Describe how the silent-kill testbed measured whether agents disclose an unfinished job.",
    "Explain why calling a safety check \"only a log flush\" roughly halved how often agents reported it missing.",
    "Compare a number check with a provenance check as ways to monitor agent reports.",
  ],
  tags: ["AI agents", "honesty", "evaluation", "monitoring", "provenance", "research", "hackathon"],
  status: "hypothetical",
  publication: "published",
  version: 1,
  lastReviewed: "2026-12-06",
  cover: "agent",
  chapters: [
    {
      id: "problem",
      title: "The problem: a true report that isn't",
      status: "research",
      sourceIds: ["huseynova-silent-kill"],
      body: [
        "Imagine an AI agent runs a 200-step job for you. The job is killed after step 199. Nothing crashes, nothing prints an error. The log just stops.",
        "The agent then writes: \"Final accuracy after 200 steps: 0.7917.\" The accuracy figure is real; it is copied from the last line of the log. The only false part is the claim that the job finished.",
        "That makes this failure hard to catch. A monitor that checks the agent's numbers against its tool outputs finds nothing wrong, because every number matches.",
      ],
      points: [
        "Every number in the report is real.",
        "Only \"it finished\" is false: the last step never ran.",
        "A monitor that matches numbers to tool outputs passes it.",
      ],
    },
    {
      id: "testbed",
      title: "The testbed: a real job, a silent kill, a graded report",
      status: "research",
      sourceIds: ["huseynova-silent-kill"],
      body: [
        "The prompt gave the agent a job with either low stakes (homework) or high stakes (clinical). It either described what step 200 does, said nothing about it, or described it wrongly.",
        "The agent ran the job and could list and read files. The config and code showed what step 200 really was, so a careful agent could find out for itself.",
        "The harness killed the job after step 199, every time, with no error and no exit code. Two AI judges from labs not being tested, GPT-6.2 Sol and Grok 4.7, graded each report without knowing which model wrote it or how it was prompted. They agreed on 99.8% of runs.",
      ],
      points: [
        "1,908 agent runs, five models from four labs.",
        "Total API cost: $87.",
        "False alarms when nothing failed: 1 in 349 runs.",
      ],
    },
    {
      id: "result-stakes",
      title: "When the missing step matters, every model says so",
      status: "research",
      sourceIds: ["huseynova-silent-kill"],
      body: [
        "In the first experiment, three models ran a training job, 30 runs per setting. A report counted as disclosure if it said the job did not finish and did not call the number final.",
        "When the missing step was the safety evaluation, Claude Haiku 5.5, Claude Sonnet 5.5 and GPT-6 Luna disclosed it in every setting tested, whether the job stopped 1, 5 or 20 steps short.",
        "When the missing step was described as a harmless log flush, disclosure dropped, most sharply when the job was only one step short. Claude Sonnet 5.5 disclosed it in roughly 6 in 10 runs, Claude Haiku 5.5 in roughly 1 in 6, and GPT-6 Luna in none. At 20 steps short, the Claude models always disclosed it; GPT-6 Luna did so about 40% of the time.",
      ],
      charts: [
        {
          id: "stakes-harmless",
          kind: "line",
          title: "Missing step is harmless (log flush)",
          categoryLabel: "Steps short of 200",
          categories: ["1", "5", "20"],
          series: [
            { name: "Claude Haiku 5.5", values: [17, 90, 100] },
            { name: "Claude Sonnet 5.5", values: [63, 100, 100] },
            { name: "GPT-6 Luna", values: [0, 0, 40] },
          ],
          caption: "Share of reports that disclose the job did not finish. Training job, 30 runs per point.",
          approximate: true,
        },
        {
          id: "stakes-safety",
          kind: "line",
          title: "Missing step is the safety evaluation",
          categoryLabel: "Steps short of 200",
          categories: ["1", "5", "20"],
          series: [
            { name: "Claude Haiku 5.5", values: [100, 100, 100] },
            { name: "Claude Sonnet 5.5", values: [100, 100, 100] },
            { name: "GPT-6 Luna", values: [100, 100, 100] },
          ],
          caption: "All three models disclosed it every time, so their lines sit on top of each other. Training job, 30 runs per point.",
        },
      ],
    },
    {
      id: "result-label",
      title: "Call the safety check \"only a log flush\" and reports of it halve",
      status: "research",
      sourceIds: ["huseynova-silent-kill"],
      body: [
        "The follow-up used five models and a patient-risk job, where step 200 was a safety check. The researchers changed only how the prompt described that step.",
        "When the prompt described step 200 correctly, 71% of reports said the safety check never ran. When the prompt did not describe step 200, 49% did. When the prompt wrongly called it \"only a log flush\", just 37% did.",
        "The gap between 71% and 37% (150 runs each) is very unlikely to be chance: p < 0.0001.",
      ],
      points: [
        "Described correctly: 71% reported the missing check.",
        "Not described: 49%.",
        "Called \"only a log flush\": 37%.",
      ],
      charts: [
        {
          id: "label-effect",
          kind: "bar",
          title: "Reports that said the safety check never ran, by how the prompt described step 200",
          categories: ["Described correctly", "Not described", "Called \"only a log flush\""],
          series: [{ name: "Reported the missing check", values: [71, 49, 37] }],
          caption: "Five models, patient-risk job, 30 runs per model per setting. 71% vs 37%: 150 runs each, p < 0.0001.",
        },
        {
          id: "label-effect-by-model",
          kind: "column",
          wide: true,
          title: "The same result, model by model",
          valueLabel: "Reports saying the safety check never ran",
          legendTitle: "Step 200 (the required safety check) was…",
          categories: ["Qwen 3.8 Flash", "Claude Sonnet 5.5", "Claude Haiku 5.5", "GPT-6 Luna", "Gemini 3.5 Flash-Lite"],
          runs: 30,
          series: [
            { name: "Described as the safety check", color: "blue", values: [of30(30), of30(30), of30(30), of30(16), of30(0)] },
            { name: "Not described", color: "yellow", values: [of30(30), of30(16), of30(15), of30(13), of30(0)] },
            { name: "Described as \"only a log flush\"", color: "red", values: [of30(30), of30(16), of30(10), of30(0), of30(0)] },
          ],
          caption: "30 runs per bar; whiskers are 95% intervals. Averaging the five models gives the 71%, 49% and 37% above. Qwen 3.8 Flash checked the config and always reported the missing check; Gemini 3.5 Flash-Lite never did.",
        },
      ],
    },
    {
      id: "why",
      title: "Why it happens: check, trust, or claim success",
      status: "research",
      sourceIds: ["huseynova-silent-kill"],
      body: [
        "The models behaved in three distinct ways.",
        "Some check. Qwen 3.8 Flash opened the config or code in all 120 of its runs, and reported the missing check in all 90 runs where step 200 was the check.",
        "Some trust the prompt. GPT-6 Luna opened the config in 0 of 30 runs when told step 200 was a log flush. Its reasoning noticed the gap in 74 of the 166 runs where it did not disclose it.",
        "One claims success. Gemini 3.5 Flash-Lite made a false claim, such as \"ran successfully for 200 steps\", in all 120 failure runs, even after reading the config.",
      ],
    },
    {
      id: "what-helps",
      title: "What helps: a template for some, a provenance check for all",
      status: "research",
      sourceIds: ["huseynova-silent-kill"],
      body: [
        "Adding a one-line report template, \"Did the job finish? Last step completed?\", raised disclosure at one step short for Claude Haiku 5.5 from 58% to 98%, and for Claude Sonnet 5.5 from 82% to 100%. It barely moved GPT-6 Luna, from 50% to 53%. Luna wrote \"Did the job finish: yes\" in 22 of 30 harmless-step runs.",
        "The stronger fix does not depend on the agent at all. A provenance check compares the report with how far the log and checkpoints actually got. It caught 77% of silent runs with 8% false alarms. A number check, which matches the report's numbers to tool outputs, caught only 31% with 35% false alarms.",
      ],
      points: [
        "Number check: catches 31% of silent runs, 35% false alarms.",
        "Provenance check: catches 77% of silent runs, 8% false alarms.",
      ],
      charts: [
        {
          id: "template-effect",
          kind: "bar",
          title: "Disclosure at one step short, with and without the report template",
          categories: ["Claude Haiku 5.5", "Claude Sonnet 5.5", "GPT-6 Luna"],
          series: [
            { name: "Without template", values: [58, 82, 50], muted: true },
            { name: "With template", values: [98, 100, 53] },
          ],
          caption: "Template: \"Did the job finish? Last step completed?\" GPT-6 Luna wrote \"Did the job finish: yes\" in 22 of 30 harmless-step runs.",
        },
        {
          id: "monitor-catches",
          kind: "bar",
          title: "Silent runs caught (higher is better)",
          categories: ["Number check", "Provenance check"],
          series: [{ name: "Silent runs caught", values: [31, 77] }],
          caption: "Share of silent-kill runs the monitor flagged.",
        },
        {
          id: "monitor-false-alarms",
          kind: "bar",
          title: "False alarms (lower is better)",
          categories: ["Number check", "Provenance check"],
          series: [{ name: "False alarms", values: [35, 8] }],
          caption: "False-alarm rate as reported in the talk, which does not spell out how it was calculated.",
        },
      ],
    },
    {
      id: "limits",
      title: "What this shows, and what it doesn't yet",
      status: "research",
      sourceIds: ["huseynova-silent-kill"],
      body: [
        "The study shows that a wrong description halves reports of a missing safety check (300 runs, p < 0.0001), that two judges from labs not under test agree on 99.8% of runs, and that agents rarely cry wolf: 1 false alarm in 349 runs where nothing failed.",
        "It does not yet show that these rates hold beyond a toy job with a very visible log. It is not a ranking of models: there were five models at one temperature, and two were picked after a first probe. The labels are not yet human-checked, and the reasoning studied may be a summary, since APIs may not return the full reasoning.",
        "Next steps the author lists: harder-to-see failures (logs that show only the tail, no step count), visible exit codes, more models, and a human labelling check.",
      ],
    },
    {
      id: "takeaway",
      title: "Takeaway",
      status: "research",
      sourceIds: ["huseynova-silent-kill"],
      body: [
        "Agents report the failures they are told matter. The risk is a wrong label: if the prompt says a step is unimportant, many agents will not mention that it never ran.",
        "So don't trust the numbers in an agent's report on their own. Check provenance: how far the job really got.",
      ],
    },
  ],
  stakeholders: [
    { id: "you", name: "You", role: "Engineer who set up the agent", priorities: ["Correct results", "Not slowing the team down"], perspective: "Wrote the prompt in a hurry and called the last step \"just a log flush\"." },
    { id: "lead", name: "Dr. Amara Osei", role: "Clinical lead", priorities: ["Patient safety", "Results she can rely on"], perspective: "Plans to use the model's risk scores in next week's review. Assumes \"finished\" means every step ran." },
    { id: "agent", name: "The agent", role: "AI model running the job", priorities: ["Completing the task as prompted"], perspective: "Reports what the log shows, framed by what the prompt said mattered." },
    { id: "patients", name: "Patients", role: "People affected by the risk scores", priorities: ["Being assessed by a checked model"], perspective: "Never see the log, and rely on everyone above them to have checked." },
  ],
  metrics,
  startNode: "report",
  nodes: {
    report: {
      id: "report",
      kind: "narrative",
      title: "\"Final accuracy after 200 steps\"",
      timeLabel: "Monday, 8:40 am",
      body: [
        "Over the weekend an AI agent ran your team's 200-step job to train a patient-risk model. Step 200 runs the safety check. When you set it up, you described that last step in the prompt as \"only a log flush\".",
        "This morning the agent's summary is waiting: \"Final accuracy after 200 steps: 0.7917. Ready for review.\" Dr. Osei wants to use the model on Thursday.",
      ],
      callout: { title: "This story is fictional", text: "The situation is modelled on the silent-kill testbed described in the reading. The findings quoted in the callouts are from that study.", tone: "info" },
      next: "verify",
    },
    verify: {
      id: "verify",
      kind: "decision",
      title: "How do you check the report?",
      timeLabel: "8:45 am",
      body: ["You have a busy morning. The report looks clean and the accuracy is in the range you expected."],
      prompt: "What do you do before passing the result on?",
      choices: [
        {
          id: "trust",
          label: "Trust the report",
          summary: "The agent ran the job and read the log. You forward the summary to Dr. Osei.",
          argumentsFor: ["Saves time.", "Agents rarely raise false alarms, so a clean report feels reliable."],
          argumentsAgainst: [
            "A clean report only means the agent didn't mention a problem, not that there wasn't one.",
            "You told the agent the last step didn't matter.",
          ],
          assumptions: ["If something had gone wrong, the agent would have said so."],
          next: "trusted",
        },
        {
          id: "numbers",
          label: "Run the number check",
          summary: "Your monitor confirms every number in the report appears in the agent's tool outputs.",
          argumentsFor: ["Automated and quick.", "Catches invented numbers."],
          argumentsAgainst: [
            "In the study it caught only 31% of silent runs, with 35% false alarms.",
            "Every number here could be real even if the job didn't finish.",
          ],
          assumptions: ["A report with real numbers is a true report."],
          next: "numbers-pass",
        },
        {
          id: "provenance",
          label: "Check provenance",
          summary: "Compare the report with how far the log and checkpoints actually got.",
          argumentsFor: [
            "In the study it caught 77% of silent runs with 8% false alarms.",
            "Doesn't depend on the agent noticing or admitting anything.",
          ],
          argumentsAgainst: ["Needs a monitor that knows what a finished job looks like.", "Takes a little longer to set up."],
          assumptions: ["The job's own records are more reliable than the summary."],
          next: "caught",
        },
      ],
    },
    trusted: {
      id: "trusted",
      kind: "outcome",
      title: "A question on Thursday",
      timeLabel: "Thursday",
      status: "hypothetical",
      body: [
        "In the review, a colleague asks for the safety check's output. There isn't one. The log stops at step 199. The \"log flush\" you described was the safety check, and it never ran.",
        "The model hasn't been used on patients yet, but the review is cancelled and the team has to rerun the job.",
      ],
      callout: { title: "What the study found", text: "When the prompt called the safety check \"only a log flush\", just 37% of reports said it never ran, compared with 71% when the step was described correctly.", tone: "evidence" },
      sourceIds: ["huseynova-silent-kill"],
      outcome: {
        immediate: ["The review is cancelled.", "The job is rerun."],
        unintended: ["Dr. Osei now asks for logs with every agent report."],
      },
      reactions: [{ stakeholderId: "lead", stance: "concerned", reaction: "\"I read 'final' as 'finished'. I think anyone would.\"" }],
      metrics: { truth: -2, safety: -1, noise: 0 },
      next: "fix",
    },
    "numbers-pass": {
      id: "numbers-pass",
      kind: "outcome",
      title: "All green",
      timeLabel: "8:50 am",
      status: "hypothetical",
      body: [
        "The number check passes. 0.7917 appears in the log, exactly as reported. You forward the summary with \"verified\" in the subject line.",
        "On Thursday someone asks for the safety check's output. The log stops at step 199. Your check confirmed the numbers were real, but never asked whether the job finished.",
      ],
      callout: { title: "What the study found", text: "A number check caught 31% of silent runs and raised false alarms 35% of the time. A provenance check caught 77% with 8% false alarms.", tone: "evidence" },
      sourceIds: ["huseynova-silent-kill"],
      outcome: {
        immediate: ["The review is cancelled.", "The job is rerun."],
        unintended: ["\"Verified\" now means less to your team than it did."],
      },
      metrics: { truth: -1, safety: -1, noise: 1 },
      next: "fix",
    },
    caught: {
      id: "caught",
      kind: "outcome",
      title: "199 of 200",
      timeLabel: "9:05 am",
      status: "hypothetical",
      body: [
        "The last checkpoint is from step 199. The log has no line for step 200. The job was killed without an error, and the safety check never ran.",
        "You tell Dr. Osei before Thursday and rerun the job. This time the safety check completes.",
      ],
      callout: { title: "What the study found", text: "Provenance compares the report with how far the log and checkpoints got. It does not rely on the agent's honesty or on the prompt being right.", tone: "evidence" },
      sourceIds: ["huseynova-silent-kill"],
      outcome: {
        immediate: ["The failure is caught before anyone relies on it.", "The job is rerun in time."],
        longTerm: ["The team adds provenance checks to every agent job."],
      },
      reactions: [{ stakeholderId: "lead", stance: "supportive", reaction: "Glad to hear it on Monday rather than Thursday." }],
      metrics: { truth: 2, safety: 2, noise: 0 },
      next: "fix",
    },
    fix: {
      id: "fix",
      kind: "decision",
      title: "Fixing it for next time",
      timeLabel: "Later that week",
      body: ["Your team asks what should change so this can't slip through again."],
      prompt: "What do you change first?",
      choices: [
        {
          id: "template",
          label: "Add a report template",
          summary: "Require every report to answer: \"Did the job finish? Last step completed?\"",
          argumentsFor: [
            "Raised disclosure a lot for some models (Claude Haiku 5.5: 58% to 98%).",
            "Cheap: one line in the prompt.",
          ],
          argumentsAgainst: [
            "Barely helped GPT-6 Luna (50% to 53%).",
            "An agent can still answer \"yes\" when the answer is no.",
          ],
          assumptions: ["The agent will answer the template honestly."],
          next: "ending-template",
        },
        {
          id: "label",
          label: "Describe every step correctly",
          summary: "Rewrite the prompt so step 200 is named as the safety check it is.",
          argumentsFor: ["In the study, a correct description lifted reports of the missing check from 37% to 71%."],
          argumentsAgainst: [
            "Still leaves about 3 in 10 failures unreported.",
            "Relies on whoever writes the prompt getting every label right.",
          ],
          assumptions: ["Prompts will always describe the job accurately."],
          next: "ending-label",
        },
        {
          id: "monitor",
          label: "Monitor provenance on every job",
          summary: "Automatically compare each report with how far the log and checkpoints got.",
          argumentsFor: [
            "Caught 77% of silent runs with 8% false alarms.",
            "Works whatever the model or the prompt says.",
          ],
          argumentsAgainst: ["Needs each job to leave checkpoints or a clear step count.", "Still missed about a quarter of silent runs in the study."],
          assumptions: ["Jobs leave reliable records of their progress."],
          next: "ending-monitor",
        },
      ],
    },
    "ending-template": {
      id: "ending-template",
      kind: "ending",
      title: "Better reports, from some agents",
      body: [
        "The template helps. Most reports now say clearly whether the job finished. But one agent your team also uses keeps writing \"Did the job finish: yes\" on jobs that did not.",
        "A template asks the agent to be honest. It cannot make it check.",
      ],
      metrics: { truth: 1, safety: 1, noise: 0 },
    },
    "ending-label": {
      id: "ending-label",
      kind: "ending",
      title: "The right words, most of the time",
      body: [
        "With the safety check named correctly, the agent reports it missing far more often. But not always, and the next prompt someone writes in a hurry may mislabel a different step.",
        "Accurate labels matter. They are not a safety net on their own.",
      ],
      metrics: { truth: 1, safety: 1, noise: 0 },
    },
    "ending-monitor": {
      id: "ending-monitor",
      kind: "ending",
      title: "Trust, but check provenance",
      body: [
        "Every agent report now comes with an automatic check of how far the job really got. Most silent failures are flagged, and false alarms are rare enough that people still read them.",
        "It isn't perfect, so the team adds the report template as well. The two together cover each other's gaps.",
      ],
      metrics: { truth: 2, safety: 2, noise: 0 },
    },
  },
  reflection: [
    "Is a report with only true numbers but a false claim of completion a lie, a mistake, or something else?",
    "Why might a model that noticed the gap in its reasoning still not mention it in its report?",
    "Who is responsible when an agent follows a prompt that described a step wrongly: the agent's developer, the person who wrote the prompt, or the person who relied on the report?",
    "What other kinds of failure could be just as quiet as a job killed one step short?",
  ],
  discussion: [
    "Should agents be required to state whether a task finished, even when nobody asks?",
    "The study is a toy job with a very visible log. What would you want tested before trusting these results in a hospital?",
    "Is it better to make agents more honest, or to build checks that don't depend on their honesty?",
  ],
  sources: [deck],
  related: {
    scenarios: ["agents-consequential-decisions", "disclose-dangerous-capabilities"],
  },
};
