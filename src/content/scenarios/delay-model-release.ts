import type { Scenario, Source } from "@/lib/types";
import { pick } from "../sources";

const racingPrecipice: Source = {
  id: "racing-precipice",
  title: "Racing to the precipice: a model of artificial intelligence development",
  publisher: "Armstrong, Bostrom & Shulman, AI & Society",
  url: "https://doi.org/10.1007/s00146-015-0590-y",
  date: "2016-05",
  kind: "academic",
  note: "A game-theoretic model of how competition can lead developers to cut back on safety precautions.",
};

const fliPauseLetter: Source = {
  id: "fli-pause-letter",
  title: "Pause Giant AI Experiments: An Open Letter",
  publisher: "Future of Life Institute",
  url: "https://futureoflife.org/open-letter/pause-giant-ai-experiments/",
  date: "2023-03-22",
  kind: "analysis",
  note: "Called for a pause of at least six months on training systems more powerful than GPT-4. No major developer paused.",
};

const metrics = [
  { key: "safety", label: "Public safety", higherMeans: "Lower chance that the model contributes to serious harm" },
  { key: "knowledge", label: "Risk understanding", higherMeans: "The model's dangerous capabilities are better measured and understood" },
  { key: "benefits", label: "Timely benefits", higherMeans: "Users get useful capabilities sooner" },
  { key: "finances", label: "Company finances", higherMeans: "More revenue and a stronger funding position" },
  { key: "position", label: "Competitive position", higherMeans: "Your company keeps more influence over the frontier" },
  { key: "norms", label: "Industry norms", higherMeans: "Stronger shared expectations about testing before release" },
  { key: "staff", label: "Staff cohesion", higherMeans: "Employees trust leadership and stay" },
];

export const delayModelRelease: Scenario = {
  id: "delay-model-release",
  title: "Hold or Ship?",
  subtitle: "Should an AI company delay releasing its next model?",
  description:
    "You run a fast-growing AI company in second place. Your new model is ready, a rival is weeks from launching, and one safety evaluation came back ambiguous. Decide whether to ship, wait or release in part, then follow the consequences over three years.",
  track: "decision",
  category: "ai-company",
  audience: ["all", "high-school", "university", "adult", "researcher"],
  difficulty: "intermediate",
  minutes: 20,
  roleLabel: "Chief executive of a second-place AI company",
  objectives: [
    "Explain why competition can make careful release decisions harder.",
    "Distinguish between delaying, restricting and shipping with safeguards.",
    "Recognise what pre-release testing can and cannot establish.",
    "Identify who bears the costs of a delay, and who bears the costs of shipping too early.",
  ],
  tags: ["release strategy", "race dynamics", "safety evaluations", "corporate governance"],
  status: "hypothetical",
  publication: "published",
  version: 1,
  lastReviewed: "2026-12-06",
  cover: "hourglass",
  chapters: [
    {
      id: "intro",
      title: "The decision in front of you",
      body: [
        "Your company, Halcyon, has trained Aster, its most capable model so far. It writes software, analyses research papers and carries out long multi-step tasks better than anything you have sold before.",
        "A larger rival is expected to launch a comparable model in about six weeks. Your next funding round, and perhaps the company's survival, depends on showing growth.",
        "Then your safety team reports that one dangerous-capability evaluation is ambiguous. The score sits just under the threshold in your own published safety framework, within the margin of error.",
      ],
    },
    {
      id: "why-delay",
      title: "Why companies delay, and why they often don't",
      status: "research",
      sourceIds: ["racing-precipice", "seoul-commitments", "anthropic-rsp", "fli-pause-letter"],
      body: [
        "Researchers have long worried about a race to the bottom. A 2016 game-theory model by Armstrong, Bostrom and Shulman showed how competition can push developers to skimp on safety in order to finish first, and that the danger can grow as more teams compete.",
        "At the 2024 AI Seoul Summit, a group of leading AI companies made voluntary commitments to publish safety frameworks with risk thresholds. In the extreme, they committed not to develop or deploy a model at all if risks could not be kept below those thresholds.",
        "Some companies' published policies describe similar pauses. But these are self-imposed rules, and the company itself usually decides whether a threshold has been crossed.",
        "In March 2023 an open letter called for a pause of at least six months on training systems more powerful than GPT-4. It gathered many signatures, but no major developer paused.",
      ],
      points: [
        "Ship with safeguards: release on time, and rely on filters, monitoring and the ability to patch.",
        "Delay: hold the release until testing is complete.",
        "Partial release: offer a limited version, or limited access, while testing continues.",
      ],
    },
    {
      id: "evidence",
      title: "What pre-release testing can tell you",
      status: "research",
      sourceIds: ["shevlane-eval", "gpt4-report", "gpt2-staged", "intl-safety-report"],
      body: [
        "Dangerous-capability evaluations try to measure whether a model could meaningfully help someone cause serious harm, for example in cyberattacks. Researchers argue they should be run before deployment and repeated as models change.",
        "Evaluations have limits. A model may perform better once users find new ways to prompt it, or once it is connected to other tools. A pass is evidence, not proof.",
        "Companies have published accounts of testing before release. OpenAI's GPT-4 technical report describes expert red-teaming carried out before launch. In 2019 it released GPT-2 in stages over nine months.",
        "The 2025 International AI Safety Report describes an “evidence dilemma”: waiting for clear evidence of risk can leave society unprepared, while acting early risks acting on weak evidence.",
      ],
    },
  ],
  stakeholders: [
    { id: "board", name: "Board and investors", role: "Company governance and funding", priorities: ["Growth", "Survival of the company", "Reputation"], perspective: "Accept that safety matters but fear that a long delay could end the company." },
    { id: "safety", name: "Safety team", role: "Evaluations and red-teaming", priorities: ["Completing the evaluation", "Keeping the framework credible"], perspective: "Want more time to resolve the ambiguous result before anyone outside can use the model." },
    { id: "staff", name: "Engineers and researchers", role: "The people who built Aster", priorities: ["Seeing their work used", "Working somewhere they believe in"], perspective: "Divided: some joined for the mission, others for the chance to ship frontier products." },
    { id: "customers", name: "Business customers", role: "Hospitals, software firms, law practices", priorities: ["Reliable tools", "Predictable timelines"], perspective: "Have planned projects around Aster and want it on schedule, but also want it to be safe." },
    { id: "rival", name: "Rival AI company", role: "The current market leader", priorities: ["Keeping its lead"], perspective: "Will launch on its own timetable whatever you decide." },
    { id: "regulators", name: "Government officials", role: "AI policy and a national safety institute", priorities: ["Public safety", "Domestic competitiveness"], perspective: "Want to be told about serious risks, but have no legal power to stop a release." },
    { id: "public", name: "Civil society groups", role: "Researchers, journalists and advocacy groups", priorities: ["Accountability", "Honest communication about risk"], perspective: "Sceptical of company promises; watch whether frameworks are followed when it is costly." },
  ],
  metrics,
  startNode: "decide",
  nodes: {
    decide: {
      id: "decide",
      kind: "decision",
      title: "The release meeting",
      timeLabel: "Day 0",
      body: [
        "Your safety lead explains that two more months of testing, including tests by an outside evaluator, would show whether Aster is above or below your threshold. She cannot say which way it will go.",
        "Your finance chief explains that missing the launch window could cost you key customers. Your head of research reminds you that the company published its framework precisely so that it would bind you on days like this.",
      ],
      prompt: "What do you decide?",
      choices: [
        {
          id: "ship",
          label: "A. Ship on schedule with extra safeguards",
          summary: "Launch Aster through your own service on time, with stronger filters around the borderline capability and close monitoring of how it is used.",
          argumentsFor: [
            "The score is under your threshold; your framework technically permits release.",
            "Keeping the model behind your own service lets you monitor, patch and withdraw features.",
            "Customers and users gain real benefits now.",
          ],
          argumentsAgainst: [
            "Treats an ambiguous result as a pass.",
            "Filters can often be bypassed by determined users.",
            "Critics may say your framework bends whenever it becomes costly.",
          ],
          assumptions: [
            "Safeguards and monitoring will catch serious misuse quickly.",
            "If the model is slightly above the threshold, the harm from a few months of use is limited.",
          ],
          next: "ship-immediate",
        },
        {
          id: "delay",
          label: "B. Delay until testing is complete",
          summary: "Postpone the launch by about two months and bring in an outside evaluator to resolve the ambiguous result.",
          argumentsFor: [
            "Follows the spirit of your framework, not just its letter.",
            "You will know much more about the model before the public can use it.",
            "Shows that voluntary commitments can hold under pressure.",
          ],
          argumentsAgainst: [
            "Your rival will very likely launch first, possibly with less testing.",
            "Customers and revenue may be lost for good.",
            "If the rival's model is similar, the delay may not reduce overall risk much.",
          ],
          assumptions: [
            "Two months of testing will settle the question.",
            "The company can survive the commercial cost.",
          ],
          next: "delay-immediate",
        },
        {
          id: "partial",
          label: "C. Release a limited version",
          summary: "Launch a version of Aster with the borderline capability deliberately weakened, offered first to vetted business customers, while testing of the full model continues.",
          argumentsFor: [
            "Captures much of the commercial value while the question is resolved.",
            "Limits who can use the most worrying capability.",
            "Creates real-world evidence in a controlled setting.",
          ],
          argumentsAgainst: [
            "Weakening one capability can be imprecise; it may also degrade useful skills.",
            "Vetting customers is slow and may favour large organisations.",
            "A compromise may satisfy nobody.",
          ],
          assumptions: [
            "The borderline capability can be reduced without ruining the product.",
            "Vetted customers will not misuse or leak access.",
          ],
          next: "partial-immediate",
        },
      ],
    },

    /* ----------------------------- A. SHIP ----------------------------- */
    "ship-immediate": {
      id: "ship-immediate",
      kind: "outcome",
      title: "Aster launches",
      timeLabel: "Immediately",
      body: [
        "Aster launches on schedule. Sign-ups exceed forecasts and several large customers move work over from your rival.",
        "Your safety team adds filters and a monitoring dashboard. Two senior safety researchers write an internal memo saying the decision weakened the framework.",
      ],
      reactions: [
        { stakeholderId: "board", stance: "supportive", reaction: "Relieved; the funding round looks secure." },
        { stakeholderId: "safety", stance: "concerned", reaction: "Ask for a public commitment to finish the outside evaluation anyway." },
        { stakeholderId: "public", stance: "concerned", reaction: "A journalist asks whether the framework was followed. You answer that the score was under the threshold." },
      ],
      outcome: {
        immediate: ["Strong launch and revenue.", "The ambiguous result remains unresolved."],
        unintended: ["Internal trust in the safety framework drops."],
      },
      metrics: { safety: -1, knowledge: 0, benefits: 2, finances: 2, position: 2, norms: -1, staff: -1 },
      next: "ship-3m",
    },
    "ship-3m": {
      id: "ship-3m",
      kind: "decision",
      title: "A way around the filters",
      timeLabel: "Three months later",
      body: [
        "An independent researcher privately shows you a technique that gets Aster to bypass the new filters on the borderline capability. The outside evaluation, finished in the meantime, places Aster slightly above your threshold once the filters are bypassed.",
        "Your monitoring has found no confirmed cases of serious misuse. But it cannot see everything.",
      ],
      prompt: "What do you do now?",
      choices: [
        {
          id: "rollback",
          label: "Restrict the capability and disclose",
          summary: "Temporarily restrict the affected capability for all users, publish the evaluation result and explain what went wrong.",
          argumentsFor: ["Honours your framework now that the evidence is clearer.", "Public disclosure may rebuild trust with staff and critics."],
          argumentsAgainst: ["Customers who rely on the capability lose it overnight.", "Admitting the problem invites legal and political scrutiny."],
          assumptions: ["Disclosure will be judged as responsible rather than as an admission of failure."],
          next: "ship-1y-rollback",
        },
        {
          id: "patch",
          label: "Patch the bypass and keep running",
          summary: "Fix the specific bypass, thank the researcher, and report the finding in your next scheduled transparency report.",
          argumentsFor: ["No confirmed misuse; the fix addresses the known problem.", "Avoids disrupting customers."],
          argumentsAgainst: ["Other bypasses probably exist.", "Leaves a model above your own threshold in public use."],
          assumptions: ["Fixing known bypasses is enough to keep risk acceptable."],
          next: "ship-1y-patch",
        },
      ],
    },
    "ship-1y-rollback": {
      id: "ship-1y-rollback",
      kind: "outcome",
      title: "A public correction",
      timeLabel: "One year",
      body: [
        "Your disclosure makes headlines for a week. Some customers leave; most stay, and a few praise your candour.",
        "The national safety institute asks to test your future models before launch. You agree. The two safety researchers who wrote the memo stay.",
      ],
      reactions: [
        { stakeholderId: "regulators", stance: "supportive", reaction: "Hold up the correction as an example of a framework working, though late." },
        { stakeholderId: "customers", stance: "mixed", reaction: "Frustrated by the sudden change; ask for advance notice next time." },
      ],
      outcome: {
        immediate: ["Capability restricted; risk reduced.", "Short-term revenue loss."],
        unintended: ["You end up testing with outsiders anyway, but after launch rather than before."],
      },
      metrics: { safety: 1, knowledge: 1, benefits: 1, finances: 0, position: 1, norms: 1, staff: 1 },
      next: "ship-3y-rollback",
    },
    "ship-3y-rollback": {
      id: "ship-3y-rollback",
      kind: "ending",
      title: "Ship, learn, correct",
      timeLabel: "Three years",
      body: [
        "Halcyon becomes known for shipping fast and correcting in public. Pre-launch testing with the safety institute is now routine for your largest models.",
        "Supporters say this shows that deployment teaches you things testing cannot. Critics say you were lucky that nothing serious happened in those three months.",
      ],
      outcome: {
        longTerm: ["A sustainable company with a credible, if bruised, framework.", "Outside testing becomes normal practice."],
        unintended: ["Others cite your case to argue both for and against releasing before tests are complete."],
      },
      metrics: { safety: 1, knowledge: 1, benefits: 1, finances: 1, position: 1, norms: 1, staff: 1 },
    },
    "ship-1y-patch": {
      id: "ship-1y-patch",
      kind: "outcome",
      title: "Whack-a-mole",
      timeLabel: "One year",
      body: [
        "New bypasses keep appearing. Each is patched within days. The transparency report mentions the evaluation result in a single paragraph that few people read.",
        "A former employee later tells a newspaper that leadership knew the model was above its threshold. You point out that the information was published.",
      ],
      reactions: [
        { stakeholderId: "staff", stance: "opposed", reaction: "Several safety researchers resign; one joins your rival's safety team." },
        { stakeholderId: "public", stance: "opposed", reaction: "Argue the episode shows voluntary frameworks cannot be trusted." },
        { stakeholderId: "board", stance: "mixed", reaction: "Revenue is strong, but the story worries some investors." },
      ],
      outcome: {
        immediate: ["Commercial success continues.", "A steady stream of bypasses and fixes."],
        unintended: ["The story becomes evidence in the debate over mandatory rules."],
      },
      metrics: { safety: -1, knowledge: 0, benefits: 2, finances: 2, position: 1, norms: -2, staff: -2 },
      next: "ship-3y-patch",
    },
    "ship-3y-patch": {
      id: "ship-3y-patch",
      kind: "ending",
      title: "The framework that bent",
      timeLabel: "Three years",
      body: [
        "Halcyon is a large company now. No major incident has been traced to Aster, so it is impossible to say whether the risk was real.",
        "Lawmakers cite your episode when they introduce rules requiring external checks on whether companies follow their own frameworks.",
      ],
      outcome: {
        longTerm: ["Commercial success.", "External rules replace self-judgement."],
        unintended: ["Your decision helped create the regulation your board had hoped to avoid."],
      },
      metrics: { safety: -1, knowledge: 0, benefits: 2, finances: 2, position: 1, norms: -1, staff: -1 },
    },

    /* ----------------------------- B. DELAY ----------------------------- */
    "delay-immediate": {
      id: "delay-immediate",
      kind: "outcome",
      title: "Two more months",
      timeLabel: "Immediately",
      body: [
        "You announce that Aster will be delayed while an outside evaluator completes testing. You explain the reason in general terms.",
        "Two customers pause their contracts. Your safety team starts work with the evaluator the next morning.",
      ],
      reactions: [
        { stakeholderId: "safety", stance: "supportive", reaction: "Morale rises; the framework feels real." },
        { stakeholderId: "board", stance: "concerned", reaction: "Ask for a firm launch date and a plan to protect key customers." },
        { stakeholderId: "public", stance: "supportive", reaction: "Praise the decision, though some suspect it is a technical problem dressed up as caution." },
      ],
      outcome: {
        immediate: ["Testing proceeds.", "Immediate commercial cost."],
      },
      metrics: { safety: 1, knowledge: 1, benefits: -1, finances: -1, position: -1, norms: 1, staff: 1 },
      sourceIds: ["seoul-commitments"],
      next: "delay-2m",
    },
    "delay-2m": {
      id: "delay-2m",
      kind: "decision",
      title: "The rival ships first",
      timeLabel: "Two months later",
      body: [
        "Your rival launched its model three weeks ago. It appears broadly comparable to Aster. It published a short safety summary with less detail than your framework requires.",
        "The outside evaluation is done. Aster is above your threshold. Your mitigations bring it below the threshold in most tests, but not all.",
      ],
      prompt: "What now?",
      choices: [
        {
          id: "extend",
          label: "Extend the delay until mitigations pass every test",
          summary: "Keep Aster unreleased until the mitigations hold across the full test suite, however long it takes.",
          argumentsFor: ["Applies the framework strictly.", "Avoids releasing a model you know can exceed your threshold."],
          argumentsAgainst: ["A similar model is already public, so the marginal safety gain may be small.", "The company may run out of money."],
          assumptions: ["Your release adds meaningful risk even though a comparable model already exists."],
          next: "delay-1y-extend",
        },
        {
          id: "release-publish",
          label: "Release with mitigations and publish the results",
          summary: "Launch now with the best available mitigations and publish the full evaluation, including where mitigations fell short.",
          argumentsFor: ["Unusually honest about residual risk.", "Gives customers and regulators real information.", "Puts pressure on the rival to match your disclosure."],
          argumentsAgainst: ["Releases a model that sometimes exceeds your own threshold.", "Detailed results may hint at what to look for."],
          assumptions: ["Honest disclosure of remaining risk is better than either waiting or staying vague."],
          next: "delay-1y-publish",
        },
        {
          id: "pact",
          label: "Propose a shared testing agreement",
          summary: "Before releasing, publicly invite your rival and other developers to commit to the same outside testing, and offer to delay further if they agree.",
          argumentsFor: ["Addresses the race directly instead of acting alone.", "If others join, caution stops being a competitive disadvantage."],
          argumentsAgainst: ["Rivals have little incentive to agree.", "Coordination between competitors can raise competition-law questions.", "Could look like a stunt."],
          assumptions: ["At least some rivals value a level playing field on safety."],
          next: "delay-1y-pact",
        },
      ],
    },
    "delay-1y-extend": {
      id: "delay-1y-extend",
      kind: "outcome",
      title: "Waiting it out",
      timeLabel: "One year",
      body: [
        "It takes five more months to make the mitigations hold. By then, two other companies have released comparable models.",
        "Aster finally launches to respectful reviews but modest sales. You raise money at a lower valuation. The safety team is intact and widely admired.",
      ],
      reactions: [
        { stakeholderId: "board", stance: "opposed", reaction: "One investor pushes to replace you; the board narrowly backs you." },
        { stakeholderId: "rival", stance: "mixed", reaction: "Publishes a longer safety report than before, but does not adopt your threshold." },
        { stakeholderId: "staff", stance: "supportive", reaction: "Several researchers from other labs apply to join." },
      ],
      outcome: {
        immediate: ["A well-tested model.", "Significant commercial loss."],
        unintended: ["Users got comparable capabilities from other companies anyway."],
      },
      metrics: { safety: 1, knowledge: 2, benefits: -1, finances: -2, position: -2, norms: 1, staff: 2 },
      next: "delay-3y-extend",
    },
    "delay-3y-extend": {
      id: "delay-3y-extend",
      kind: "ending",
      title: "Principled, and smaller",
      timeLabel: "Three years",
      body: [
        "Halcyon survives as a respected but smaller company. Its evaluations are widely cited and some governments use its methods.",
        "Whether your delay made the world safer is disputed. It did not stop the capability from reaching the public. It did show that a company could keep a costly promise.",
      ],
      outcome: {
        longTerm: ["Strong influence on evaluation methods.", "Weaker influence on the market."],
        unintended: ["Some argue the episode shows that unilateral caution mainly hands the market to less cautious firms."],
      },
      metrics: { safety: 1, knowledge: 2, benefits: -1, finances: -1, position: -2, norms: 1, staff: 2 },
    },
    "delay-1y-publish": {
      id: "delay-1y-publish",
      kind: "outcome",
      title: "Released, with the caveats",
      timeLabel: "One year",
      body: [
        "Aster launches with a detailed evaluation report that openly describes where mitigations fell short. Some customers say this helps them decide how to use it.",
        "Your rival publishes a longer report for its next model, partly in response. Journalists start comparing companies' disclosures side by side.",
      ],
      reactions: [
        { stakeholderId: "regulators", stance: "supportive", reaction: "Use your report as a template for what they would like all companies to publish." },
        { stakeholderId: "safety", stance: "mixed", reaction: "Proud of the report; uneasy that the model shipped above threshold in some tests." },
        { stakeholderId: "customers", stance: "supportive", reaction: "Appreciate knowing the limits before deploying it." },
      ],
      outcome: {
        immediate: ["Model released with honest caveats.", "You recover part of your market position."],
        unintended: ["Some readers treat the published weaknesses as a guide to what to try."],
      },
      metrics: { safety: 0, knowledge: 2, benefits: 1, finances: 0, position: 0, norms: 2, staff: 1 },
      next: "delay-3y-publish",
    },
    "delay-3y-publish": {
      id: "delay-3y-publish",
      kind: "ending",
      title: "The disclosure benchmark",
      timeLabel: "Three years",
      body: [
        "Detailed evaluation reports are now expected from leading developers. Their quality varies, and there is debate about whether they inform the public or mostly serve as marketing.",
        "Your company is mid-sized and stable. Its main legacy is a disclosure standard rather than a product.",
      ],
      outcome: {
        longTerm: ["Better public information about model risks.", "A viable business."],
        unintended: ["Disclosure becomes a substitute for delay in some companies' thinking."],
      },
      metrics: { safety: 0, knowledge: 2, benefits: 1, finances: 0, position: 0, norms: 2, staff: 1 },
    },
    "delay-1y-pact": {
      id: "delay-1y-pact",
      kind: "outcome",
      title: "An invitation, partly accepted",
      timeLabel: "One year",
      body: [
        "Your rival declines, saying its own process is sufficient. Two smaller companies sign up. A government safety institute offers to act as the shared evaluator.",
        "You release Aster after the pact's first round of testing. Your lawyers spend months making sure the arrangement shares only safety information, not commercial plans.",
      ],
      reactions: [
        { stakeholderId: "rival", stance: "opposed", reaction: "Calls the pact a marketing exercise by companies that are behind." },
        { stakeholderId: "regulators", stance: "supportive", reaction: "Begin consulting on whether to make shared testing a legal requirement." },
        { stakeholderId: "board", stance: "mixed", reaction: "Like the publicity; dislike the extra months." },
      ],
      outcome: {
        immediate: ["A small coalition with shared testing.", "The largest developer stays outside."],
        unintended: ["The pact becomes a draft for future regulation."],
      },
      metrics: { safety: 1, knowledge: 1, benefits: 0, finances: -1, position: -1, norms: 2, staff: 1 },
      next: "delay-3y-pact",
    },
    "delay-3y-pact": {
      id: "delay-3y-pact",
      kind: "ending",
      title: "From pact to policy",
      timeLabel: "Three years",
      body: [
        "Your government adopts shared pre-release testing for the most capable models, building on the pact. The rival complies, under protest.",
        "Supporters say this is how voluntary leadership should work: a few companies show it is feasible, then the law makes it universal. Critics say the rules favour firms large enough to absorb testing costs.",
      ],
      outcome: {
        longTerm: ["Testing applies to everyone in your jurisdiction.", "Your company helped shape the rules."],
        unintended: ["Some development moves to places without the requirement."],
      },
      metrics: { safety: 1, knowledge: 2, benefits: 0, finances: 0, position: 0, norms: 2, staff: 1 },
    },

    /* ----------------------------- C. PARTIAL ----------------------------- */
    "partial-immediate": {
      id: "partial-immediate",
      kind: "outcome",
      title: "Aster Lite",
      timeLabel: "Immediately",
      body: [
        "You launch a version with the borderline capability deliberately weakened, available only to business customers who pass a vetting process. Testing of the full model continues.",
        "Benchmark watchers notice that this version is a little worse at some unrelated programming tasks too. Hundreds of organisations join the waiting list.",
      ],
      reactions: [
        { stakeholderId: "customers", stance: "mixed", reaction: "Large customers get access quickly; small firms wait for weeks." },
        { stakeholderId: "safety", stance: "supportive", reaction: "Value the time, and the real-world data from a limited rollout." },
        { stakeholderId: "board", stance: "mixed", reaction: "Revenue is lower than a full launch, but the story is good." },
      ],
      outcome: {
        immediate: ["Partial revenue.", "Testing continues on the full model."],
        unintended: ["Weakening one skill reduced some useful skills too."],
      },
      metrics: { safety: 1, knowledge: 1, benefits: 0, finances: 0, position: 0, norms: 1, staff: 0 },
      sourceIds: ["gpt2-staged"],
      next: "partial-6m",
    },
    "partial-6m": {
      id: "partial-6m",
      kind: "decision",
      title: "What comes next?",
      timeLabel: "Six months later",
      body: [
        "Testing shows the full Aster model is above your threshold. New mitigations bring it below the threshold in every test the evaluator could design, but the evaluator cautions that real users may find approaches the tests missed.",
        "Meanwhile vetted customers report useful results, and no misuse of the limited version has been confirmed.",
      ],
      prompt: "How do you proceed with the full model?",
      choices: [
        {
          id: "graduate",
          label: "Release the full model to everyone",
          summary: "Make the full Aster, with the new mitigations, generally available, and publish the evaluation.",
          argumentsFor: ["The mitigations passed every test available.", "Ends the unequal access between vetted and unvetted users."],
          argumentsAgainst: ["Tests cannot cover everything real users will try.", "Wide release is hard to reverse."],
          assumptions: ["The evaluator's tests are representative of real-world misuse attempts."],
          next: "partial-1y-full",
        },
        {
          id: "restricted",
          label: "Keep the full model for vetted customers only",
          summary: "Offer the full model only to verified organisations in specific sectors, under contract and monitoring, for the foreseeable future.",
          argumentsFor: ["Keeps the most capable version under tighter control.", "Lets you learn from monitored use before widening access."],
          argumentsAgainst: ["Benefits flow mainly to large, well-resourced organisations.", "Rivals offer similar capability to everyone."],
          assumptions: ["Vetting and contracts meaningfully reduce misuse."],
          next: "partial-1y-restricted",
        },
      ],
    },
    "partial-1y-full": {
      id: "partial-1y-full",
      kind: "outcome",
      title: "General availability",
      timeLabel: "One year",
      body: [
        "Full Aster launches to strong demand. Within weeks, users find one approach the tests did not anticipate. Your team closes it quickly because they had prepared for exactly this.",
        "The staged path costs you some early market share, but customers describe Halcyon as the dependable choice.",
      ],
      reactions: [
        { stakeholderId: "customers", stance: "supportive", reaction: "Small firms finally get access; large ones expand use." },
        { stakeholderId: "public", stance: "mixed", reaction: "Welcome the published evaluation; question whether vetting was ever applied fairly." },
      ],
      outcome: {
        immediate: ["Wide access with prepared mitigations.", "Moderate commercial success."],
        unintended: ["The partial release became a template other companies copied."],
      },
      metrics: { safety: 0, knowledge: 1, benefits: 2, finances: 1, position: 1, norms: 1, staff: 1 },
      next: "partial-3y-full",
    },
    "partial-3y-full": {
      id: "partial-3y-full",
      kind: "ending",
      title: "The staged path",
      timeLabel: "Three years",
      body: [
        "Staged launches, limited first and wider later, are now common for frontier models. They reduce some risks and let companies learn from real use.",
        "Critics note that staging depends on companies judging their own results, and that “limited” releases still reach thousands of organisations.",
      ],
      outcome: {
        longTerm: ["A practical middle path becomes standard.", "Benefits arrive somewhat later but more predictably."],
        unintended: ["Staging can become a marketing label rather than a safety practice."],
      },
      metrics: { safety: 1, knowledge: 1, benefits: 1, finances: 1, position: 1, norms: 1, staff: 1 },
    },
    "partial-1y-restricted": {
      id: "partial-1y-restricted",
      kind: "outcome",
      title: "A premium tier",
      timeLabel: "One year",
      body: [
        "The full model becomes a premium service for hospitals, banks and government agencies. Monitoring catches two vetted customers using it outside their contracts; you suspend them.",
        "Developers and small businesses use Aster Lite or switch to a rival's model with fewer restrictions.",
      ],
      reactions: [
        { stakeholderId: "regulators", stance: "supportive", reaction: "Appreciate the controls; some ask whether vetting criteria are fair." },
        { stakeholderId: "customers", stance: "mixed", reaction: "Large customers are satisfied; smaller ones feel excluded." },
        { stakeholderId: "staff", stance: "mixed", reaction: "Some like the caution; some feel the company is becoming a niche supplier." },
      ],
      outcome: {
        immediate: ["Tight control over the most capable model.", "Unequal access by organisation size."],
        unintended: ["Demand for unrestricted capability flows to rivals."],
      },
      metrics: { safety: 1, knowledge: 1, benefits: 0, finances: 1, position: -1, norms: 0, staff: 0 },
      next: "partial-3y-restricted",
    },
    "partial-3y-restricted": {
      id: "partial-3y-restricted",
      kind: "ending",
      title: "Controlled, not universal",
      timeLabel: "Three years",
      body: [
        "Halcyon is a profitable specialist supplier to regulated sectors. Its controls are strong, but most of the public uses other companies' models.",
        "Whether restricting access reduced overall risk depends on what you assume rivals would have done anyway, a question no one can settle.",
      ],
      outcome: {
        longTerm: ["Strong safeguards within your customer base.", "Limited influence over the wider market."],
        unintended: ["Access to the most capable tools became tied to institutional size."],
      },
      metrics: { safety: 0, knowledge: 1, benefits: 0, finances: 1, position: -1, norms: 0, staff: 0 },
    },
  },
  reflection: [
    "Did you treat the ambiguous evaluation result as a pass, a fail or neither? What would have changed your mind?",
    "How much did your rival's behaviour shape your choices? Should it matter what competitors do?",
    "Who bore the cost of the path you chose: your company, your customers, the public, or someone else?",
  ],
  discussion: [
    "If a comparable model is already public, does delaying your own still reduce risk?",
    "Should companies be the ones to decide whether their own safety thresholds have been crossed?",
    "Can voluntary commitments survive intense competition, or do they need to be backed by law?",
  ],
  sources: [
    ...pick("seoulCommitments", "anthropicRsp", "shevlaneEval", "gpt4Report", "gpt2Staged", "intlSafetyReport"),
    racingPrecipice,
    fliPauseLetter,
  ],
  related: {
    scenarios: ["open-model-dilemma", "mandate-safety-evaluations", "disclose-dangerous-capabilities", "government-control-of-labs"],
  },
};
