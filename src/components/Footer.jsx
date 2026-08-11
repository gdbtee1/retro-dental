import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#111111] text-[#FFF7DF]">
      <div className="section-shell py-12 sm:py-14 lg:py-16">
        <div className="grid gap-10 border-b border-white/15 pb-10 lg:grid-cols-[1.3fr_0.7fr_0.7fr]">
          <div>
            <a
              href="#top"
              className="inline-flex items-center gap-3 font-['Fredoka'] text-2xl font-bold"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-[#FFF7DF] bg-[#A8E6CF] text-black shadow-[4px_4px_0_#FFF7DF]">
                ☺
              </span>

              <span>
                Happy
                <span className="text-[#FF8F8F]"> Tooth</span>
              </span>
            </a>

            <h2 className="mt-8 max-w-xl font-['Fredoka'] text-[clamp(3rem,7vw,6rem)] font-bold leading-[0.86] tracking-[-0.055em]">
              Keep
              <span className="block text-[#A8E6CF]">smiling.</span>
            </h2>

            <p className="mt-6 max-w-md text-sm font-semibold leading-6 text-white/60 sm:text-base">
              Friendly dentistry for people who want great care without the
              cold, clinical experience.
            </p>
          </div>

          <div>
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[#FFD66B]">
              Explore
            </p>

            <nav className="mt-5 flex flex-col gap-4">
              {[
                ["Services", "#services"],
                ["Smile-O-Meter", "#smile-meter"],
                ["Our Dentist", "#dentist"],
                ["Reviews", "#reviews"],
                ["Book a Visit", "#booking"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  className="w-fit font-bold text-white/70 transition-colors hover:text-[#A8E6CF]"
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[#FFD66B]">
              Say Hello
            </p>

            <div className="mt-5 space-y-4 text-sm font-semibold text-white/70">
              <a
                href="tel:+13135550147"
                className="flex items-start gap-3 transition-colors hover:text-[#A8E6CF]"
              >
                <Phone size={18} strokeWidth={2.5} className="mt-0.5 shrink-0" />
                <span>(313) 555-0147</span>
              </a>

              <a
                href="mailto:hello@happytooth.com"
                className="flex items-start gap-3 transition-colors hover:text-[#A8E6CF]"
              >
                <Mail size={18} strokeWidth={2.5} className="mt-0.5 shrink-0" />
                <span>hello@happytooth.com</span>
              </a>

              <div className="flex items-start gap-3">
                <MapPin size={18} strokeWidth={2.5} className="mt-0.5 shrink-0" />
                <span>
                  123 Smile Street
                  <br />
                  Your City, MI
                </span>
              </div>

              <a
                href="#"
                className="flex items-center gap-3 transition-colors hover:text-[#FF8F8F]"
              >
                <span className="flex h-[18px] w-[18px] items-center justify-center rounded-[5px] border-2 border-current text-[10px] font-black">
                  IG
                </span>

                <span>@happytooth</span>
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-semibold text-white/45">
            © {new Date().getFullYear()} Happy Tooth Dental Co. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-white/45">
            <a href="#" className="transition-colors hover:text-white">
              Privacy
            </a>

            <a href="#" className="transition-colors hover:text-white">
              Accessibility
            </a>

            <a
              href="#top"
              className="flex items-center gap-2 rounded-full border-[2px] border-[#FFF7DF] px-4 py-2 font-black text-[#FFF7DF] transition-all hover:-translate-y-1 hover:bg-[#FFF7DF] hover:text-black"
            >
              Back to top
              <ArrowUp size={15} strokeWidth={3} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t-[3px] border-[#FFF7DF] bg-[#A8E6CF] py-3 text-black">
        <div className="marquee-track">
          <div className="flex shrink-0 items-center">
            {Array.from({ length: 8 }).map((_, index) => (
              <span
                key={`footer-one-${index}`}
                className="flex items-center whitespace-nowrap px-5 font-['Fredoka'] text-sm font-bold uppercase tracking-[0.12em] sm:px-8"
              >
                Keep Smiling
                <span className="ml-7 text-[#FF6F6F]">✦</span>
              </span>
            ))}
          </div>

          <div className="flex shrink-0 items-center">
            {Array.from({ length: 8 }).map((_, index) => (
              <span
                key={`footer-two-${index}`}
                className="flex items-center whitespace-nowrap px-5 font-['Fredoka'] text-sm font-bold uppercase tracking-[0.12em] sm:px-8"
              >
                Keep Smiling
                <span className="ml-7 text-[#FF6F6F]">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;