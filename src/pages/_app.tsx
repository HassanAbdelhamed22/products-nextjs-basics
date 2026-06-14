import Navbar from "@/components/Navbar";
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { useRouter } from "next/router";
import { Toaster } from "react-hot-toast";
import { useState, useEffect } from "react";
import NewsToast from "@/components/NewsToast";
import { News } from "@/models/News";

export default function App({ Component, pageProps }: AppProps) {
  const { pathname } = useRouter();
  const [globalNews, setGlobalNews] = useState<News[]>([]);

  useEffect(() => {
    if (pageProps.news && pageProps.news.length > 0) {
      setGlobalNews(pageProps.news);
    }
  }, [pageProps.news]);

  if (pathname === "/404") {
    return <Component {...pageProps} />;
  }

  return (
    <>
      <Navbar />
      <div className="mt-16">
        <Toaster
          position="top-right"
          toastOptions={{
            success: {
              style: {
                background: "#d1fae5",
                color: "#065f46",
                border: "1px solid #a7f3d0",
              },
            },
            error: {
              style: {
                background: "#fee2e2",
                color: "#991b1b",
                border: "1px solid #fecaca",
              },
            },
          }}
        />
        {/* Render the news toast globally on all pages */}
        <NewsToast news={globalNews} />
        <Component {...pageProps} />
      </div>
    </>
  );
}
