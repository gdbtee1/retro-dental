import { motion } from "framer-motion";
import {
  Sparkles,
  SmilePlus,
  Waves,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Super Cleanings",
    description:
      "A gentle scrub-a-dub for your pearly whites. Fresh, polished, and zero scary scraping energy.",
    color: "#A8E6CF",
    icon: Waves,
  },
  {
    number: "02",
    title: "Glow-Up Whitening",
    description:
      "Turn up the brightness with a comfortable treatment made for camera-ready confidence.",
    color: "#FFD66B",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "Smile Alignment",
    description:
      "Straighter teeth and a treatment plan designed around your life — not the other way around.",
    color: "#FF9A9A",
    icon: SmilePlus,
  },
];

function ServiceCard({ service, index }) {
  const Icon = service.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group h-full"
    >
      <a
        href="#booking"
        style={{ backgroundColor: service.color }}
        className="
          block
          h-full
          rounded-[28px]
          border-[4px]
          border-black
          p-5
          shadow-[9px_9px_0_#111]
          transition-all
          duration-200

          hover:translate-x-[7px]
          hover:translate-y-[7px]
          hover:shadow-none

          sm:p-6
          lg:p-7
        "
      >
        <div className="flex items-start justify-between gap-5">
          <span className="font-['Fredoka'] text-sm font-bold">
            {service.number}
          </span>

          <div
            className="
              flex
              h-12
              w-12
              shrink-0
              items-center
              justify-center
              rounded-full
              border-[3px]
              border-black
              bg-[#FFF7DF]
              shadow-[4px_4px_0_#111]
              transition-transform
              duration-200
              group-hover:rotate-12
            "
          >
            <ArrowUpRight size={21} strokeWidth={3} />
          </div>
        </div>

        <motion.div
          className="
            mt-10
            flex
            h-24
            w-24
            items-center
            justify-center
            rounded-[26px]
            border-[4px]
            border-black
            bg-[#FFFDF5]
            shadow-[6px_6px_0_#111]
          "
          animate={{
            y: [0, -6, 0],
            rotate: [-1.5, 1.5, -1.5],
          }}
          transition={{
            duration: 2.3 + index * 0.25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Icon size={44} strokeWidth={2.6} />
        </motion.div>

        <h3
          className="
            mt-7
            max-w-[320px]
            font-['Fredoka']
            text-[clamp(2.4rem,5vw,3.5rem)]
            font-bold
            leading-[0.9]
            tracking-[-0.04em]
          "
        >
          {service.title}
        </h3>

        <p className="mt-5 max-w-[390px] text-sm font-semibold leading-6 text-black/70 sm:text-base sm:leading-7">
          {service.description}
        </p>

        <div className="mt-8 flex items-center gap-2 font-black">
          Explore treatment

          <ArrowUpRight
            size={19}
            strokeWidth={3}
            className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </div>
      </a>
    </motion.article>
  );
}

function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden border-b-[3px] border-black bg-[#FFF7DF]"
    >
      <div className="pointer-events-none absolute -right-20 top-8 h-52 w-52 rounded-full border-[4px] border-black bg-[#FF9A9A]/30" />

      <div className="section-shell relative z-10 py-16 sm:py-20 lg:py-28">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <div className="inline-flex rounded-full border-[3px] border-black bg-[#FF9A9A] px-4 py-2 shadow-[4px_4px_0_#111]">
              <span className="text-[10px] font-black uppercase tracking-[0.17em] sm:text-xs">
                Pick Your Power-Up
              </span>
            </div>

            <h2
              className="
                mt-6
                max-w-[700px]
                font-['Fredoka']
                text-[clamp(3.3rem,8vw,6.7rem)]
                font-bold
                leading-[0.86]
                tracking-[-0.055em]
              "
            >
              The treatment

              <span className="block text-[#FF6F6F]">
                arcade.
              </span>
            </h2>
          </div>

          <p className="max-w-2xl text-base font-semibold leading-7 text-black/65 sm:text-lg lg:ml-auto lg:max-w-xl lg:pb-2">
            Forget confusing medical menus. Pick what your smile needs and
            explore treatments designed to feel friendly, understandable, and
            actually exciting.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              service={service}
              index={index}
            />
          ))}
        </div>

        <div
          className="
            mt-12
            overflow-hidden
            rounded-[28px]
            border-[4px]
            border-black
            bg-[#111111]
            text-[#FFF7DF]
            shadow-[8px_8px_0_#FF8F8F]
          "
        >
          <div className="grid md:grid-cols-[1fr_auto]">
            <div className="p-6 sm:p-8 lg:p-10">
              <p className="text-[10px] font-black uppercase tracking-[0.17em] text-[#A8E6CF] sm:text-xs">
                Not sure what you need?
              </p>

              <h3 className="mt-4 max-w-3xl font-['Fredoka'] text-3xl font-bold leading-[0.95] sm:text-4xl lg:text-5xl">
                Tell us what’s bothering your smile.

                <span className="text-[#FF8F8F]">
                  {" "}We’ll handle the rest.
                </span>
              </h3>
            </div>

            <div className="flex items-center border-t-[3px] border-[#FFF7DF]/20 p-6 sm:p-8 md:border-l-[3px] md:border-t-0">
              <a
                href="#booking"
                className="
                  cartoon-button
                  inline-flex
                  w-full
                  items-center
                  justify-center
                  rounded-full
                  bg-[#A8E6CF]
                  px-7
                  py-4
                  font-black
                  text-black
                  md:w-auto
                  md:whitespace-nowrap
                "
              >
                Find My Treatment
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
