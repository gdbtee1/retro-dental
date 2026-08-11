import { motion } from "framer-motion";
import {
  MessageCircleMore,
  Sparkles,
  Smile,
  ArrowDown,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Say Hello",
    copy:
      "Book online, call us, or send a message. We keep the first step ridiculously easy.",
    icon: MessageCircleMore,
    color: "#FFD66B",
  },
  {
    number: "02",
    title: "Come Hang Out",
    copy:
      "Walk into a space that feels warm, playful, and nothing like the dentist office you remember.",
    icon: Sparkles,
    color: "#A8E6CF",
  },
  {
    number: "03",
    title: "Leave Smiling",
    copy:
      "You leave knowing exactly what happened, what comes next, and why your smile feels better.",
    icon: Smile,
    color: "#FF9A9A",
  },
];

function Process() {
  return (
    <section className="relative overflow-hidden border-b-[3px] border-black bg-[#FFF7DF]">
      <div className="section-shell py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex rounded-full border-[3px] border-black bg-[#A8E6CF] px-4 py-2 shadow-[4px_4px_0_#111]">
            <span className="text-[10px] font-black uppercase tracking-[0.17em] sm:text-xs">
              The No-Stress Process
            </span>
          </div>

          <h2 className="mt-6 font-['Fredoka'] text-[clamp(3.2rem,8vw,6.8rem)] font-bold leading-[0.86] tracking-[-0.055em]">
            Three steps.
            <span className="block text-[#FF6F6F]">Zero drama.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base font-semibold leading-7 text-black/65 sm:text-lg">
            We designed the whole experience to feel simple from the first click
            to the moment you walk out smiling.
          </p>
        </div>

        <div className="relative mx-auto mt-14 max-w-5xl lg:mt-20">
          {/* Desktop path */}
          <svg
            className="pointer-events-none absolute left-0 top-0 hidden h-full w-full lg:block"
            viewBox="0 0 1000 900"
            preserveAspectRatio="none"
          >
            <motion.path
              d="M150 110C340 110 360 250 520 250C720 250 760 390 620 450C490 510 270 470 260 630C250 760 470 770 720 770"
              fill="none"
              stroke="#111111"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray="18 18"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.6, ease: "easeInOut" }}
            />
          </svg>

          {/* Mobile path */}
          <div className="pointer-events-none absolute left-[31px] top-10 h-[calc(100%-80px)] border-l-[5px] border-dashed border-black lg:hidden" />

          <div className="space-y-10 lg:space-y-24">
            {steps.map((step, index) => {
              const Icon = step.icon;

              const desktopAlignment =
                index === 1
                  ? "lg:ml-auto lg:mr-[6%]"
                  : index === 2
                    ? "lg:ml-[12%]"
                    : "lg:ml-[3%]";

              return (
                <motion.div
                  key={step.number}
                  initial={{
                    opacity: 0,
                    y: 30,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`relative max-w-2xl ${desktopAlignment}`}
                >
                  <div className="grid grid-cols-[64px_1fr] gap-4 sm:grid-cols-[80px_1fr] sm:gap-6">
                    <div className="relative z-10">
                      <motion.div
                        className="flex h-16 w-16 items-center justify-center rounded-full border-[4px] border-black shadow-[5px_5px_0_#111] sm:h-20 sm:w-20"
                        style={{
                          backgroundColor: step.color,
                        }}
                        animate={{
                          y: [0, -5, 0],
                          rotate: [-2, 2, -2],
                        }}
                        transition={{
                          duration: 2.2 + index * 0.2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <Icon
                          size={index === 2 ? 30 : 28}
                          strokeWidth={2.7}
                        />
                      </motion.div>
                    </div>

                    <div
                      className="
                        rounded-[26px]
                        border-[4px]
                        border-black
                        bg-[#FFFDF5]
                        p-5
                        shadow-[7px_7px_0_#111]

                        sm:p-7
                        lg:p-8
                      "
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="text-xs font-black uppercase tracking-[0.14em] text-black/45">
                          Step {step.number}
                        </span>

                        <span
                          className="rounded-full border-[2px] border-black px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em]"
                          style={{ backgroundColor: step.color }}
                        >
                          Easy does it
                        </span>
                      </div>

                      <h3 className="mt-4 font-['Fredoka'] text-4xl font-bold leading-[0.9] tracking-[-0.04em] sm:text-5xl">
                        {step.title}
                      </h3>

                      <p className="mt-4 max-w-xl text-sm font-semibold leading-6 text-black/65 sm:text-base sm:leading-7">
                        {step.copy}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mt-14 max-w-3xl rounded-[28px] border-[4px] border-black bg-[#111111] p-6 text-center text-[#FFF7DF] shadow-[8px_8px_0_#A8E6CF] sm:p-8"
        >
          <p className="text-[10px] font-black uppercase tracking-[0.17em] text-[#FFD66B] sm:text-xs">
            That’s seriously it.
          </p>

          <h3 className="mt-3 font-['Fredoka'] text-3xl font-bold leading-tight sm:text-4xl">
            No confusing process. No mystery.
            <span className="text-[#FF8F8F]"> Just better dental care.</span>
          </h3>

          <a
            href="#dentist"
            className="mt-6 inline-flex items-center gap-2 font-black"
          >
            Meet the team
            <ArrowDown size={18} strokeWidth={3} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default Process;
