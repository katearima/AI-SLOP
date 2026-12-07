import type { Scenario } from "@/lib/types";
import { pick } from "../sources";

const metrics = [
  { key: "wellbeing", label: "User well-being", higherMeans: "Users report feeling better about the time they spend on the platform (hard to measure)" },
  { key: "engagement", label: "Engagement", higherMeans: "More time and activity on the platform" },
  { key: "revenue", label: "Revenue", higherMeans: "Higher advertising income" },
  { key: "information", label: "Information quality", higherMeans: "Less misleading and low-quality content in feeds" },
  { key: "autonomy", label: "User control", higherMeans: "Users understand and choose what shapes their feed" },
  { key: "trust", label: "Public trust", higherMeans: "Users, parents and researchers trust the platform more" },
  { key: "scrutiny", label: "Regulatory pressure", higherMeans: "More regulatory attention (not inherently good or bad)" },
];

export const engagementMaximizingSocialMedia: Scenario = {
  id: "engagement-maximizing-social-media",
  title: "The Feed",
  subtitle: "Should social media use AI to maximise engagement?",
  description:
    "You are head of product at a large social platform. A new AI ranking model could raise engagement sharply. Decide what your feed should optimise for, then follow the effects on users, creators, revenue and regulators over two years, in a field where the evidence is genuinely mixed.",
  track: "decision",
  category: "business",
  audience: ["all", "middle-school", "high-school", "university", "adult"],
  difficulty: "introductory",
  minutes: 20,
  roleLabel: "Head of product at a large social media platform",
  objectives: [
    "Explain in simple terms how AI recommendation systems rank content.",
    "Describe what research has and has not established about feed algorithms and their effects.",
    "Identify the trade-offs between engagement, well-being, information quality and user choice.",
    "Recognise how regulation such as the EU Digital Services Act shapes platform decisions.",
  ],
  tags: ["recommender systems", "social media", "engagement", "youth well-being", "Digital Services Act"],
  status: "hypothetical",
  publication: "published",
  version: 1,
  lastReviewed: "2026-12-06",
  cover: "feed",
  chapters: [
    {
      id: "intro",
      title: "The decision in front of you",
      body: [
        "You run product at Murmur, a social platform with hundreds of millions of users, including many teenagers. Most of its money comes from advertising, and advertising income rises with time spent in the app.",
        "Your machine-learning team has built a new ranking model. In tests it predicts what each person will engage with much more accurately than the current one, and lifts time spent noticeably.",
        "Before you roll it out, you have to decide what the feed should actually be trying to achieve.",
      ],
    },
    {
      id: "how-feeds-work",
      title: "How feeds decide what you see",
      body: [
        "A feed algorithm takes thousands of possible posts and ranks them for each user. AI models predict how likely you are to like, comment, share, watch to the end or keep scrolling.",
        "Whatever the system is told to maximise, it gets better at. If the target is engagement, it learns what holds attention, which is not always what people would say they value.",
        "Platforms can add other goals: survey answers about whether a post was worth your time, signals of quality or reliability, or limits for younger users. Each choice involves judgement about what is good for people.",
      ],
      points: [
        "Engagement signals: clicks, likes, comments, shares, watch time.",
        "Survey signals: asking users directly whether content was worthwhile.",
        "Integrity signals: classifiers that downrank content judged misleading or harmful.",
        "Non-personalised options: chronological feeds or feeds not based on profiling.",
      ],
    },
    {
      id: "evidence",
      title: "What the evidence says, and doesn't",
      status: "research",
      sourceIds: ["surgeon-general-social", "huszar-amplification", "guess-feeds", "eu-dsa"],
      body: [
        "In 2023 the U.S. Surgeon General issued an advisory on social media and youth mental health. It described both potential benefits and risks, said there was not enough evidence to conclude social media is sufficiently safe for young people, and called for more research and for action by platforms and policymakers.",
        "Studies of feed algorithms show they shape what people see. A large audit of Twitter found its algorithm amplified political content, with the mainstream political right receiving more amplification than the left in most countries studied.",
        "But changing the algorithm does not always change minds. In a 2020 experiment with consenting Facebook and Instagram users, switching to a chronological feed sharply reduced time spent on the platforms. It increased exposure to political and untrustworthy content, while reducing uncivil content on Facebook and increasing exposure to moderate and ideologically mixed sources. It did not measurably change polarisation or political attitudes over three months.",
        "Regulation is arriving. Under the EU's Digital Services Act, very large platforms must assess systemic risks, including those linked to their recommender systems, and offer at least one feed option not based on profiling. They may not show ads based on profiling to users they know are minors.",
      ],
    },
  ],
  stakeholders: [
    { id: "users", name: "Adult users", role: "Everyday users", priorities: ["Entertaining, relevant content", "Not feeling manipulated"], perspective: "Enjoy the feed but often say they spend more time on it than they would like." },
    { id: "families", name: "Teenagers and parents", role: "Young users and their families", priorities: ["Connection with friends", "Safety", "Healthy habits"], perspective: "Teenagers value the platform socially; many parents worry about late-night use and harmful content." },
    { id: "creators", name: "Creators and publishers", role: "People and organisations who post content", priorities: ["Reach", "Predictable rules", "Income"], perspective: "Depend on the algorithm for audiences; any change can make or break them." },
    { id: "advertisers", name: "Advertisers", role: "Main source of revenue", priorities: ["Large audiences", "Brand safety"], perspective: "Want attention, but not next to content that embarrasses their brands." },
    { id: "board", name: "Executives and board", role: "Company leadership", priorities: ["Growth", "Avoiding regulatory penalties", "Reputation"], perspective: "Want growth without another public scandal." },
    { id: "researchers", name: "Independent researchers", role: "Academics studying platforms", priorities: ["Data access", "Rigorous evidence"], perspective: "Say the public debate runs ahead of the evidence, and that platforms hold the data needed to settle it." },
    { id: "regulators", name: "Regulators", role: "EU Digital Services Act enforcers and national authorities", priorities: ["Systemic risk assessment", "Protection of minors", "Transparency"], perspective: "Have new powers and want to see platforms take risks seriously." },
  ],
  metrics,
  startNode: "decide",
  nodes: {
    decide: {
      id: "decide",
      kind: "decision",
      title: "What should the feed optimise?",
      timeLabel: "Launch planning",
      body: [
        "Your data science lead presents the test results: the new model raises daily time spent by several minutes per user. Ad revenue would follow.",
        "Your trust-and-safety lead notes that in tests the model also showed more emotionally intense content, and more late-night sessions for teenagers. Nobody knows whether that is harmful, or simply what users want.",
      ],
      prompt: "What do you tell the model to aim for?",
      choices: [
        {
          id: "engagement",
          label: "A. Maximise engagement",
          summary: "Roll out the new model optimising for predicted engagement, keeping existing rules against prohibited content.",
          argumentsFor: [
            "Engagement reflects what users actually choose to watch and read.",
            "Higher revenue funds the service, which is free to users.",
            "Rivals optimise for engagement; falling behind risks losing users.",
          ],
          argumentsAgainst: [
            "What holds attention is not always what people value.",
            "Possible risks to young users are not well understood.",
            "Regulators may see it as ignoring systemic risks.",
          ],
          assumptions: [
            "Users' clicks are a good guide to what is good for them.",
            "Harms, if any, are small or outweighed by benefits.",
          ],
          next: "eng-immediate",
        },
        {
          id: "blended",
          label: "B. Blend engagement with quality signals",
          summary: "Use the new model, but combine engagement with survey answers about whether posts were worth people's time, and downrank content classified as misleading or borderline.",
          argumentsFor: [
            "Aims at what users say they value, not just what grabs them.",
            "Reduces amplification of low-quality content.",
            "Shows regulators a concrete risk-mitigation step.",
          ],
          argumentsAgainst: [
            "Less engagement and revenue.",
            "Deciding what counts as “quality” or “borderline” is contested and may look like bias.",
            "Survey answers are an imperfect measure of value.",
          ],
          assumptions: [
            "Quality and value can be measured well enough to optimise for.",
            "Users will stay even if the feed is less compelling.",
          ],
          next: "blend-immediate",
        },
        {
          id: "control",
          label: "C. Put users in control",
          summary: "Make a non-personalised chronological feed a prominent, one-tap option, and let users set their own goals for the recommended feed, such as “more from friends” or “less news”.",
          argumentsFor: [
            "Respects people's ability to choose.",
            "Goes beyond the Digital Services Act requirement for a non-profiled option.",
            "Avoids the company deciding what is good for people.",
          ],
          argumentsAgainst: [
            "Most users never change default settings.",
            "Research suggests chronological feeds can show more untrustworthy content, though also less uncivil content.",
            "May be seen as shifting responsibility onto users.",
          ],
          assumptions: [
            "Users will make use of the controls.",
            "User choice is a better guide than the company's judgement.",
          ],
          next: "control-immediate",
        },
      ],
    },

    /* ----------------------------- A. ENGAGEMENT ----------------------------- */
    "eng-immediate": {
      id: "eng-immediate",
      kind: "outcome",
      title: "Numbers go up",
      timeLabel: "First three months",
      body: [
        "Time spent rises as predicted, and so does revenue. Some users say the feed has become uncannily good at keeping them scrolling.",
        "Your internal researchers notice that teenagers' sessions after midnight have increased.",
      ],
      reactions: [
        { stakeholderId: "board", stance: "supportive", reaction: "Celebrate the strongest quarter in two years." },
        { stakeholderId: "advertisers", stance: "supportive", reaction: "Increase spending, while asking about brand safety." },
        { stakeholderId: "families", stance: "concerned", reaction: "Some parents report their children struggling to put their phones down." },
      ],
      outcome: {
        immediate: ["Higher engagement and revenue.", "More late-night use among teenagers."],
        unintended: ["The model learns that emotionally intense content holds attention best."],
      },
      metrics: { wellbeing: -1, engagement: 2, revenue: 2, information: -1, autonomy: -1, trust: -1, scrutiny: 1 },
      next: "eng-6m",
    },
    "eng-6m": {
      id: "eng-6m",
      kind: "decision",
      title: "The internal study leaks",
      timeLabel: "Six months later",
      body: [
        "An internal survey finds that teenagers who use Murmur heavily late at night are more likely to report feeling worse about themselves. The study shows a correlation, not cause and effect: unhappy teenagers might simply use the app more.",
        "The survey leaks to the press. EU regulators ask how your risk assessment under the Digital Services Act addressed minors.",
      ],
      callout: {
        title: "Correlation is not causation",
        text: "Studies linking heavy social media use to poorer mental health often cannot tell which causes which. That is one reason the Surgeon General's advisory called for more research, while still urging precaution.",
        tone: "info",
      },
      prompt: "How do you respond?",
      choices: [
        {
          id: "teen-defaults",
          label: "Change defaults for teenagers",
          summary: "For users under 18, switch off engagement-maximising ranking by default, add overnight quiet hours, and limit autoplay.",
          argumentsFor: ["Acts on precaution where the evidence is most worrying.", "Addresses regulators' focus on minors."],
          argumentsAgainst: ["Reduces engagement and revenue among a key group.", "Age is hard to verify; some teenagers will lie about their age."],
          assumptions: ["Defaults strongly shape how teenagers use the app."],
          next: "eng-1y-teen",
        },
        {
          id: "tools-research",
          label: "Add opt-in tools and fund independent research",
          summary: "Keep the ranking, add optional time-limit tools, and give independent researchers data access to study whether the platform causes harm.",
          argumentsFor: ["Responds with evidence rather than guesses.", "Preserves choice for teenagers and families."],
          argumentsAgainst: ["Opt-in tools are used by few people.", "Research takes years; possible harm continues in the meantime."],
          assumptions: ["Waiting for better evidence is acceptable given the uncertainty."],
          next: "eng-1y-research",
        },
      ],
      sourceIds: ["surgeon-general-social", "eu-dsa"],
    },
    "eng-1y-teen": {
      id: "eng-1y-teen",
      kind: "outcome",
      title: "A different feed for teenagers",
      timeLabel: "One year",
      body: [
        "Teenagers' late-night sessions drop significantly. Time spent by teenagers falls, while adult engagement stays high.",
        "Some teenagers create accounts with false ages. Others say the new feed is boring and spend more time on rival apps with no such limits.",
      ],
      reactions: [
        { stakeholderId: "families", stance: "supportive", reaction: "Many parents welcome the change; some teenagers resent it." },
        { stakeholderId: "regulators", stance: "supportive", reaction: "Treat the changes as a meaningful mitigation." },
        { stakeholderId: "board", stance: "mixed", reaction: "Accept the cost as cheaper than a regulatory fight." },
      ],
      outcome: {
        immediate: ["Less late-night use among teenagers.", "Reduced revenue from younger users."],
        unintended: ["Some teenagers migrate to less regulated apps."],
      },
      metrics: { wellbeing: 1, engagement: 1, revenue: 1, information: 0, autonomy: 0, trust: 1, scrutiny: 1 },
      next: "eng-end-teen",
    },
    "eng-end-teen": {
      id: "eng-end-teen",
      kind: "ending",
      title: "Two feeds, two standards",
      timeLabel: "Two years",
      body: [
        "Murmur now runs an engagement-optimised feed for adults and a more restrained one for teenagers. Several rivals adopt similar approaches under regulatory pressure.",
        "Whether teenagers are better off is still debated. Researchers note that the change was never designed as an experiment, so its effects are hard to measure.",
      ],
      outcome: {
        longTerm: ["Age-specific design becomes standard.", "Adults remain in an engagement-maximising feed."],
        unintended: ["Age verification becomes a new privacy debate."],
      },
      metrics: { wellbeing: 1, engagement: 1, revenue: 1, information: 0, autonomy: 0, trust: 1, scrutiny: 1 },
    },
    "eng-1y-research": {
      id: "eng-1y-research",
      kind: "outcome",
      title: "Waiting for evidence",
      timeLabel: "One year",
      body: [
        "Fewer than one user in ten turns on the time-limit tools. Independent researchers receive data access and begin multi-year studies.",
        "Regulators say your risk assessment relies too heavily on future research and open formal proceedings.",
      ],
      reactions: [
        { stakeholderId: "researchers", stance: "supportive", reaction: "Welcome rare access to platform data, while warning that results will take time." },
        { stakeholderId: "regulators", stance: "opposed", reaction: "Argue that uncertainty is not a reason for inaction on minors." },
        { stakeholderId: "families", stance: "concerned", reaction: "Parents' groups campaign for stricter rules." },
      ],
      outcome: {
        immediate: ["High engagement continues.", "Better long-term evidence is on the way."],
        unintended: ["The company's reluctance to act becomes the story, regardless of what the research finds."],
      },
      metrics: { wellbeing: -1, engagement: 2, revenue: 2, information: -1, autonomy: 0, trust: -1, scrutiny: 2 },
      next: "eng-end-research",
    },
    "eng-end-research": {
      id: "eng-end-research",
      kind: "ending",
      title: "Evidence on trial",
      timeLabel: "Two years",
      body: [
        "Early results from the independent studies are mixed: some measures of harm for some groups of users, little effect for others. Both critics and defenders of the platform claim vindication.",
        "Regulators impose changes for minors anyway. The research you funded is now among the best evidence available, but it arrived after decisions had been made.",
      ],
      outcome: {
        longTerm: ["Better evidence for the whole field.", "Rules imposed from outside rather than chosen."],
        unintended: ["The evidence dilemma plays out in public: wait and be blamed, or act on uncertain findings."],
      },
      metrics: { wellbeing: 0, engagement: 2, revenue: 1, information: -1, autonomy: 0, trust: -1, scrutiny: 2 },
    },

    /* ----------------------------- B. BLENDED ----------------------------- */
    "blend-immediate": {
      id: "blend-immediate",
      kind: "outcome",
      title: "Worth your time?",
      timeLabel: "First three months",
      body: [
        "The blended feed launches. Time spent rises a little, less than the pure engagement model would have delivered. Surveyed users say slightly more of their feed is worth their time.",
        "Some creators see their reach fall sharply, especially those posting heated political content or sensational news.",
      ],
      reactions: [
        { stakeholderId: "users", stance: "supportive", reaction: "Many say the feed feels calmer." },
        { stakeholderId: "creators", stance: "opposed", reaction: "Those losing reach demand to know why." },
        { stakeholderId: "board", stance: "mixed", reaction: "Growth is slower than the alternative they were shown." },
      ],
      outcome: {
        immediate: ["Modest growth.", "Less amplification of low-quality content."],
        unintended: ["Creators begin guessing what the quality classifier rewards."],
      },
      metrics: { wellbeing: 1, engagement: 1, revenue: 0, information: 1, autonomy: 0, trust: 1, scrutiny: 0 },
      next: "blend-6m",
    },
    "blend-6m": {
      id: "blend-6m",
      kind: "decision",
      title: "Who decides what counts as quality?",
      timeLabel: "Six months later",
      body: [
        "A group of political commentators accuses Murmur of suppressing their views. Your data shows the classifier downranks sensational content from across the spectrum, but the effect is uneven, and you cannot fully explain why.",
        "Meanwhile, a rival platform's engagement-maximising feed is growing faster than yours.",
      ],
      prompt: "What do you do?",
      choices: [
        {
          id: "publish-audit",
          label: "Publish the signals and invite audits",
          summary: "Publish how the feed weighs different signals, and give independent auditors access to test it for political bias.",
          argumentsFor: ["Transparency is the best answer to accusations of hidden bias.", "Independent findings are more credible than company statements."],
          argumentsAgainst: ["Publishing signals helps people game the feed.", "Auditors may find real, uncomfortable imbalances."],
          assumptions: ["Openness will build more trust than it costs."],
          next: "blend-1y-audit",
        },
        {
          id: "roll-back",
          label: "Shift the weights back toward engagement",
          summary: "Reduce the weight of quality signals to recover growth and end the controversy.",
          argumentsFor: ["Ends accusations about judging content quality.", "Recovers competitiveness against the rival."],
          argumentsAgainst: ["Abandons the reasons for the change.", "May bring back the problems the blend was meant to reduce."],
          assumptions: ["The quality gains were not worth the controversy and lost growth."],
          next: "blend-1y-rollback",
        },
      ],
      sourceIds: ["huszar-amplification"],
    },
    "blend-1y-audit": {
      id: "blend-1y-audit",
      kind: "outcome",
      title: "Opened to auditors",
      timeLabel: "One year",
      body: [
        "The auditors find no deliberate political targeting, but confirm uneven effects linked to the kind of content different groups post. You adjust the classifier and publish the changes.",
        "Some content farms reverse-engineer the published signals to win reach with posts designed to look high-quality.",
      ],
      reactions: [
        { stakeholderId: "researchers", stance: "supportive", reaction: "Call the audits a rare chance to study a recommender system from the inside." },
        { stakeholderId: "regulators", stance: "supportive", reaction: "Cite the audits as good practice under the Digital Services Act." },
        { stakeholderId: "creators", stance: "mixed", reaction: "Appreciate clearer rules; some still feel unfairly treated." },
      ],
      outcome: {
        immediate: ["Higher trust among researchers and regulators.", "A documented, adjustable system."],
        unintended: ["Transparency makes the feed easier to game."],
      },
      metrics: { wellbeing: 1, engagement: 1, revenue: 0, information: 1, autonomy: 1, trust: 2, scrutiny: 0 },
      next: "blend-end-audit",
    },
    "blend-end-audit": {
      id: "blend-end-audit",
      kind: "ending",
      title: "A feed you can inspect",
      timeLabel: "Two years",
      body: [
        "Murmur is known as the platform that lets outsiders inspect its feed. It is not the fastest-growing, but it is steady and trusted by advertisers who care about brand safety.",
        "Debate continues over whether any company should decide what counts as “quality”, even transparently.",
      ],
      outcome: {
        longTerm: ["Transparent, audited ranking.", "Slower but stable growth."],
        unintended: ["Arguments shift from whether ranking is biased to what values it should reflect."],
      },
      metrics: { wellbeing: 1, engagement: 1, revenue: 1, information: 1, autonomy: 1, trust: 2, scrutiny: 0 },
    },
    "blend-1y-rollback": {
      id: "blend-1y-rollback",
      kind: "outcome",
      title: "Back toward engagement",
      timeLabel: "One year",
      body: [
        "Engagement and revenue recover. The controversy fades.",
        "Internal measures show the share of sensational and misleading content in feeds creeping back up. A former employee describes the reversal in a newspaper interview.",
      ],
      reactions: [
        { stakeholderId: "board", stance: "supportive", reaction: "Pleased to be competitive again." },
        { stakeholderId: "researchers", stance: "concerned", reaction: "Note that the reversal shows how fragile voluntary changes are." },
        { stakeholderId: "regulators", stance: "concerned", reaction: "Ask for the risk assessment behind the change." },
      ],
      outcome: {
        immediate: ["Growth recovers.", "Information quality declines."],
        unintended: ["The episode is cited as evidence that platforms need binding rules."],
      },
      metrics: { wellbeing: 0, engagement: 2, revenue: 2, information: -1, autonomy: -1, trust: -1, scrutiny: 1 },
      next: "blend-end-rollback",
    },
    "blend-end-rollback": {
      id: "blend-end-rollback",
      kind: "ending",
      title: "The pull of the metric",
      timeLabel: "Two years",
      body: [
        "Murmur is competitive again and its feed resembles its rivals'. The quality experiment is remembered as a brief detour.",
        "Your experience illustrates a common pattern: when one company makes a costly change alone, competitive pressure tends to pull it back.",
      ],
      outcome: {
        longTerm: ["Strong commercial position.", "Little lasting change to the feed."],
        unintended: ["Stronger regulation becomes more likely because voluntary change did not last."],
      },
      metrics: { wellbeing: 0, engagement: 2, revenue: 2, information: -1, autonomy: -1, trust: -1, scrutiny: 2 },
    },

    /* ----------------------------- C. CONTROL ----------------------------- */
    "control-immediate": {
      id: "control-immediate",
      kind: "outcome",
      title: "A switch at the top of the screen",
      timeLabel: "First three months",
      body: [
        "A one-tap switch between “For you” and “Latest” now sits at the top of every feed. A settings page lets users set goals for the recommended feed.",
        "Only a small minority of users switch to the chronological feed regularly. Those who do spend noticeably less time in the app.",
      ],
      reactions: [
        { stakeholderId: "users", stance: "mixed", reaction: "Most like having the option, even if they rarely use it." },
        { stakeholderId: "regulators", stance: "supportive", reaction: "Note that the option is more prominent than required." },
        { stakeholderId: "board", stance: "mixed", reaction: "Relieved that most users stay on the recommended feed." },
      ],
      outcome: {
        immediate: ["Real choice for users who want it.", "Little change for most users."],
        unintended: ["Users of the chronological feed see more content from accounts that post most often."],
      },
      metrics: { wellbeing: 0, engagement: 1, revenue: 1, information: 0, autonomy: 2, trust: 1, scrutiny: 0 },
      sourceIds: ["eu-dsa", "guess-feeds"],
      next: "control-6m",
    },
    "control-6m": {
      id: "control-6m",
      kind: "decision",
      title: "Is a choice nobody uses a real choice?",
      timeLabel: "Six months later",
      body: [
        "Advocacy groups argue that defaults matter more than options, and that offering a switch most people ignore changes little.",
        "Your own analysis finds the chronological feed shows users more posts from low-reliability sources, because those accounts post very frequently. This echoes findings from a 2020 experiment on Facebook and Instagram.",
      ],
      prompt: "What do you do next?",
      choices: [
        {
          id: "default-chrono",
          label: "Make the non-personalised feed the default",
          summary: "Switch every user to the chronological feed by default, with the recommended feed one tap away.",
          argumentsFor: ["Defaults shape behaviour far more than options.", "Removes the company's hand from what most people see first."],
          argumentsAgainst: ["Large fall in engagement and revenue.", "Chronological feeds can show more untrustworthy content.", "Users may not want it."],
          assumptions: ["Less algorithmic curation is better for users, even if they did not choose it."],
          next: "control-1y-default",
        },
        {
          id: "improve-choice",
          label: "Keep the option and improve the controls",
          summary: "Keep the recommended feed as default, but make the goal-setting tools easier and add simple prompts asking users what they want more or less of.",
          argumentsFor: ["Respects what most users actually choose.", "Lets users steer the algorithm, not just switch it off."],
          argumentsAgainst: ["Defaults still favour engagement.", "Critics may see it as a cosmetic response."],
          assumptions: ["Better-designed controls will be used more widely."],
          next: "control-1y-improve",
        },
      ],
      sourceIds: ["guess-feeds"],
    },
    "control-1y-default": {
      id: "control-1y-default",
      kind: "outcome",
      title: "Chronological by default",
      timeLabel: "One year",
      body: [
        "Time spent falls substantially. Many users switch back to the recommended feed; many others simply use the app less.",
        "Advertisers cut budgets. Some news organisations gain reach; so do several prolific accounts spreading low-quality content.",
      ],
      reactions: [
        { stakeholderId: "advertisers", stance: "opposed", reaction: "Move spending to platforms with more engaged audiences." },
        { stakeholderId: "users", stance: "mixed", reaction: "Some feel more in control; others find the feed cluttered." },
        { stakeholderId: "researchers", stance: "supportive", reaction: "See a rare natural experiment and ask for data to study it." },
      ],
      outcome: {
        immediate: ["Less algorithmic influence on what people see first.", "Sharp revenue fall."],
        unintended: ["Content from the most frequent posters, including unreliable sources, gains visibility."],
      },
      metrics: { wellbeing: 1, engagement: -1, revenue: -2, information: -1, autonomy: 2, trust: 1, scrutiny: -1 },
      next: "control-end-default",
    },
    "control-end-default": {
      id: "control-end-default",
      kind: "ending",
      title: "The bold experiment",
      timeLabel: "Two years",
      body: [
        "Murmur is smaller but distinctive. It cut back on algorithmic curation further than any major rival, and researchers study it closely.",
        "The results do not support simple stories. Some users feel better; information quality did not clearly improve; much of the lost attention moved to competitors' algorithmic feeds.",
      ],
      outcome: {
        longTerm: ["A visible alternative to engagement-driven design.", "A much smaller business."],
        unintended: ["Unilateral change shifted attention to rivals rather than reducing it."],
      },
      metrics: { wellbeing: 1, engagement: -1, revenue: -2, information: -1, autonomy: 2, trust: 1, scrutiny: -1 },
    },
    "control-1y-improve": {
      id: "control-1y-improve",
      kind: "outcome",
      title: "Steering the algorithm",
      timeLabel: "One year",
      body: [
        "Simplified prompts like “Show me less of this” are used by a growing share of users. The recommended feed adapts to stated preferences as well as behaviour.",
        "Engagement stays close to its old level. Critics note that the system still decides how much weight to give what users say compared with what they do.",
      ],
      reactions: [
        { stakeholderId: "users", stance: "supportive", reaction: "Like feeling they can shape their own feed." },
        { stakeholderId: "families", stance: "mixed", reaction: "Parents want stronger defaults for children, not just tools." },
        { stakeholderId: "regulators", stance: "mixed", reaction: "Welcome the tools; question whether defaults for minors go far enough." },
      ],
      outcome: {
        immediate: ["More user influence over the recommended feed.", "Commercial position maintained."],
        unintended: ["Stated preferences and actual behaviour often conflict, and the company decides which wins."],
      },
      metrics: { wellbeing: 1, engagement: 1, revenue: 1, information: 0, autonomy: 1, trust: 1, scrutiny: 0 },
      next: "control-end-improve",
    },
    "control-end-improve": {
      id: "control-end-improve",
      kind: "ending",
      title: "Choice by design",
      timeLabel: "Two years",
      body: [
        "Murmur's feed now listens to what users say they want, not only to what they click. Several rivals copy the controls.",
        "The deeper question remains unresolved: when people's stated wishes and their behaviour disagree, which should an AI system serve?",
      ],
      outcome: {
        longTerm: ["Users have more say over the algorithm.", "Engagement remains the main business model."],
        unintended: ["Responsibility for well-being shifts partly onto users' own settings."],
      },
      metrics: { wellbeing: 1, engagement: 1, revenue: 1, information: 0, autonomy: 1, trust: 1, scrutiny: 0 },
    },
  },
  reflection: [
    "What did you assume about whether users' clicks show what is good for them?",
    "How did you act when the evidence about harm was uncertain? Would you decide differently if the evidence were stronger, or weaker?",
    "Who gained and who lost in your path: users, teenagers, creators, advertisers or the company?",
  ],
  discussion: [
    "Should social media companies decide what counts as “quality” content? If not them, who?",
    "Is offering users a choice enough, or do defaults matter more?",
    "Should rules for teenagers' feeds be different from rules for adults? Why?",
  ],
  sources: pick("surgeonGeneralSocial", "euDsa", "huszarAmplification", "guessFeeds"),
  related: {
    scenarios: ["schools-ban-genai", "agents-consequential-decisions", "private-data-training"],
  },
};
