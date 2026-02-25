import Image from "next/image";
import Link from "next/link";

const services = [
  {
    title: "Heating",
    description:
      "Furnaces, heat pumps, boilers, radiant floor heat, geothermal systems, and more. We keep your home warm all winter long.",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
      </svg>
    ),
    color: "text-brand-red",
    bg: "bg-red-50",
  },
  {
    title: "Air Conditioning",
    description:
      "Central AC, mini splits, rooftop units, and ductless systems. Expert installation, repair, and maintenance to beat the heat.",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    color: "text-brand-blue",
    bg: "bg-blue-50",
  },
  {
    title: "Refrigeration",
    description:
      "Walk-in coolers, freezers, ice machines, and wine cellar systems. Commercial and residential refrigeration experts.",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
      </svg>
    ),
    color: "text-cyan-600",
    bg: "bg-cyan-50",
  },
  {
    title: "Electrical",
    description:
      "Wiring, panels, outlets, ceiling fans, backup power systems, smart locks, and lighting. Licensed electrical services.",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    color: "text-brand-orange",
    bg: "bg-orange-50",
  },
  {
    title: "Plumbing",
    description:
      "Water heater repair, pipe installation, fixture replacement, and emergency plumbing services for your home or business.",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    color: "text-blue-500",
    bg: "bg-blue-50",
  },
  {
    title: "Indoor Air Quality",
    description:
      "Humidifiers, dehumidifiers, air purifiers, duct cleaning, and ventilation solutions for cleaner, healthier air.",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: "text-green-600",
    bg: "bg-green-50",
  },
];

const testimonials = [
  {
    name: "Sarah M.",
    location: "Raymore, MO",
    text: "ESR came out the same day our furnace stopped working in the middle of January. Eric was professional, honest, and had us warm again within hours. Can't recommend them enough!",
    rating: 5,
  },
  {
    name: "James K.",
    location: "Lee's Summit, MO",
    text: "We've used ESR for both our home AC installation and our restaurant's walk-in cooler repair. Top-notch work every time. Their pricing is fair and the work quality is exceptional.",
    rating: 5,
  },
  {
    name: "Patricia W.",
    location: "Belton, MO",
    text: "Finally found an HVAC company I can trust. They fixed an electrical issue another company missed entirely. The 24/7 availability is a lifesaver for emergencies.",
    rating: 5,
  },
];

const stats = [
  { value: "30+", label: "Years Experience" },
  { value: "24/7", label: "Emergency Service" },
  { value: "A+", label: "BBB Rating" },
  { value: "100%", label: "Satisfaction Guarantee" },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative gradient-hero min-h-[600px] flex items-center">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
                <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <circle cx="10" cy="10" r="10" />
                </svg>
                <span className="text-white text-sm font-medium">Available 24/7 for Emergencies</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Your Trusted <span className="text-brand-orange">HVAC</span> Experts in Kansas City
              </h1>
              <p className="text-xl text-white/90 mb-8 leading-relaxed max-w-xl">
                Over 30 years of experience in heating, cooling, refrigeration, plumbing, and electrical services. Locally owned. Fair prices. Quality work guaranteed.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:8162889860"
                  className="inline-flex items-center justify-center gap-2 bg-brand-red text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-brand-red-dark transition-colors shadow-lg"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  (816) 288-9860
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/10 transition-colors"
                >
                  Get a Free Estimate
                </Link>
              </div>
            </div>
            <div className="hidden md:flex justify-center">
              <Image
                src="/images/logo.png"
                alt="ESR Heating, Cooling & Refrigeration"
                width={400}
                height={300}
                className="drop-shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white shadow-lg relative -mt-8 mx-4 md:mx-auto max-w-5xl rounded-2xl z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gray-100">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center py-8 px-4">
              <div className="text-3xl md:text-4xl font-bold text-brand-blue">{stat.value}</div>
              <div className="text-brand-gray-dark text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 md:py-28 bg-brand-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-brand-red font-semibold text-sm uppercase tracking-wider">What We Do</span>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-blue-dark mt-2 mb-4">
              Our Services
            </h2>
            <p className="text-brand-gray-dark text-lg max-w-2xl mx-auto">
              From heating and cooling to refrigeration, electrical, and plumbing , we handle it all with over three decades of expertise.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.title}
                className="service-card bg-white rounded-xl p-8 shadow-sm border border-gray-100"
              >
                <div className={`${service.bg} ${service.color} w-16 h-16 rounded-xl flex items-center justify-center mb-5`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-brand-blue-dark mb-3">{service.title}</h3>
                <p className="text-brand-gray-dark leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-brand-blue text-white px-8 py-4 rounded-lg font-bold hover:bg-brand-blue-dark transition-colors"
            >
              View All Services
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-brand-red font-semibold text-sm uppercase tracking-wider">Why Choose ESR</span>
              <h2 className="text-3xl md:text-4xl font-bold text-brand-blue-dark mt-2 mb-6">
                Kansas City&apos;s Trusted HVAC Professionals
              </h2>
              <p className="text-brand-gray-dark text-lg mb-8 leading-relaxed">
                ESR Heating, Cooling, and Refrigeration is a locally owned business based in Kansas City. We have over 30 years of experience in the HVAC/R, plumbing, and electrical industries. We believe in providing our customers with high-quality service at a reasonable price.
              </p>

              <div className="space-y-4">
                {[
                  "Locally owned & operated , we're your neighbors",
                  "Over 30 years of hands-on industry experience",
                  "24/7 emergency service , we're always here when you need us",
                  "Fair, upfront pricing with no hidden fees",
                  "A+ BBB rating , trusted by hundreds of families",
                  "HVAC, plumbing, AND electrical , one call does it all",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <svg className="w-6 h-6 text-green-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-brand-blue font-semibold hover:text-brand-red transition-colors"
                >
                  Learn More About Us
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Image
                src="/images/service-1.jpg"
                alt="HVAC service work"
                width={300}
                height={200}
                className="rounded-xl shadow-lg w-full h-48 object-cover"
              />
              <Image
                src="/images/service-2.jpg"
                alt="Heating installation"
                width={300}
                height={200}
                className="rounded-xl shadow-lg w-full h-48 object-cover mt-8"
              />
              <Image
                src="/images/service-3.jpg"
                alt="AC repair service"
                width={300}
                height={200}
                className="rounded-xl shadow-lg w-full h-48 object-cover"
              />
              <div className="bg-brand-blue rounded-xl shadow-lg flex items-center justify-center p-6 mt-8">
                <div className="text-center text-white">
                  <div className="text-4xl font-bold">30+</div>
                  <div className="text-sm mt-1">Years of Trusted Service</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-28 bg-brand-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-brand-red font-semibold text-sm uppercase tracking-wider">Testimonials</span>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-blue-dark mt-2 mb-4">
              What Our Customers Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="bg-white rounded-xl p-8 shadow-sm border border-gray-100"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed mb-6 italic">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div>
                  <div className="font-bold text-brand-blue-dark">{testimonial.name}</div>
                  <div className="text-sm text-brand-gray-dark">{testimonial.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-brand-red font-semibold text-sm uppercase tracking-wider">Service Areas</span>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-blue-dark mt-2 mb-4">
            Proudly Serving the Greater Kansas City Area
          </h2>
          <p className="text-brand-gray-dark text-lg max-w-2xl mx-auto mb-12">
            We provide heating, cooling, refrigeration, plumbing, and electrical services throughout the Kansas City metro and surrounding communities.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Kansas City",
              "Raymore",
              "Peculiar",
              "Lee's Summit",
              "Belton",
              "Grandview",
              "Harrisonville",
              "Pleasant Hill",
              "Independence",
              "Blue Springs",
              "Overland Park",
              "Olathe",
              "Liberty",
              "Gladstone",
              "Raytown",
              "Grain Valley",
            ].map((city) => (
              <span
                key={city}
                className="bg-brand-gray text-brand-blue-dark px-5 py-2.5 rounded-full text-sm font-medium border border-gray-200"
              >
                {city}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
