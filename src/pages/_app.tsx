import Navbar from "@/components/Navbar";
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { useRouter } from "next/router";

export default function App({ Component, pageProps }: AppProps) {
  const { pathname } = useRouter();
  
  if (pathname === "/404") {
    return <Component {...pageProps} />;
  }

  return (
    <>
      <Navbar />
      <div className="mt-16">
        <Component {...pageProps} />
      </div>
    </>
  );
}
