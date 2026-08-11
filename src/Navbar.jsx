import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const links = [
    { label: "Services", href: "#services" },
    { label: "Our Dentist", href: "#dentist" },
    { label: "Smile-O-Meter", href: "#smile-meter" },
    { label: "Reviews", href: "#reviews" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <header
      className={`
        sticky
        top-0
        z-[100]
        border-b-[3px]
        border-black
        bg-[#FFF7DF]/95
        backdrop-blur-md
        transition-all
        duration-300
        ${
          scrolled
            ? "shadow-[0_5px_0_rgba(17,17,17,0.12)]"
            : ""
        }
      `}
    >
      <div className="section-shell flex h-[72px] items-center justify-between sm:h-[78px]">
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="flex shrink-0 items-center gap-3"
        >
          <span
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-full
              border-[3px]
              border-black
              bg-[#A8E6CF]
              font-['Fredoka']
              text-lg
              font-bold
              shadow-[4px_4px_0_#111]
              sm:h-11
              sm:w-11
            "
          >
            ☺
          </span>

          <span className="font-['Fredoka'] text-lg font-bold tracking-tight sm:text-xl md:text-2xl">
            Happy
            <span className="text-[#FF6F6F]"> Tooth</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex xl:gap-9">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="
                relative
                py-2
                text-sm
                font-black
                after:absolute
                after:bottom-0
                after:left-0
                after:h-[3px]
                after:w-0
                after:rounded-full
                after:bg-[#FF6F6F]
                after:transition-all
                after:duration-200
                hover:after:w-full
              "
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#booking"
          className="cartoon-button hidden rounded-full bg-[#FF8F8F] px-6 py-3 text-sm font-black lg:inline-flex"
        >
          Book a Visit
        </a>

        <button
          type="button"
          aria-expanded={open}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setOpen((current) => !current)}
          className="
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-xl
            border-[3px]
            border-black
            bg-[#A8E6CF]
            shadow-[4px_4px_0_#111]
            transition-all
            active:translate-x-[3px]
            active:translate-y-[3px]
            active:shadow-none
            lg:hidden
          "
        >
          {open ? (
            <X size={22} strokeWidth={3} />
          ) : (
            <Menu size={22} strokeWidth={3} />
          )}
        </button>
      </div>

      <div
        className={`
          overflow-hidden
          border-black
          bg-[#FFF7DF]
          transition-[max-height,border-width]
          duration-300
          ease-out
          lg:hidden
          ${
            open
              ? "max-h-[460px] border-t-[3px]"
              : "max-h-0 border-t-0"
          }
        `}
      >
        <div className="section-shell flex flex-col gap-3 py-4">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="
                rounded-[16px]
                border-[3px]
                border-black
                bg-[#FFFDF5]
                px-5
                py-4
                font-black
                shadow-[4px_4px_0_#111]
                transition-all
                active:translate-x-[3px]
                active:translate-y-[3px]
                active:shadow-none
              "
            >
              {link.label}
            </a>
          ))}

          <a
            href="#booking"
            onClick={() => setOpen(false)}
            className="
              mt-1
              rounded-[16px]
              border-[3px]
              border-black
              bg-[#FF8F8F]
              px-5
              py-4
              text-center
              font-black
              shadow-[4px_4px_0_#111]
              transition-all
              active:translate-x-[3px]
              active:translate-y-[3px]
              active:shadow-none
            "
          >
            Book a Visit
          </a>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
