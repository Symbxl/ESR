import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact ESR Heating, Cooling & Refrigeration for HVAC, plumbing, and electrical services in Kansas City. Call (816) 288-9860 or fill out our form for a free estimate.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="gradient-hero py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Contact Us</h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Ready to schedule service or get a free estimate? Reach out to us today. We&apos;re available 24/7 for emergencies.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold text-brand-blue-dark mb-2">Request a Free Estimate</h2>
              <p className="text-brand-gray-dark mb-8">
                Fill out the form below and we&apos;ll get back to you as soon as possible. For immediate assistance, call us directly.
              </p>

              <form className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-semibold text-gray-700 mb-1">
                      First Name *
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-brand-blue outline-none transition-colors"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-semibold text-gray-700 mb-1">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-brand-blue outline-none transition-colors"
                      placeholder="Smith"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-brand-blue outline-none transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-brand-blue outline-none transition-colors"
                    placeholder="(816) 555-0123"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-semibold text-gray-700 mb-1">
                    Service Needed
                  </label>
                  <select
                    id="service"
                    name="service"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-brand-blue outline-none transition-colors"
                  >
                    <option value="">Select a service...</option>
                    <option value="heating">Heating</option>
                    <option value="cooling">Air Conditioning</option>
                    <option value="refrigeration">Refrigeration</option>
                    <option value="electrical">Electrical</option>
                    <option value="plumbing">Plumbing</option>
                    <option value="maintenance">Maintenance / Tune-Up</option>
                    <option value="emergency">Emergency Repair</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-1">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-brand-blue outline-none transition-colors resize-y"
                    placeholder="Tell us about your project or issue..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-red text-white py-4 px-8 rounded-lg font-bold text-lg hover:bg-brand-red-dark transition-colors"
                >
                  Send Message
                </button>
                <p className="text-sm text-brand-gray-dark text-center">
                  We typically respond within 1 hour during business hours.
                </p>
              </form>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-brand-blue-dark mb-2">Get in Touch</h2>
              <p className="text-brand-gray-dark mb-8">
                We&apos;re here to help with all your HVAC, plumbing, and electrical needs.
              </p>

              <div className="space-y-6">
                {/* Phone */}
                <div className="flex items-start gap-4 p-6 bg-brand-gray rounded-xl">
                  <div className="bg-brand-red text-white w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-brand-blue-dark text-lg">Phone</h3>
                    <a href="tel:8162889860" className="text-brand-blue text-lg font-semibold hover:text-brand-red transition-colors">
                      (816) 288-9860
                    </a>
                    <p className="text-brand-gray-dark text-sm mt-1">Available 24/7 for emergencies</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4 p-6 bg-brand-gray rounded-xl">
                  <div className="bg-brand-blue text-white w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-brand-blue-dark text-lg">Email</h3>
                    <a href="mailto:esrheatingandcooling@gmail.com" className="text-brand-blue font-semibold hover:text-brand-red transition-colors">
                      esrheatingandcooling@gmail.com
                    </a>
                    <p className="text-brand-gray-dark text-sm mt-1">We respond within 1 hour</p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4 p-6 bg-brand-gray rounded-xl">
                  <div className="bg-brand-orange text-white w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-brand-blue-dark text-lg">Address</h3>
                    <p className="text-gray-700">
                      308 E Walnut St<br />
                      Raymore, MO 64083
                    </p>
                    <p className="text-brand-gray-dark text-sm mt-1">Serving the greater Kansas City area</p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4 p-6 bg-brand-gray rounded-xl">
                  <div className="bg-green-600 text-white w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-brand-blue-dark text-lg">Business Hours</h3>
                    <div className="text-gray-700 space-y-1 mt-2">
                      <div className="flex justify-between gap-8">
                        <span>Monday - Friday</span>
                        <span className="font-semibold">Open 24 Hours</span>
                      </div>
                      <div className="flex justify-between gap-8">
                        <span>Saturday</span>
                        <span className="font-semibold">Open 24 Hours</span>
                      </div>
                      <div className="flex justify-between gap-8">
                        <span>Sunday</span>
                        <span className="font-semibold">Open 24 Hours</span>
                      </div>
                    </div>
                    <p className="text-green-600 font-semibold text-sm mt-2">Emergency service always available</p>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="mt-8 rounded-xl overflow-hidden shadow-sm border border-gray-200">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3108.5!2d-94.468!3d38.802!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87c0e5a3c8bfae9d%3A0x0!2s308+E+Walnut+St%2C+Raymore%2C+MO+64083!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="ESR Heating & Cooling Location"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
