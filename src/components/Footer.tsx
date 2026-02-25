import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-brand-blue-dark text-white">
      {/* CTA Banner */}
      <div className="bg-brand-red">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Need HVAC Service? We&apos;re Available 24/7
          </h2>
          <p className="text-white/90 mb-6 text-lg">
            From emergency repairs to new installations , we&apos;ve got you covered.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:8162889860"
              className="inline-flex items-center justify-center gap-2 bg-white text-brand-red px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors"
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
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          {/* Company info */}
          <div className="md:col-span-1">
            <Image
              src="/images/logo.png"
              alt="ESR Heating, Cooling & Refrigeration"
              width={160}
              height={100}
              className="h-20 w-auto mb-4 brightness-0 invert"
            />
            <p className="text-gray-300 text-sm leading-relaxed">
              Locally owned and operated in Kansas City with over 30 years of experience in HVAC/R, plumbing, and electrical services.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded">A+ BBB</span>
              <span className="text-gray-400 text-sm">Rated</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Our Services</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/services#heating" className="hover:text-white transition-colors">Heating</Link></li>
              <li><Link href="/services#cooling" className="hover:text-white transition-colors">Air Conditioning</Link></li>
              <li><Link href="/services#refrigeration" className="hover:text-white transition-colors">Refrigeration</Link></li>
              <li><Link href="/services#electrical" className="hover:text-white transition-colors">Electrical</Link></li>
              <li><Link href="/services#plumbing" className="hover:text-white transition-colors">Plumbing</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>308 E Walnut St<br />Raymore, MO 64083</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:8162889860" className="hover:text-white transition-colors">(816) 288-9860</a>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:esrheatingandcooling@gmail.com" className="hover:text-white transition-colors text-sm">esrheatingandcooling@gmail.com</a>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Open 24/7</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Service areas */}
        <div className="border-t border-white/20 mt-12 pt-8">
          <p className="text-gray-400 text-sm text-center">
            <strong className="text-gray-300">Serving:</strong> Kansas City, Raymore, Peculiar, Lee&apos;s Summit, Belton, Grandview, Harrisonville, Pleasant Hill, and all surrounding areas in Kansas &amp; Missouri
          </p>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/20 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} ESR Heating, Cooling &amp; Refrigeration. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
