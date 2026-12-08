import { About } from "./components/About";
import { Footer } from "./components/Footer";
import { Founders } from "./components/Founders";
import { Hero } from "./components/Hero";
import { Learning } from "./components/Learning";
import { SiteHeader } from "./components/SiteHeader";
import { RegistrationBanner } from "./components/RegistrationBanner";
import { Waitlist } from "./components/Waitlist";
import { Why } from "./components/Why";

export function App() {
  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[100] -translate-y-24 border border-ink bg-paper px-4 py-3 text-sm font-semibold text-ink transition-transform duration-200 focus:translate-y-0"
      >
        Skip to content
      </a>

      <SiteHeader />
      <RegistrationBanner />

      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Learning />
        <Why />
        <Founders />
        <Waitlist />
      </main>

      <Footer />
    </>
  );
}
