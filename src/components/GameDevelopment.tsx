import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const skills = [
  {
    name: "Game feel at 60 FPS",
    detail: "Touch handling and animation run on the native UI thread with Reanimated 3 and Gesture Handler.",
  },
  {
    name: "Real-time multiplayer",
    detail: "Live matches and score sync over WebSockets with Supabase Realtime.",
  },
  {
    name: "Progression and competition",
    detail: "Tournaments, global leaderboards, achievements, XP and unlockable rewards.",
  },
  {
    name: "Publishing",
    detail: "Builds, store listing and release on Google Play.",
  },
];

const GameDevelopment = () => (
  <section id="game-development" className="py-16 lg:py-24 border-t border-white/[0.06]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-4">
          <img
            src="/tapwars-screen.webp"
            alt="Tap Wars mobile game title screen with purple boxing gloves on a gold background"
            width={714}
            height={1280}
            loading="lazy"
            decoding="async"
            className="w-full max-w-[300px] lg:max-w-none mx-auto rounded-3xl border border-white/10"
          />
        </div>
        <div className="lg:col-span-8">
          <SectionHeading
            title="Mobile game development"
            subtitle="I designed, built and published Tap Wars, a real-time multiplayer tapping game on Google Play. These are the game skills behind it."
          />
          <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-7">
            {skills.map((skill) => (
              <div key={skill.name}>
                <dt className="text-lg font-bold font-heading text-white">{skill.name}</dt>
                <dd className="mt-1 text-slate-400 leading-relaxed">{skill.detail}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-9 flex flex-col sm:flex-row gap-3">
            <Link
              to="/projects/tapwars"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-colors"
            >
              Read the Tap Wars case study
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://play.google.com/store/apps/details?id=com.tapwarsApp&hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-slate-100 border border-white/20 hover:border-white/40 hover:bg-white/[0.04] transition-colors"
            >
              <Play className="w-4 h-4 text-cyan-300" />
              Play it on Google Play
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default GameDevelopment;
