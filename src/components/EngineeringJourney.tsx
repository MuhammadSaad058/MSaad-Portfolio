import SectionHeading from "@/components/SectionHeading";
import { Briefcase, Calendar, MapPin, Building, GraduationCap, ChevronRight } from "lucide-react";

const EngineeringJourney = () => {
  const experiences = [
    {
      role: "Mobile App Developer",
      company: "Mubbits",
      location: "Islamabad, Pakistan",
      period: "Oct 2024 – Present",
      status: "Current Position",
      description:
        "Leading cross-platform mobile engineering for startup clients worldwide using React Native and Flutter. Architecting high-converting UI/UX, low-latency live streaming, and robust backend integrations.",
      highlights: [
        "Architected scalable mobile solutions integrating Agora WebRTC, Google Maps API, and real-time geolocation.",
        "Implemented biometric authentication, barcode/QR scanning, push notifications, and in-app purchase billing.",
        "Utilized Firebase & Supabase for authentication, Firestore sync, cloud functions, and real-time messaging.",
        "Managed the full lifecycle: build pipelines, TestFlight distribution, Apple App Store & Google Play releases.",
      ],
      technologies: ["React Native", "Flutter", "TypeScript", "Dart", "Agora WebRTC", "Firebase", "Supabase", "Riverpod", "Redux Toolkit"],
    },
    {
      role: "React Native Developer",
      company: "Agronomics Pvt. Ltd.",
      location: "Islamabad, Pakistan",
      period: "Jul 2024 – Sep 2024",
      status: "Contract",
      description:
        "Developed cross-platform mobile applications using React Native, TypeScript, and JavaScript, focusing on responsiveness and offline data synchronization.",
      highlights: [
        "Integrated Firebase real-time database and REST APIs with caching and error boundaries.",
        "Engineered global state management with Redux Toolkit and Context API.",
        "Optimized render cycles and layout performance across budget Android devices.",
      ],
      technologies: ["React Native", "TypeScript", "JavaScript", "Firebase", "Redux Toolkit"],
    },
  ];

  const education = [
    {
      degree: "BS Software Engineering",
      institution: "COMSATS University Islamabad",
      period: "2020 – 2024",
      location: "Islamabad, Pakistan",
      highlights: "Core studies in Mobile Application Development, Data Structures & Algorithms, Object-Oriented Software Engineering, and Database Management Systems.",
    },
    {
      degree: "FSc Pre-Engineering",
      institution: "Punjab Group of Colleges",
      period: "2018 – 2020",
      location: "Pakistan",
      highlights: "Strong foundational training in Mathematics, Physics, and analytical logic.",
    },
  ];

  return (
    <section id="experience" className="py-16 lg:py-24 relative bg-mist border-t border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="mb-10 lg:mb-14">
          <SectionHeading title={<>Experience and education</>} subtitle={<>Where I have worked and what I studied.</>} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Work Experience (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-center gap-2 text-sm font-bold font-heading text-brand mb-6">
              <Briefcase className="w-4 h-4" />
              <span>Work</span>
            </div>

            <div className="space-y-6">
              {experiences.map((exp, idx) => (
                <div
                  key={idx}
                  className="p-6 sm:p-7 rounded-xl bg-white border border-line hover:border-brand/30 transition-all duration-300"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-xl font-bold font-heading text-ink">
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-2 text-brand text-sm font-semibold mt-0.5">
                        <Building className="w-3.5 h-3.5" />
                        <span>{exp.company}</span>
                      </div>
                    </div>
                    <span className="text-sm font-semibold px-2.5 py-1 rounded-full bg-brand-soft text-brand border border-brand/30">
                      {exp.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm text-soft mb-4">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-soft" />
                      <span>{exp.period}</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-soft" />
                      <span>{exp.location}</span>
                    </span>
                  </div>

                  <p className="text-sm text-body leading-relaxed mb-4">
                    {exp.description}
                  </p>

                  <div className="space-y-2 mb-5">
                    {exp.highlights.map((h, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2 text-sm text-soft leading-normal">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand mt-1.5 flex-shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-line">
                    {exp.technologies.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-sm font-semibold text-body bg-mist border border-line px-2 py-0.5 rounded-md"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Academic Rigor (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2 text-sm font-bold font-heading text-brand mb-6">
              <GraduationCap className="w-4 h-4" />
              <span>Education</span>
            </div>

            <div className="space-y-6">
              {education.map((edu, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-xl bg-white border border-line hover:border-brand/30 transition-all"
                >
                  <div className="text-sm font-semibold text-brand mb-1">
                    {edu.period}
                  </div>
                  <h4 className="text-lg font-bold font-heading text-ink">
                    {edu.degree}
                  </h4>
                  <div className="text-sm font-medium text-body mb-3">
                    {edu.institution}
                  </div>
                  <p className="text-sm text-soft leading-relaxed">
                    {edu.highlights}
                  </p>
                </div>
              ))}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default EngineeringJourney;

