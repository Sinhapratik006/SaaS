export const FAQS = [
  ["Where does the channel data come from?", "The analyzer reads your public channel page and recent uploads at request time, then reasons over what it finds. It never guesses at numbers it cannot see, so anything it is unsure about is marked as such."],
  ["Will the Reddit posts get me banned?", "Nothing gets you banned except breaking a subreddit's rules. The generator writes the draft; you still read the sidebar, post from an account with real history, and disclose affiliation where the sub requires it. Promotional mode leaves the disclosure line in by default."],
  ["Does the naturalness score come from an AI?", "No. It is computed in your browser from measurable properties of the text: sentence-length variance, stock-phrase hits, em-dash count, contraction and adverb density. You can see every flag it raised."],
  ["What happens to my drafts?", "Generations live in your workspace history. Delete one and it is gone. We do not train on your content."],
  ["Can I cancel anytime?", "Yes. Billing runs through Dodo Payments and cancelling stops the next renewal. You keep Premium until the period ends."],
];

export const FREE_FEATURES = [
  "10 credits per day",
  "2 channel analyses a month",
  "5 Reddit drafts a day",
  "5 LinkedIn DMs a day",
  "Standard model",
  "History kept for 30 days",
];

export const PREMIUM_FEATURES = [
  "Unlimited generations",
  "Advanced model on every tool",
  "Priority queue",
  "Full channel analysis including competitors",
  "All 15 tools",
  "Premium templates",
  "Export to CSV and Markdown",
  "Support within one business day",
];

export const UPGRADE_FEATURES = [
  "Unlimited generations across all 15 tools",
  "Advanced model and priority queue",
  "Full competitor breakdown in channel analysis",
  "CSV and Markdown export",
  "Support within one business day",
];

export const SMALL_TOOL_NAMES = [
  "Viral hooks", "Video scripts", "Thumbnail text", "X threads",
  "IG captions", "Content repurposer", "Content calendar", "Keyword + hashtag sets",
];

// Reddit tool
export const SUBS = ["r/SaaS", "r/Entrepreneur", "r/webdev", "r/marketing", "r/startups", "r/productivity", "r/india"];
export const TONES = ["Casual", "Storytelling", "Informative", "Funny", "Blunt"];

// LinkedIn tool
export const GOALS = ["Networking", "Sales", "Partnership", "Hiring", "Mentorship", "Job opportunity"];
export const DM_TONES = ["Professional", "Friendly", "Confident", "Short", "Premium"];

// YouTube tool
export const YT_GOALS = ["Grow subscribers", "More watch time", "Start monetizing", "Reach a new audience"];

export const DAILY_CREDITS = 10;
