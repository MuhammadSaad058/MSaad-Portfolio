import { Bot, Gamepad2, Globe, LayoutDashboard, LucideIcon, MessageCircle, Smartphone, Workflow } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "@/components/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";
import { ServiceItem, servicesData } from "@/data/servicesData";
import { trackEvent } from "@/lib/analytics";

const icons: Record<ServiceItem["id"], LucideIcon> = {
  chatbots: Bot,
  websites: Globe,
  mobile: Smartphone,
  automation: Workflow,
  webapps: LayoutDashboard,
  games: Gamepad2,
};

const Services = () => {
  const { t } = useLanguage();

  return (
    <section id="services" className="py-16 lg:py-24 bg-mist border-t border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title={t.services.title} subtitle={t.services.subtitle} />

        <div className="mt-10 lg:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {servicesData.map((service) => {
            const Icon = icons[service.id];
            return (
              <div key={service.id} className="flex flex-col rounded-xl bg-white border border-line p-6 sm:p-7">
                <Icon className="w-7 h-7 text-brand" aria-hidden="true" />
                <h3 className="mt-5 text-xl font-bold font-heading text-ink">{service.title}</h3>
                <p className="mt-2 text-body leading-relaxed">{service.description}</p>
                <ul className="mt-4 mb-6 space-y-2 text-sm text-soft list-disc pl-4 marker:text-brand">
                  {service.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-col gap-3 border-t border-line pt-5 text-sm font-semibold">
                  {service.proof && (
                    <Link to={service.proof.href} className="text-brand hover:text-brand underline underline-offset-4">
                      {service.proof.label}
                    </Link>
                  )}
                  <a
                    href={`https://wa.me/923346664252?text=${encodeURIComponent(
                      `Hi Saad, I would like to talk about: ${service.title}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("contact_whatsapp", { source: `service_${service.id}` })}
                    className="inline-flex items-center gap-2 text-ink hover:text-brand transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-brand" />
                    Ask about this on WhatsApp
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
