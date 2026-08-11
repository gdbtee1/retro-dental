import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarDays,
  Phone,
  Sparkles,
} from "lucide-react";
import ToothMascot from "../components/ToothMascot";

function BookingCTA() {
  return (
    <section
      id="booking"
      className="relative overflow-hidden border-b-[3px] border-black bg-[#A8E6CF]"
    >
      <div className="pointer-events-none absolute -left-24 top-16 h-56 w-56 rounded-full border-[4px] border-black bg-[#FFD66B]/60" />

      <div className="pointer-events-none absolute -right-24 bottom-[-90px] h-64 w-64 rounded-full border-[4px] border-black bg-[#FF8F8F]/65" />

      <div className="section-shell relative z-10 py-16 sm:py-20 lg:py-28">
        <div className="overflow-hidden rounded-[34px] border-[4px] border-black bg-[#FFF7DF] shadow-[10px_10px_0_#111]">
          <div className="grid items-center lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="p-6 sm:p-8 md:p-10 lg:p-12 xl:p-14"
            >
              <div className="inline-flex items-center gap-2 rounded-full border-[3px] border-black bg-[#FFD66B] px-4 py-2 shadow-[4px_4px_0_#111]">
                <Sparkles size={16} strokeWidth={3} />

                <span className="text-[10px] font-black uppercase tracking-[0.17em] sm:text-xs">
                  Your Smile’s Waiting
                </span>
              </div>

              <h2 className="mt-6 max-w-[760px] font-['Fredoka'] text-[clamp(3.5rem,8vw,7rem)] font-bold leading-[0.84] tracking-[-0.06em]">
                Ready to show off
                <span className="block text-[#FF6F6F]">
                  those teeth?
                </span>
              </h2>

              <p className="mt-7 max-w-xl text-base font-semibold leading-7 text-black/68 sm:text-lg">
                New patients welcome. Nervous patients extra welcome. Pick a
                time that works for you and we’ll take care of the rest.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#"
                  className="cartoon-button inline-flex min-h-[56px] items-center justify-center gap-3 rounded-full bg-[#FF8F8F] px-7 py-4 font-black"
                >
                  <CalendarDays size={20} strokeWidth={3} />
                  Book Your Visit
                  <ArrowUpRight size={18} strokeWidth={3} />
                </a>

                <a
                  href="tel:+13135550147"
                  className="cartoon-button inline-flex min-h-[56px] items-center justify-center gap-3 rounded-full bg-[#A8E6CF] px-7 py-4 font-black"
                >
                  <Phone size={19} strokeWidth={3} />
                  Call the Office
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[10px] font-black uppercase tracking-[0.11em] text-black/55 sm:text-xs">
                <span>✦ Same-week visits</span>
                <span>✦ Family friendly</span>
                <span>✦ Gentle care</span>
              </div>
            </motion.div>

            <div className="relative flex min-h-[390px] items-end justify-center overflow-hidden border-t-[4px] border-black bg-[#FF8F8F] px-5 pt-8 lg:min-h-full lg:border-l-[4px] lg:border-t-0">
              <motion.div
                className="absolute left-[8%] top-[12%] text-4xl"
                animate={{
                  rotate: [0, 15, -12, 0],
                  scale: [1, 1.15, 0.95, 1],
                }}
                transition={{
                  duration: 2.7,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                ✦
              </motion.div>

              <motion.div
                className="absolute right-[9%] top-[18%] text-3xl"
                animate={{
                  y: [0, -8, 0],
                  rotate: [0, -10, 0],
                }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                ✨
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.8,
                  delay: 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative w-full max-w-[360px] sm:max-w-[410px] lg:max-w-[460px]"
              >
                <ToothMascot />
              </motion.div>

              <motion.div
                className="absolute bottom-6 right-5 rounded-2xl border-[3px] border-black bg-[#FFF7DF] px-4 py-3 shadow-[5px_5px_0_#111] sm:right-7"
                animate={{
                  rotate: [2, -2, 2],
                  y: [0, -5, 0],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <p className="font-['Fredoka'] text-sm font-bold sm:text-base">
                  See you soon!
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BookingCTA;
