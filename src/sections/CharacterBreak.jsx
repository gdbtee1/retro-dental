import { motion } from "framer-motion";
import ToothMascot from "../components/ToothMascot";

function CharacterBreak() {
  return (
    <section className="relative overflow-hidden border-b-[3px] border-black bg-[#FF8F8F]">
      <div className="pointer-events-none absolute -left-20 top-10 h-52 w-52 rounded-full border-[4px] border-black bg-[#FFD66B]/60 sm:h-64 sm:w-64" />

      <div className="pointer-events-none absolute -right-24 bottom-[-70px] h-60 w-60 rounded-full border-[4px] border-black bg-[#A8E6CF]/70 sm:h-72 sm:w-72" />

      <div className="section-shell relative z-10 py-16 sm:py-20 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="order-2 lg:order-1"
          >
            <div className="mx-auto max-w-[300px] sm:max-w-[360px] lg:max-w-[430px]">
              <ToothMascot />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.7,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="order-1 text-center lg:order-2 lg:text-left"
          >
            <div className="inline-flex rounded-full border-[3px] border-black bg-[#FFF7DF] px-4 py-2 shadow-[4px_4px_0_#111]">
              <span className="text-[10px] font-black uppercase tracking-[0.17em] sm:text-xs">
                A Friendly Reminder
              </span>
            </div>

            <h2 className="mt-6 font-['Fredoka'] text-[clamp(3.5rem,9vw,8rem)] font-bold leading-[0.82] tracking-[-0.06em]">
              HEY!
              <span className="block text-[#FFF7DF]">
                DENTISTS
              </span>
              <span className="block">
                DON’T HAVE
              </span>
              <span className="block text-[#FFF7DF]">
                TO BE SCARY.
              </span>
            </h2>

            <p className="mx-auto mt-7 max-w-xl text-base font-bold leading-7 text-black/70 sm:text-lg lg:mx-0">
              We swapped the cold, clinical vibe for personality, comfort,
              and a team that actually knows how to make people feel welcome.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              {[
                "No judgment",
                "No pressure",
                "No scary energy",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-full border-[3px] border-black bg-[#A8E6CF] px-4 py-2 text-xs font-black shadow-[3px_3px_0_#111] sm:text-sm"
                >
                  ✦ {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="overflow-hidden border-t-[3px] border-black bg-[#FFF7DF] py-3">
        <div className="marquee-track">
          <div className="flex shrink-0 items-center">
            {Array.from({ length: 8 }).map((_, index) => (
              <span
                key={`one-${index}`}
                className="flex items-center whitespace-nowrap px-5 font-['Fredoka'] text-sm font-bold uppercase tracking-[0.1em] sm:px-8 sm:text-base"
              >
                Zero Scary Dentist Energy
                <span className="ml-8 text-[#FF6F6F]">✦</span>
              </span>
            ))}
          </div>

          <div className="flex shrink-0 items-center">
            {Array.from({ length: 8 }).map((_, index) => (
              <span
                key={`two-${index}`}
                className="flex items-center whitespace-nowrap px-5 font-['Fredoka'] text-sm font-bold uppercase tracking-[0.1em] sm:px-8 sm:text-base"
              >
                Zero Scary Dentist Energy
                <span className="ml-8 text-[#FF6F6F]">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default CharacterBreak;
