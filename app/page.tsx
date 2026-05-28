import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import Problem from "@/components/Problem";
import HowItWorks from "@/components/HowItWorks";
import About from "@/components/About";
import Numbers from "@/components/Numbers";
import AuditForm from "@/components/AuditForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Mesh background */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 15% 5%, rgba(0,255,136,0.08) 0%, transparent 60%), radial-gradient(ellipse 55% 45% at 85% 85%, rgba(0,212,255,0.07) 0%, transparent 55%), radial-gradient(ellipse 35% 35% at 55% 25%, rgba(120,60,255,0.04) 0%, transparent 50%)",
        }}
      />
      {/* Grid overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 90% 70% at 50% 0%, black 20%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 70% at 50% 0%, black 20%, transparent 75%)",
        }}
      />
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Problem />
        <HowItWorks />
        <About />
        <Numbers />
        <AuditForm />
      </main>
      <Footer />
    </>
  );
}
