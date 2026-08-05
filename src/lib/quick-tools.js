import {
  Zap, Type, AlignLeft, Wand2, Linkedin, Hash, PenLine, Scissors,
  Calendar, TrendingUp, Search,
} from "lucide-react";

/**
 * Each entry drives the whole small-tool screen: the fields rendered on the
 * left, the prompt sent to the model, and whether the model gets web search.
 * fields: [key, label, type, options?]  where type is "area" | "chips" | "input"
 */
export const QUICK = [
  {
    id: "hooks",
    icon: Zap,
    name: "Viral hooks",
    desc: "First three seconds, ten ways.",
    fields: [["topic", "Topic or video idea", "area"], ["platform", "Platform", "chips", ["YouTube", "Shorts", "Reels", "X"]]],
    ask: v => `Write 10 opening hooks for ${v.platform} about: ${v.topic}. Each under 15 words, spoken aloud, no clickbait that the content can't pay off. Return JSON: {"items":["..."]}`,
  },
  {
    id: "titles",
    icon: Type,
    name: "YouTube titles",
    desc: "Twelve packaged titles under 60 characters.",
    fields: [["topic", "What the video is about", "area"]],
    ask: v => `Write 12 YouTube titles under 60 characters for: ${v.topic}. Mix curiosity, outcome and specificity. Return JSON: {"items":["..."]}`,
  },
  {
    id: "script",
    icon: AlignLeft,
    name: "Video script",
    desc: "Hook, beats, and an ending that holds.",
    fields: [["topic", "Video topic", "area"], ["length", "Length", "chips", ["60 sec", "5 min", "10 min"]]],
    ask: v => `Write a ${v.length} video script outline for: ${v.topic}. Return JSON: {"items":["each item is a beat labelled with its timestamp and the line to say"]}`,
  },
  {
    id: "thumb",
    icon: Wand2,
    name: "Thumbnail text",
    desc: "Three to five words that survive at phone size.",
    fields: [["topic", "Video topic", "area"]],
    ask: v => `Write 10 thumbnail text options for: ${v.topic}. Max 5 words each, readable at 120px wide. Return JSON: {"items":["..."]}`,
  },
  {
    id: "lipost",
    icon: Linkedin,
    name: "LinkedIn post",
    desc: "A post with a hook that stops the scroll.",
    fields: [["topic", "What you want to say", "area"], ["tone", "Tone", "chips", ["Story", "Contrarian", "Teaching", "Announcement"]]],
    ask: v => `Write a LinkedIn post, ${v.tone} tone, about: ${v.topic}. Short lines, one idea per line, no hashtag spam, no em-dashes. Return JSON: {"items":["the full post as one string","one alternative version"]}`,
  },
  {
    id: "thread",
    icon: Hash,
    name: "X thread",
    desc: "Numbered, self-contained, ends on a turn.",
    fields: [["topic", "Thread topic", "area"]],
    ask: v => `Write an 8-post X thread about: ${v.topic}. Each post under 280 chars and readable alone. Return JSON: {"items":["..."]}`,
  },
  {
    id: "caption",
    icon: PenLine,
    name: "Instagram caption",
    desc: "Caption plus the hashtag set.",
    fields: [["topic", "What the post shows", "area"]],
    ask: v => `Write 5 Instagram captions for a post about: ${v.topic}, and a set of 15 relevant hashtags as the last item. Return JSON: {"items":["..."]}`,
  },
  {
    id: "repurpose",
    icon: Scissors,
    name: "Repurposer",
    desc: "One video becomes a post, a thread and a Reddit draft.",
    fields: [["source", "Paste the transcript, description or key points", "area"]],
    ask: v => `Repurpose this into four assets: a LinkedIn post, an X thread opener, a Reddit post title and body that gives value without linking, and 3 Shorts hooks. Source: ${v.source}. Return JSON: {"items":["each asset as one labelled string"]}`,
  },
  {
    id: "calendar",
    icon: Calendar,
    name: "Content calendar",
    desc: "Four weeks, laid out by pillar.",
    fields: [["niche", "Your niche", "area"], ["cadence", "Posts per week", "chips", ["2", "3", "5"]]],
    ask: v => `Build a 4-week content calendar for a creator in ${v.niche} posting ${v.cadence} times a week. Return JSON: {"items":["each item is one week: pillar, then the slots with titles"]}`,
  },
  {
    id: "trends",
    icon: TrendingUp,
    name: "Trending topics",
    desc: "What is moving in your niche right now.",
    fields: [["niche", "Niche", "area"]],
    ask: v => `What is genuinely getting attention in ${v.niche} right now? Search the web. Return JSON: {"items":["each item: the topic, then why it is moving, then the angle a creator could take"]}`,
    search: true,
  },
  {
    id: "keywords",
    icon: Search,
    name: "SEO keywords",
    desc: "Search terms with the intent behind them.",
    fields: [["topic", "Topic", "area"]],
    ask: v => `Give 15 search keywords for content about: ${v.topic}. For each, note the intent in three words. Return JSON: {"items":["..."]}`,
  },
  {
    id: "hashtags",
    icon: Hash,
    name: "Hashtag sets",
    desc: "Three sets sized by reach.",
    fields: [["topic", "Topic", "area"], ["platform", "Platform", "chips", ["Instagram", "LinkedIn", "X", "TikTok"]]],
    ask: v => `Build 3 hashtag sets for ${v.platform} about ${v.topic}: broad reach, mid-size, and niche. Return JSON: {"items":["each set as one labelled string"]}`,
  },
];

export const getQuickTool = id => QUICK.find(t => t.id === id) || null;
