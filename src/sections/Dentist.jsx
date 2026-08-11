import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BadgeCheck,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

function Dentist() {
  return (
    <section
      id="dentist"
      className="relative overflow-hidden border-b-[3px] border-black bg-[#F7EED8]"
    >
      <div className="pointer-events-none absolute -left-20 bottom-[-90px] h-64 w-64 rounded-full border-[4px] border-black bg-[#A8E6CF]/55" />

      <div className="pointer-events-none absolute -right-24 top-16 h-56 w-56 rounded-full border-[4px] border-black bg-[#FF9A9A]/45" />

      <div className="section-shell relative z-10 py-16 sm:py-20 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          {/* IMAGE SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="relative mx-auto max-w-[520px]">
              <div className="absolute -left-3 -top-3 h-full w-full rounded-[32px] border-[4px] border-black bg-[#FFD66B] sm:-left-5 sm:-top-5" />

              <div className="relative overflow-hidden rounded-[32px] border-[4px] border-black bg-[#A8E6CF] shadow-[10px_10px_0_#111]">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <div className="absolute inset-0 bg-[linear-gradient(135deg,#A8E6CF_0%,#FFF7DF_48%,#FFB7AC_100%)]" />

                  <div className="absolute inset-x-0 bottom-0 h-[55%] bg-[#111111]" />

                  <div className="absolute left-1/2 top-[13%] h-[170px] w-[170px] -translate-x-1/2 rounded-full border-[4px] border-black bg-[#D8A47F] sm:h-[210px] sm:w-[210px]" />

                  <div className="absolute left-1/2 top-[36%] h-[320px] w-[78%] -translate-x-1/2 rounded-t-[48%] border-x-[4px] border-t-[4px] border-black bg-[#FFFDF5]" />

                  <div className="absolute left-1/2 top-[30%] h-8 w-[145px] -translate-x-1/2 rounded-full border-[4px] border-black bg-[#111111]" />

                  <div className="absolute left-[27%] top-[27%] h-12 w-16 rounded-[50%] border-[4px] border-black bg-[#FFFDF5]" />

                  <div className="absolute right-[27%] top-[27%] h-12 w-16 rounded-[50%] border-[4px] border-black bg-[#FFFDF5]" />

                  <div className="absolute left-1/2 top-[26%] h-4 w-10 -translate-x-1/2 border-t-[4px] border-black" />

                  <div className="absolute left-1/2 top-[34%] h-7 w-16 -translate-x-1/2 rounded-b-full border-b-[4px] border-black" />

                  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border-[3px] border-black bg-[#FF8F8F] px-5 py-3 font-['Fredoka'] text-sm font-bold shadow-[4px_4px_0_#111] sm:text-base">
                    Dr. Jamie Carter
                  </div>
                </div>
              </div>

              <motion.div
                className="absolute -right-2 top-[10%] rounded-2xl border-[3px] border-black bg-[#FFF7DF] px-4 py-3 shadow-[5px_5px_0_#111] sm:-right-5"
                animate={{
                  y: [0, -7, 0],
                  rotate: [2, -1, 2],
                }}
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="flex items-center gap-2">
                  <BadgeCheck size={18} strokeWidth={3} />

                  <span className="text-xs font-black uppercase tracking-[0.1em]">
                    Smile Expert
                  </span>
                </div>
              </motion.div>

              <motion.div
                className="absolute bottom-[16%] -left-2 text-4xl sm:-left-6 sm:text-5xl"
                animate={{
                  rotate: [0, 15, -10, 0],
                  scale: [1, 1.15, 0.95, 1],
                }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                ✦
              </motion.div>
            </div>
          </motion.div>

          {/* COPY SIDE */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.7,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border-[3px] border-black bg-[#A8E6CF] px-4 py-2 shadow-[4px_4px_0_#111]">
              <Sparkles size={15} strokeWidth={3} />

              <span className="text-[10px] font-black uppercase tracking-[0.17em] sm:text-xs">
                Meet Your Dentist
              </span>
            </div>

            <h2 className="mt-6 max-w-[760px] font-['Fredoka'] text-[clamp(3.3rem,8vw,6.5rem)] font-bold leading-[0.86] tracking-[-0.055em]">
              Your neighborhood
              <span className="block text-[#FF6F6F]">
                smile wizard.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-base font-semibold leading-7 text-black/70 sm:text-lg">
              Dr. Jamie Carter believes great dentistry starts with trust,
              comfort, and actually listening to people. No rushing. No
              lectures. No making you feel weird about your teeth.
            </p>

            <p className="mt-5 max-w-xl text-sm font-semibold leading-6 text-black/60 sm:text-base sm:leading-7">
              Every appointment is designed to feel clear, calm, and personal
              so you always know what’s happening and why.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[22px] border-[3px] border-black bg-[#FFFDF5] p-4 shadow-[5px_5px_0_#111]">
                <HeartHandshake size={26} strokeWidth={2.7} />

                <p className="mt-3 font-['Fredoka'] text-xl font-bold">
                  People First
                </p>

                <p className="mt-2 text-sm font-semibold leading-6 text-black/60">
                  Care built around comfort, conversation, and zero judgment.
                </p>
              </div>

              <div className="rounded-[22px] border-[3px] border-black bg-[#FFD66B] p-4 shadow-[5px_5px_0_#111]">
                <ShieldCheck size={26} strokeWidth={2.7} />

                <p className="mt-3 font-['Fredoka'] text-xl font-bold">
                  Gentle by Design
                </p>

                <p className="mt-2 text-sm font-semibold leading-6 text-black/60">
                  Modern techniques without the cold, intimidating experience.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#booking"
                className="cartoon-button inline-flex items-center justify-center gap-2 rounded-full bg-[#FF8F8F] px-7 py-4 font-black"
              >
                Meet Dr. Carter
                <ArrowUpRight size={19} strokeWidth={3} />
              </a>

              <div className="flex items-center justify-center gap-2 px-3 text-sm font-black text-black/55 sm:justify-start">
                <span className="text-[#FF6F6F]">★★★★★</span>
                <span>Loved by local families</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Dentist;
