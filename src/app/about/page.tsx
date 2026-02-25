import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about ESR Heating, Cooling & Refrigeration , a locally owned Kansas City HVAC company with 30+ years of experience. Owner Eric Russ and team provide expert HVAC, plumbing & electrical services.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="gradient-hero py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">About ESR Heating, Cooling &amp; Refrigeration</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Locally owned, community-focused, and committed to quality workmanship since day one.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-brand-red font-semibold text-sm uppercase tracking-wider">Our Story</span>
              <h2 className="text-3xl md:text-4xl font-bold text-brand-blue-dark mt-2 mb-6">
                30+ Years of Industry Experience
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed text-lg">
                <p>
                  ESR Heating, Cooling, and Refrigeration is a locally owned business based in Kansas City. Founded by <strong>Eric Russ</strong>, our company was built on the belief that every homeowner and business deserves honest, high-quality HVAC service at a fair price.
                </p>
                <p>
                  With over 30 years of hands-on experience in the HVAC/R, plumbing, and electrical industries, Eric and his team have the knowledge and skills to handle any job , from a simple thermostat replacement to a complete commercial HVAC installation.
                </p>
                <p>
                  We&apos;re not just another big corporate HVAC company. We&apos;re your neighbors. We live and work in the Kansas City community, and we treat every customer&apos;s home like our own. When you call ESR, you get real people who genuinely care about solving your problem and keeping your family comfortable.
                </p>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/images/logo.png"
                alt="ESR Heating, Cooling & Refrigeration"
                width={500}
                height={400}
                className="rounded-2xl shadow-xl w-full"
              />
              <div className="absolute -bottom-6 -left-6 bg-brand-red text-white p-6 rounded-xl shadow-lg">
                <div className="text-3xl font-bold">30+</div>
                <div className="text-sm">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28 bg-brand-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-brand-red font-semibold text-sm uppercase tracking-wider">Our Values</span>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-blue-dark mt-2">
              What Sets Us Apart
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Honesty & Integrity",
                description:
                  "We give you an honest assessment every time. No upselling, no unnecessary repairs, no hidden fees. Just straightforward service you can trust.",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
              },
              {
                title: "Quality Workmanship",
                description:
                  "With three decades of experience, we know how to do the job right the first time. We use quality parts and stand behind every repair and installation.",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                  </svg>
                ),
              },
              {
                title: "Customer First",
                description:
                  "Your comfort is our priority. That's why we're available 24/7 for emergencies and always aim to provide fast, reliable service at prices that won't break the bank.",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                ),
              },
              {
                title: "One Call Does It All",
                description:
                  "HVAC, refrigeration, plumbing, and electrical , all from one trusted provider. No need to call multiple contractors. We handle it all.",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                ),
              },
              {
                title: "Community Focused",
                description:
                  "As a locally owned business, we're invested in our community. We support local families and businesses throughout the Kansas City metro area.",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                ),
              },
              {
                title: "Fair & Transparent Pricing",
                description:
                  "We believe in upfront pricing with no surprises. You'll know the cost before we start, and we'll never recommend work you don't actually need.",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
              },
            ].map((value) => (
              <div key={value.title} className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
                <div className="text-brand-blue mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-brand-blue-dark mb-3">{value.title}</h3>
                <p className="text-brand-gray-dark leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-brand-red font-semibold text-sm uppercase tracking-wider">Credentials</span>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-blue-dark mt-2">
              Why Trust ESR?
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: "BBB Rating", value: "A+", sublabel: "Better Business Bureau" },
              { label: "Experience", value: "30+", sublabel: "Years in the Industry" },
              { label: "Availability", value: "24/7", sublabel: "Emergency Service" },
              { label: "Coverage", value: "KC Metro", sublabel: "Kansas & Missouri" },
            ].map((item) => (
              <div key={item.label} className="text-center p-8 rounded-xl bg-brand-gray">
                <div className="text-4xl font-bold text-brand-blue mb-2">{item.value}</div>
                <div className="font-semibold text-brand-blue-dark">{item.label}</div>
                <div className="text-sm text-brand-gray-dark mt-1">{item.sublabel}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-hero py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Let&apos;s Work Together
          </h2>
          <p className="text-white/90 text-lg mb-8">
            Whether you need a routine tune-up or an emergency repair, ESR is here to help. Give us a call or fill out our contact form for a free estimate.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:8162889860"
              className="inline-flex items-center justify-center gap-2 bg-white text-brand-blue px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors"
            >
              Call (816) 288-9860
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/10 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
