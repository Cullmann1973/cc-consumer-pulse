export interface MetricCard {
  label: string;
  value: string;
  change: string;
  changeType: "positive" | "negative" | "neutral";
  subtext: string;
}

export interface Issue {
  id: number;
  title: string;
  count: number;
  products: string;
  change: string;
  changeType: "positive" | "negative" | "neutral";
}

export interface Feedback {
  id: number;
  product: string;
  brand: string;
  category: string;
  time: string;
  platform: "Amazon" | "Reddit" | "TikTok" | "Internal";
  content: string;
  sentiment: "positive" | "negative" | "neutral";
}

export interface TrendData {
  date: string;
  positive: number;
  negative: number;
  neutral: number;
}

export const metrics: MetricCard[] = [
  {
    label: "Total Feedback",
    value: "12,847",
    change: "+8%",
    changeType: "positive",
    subtext: "vs last month",
  },
  {
    label: "Positive",
    value: "8,234",
    change: "+12%",
    changeType: "positive",
    subtext: "vs last month",
  },
  {
    label: "Needs Attention",
    value: "1,456",
    change: "-5%",
    changeType: "positive",
    subtext: "vs last month",
  },
  {
    label: "Trending Issues",
    value: "23",
    change: "+3",
    changeType: "negative",
    subtext: "vs last month",
  },
];

export const issues: Issue[] = [
  {
    id: 1,
    title: "Pump Mechanism Failures",
    count: 156,
    products: "Various Serums",
    change: "+23%",
    changeType: "negative",
  },
  {
    id: 2,
    title: "Leaking During Shipping",
    count: 89,
    products: "Liquid Products",
    change: "+12%",
    changeType: "negative",
  },
  {
    id: 3,
    title: "Color Inconsistency",
    count: 67,
    products: "Lipsticks & Foundations",
    change: "-5%",
    changeType: "positive",
  },
];

export const recentFeedback: Feedback[] = [
  {
    id: 1,
    product: "Hydra Glow Serum",
    brand: "Luxe Skin",
    category: "Packaging Leak",
    time: "2 hours ago",
    platform: "Amazon",
    content: "Pump mechanism failed after 2 weeks. Product leaked in my bag.",
    sentiment: "negative",
  },
  {
    id: 2,
    product: "Vitamin C Booster",
    brand: "Pure Botanics",
    category: "Product Quality",
    time: "3 hours ago",
    platform: "Internal",
    content: "Amazing results! My skin looks brighter after just one week.",
    sentiment: "positive",
  },
  {
    id: 3,
    product: "Night Repair Cream",
    brand: "Chris Cosmetics",
    category: "Texture",
    time: "5 hours ago",
    platform: "Reddit",
    content: "Good product but wish it absorbed faster. A bit sticky.",
    sentiment: "neutral",
  },
  {
    id: 4,
    product: "Matte Lipstick",
    brand: "Studio Color",
    category: "Color Match",
    time: "6 hours ago",
    platform: "TikTok",
    content: "Color looks different than shown online. Very disappointing.",
    sentiment: "negative",
  },
  {
    id: 5,
    product: "All Day Foundation",
    brand: "Chris Cosmetics",
    category: "Performance",
    time: "8 hours ago",
    platform: "Amazon",
    content: "Best foundation I've ever used. Lasts all day!",
    sentiment: "positive",
  },
  {
    id: 6,
    product: "Daily Moisture Balance",
    brand: "Luxe Skin",
    category: "Packaging",
    time: "10 hours ago",
    platform: "Reddit",
    content: "Love the new packaging. Much easier to use.",
    sentiment: "positive",
  },
];

export const trendData: TrendData[] = [
  { date: "Jan 1", positive: 250, negative: 45, neutral: 80 },
  { date: "Jan 8", positive: 280, negative: 52, neutral: 75 },
  { date: "Jan 15", positive: 310, negative: 48, neutral: 90 },
  { date: "Jan 22", positive: 295, negative: 55, neutral: 85 },
  { date: "Jan 29", positive: 340, negative: 42, neutral: 78 },
  { date: "Feb 5", positive: 380, negative: 38, neutral: 92 },
  { date: "Feb 12", positive: 420, negative: 35, neutral: 88 },
];

export const brandDistribution = [
  { name: "Chris Cosmetics", value: 35, color: "#6366f1" },
  { name: "Luxe Skin", value: 28, color: "#a855f7" },
  { name: "Studio Color", value: 18, color: "#ec4899" },
  { name: "Pure Botanics", value: 12, color: "#f59e0b" },
  { name: "Other", value: 7, color: "#22c55e" },
];
