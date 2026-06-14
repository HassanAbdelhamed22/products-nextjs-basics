import { aboutValues } from "@/constants";
import React from "react";

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col gap-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
          We're on a Mission to{" "}
          <span className="bg-linear-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
            Redefine Online Shopping
          </span>
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          NovaMarket brings you a curated marketplace combining top-tier
          products, transparent user reviews, and stellar checkout experiences.
        </p>
      </div>

      {/* Grid of Values */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {aboutValues.map((value, idx) => (
          <div
            key={idx}
            className="p-8 bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/50 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200"
          >
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">
              {value.title}
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {value.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
