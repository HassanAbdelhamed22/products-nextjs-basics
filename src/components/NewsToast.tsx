import { useEffect } from "react";
import { toast } from "react-hot-toast";
import { X } from "lucide-react";
import { News } from "@/models/News";

interface NewsToastProps {
  news: News[];
}

export default function NewsToast({ news }: NewsToastProps) {
  useEffect(() => {
    if (!news || news.length === 0) return;

    const showRandomNews = () => {
      const randomNews = news[Math.floor(Math.random() * news.length)];

      toast.custom(
        (t) => (
          <div
            className={`${
              t.visible ? "animate-in fade-in slide-in-from-top-4" : "animate-out fade-out slide-out-to-top-4"
            } max-w-md w-full bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/60 shadow-xl rounded-2xl p-5 flex gap-4 pointer-events-auto relative`}
          >
            {/* Icon Container */}
            <div className="shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400">
              <span className="text-2xl">📢</span>
            </div>

            {/* Text content */}
            <div className="flex-1 min-w-0 pr-6">
              <span className="block text-[10px] font-extrabold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 mb-1">
                Breaking News
              </span>
              <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 mb-1 leading-snug">
                {randomNews.title}
              </h4>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed wrap-break-word">
                {randomNews.content}
              </p>
            </div>

            {/* Dismiss Button */}
            <button
              onClick={() => toast.dismiss(t.id)}
              className="absolute top-4 right-4 p-1.5 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ),
        {
          duration: 7000,
        }
      );
    };

    const initialTimeout = setTimeout(showRandomNews, 5000);

    const interval = setInterval(showRandomNews, 60000);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, [news]);

  return null;
}
