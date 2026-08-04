import { BrowserRouter, Routes, Route } from "react-router";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { SkillsEducation } from "./components/SkillsEducation";
import { Work } from "./components/Work";
import { Contact } from "./components/Contact";
import { AuroraBackground } from "./components/AuroraBackground";
import CubaCaseStudy from "./pages/CubaCaseStudy";
import RewardMe from "./pages/RewardMe";
import StaraZagora from "./pages/StaraZagora";
import IAmETGames from "./pages/IAmETGames";

function PortfolioHome() {
  return (
    <div
      className="min-h-screen w-full overflow-x-hidden bg-[var(--brand-bg)] text-[var(--brand-text)] antialiased selection:bg-[var(--brand-primary)]/40"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <AuroraBackground />
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <SkillsEducation />
          <Work />
          <Contact />
        </main>
      </div>
    </div>
  );
}

const routerBasename = import.meta.env.BASE_URL.replace(/\/$/, "");

export default function App() {
  return (
    <BrowserRouter basename={routerBasename || undefined}>
      <Routes>
        <Route path="/" element={<PortfolioHome />} />
        <Route path="/projects/cuba-near-and-far" element={<CubaCaseStudy />} />
        <Route path="/projects/reward-me" element={<RewardMe />} />
        <Route path="/projects/stara-zagora-2032" element={<StaraZagora />} />
        <Route path="/projects/i-am-et-games" element={<IAmETGames />} />
      </Routes>
    </BrowserRouter>
  );
}
