export type JournalCategory = "Trending Explainer" | "Civic Deep Dive" | "Field Notes";

export interface JournalArticle {
  slug: string;
  code: string;
  category: JournalCategory;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  imageAlt: string;
  linkedStoryId?: string;
  verdict?: "Misleading Framing" | "Needs Context" | "Partially Confirmed" | "Field Guide";
  sourceCount: number;
  plainBrief: string;
  biasNote: string;
  sections: {
    heading: string;
    body: string;
    bullets?: string[];
  }[];
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: "municipal-water-tariff-draft-explained",
    code: "CVJ-014",
    category: "Trending Explainer",
    title: "Municipal Water Tariff Draft: What Actually Changes for Homes?",
    excerpt:
      "A viral forward warned of a 300% household bill spike starting Monday. Reading the actual 12-page draft circular tells a much calmer story.",
    date: "Dec 2026",
    readTime: "4 min read",
    image: "/story/panel_news_lens.webp",
    imageAlt: "Magnifying glass over newspaper revealing a clear bridge",
    linkedStoryId: "water-tariff",
    verdict: "Misleading Framing",
    sourceCount: 4,
    plainBrief:
      "The proposed 2.8× rate increase targets commercial and industrial bulk connections using over 50 KL/day. Standard domestic slabs under 20 KL/month remain unchanged, and a 30-day public consultation is open before any vote.",
    biasNote:
      "Social forwards turned a commercial bulk proposal into a panic headline about every household. Meanwhile, the official clarification skipped detailing how shared apartment meters will be categorized.",
    sections: [
      {
        heading: "How the rumour spread faster than the circular",
        body: "Within six hours of the municipal portal uploading its draft schedule, cropped screenshots of a single table column began circulating on messaging groups. Stripped of the table header specifying 'Bulk Commercial >50 KL/day', the multiplier looked like a universal hike taking effect immediately.",
      },
      {
        heading: "What the validated primary document says",
        body: "Cross-checking the draft notice against wire reporting and local resident associations confirms three concrete points:",
        bullets: [
          "Domestic connections consuming 0–20 KL/month retain their existing baseline tariff.",
          "The proposed 2.8× revision applies strictly to bulk commercial/industrial meters.",
          "No rate change takes effect before a 30-day objection window and a council vote.",
        ],
      },
      {
        heading: "The genuine open question worth watching",
        body: "Housing societies that draw water through a single shared bulk meter still need written confirmation that individual household exemptions carry over via sub-metering or flat count. That is the real civic detail obscured by the viral headline.",
      },
    ],
  },
  {
    slug: "ring-road-tree-felling-vs-viral-reel",
    code: "CVJ-012",
    category: "Trending Explainer",
    title: "Ring Road Widening: Checking the 312-Tree Tender Against Viral Reels",
    excerpt:
      "Night-time footage sparked claims that 4,000 heritage trees were disappearing overnight. Public tender records reveal a different number — and an open hearing.",
    date: "Dec 2026",
    readTime: "5 min read",
    image: "/story/panel_hazard.webp",
    imageAlt: "City commuter street scene highlighting urban infrastructure challenges",
    linkedStoryId: "ring-road",
    verdict: "Needs Context",
    sourceCount: 3,
    plainBrief:
      "Official forest records list 312 GPS-numbered trees along a 4.2 km widening corridor — 118 earmarked for felling and 194 for transplantation. Mandatory written public objections remain open for 15 days.",
    biasNote:
      "Viral clips paired real utility-shifting footage with inflated numbers, while contractor statements framed transplantation as zero loss without noting past survival rates.",
    sections: [
      {
        heading: "Where the viral clip came from",
        body: "Traffic police diversion logs match Tuesday night's clip to underground utility-cable relocation, not tree cutting. Yet the emotional voiceover turned it into proof of secret felling.",
      },
      {
        heading: "Numbers verified across primary records",
        body: "The active Forest Department inventory documents every affected tree individually by corridor marker:",
        bullets: [
          "312 total numbered trees between Km 14.0 and Km 18.2.",
          "118 proposed for felling and 194 proposed for transplantation.",
          "15-day public objection window remains open for citizens and RWAs.",
        ],
      },
      {
        heading: "Why transparency matters more than outrage",
        body: "When citizens file specific, data-backed objections during the open window — such as asking for 3-year survival audits on transplanted trees — public notices actually change outcomes far more reliably than inflated reels.",
      },
    ],
  },
  {
    slug: "why-public-tagging-beats-silent-portals",
    code: "CVJ-009",
    category: "Civic Deep Dive",
    title: "Why Tagging Governing Bodies Publicly Works Better Than Buried Portals",
    excerpt:
      "Closed grievance portals let issues sit invisible for months. Public, geo-tagged posts create shared memory — and calm social accountability.",
    date: "Nov 2026",
    readTime: "3 min read",
    image: "/story/panel_megaphone.webp",
    imageAlt: "Hand holding smartphone with megaphone pointing toward city hall",
    verdict: "Field Guide",
    sourceCount: 5,
    plainBrief:
      "Municipal agencies invest real attention into public social accounts because silence is visible to commuters, journalists, and neighbours simultaneously. Evidence plus location context makes a post impossible to wave away.",
    biasNote:
      "This article reflects Civic Vigilance's core product methodology drawn from field observations and community interviews.",
    sections: [
      {
        heading: "The quiet black hole of ticket numbers",
        body: "Almost every city offers an official form that responds with a long tracking code. Without public visibility, neighbours never know if twenty other people reported the same hazard yesterday — and urgent repairs blend into backlogs.",
      },
      {
        heading: "Anatomy of a post officials act on",
        body: "Across real community wins, the posts that draw rapid attention share four simple traits:",
        bullets: [
          "A clear photo captured at eye level with surrounding landmark context.",
          "Exact GPS coordinates or a map link so crews know where to look.",
          "Calm, factual phrasing free of personal abuse or partisan attacks.",
          "Direct tags to the right municipal or traffic handle, reinforced by neighbour upvotes.",
        ],
      },
    ],
  },
  {
    slug: "school-meal-audit-beyond-partisan-threads",
    code: "CVJ-007",
    category: "Field Notes",
    title: "Reading the District School Meal Audit Without the Partisan Spin",
    excerpt:
      "One side called the entire system collapsed; the other declared victory. Here is what the actual 42-school inspection memo recorded.",
    date: "Nov 2026",
    readTime: "4 min read",
    image: "/story/panel_community.webp",
    imageAlt: "Diverse community members gathered under a tree discussing civic updates",
    linkedStoryId: "school-audit",
    verdict: "Partially Confirmed",
    sourceCount: 3,
    plainBrief:
      "Inspectors sampled 42 out of 310 schools. 27 met all nutrition and kitchen checks, 9 received hygiene or record memos, and 6 saw grain supply delays. A 21-day re-inspection cycle is underway.",
    biasNote:
      "Partisan threads generalized 9 flagged kitchens to all 310 schools, while official notes highlighted the pass rate without addressing recurring vendor delays.",
    sections: [
      {
        heading: "Sample size changes the whole story",
        body: "A surprise inspection covering 13.5% of district schools gives a useful warning signal — not proof of total failure or total perfection. Keeping the denominator visible prevents both exaggeration and complacency.",
      },
      {
        heading: "What parents actually asked for",
        body: "Interviewed school-management committee parents skipped ideological slogans and asked for one practical fix: publicly posted weekly kitchen and delivery logs so gaps show up early.",
      },
    ],
  },
];

export const JOURNAL_CATEGORIES: ("All" | JournalCategory)[] = [
  "All",
  "Trending Explainer",
  "Civic Deep Dive",
  "Field Notes",
];
