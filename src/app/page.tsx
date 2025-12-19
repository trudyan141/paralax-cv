"use client";

import * as React from "react";
import LoadingScreen from "@/components/loading-screen";
import Header from "@/components/layout/header";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Technologies from "@/components/sections/technologies";
import Projects from "@/components/sections/projects";
import Faq from "@/components/sections/faq";
import Cta from "@/components/sections/cta";
import Footer from "@/components/layout/footer";

export default function Home() {
  const [loadingProgress, setLoadingProgress] = React.useState(0);
  const [isLoaded, setIsLoaded] = React.useState(false);

  const handleProgress = (progress: number) => {
    setLoadingProgress(progress);
  };

  const handleLoaded = () => {
    // A small delay to ensure the final 100% is visible before fading out
    setTimeout(() => {
      setIsLoaded(true);
    }, 500);
  };

  return (
    <>
      {!isLoaded && (
        <LoadingScreen
          progress={loadingProgress}
        />
      )}
      <div className={`transition-opacity duration-1000 ${isLoaded ? "opacity-100" : "opacity-0"}`}>
        <Header />
        <main>
          <Hero onProgress={handleProgress} onLoaded={handleLoaded} />
          <About />
          <Technologies />
          <Projects />
          <Faq />
          <Cta />
        </main>
        <Footer />
      </div>
    </>
  );
}
