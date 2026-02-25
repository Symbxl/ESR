import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "HVAC, Plumbing & Electrical Services",
  description:
    "ESR Heating, Cooling & Refrigeration offers complete HVAC, plumbing, and electrical services in Kansas City. Heating, AC, refrigeration, ductwork, mini splits, and more. Call (816) 288-9860.",
};

const hvacServices = [
  {
    name: "Air Conditioners",
    description: "Installation, repair, and maintenance of central air conditioning systems for homes and businesses.",
  },
  {
    name: "Furnaces",
    description: "Gas and electric furnace installation, repair, tune-ups, and seasonal maintenance to keep you warm.",
  },
  {
    name: "Heat Pumps",
    description: "Energy-efficient heat pump systems that provide both heating and cooling for year-round comfort.",
  },
  {
    name: "Mini Splits",
    description: "Ductless mini split installation for targeted heating and cooling in specific rooms or zones.",
  },
  {
    name: "Boilers",
    description: "Boiler installation, repair, and maintenance for reliable hot water and radiant heating.",
  },
  {
    name: "Geothermal Systems",
    description: "Ultra-efficient geothermal heating and cooling that uses the earth's natural temperature.",
  },
  {
    name: "Rooftop Units",
    description: "Commercial rooftop HVAC unit installation, repair, and replacement for businesses.",
  },
  {
    name: "Radiant Floor Heat",
    description: "Radiant floor heating installation for luxurious, even warmth throughout your home.",
  },
  {
    name: "Unit Heaters & Tube Heaters",
    description: "Industrial and commercial unit heaters and tube heaters for warehouses, garages, and shops.",
  },
  {
    name: "Zoning Systems",
    description: "Custom HVAC zoning to control temperatures independently in different areas of your home.",
  },
  {
    name: "WiFi Thermostats",
    description: "Smart thermostat installation for remote temperature control and energy savings.",
  },
  {
    name: "Duct Repair & Installation",
    description: "Ductwork design, installation, repair, and sealing for optimal airflow and efficiency.",
  },
  {
    name: "Humidifiers & Dehumidifiers",
    description: "Whole-home humidity control systems for comfort and to protect your home from moisture damage.",
  },
  {
    name: "Indoor Air Quality",
    description: "Air purifiers, filtration systems, UV lights, and ventilation solutions for healthier indoor air.",
  },
];

const refrigerationServices = [
  {
    name: "Walk-In Coolers",
    description: "Installation, repair, and maintenance of commercial walk-in coolers for restaurants and businesses.",
  },
  {
    name: "Walk-In Freezers",
    description: "Commercial freezer solutions including installation, repair, and temperature monitoring.",
  },
  {
    name: "Ice Machines",
    description: "Commercial ice machine installation, repair, and preventive maintenance for consistent ice production.",
  },
  {
    name: "Wine Cellar Systems",
    description: "Precision climate control systems for wine cellars to maintain perfect storage conditions.",
  },
];

const electricalServices = [
  {
    name: "Backup Power Systems",
    description: "Generator installation and backup power solutions to keep your home running during outages.",
  },
  {
    name: "Wiring & Rewiring",
    description: "Residential and commercial wiring, rewiring, and electrical upgrades for safety and capacity.",
  },
  {
    name: "Outlets & Switches",
    description: "Installation and repair of electrical outlets, switches, and outdoor GFCI outlets.",
  },
  {
    name: "Breaker Panel Repair",
    description: "Electrical panel upgrades, repairs, and circuit breaker replacement for safe power distribution.",
  },
  {
    name: "Light Fixtures & Ceiling Fans",
    description: "Installation of interior and exterior lighting fixtures, ceiling fans, and decorative lighting.",
  },
  {
    name: "Smart Home & Safety",
    description: "Smart locks, motion lights, exhaust fans, smoke detectors, and modern electrical upgrades.",
  },
];

const plumbingServices = [
  {
    name: "Water Heater Services",
    description: "Water heater installation, repair, and replacement including tankless systems.",
  },
  {
    name: "Pipe Installation & Repair",
    description: "Pipe installation, repair, leak detection, and replacement for residential and commercial properties.",
  },
  {
    name: "Fixture Installation",
    description: "Faucet, toilet, sink, and other plumbing fixture installation and replacement.",
  },
  {
    name: "Emergency Plumbing",
    description: "24/7 emergency plumbing services for burst pipes, major leaks, and other urgent issues.",
  },
];

function ServiceSection({
  id,
  title,
  subtitle,
  description,
  services,
  icon,
  color,
}: {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  services: { name: string; description: string }[];
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <section id={id} className="py-16 md:py-20 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-4">
          <div className={`${color} w-12 h-12 rounded-xl flex items-center justify-center`}>
            {icon}
          </div>
          <div>
            <span className="text-brand-red font-semibold text-sm uppercase tracking-wider">{subtitle}</span>
            <h2 className="text-3xl font-bold text-brand-blue-dark">{title}</h2>
          </div>
        </div>
        <p className="text-brand-gray-dark text-lg mb-10 max-w-3xl">{description}</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.name}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 service-card"
            >
              <h3 className="text-lg font-bold text-brand-blue-dark mb-2">{service.name}</h3>
              <p className="text-brand-gray-dark text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="gradient-hero py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Services</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            ESR Heating, Cooling &amp; Refrigeration offers a full range of HVAC, refrigeration, electrical, and plumbing services for residential and commercial customers throughout the Kansas City area.
          </p>
        </div>
      </section>

      {/* Quick Nav */}
      <div className="bg-white shadow-md sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto py-4 scrollbar-hide">
            {[
              { label: "HVAC", href: "#heating" },
              { label: "Refrigeration", href: "#refrigeration" },
              { label: "Electrical", href: "#electrical" },
              { label: "Plumbing", href: "#plumbing" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="shrink-0 px-5 py-2 rounded-full text-sm font-semibold bg-brand-gray text-brand-blue-dark hover:bg-brand-blue hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* HVAC */}
      <div className="bg-brand-gray">
        <ServiceSection
          id="heating"
          title="Heating, Cooling & HVAC"
          subtitle="HVAC Services"
          description="We install, repair, and maintain all types of heating and cooling systems. Whether you need a new furnace, AC tune-up, or complete HVAC system replacement, our certified technicians have the expertise to get the job done right."
          services={hvacServices}
          icon={
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
            </svg>
          }
          color="bg-brand-red"
        />
      </div>

      {/* Refrigeration */}
      <div className="bg-white">
        <ServiceSection
          id="refrigeration"
          title="Commercial Refrigeration"
          subtitle="Refrigeration Services"
          description="We specialize in commercial refrigeration systems for restaurants, grocery stores, and businesses. From walk-in coolers to ice machines, we keep your products at the perfect temperature."
          services={refrigerationServices}
          icon={
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
            </svg>
          }
          color="bg-cyan-600"
        />
      </div>

      {/* Electrical */}
      <div className="bg-brand-gray">
        <ServiceSection
          id="electrical"
          title="Electrical Services"
          subtitle="Licensed Electrical"
          description="Our licensed electricians handle everything from simple outlet installations to complete rewiring projects. We prioritize safety and code compliance in every job."
          services={electricalServices}
          icon={
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          }
          color="bg-brand-orange"
        />
      </div>

      {/* Plumbing */}
      <div className="bg-white">
        <ServiceSection
          id="plumbing"
          title="Plumbing Services"
          subtitle="Professional Plumbing"
          description="From water heater repairs to emergency pipe fixes, our plumbing team delivers reliable solutions. We're available 24/7 for plumbing emergencies."
          services={plumbingServices}
          icon={
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
          }
          color="bg-blue-500"
        />
      </div>

      {/* CTA */}
      <section className="gradient-hero py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-white/90 text-lg mb-8">
            Contact us today for a free estimate on any of our services. We offer fair pricing with no hidden fees.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:8162889860"
              className="inline-flex items-center justify-center gap-2 bg-white text-brand-blue px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call (816) 288-9860
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/10 transition-colors"
            >
              Request a Free Estimate
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
