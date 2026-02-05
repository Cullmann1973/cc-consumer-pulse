"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  MessageSquare,
  AlertCircle,
  ThumbsUp,
  ThumbsDown,
  Minus,
  Filter,
  Search,
  RefreshCw,
  ExternalLink,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  metrics,
  issues,
  recentFeedback,
  trendData,
  brandDistribution,
  type Feedback,
} from "@/lib/sample-data";

// Platform icon component
function PlatformBadge({ platform }: { platform: Feedback["platform"] }) {
  const colors: Record<string, string> = {
    Amazon: "text-[#ff9900] bg-[#ff9900]/10",
    Reddit: "text-[#ff4500] bg-[#ff4500]/10",
    TikTok: "text-[#ff0050] bg-[#ff0050]/10",
    Internal: "text-[#6366f1] bg-[#6366f1]/10",
  };

  return (
    <span className={`px-2 py-0.5 rounded text-xs font-medium ${colors[platform]}`}>
      {platform}
    </span>
  );
}

// Sentiment badge component
function SentimentBadge({ sentiment }: { sentiment: Feedback["sentiment"] }) {
  const styles = {
    positive: "badge-positive",
    negative: "badge-negative",
    neutral: "badge-neutral",
  };

  const icons = {
    positive: ThumbsUp,
    negative: ThumbsDown,
    neutral: Minus,
  };

  const Icon = icons[sentiment];

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs ${styles[sentiment]}`}>
      <Icon className="w-3 h-3" />
      {sentiment.charAt(0).toUpperCase() + sentiment.slice(1)}
    </span>
  );
}

// Metric card component
function MetricCard({
  label,
  value,
  change,
  changeType,
  subtext,
  index,
}: {
  label: string;
  value: string;
  change: string;
  changeType: "positive" | "negative" | "neutral";
  subtext: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="glass-card rounded-xl p-5 overflow-hidden"
    >
      <p className="text-[#a3a3a3] text-sm truncate">{label}</p>
      <div className="mt-2 flex flex-wrap items-end gap-x-3 gap-y-1">
        <span className="text-2xl sm:text-3xl font-bold">{value}</span>
        <span
          className={`text-xs sm:text-sm flex items-center gap-1 ${
            changeType === "positive"
              ? "text-green-400"
              : changeType === "negative"
              ? "text-red-400"
              : "text-[#a3a3a3]"
          }`}
        >
          {changeType === "positive" ? (
            <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
          ) : changeType === "negative" ? (
            <TrendingDown className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
          ) : null}
          {change}
        </span>
      </div>
      <p className="text-xs text-[#666] mt-1 truncate">{subtext}</p>
    </motion.div>
  );
}

export default function ConsumerPulsePage() {
  const [filter, setFilter] = useState<"all" | "positive" | "negative" | "neutral">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFeedback = recentFeedback.filter((fb) => {
    if (filter !== "all" && fb.sentiment !== filter) return false;
    if (searchQuery && !fb.content.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="border-b border-[#262626] bg-[#0f0f0f]/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <button
            onClick={() => window.close()}
            className="inline-flex items-center gap-2 px-3 py-1.5 mb-3 text-[#a3a3a3] hover:text-white bg-[#1a1a1a] hover:bg-[#262626] border border-[#333] rounded-lg transition-all group text-sm cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Portfolio</span>
          </button>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6366f1] to-[#a855f7] flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">
                  <span className="text-[#a3a3a3]">Chris Cosmetics AI</span>
                </h1>
                <p className="text-sm gradient-text font-semibold">Voice of Consumer Translator</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="p-2 hover:bg-[#1a1a1a] rounded-lg transition-colors">
                <RefreshCw className="w-5 h-5 text-[#a3a3a3]" />
              </button>
              <span className="text-xs text-[#666]">Last updated: 5 min ago</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {metrics.map((metric, index) => (
            <MetricCard key={metric.label} {...metric} index={index} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Issues Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 glass-card rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Top Issues Requiring Attention</h3>
              <span className="text-xs text-[#666]">Last 30 days</span>
            </div>

            <div className="space-y-4">
              {issues.map((issue, index) => (
                <motion.div
                  key={issue.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="flex items-center justify-between p-4 bg-[#0f0f0f] rounded-lg hover:bg-[#1a1a1a] transition-colors cursor-pointer gap-3 overflow-hidden"
                >
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-red-500/10 flex items-center justify-center flex-shrink-0">
                      <AlertCircle className="w-5 h-5 sm:w-6 sm:h-6 text-red-400" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-medium truncate">{issue.title}</h4>
                      <p className="text-sm text-[#666] truncate">{issue.products}</p>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-xl sm:text-2xl font-bold">{issue.count}</p>
                    <p className="text-xs text-[#666]">reports</p>
                  </div>
                  <span
                    className={`text-sm flex-shrink-0 ${
                      issue.changeType === "positive" ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {issue.change}
                    <span className="text-[#666] text-xs block">vs prev month</span>
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Brand Distribution Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="glass-card rounded-xl p-6"
          >
            <h3 className="text-lg font-bold mb-4">Feedback by Brand</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={brandDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={70}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {brandDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1a1a1a",
                      border: "1px solid #333",
                      borderRadius: "8px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {brandDistribution.map((brand) => (
                <div key={brand.name} className="flex items-center gap-2 text-xs">
                  <div className="w-3 h-3 rounded" style={{ backgroundColor: brand.color }} />
                  <span className="text-[#a3a3a3]">{brand.name}</span>
                  <span className="text-white font-medium">{brand.value}%</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Sentiment Trend Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-card rounded-xl p-6 mt-6"
        >
          <h3 className="text-lg font-bold mb-4">Sentiment Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="date" tick={{ fill: "#666", fontSize: 12 }} axisLine={{ stroke: "#333" }} />
                <YAxis tick={{ fill: "#666", fontSize: 12 }} axisLine={{ stroke: "#333" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1a1a1a",
                    border: "1px solid #333",
                    borderRadius: "8px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="positive"
                  stackId="1"
                  stroke="#22c55e"
                  fill="#22c55e"
                  fillOpacity={0.3}
                />
                <Area
                  type="monotone"
                  dataKey="neutral"
                  stackId="1"
                  stroke="#a3a3a3"
                  fill="#a3a3a3"
                  fillOpacity={0.3}
                />
                <Area
                  type="monotone"
                  dataKey="negative"
                  stackId="1"
                  stroke="#ef4444"
                  fill="#ef4444"
                  fillOpacity={0.3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-green-500" />
              <span className="text-xs text-[#a3a3a3]">Positive</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-[#a3a3a3]" />
              <span className="text-xs text-[#a3a3a3]">Neutral</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-red-500" />
              <span className="text-xs text-[#a3a3a3]">Negative</span>
            </div>
          </div>
        </motion.div>

        {/* Recent Feedback Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="glass-card rounded-xl p-6 mt-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h3 className="text-lg font-bold">Recent Consumer Feedback</h3>

            <div className="flex items-center gap-3">
              {/* Search */}
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#666]" />
                <input
                  type="text"
                  placeholder="Search feedback..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-4 py-2 bg-[#0f0f0f] border border-[#333] rounded-lg text-sm focus:border-[#6366f1] focus:outline-none transition-colors w-48"
                />
              </div>

              {/* Filter */}
              <div className="flex items-center gap-1 p-1 bg-[#0f0f0f] rounded-lg">
                {(["all", "positive", "negative", "neutral"] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-3 py-1.5 text-xs rounded transition-colors ${
                      filter === f
                        ? "bg-[#6366f1] text-white"
                        : "text-[#a3a3a3] hover:text-white"
                    }`}
                  >
                    {f.charAt(0).toUpperCase() + f.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <AnimatePresence>
              {filteredFeedback.map((feedback, index) => (
                <motion.div
                  key={feedback.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ delay: index * 0.05 }}
                  className="p-4 bg-[#0f0f0f] rounded-lg hover:bg-[#1a1a1a] transition-colors"
                >
                  <div className="flex items-start justify-between mb-2 gap-2">
                    <div className="min-w-0 flex-1">
                      <h4 className="font-medium truncate">{feedback.product}</h4>
                      <p className="text-xs text-[#666] truncate">
                        {feedback.brand} | {feedback.category}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-xs text-[#666]">{feedback.time}</span>
                      <PlatformBadge platform={feedback.platform} />
                    </div>
                  </div>
                  <p className="text-sm text-[#a3a3a3] my-3">&quot;{feedback.content}&quot;</p>
                  <SentimentBadge sentiment={feedback.sentiment} />
                </motion.div>
              ))}
            </AnimatePresence>

            {filteredFeedback.length === 0 && (
              <p className="text-center text-[#666] py-8">No feedback matches your filters</p>
            )}
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="border-t border-[#262626] mt-16 py-6 text-center text-[#666] text-sm">
        <p>Chris Cosmetics | Consumer Pulse Demo | Not for production use</p>
      </footer>
    </main>
  );
}
