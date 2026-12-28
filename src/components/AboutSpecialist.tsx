import { Download, Github, Linkedin } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";
import { trackEvent } from "@/lib/analytics";

const facts = [
  { label: "Based in", value: "Islamabad / Lahore, Pakistan" },
  { label: "Education", value: "BS Software Engineering, COMSATS University Islamabad" },
  { label: "Current role", value: "Mobile App Developer at Mubbits" },
];

const skillGroups = [
  { name: "Web", skills: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "HTML5 / CSS3", "Responsive UI"] },
  { name: "Mobile", skills: ["React Native", "Flutter", "Expo", "Reanimated 3", "React Navigation", "GoRouter"] },
  { name: "Backend & data", skills: ["Firebase Firestore", "Supabase", "Node.js REST APIs", "SQL / PostgreSQL", "MongoDB", "Agora WebRTC SFU"] },
  { name: "State & architecture", skills: ["Redux Toolkit", "Zustand", "Riverpod", "BLoC", "Context API", "TanStack Query"] },
  { name: "Game development", skills: ["Real-time multiplayer", "Reanimated 3", "Gesture Handler", "Supabase Realtime", "Leaderboards & progression"] },
  { name: "AI-assisted development", skills: ["Cursor", "Google Antigravity", "GitHub Copilot"] },
  { name: "Release", skills: ["App Store Connect", "Google Play Console", "TestFlight & CI/CD"] },
];

const linkClass =
  "inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-slate-100 border border-white/20 hover:border-white/40 hover:bg-white/[0.04] transition-colors";

const AboutSpecialist = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-16 lg:py-24 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title={t.about.title} subtitle={t.about.subtitle} />

        <div className="mt-10 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-7 space-y-5 text-slate-300 text-base sm:text-lg leading-relaxed">
            <p>
              I'm a software engineer with live apps on the App Store and Google Play. I take on the whole job, from first
              idea to release, whether you need a chatbot, a business website, a web app, a mobile app or a game.
            </p>
            <p>
              I have delivered 11+ production apps. That work covers backend APIs, database design with SQL, Firebase
              and Supabase, third-party services, and store deployment. I use AI-assisted tools such as Cursor and
              GitHub Copilot alongside solid engineering fundamentals to keep the results practical and maintainable.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-3">
              <a
                href="/Muhammad_Saad_CV.pdf"
                download
                onClick={() => trackEvent("resume_download", { source: "about_specialist" })}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-colors"
              >
                <Download className="w-4 h-4" />
                {t.about.downloadResume}
              </a>
              <a href="https://github.com/MuhammadSaad058" target="_blank" rel="noopener noreferrer me" className={linkClass}>
                <Github className="w-4 h-4" />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/muhammad-saad-5b2486204"
                target="_blank"
                rel="noopener noreferrer me"
                className={linkClass}
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
            </div>
          </div>

          <dl className="lg:col-span-5 divide-y divide-white/10 border-y border-white/10 self-start">
            {facts.map((fact) => (
              <div key={fact.label} className="py-4">
                <dt className="text-sm text-slate-400">{fact.label}</dt>
                <dd className="mt-0.5 font-semibold text-white">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <h3 className="mt-16 text-2xl font-bold font-heading text-white">Skills and tools</h3>
        <dl className="mt-6 divide-y divide-white/10 border-y border-white/10">
          {skillGroups.map((group) => (
            <div key={group.name} className="py-4 sm:grid sm:grid-cols-12 sm:gap-6">
              <dt className="sm:col-span-3 font-semibold text-white">{group.name}</dt>
              <dd className="mt-1 sm:mt-0 sm:col-span-9 text-slate-300 leading-relaxed">{group.skills.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default AboutSpecialist;
