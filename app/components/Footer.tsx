"use client";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#f8fafc] border-t border-slate-100 py-16 font-sans antialiased">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          
          {/* Column 1: School Brand Profile */}
          <div className="flex flex-col space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-slate-200/60 shadow-sm overflow-hidden">
                
                  (e.target as HTMLElement).style.display = 'none';
                
              </div>
              <span className="text-base font-serif font-semibold text-slate-800 tracking-tight">
                Mother Teresa Vidyapeeth
              </span>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed font-light">
              Nurturing academic brilliance, building core moral value systems, and cultivating forward-thinking leaders within a supportive space.
            </p>
          </div>

          {/* Column 2: Interactive Contact Info */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase text-slate-800">Contact Us</h4>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-slate-600 leading-normal font-light">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Manika, Muzaffarpur, Bihar 842002</span>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-slate-600 font-light">
                <svg className="h-4 w-4 shrink-0 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+919431451523" className="hover:text-blue-700 transition-colors">+91 94314 51523</a>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-slate-600 font-light">
                <svg className="h-4 w-4 shrink-0 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:info@mtvidyapeeth.org" className="hover:text-blue-700 transition-colors">info@mtvidyapeeth.org</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Navigations */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase text-slate-800">Quick Links</h4>
            <ul className="mt-4 space-y-2.5">
              {[
                { label: "About Us", href: "/about" },
                { label: "Academics", href: "/academics" },
                { label: "Admissions", href: "/admissions" },
                { label: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-slate-600 transition-colors hover:text-blue-700 font-light">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Community Resources */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase text-slate-800">Follow Us</h4>
            <ul className="mt-4 space-y-2.5">
              {["Facebook", "Instagram", "Twitter", "YouTube"].map((social) => (
                <li key={social}>
                  <a href="#" className="text-sm text-slate-600 transition-colors hover:text-blue-700 font-light">
                    {social}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Attribution Space */}
        <div className="mt-12 border-t border-slate-200/60 pt-6 text-center">
          <p className="text-xs text-slate-500 tracking-wide font-light">
            &copy; {new Date().getFullYear()} Mother Teresa Vidyapeeth. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}