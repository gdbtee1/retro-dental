import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, WandSparkles } from "lucide-react";

function SmileMeter() {
  const [value, setValue] = useState(42);

  const mood = useMemo(() => {
    if (value < 34) {
      return {
        label: "Needs a little love",
        tooth: "#F4E1A1",
        mouth: "M155 205C175 190 205 190 225 205",
        sparkleOpacity: 0,
        glassesOpacity: 0,
      };
    }

    if (value < 70) {
      return {
        label: "Looking brighter",
        tooth: "#FFF3C2",
        mouth: "M155 198C175 215 205 215 225 198",
        sparkleOpacity: 0.35,
        glassesOpacity: 0,
      };
    }

    return {
      label: "Hollywood mode",
      tooth: "#FFFDF5",
      mouth: "M150 192C172 225 208 225 230 192",
      sparkleOpacity: 1,
      glassesOpacity: 1,
    };
  }, [value]);

  return (
    <section
      id="smile-meter"
      className="relative overflow-hidden border-b-[3px] border-black bg-[#A8E6CF]"
    >
      <div className="section-shell py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border-[3px] border-black bg-[#FFD66B] px-4 py-2 shadow-[4px_4px_0_#111]">
            <WandSparkles size={16} strokeWidth={3} />
            <span className="text-[10px] font-black uppercase tracking-[0.16em] sm:text-xs">
              Interactive Smile-O-Meter
            </span>
          </div>

          <h2 className="font-['Fredoka'] text-[clamp(3rem,8vw,6rem)] font-bold leading-[0.9] tracking-[-0.05em]">
            How bright is your
            <span className="block text-[#FF6F6F]">
              smile feeling today?
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm font-semibold leading-6 text-black/70 sm:text-base md:text-lg">
            Drag the meter and watch your smile transform from “ehh” to
            unforgettable.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-5xl">
          <div className="relative overflow-hidden rounded-[32px] border-[4px] border-black bg-[#FFF7DF] p-5 shadow-[9px_9px_0_#111] sm:p-7 md:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="relative flex min-h-[360px] items-center justify-center rounded-[28px] border-[4px] border-black bg-[#FFB7AC] p-4 sm:min-h-[420px]">
                <div className="pointer-events-none absolute left-[8%] top-[12%] text-3xl">
                  ✦
                </div>

                <motion.div
                  className="pointer-events-none absolute right-[10%] top-[14%] text-4xl"
                  animate={{
                    rotate: [0, 14, -10, 0],
                    scale: [1, 1.15, 0.95, 1],
                  }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  style={{ opacity: mood.sparkleOpacity }}
                >
                  ✨
                </motion.div>

                <svg
                  viewBox="0 0 380 300"
                  className="w-full max-w-[420px]"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    x="45"
                    y="62"
                    width="290"
                    height="180"
                    rx="90"
                    fill="#F76F7D"
                    stroke="#111111"
                    strokeWidth="9"
                  />

                  <path
                    d="M78 152C106 118 144 100 190 100C236 100 274 118 302 152C274 188 236 206 190 206C144 206 106 188 78 152Z"
                    fill="#521E1E"
                    stroke="#111111"
                    strokeWidth="7"
                  />

                  <motion.rect
                    x="98"
                    y="116"
                    width="184"
                    height="76"
                    rx="20"
                    fill={mood.tooth}
                    stroke="#111111"
                    strokeWidth="7"
                    animate={{ fill: mood.tooth }}
                    transition={{ duration: 0.25 }}
                  />

                  <line
                    x1="144"
                    y1="118"
                    x2="144"
                    y2="190"
                    stroke="#111111"
                    strokeWidth="5"
                  />
                  <line
                    x1="190"
                    y1="116"
                    x2="190"
                    y2="192"
                    stroke="#111111"
                    strokeWidth="5"
                  />
                  <line
                    x1="236"
                    y1="118"
                    x2="236"
                    y2="190"
                    stroke="#111111"
                    strokeWidth="5"
                  />

                  <motion.path
                    d={mood.mouth}
                    fill="none"
                    stroke="#111111"
                    strokeWidth="8"
                    strokeLinecap="round"
                    animate={{ d: mood.mouth }}
                    transition={{
                      duration: 0.3,
                      ease: "easeOut",
                    }}
                  />

                  <motion.g
                    animate={{ opacity: mood.glassesOpacity }}
                    transition={{ duration: 0.3 }}
                  >
                    <rect
                      x="110"
                      y="88"
                      width="67"
                      height="40"
                      rx="12"
                      fill="#111111"
                    />
                    <rect
                      x="203"
                      y="88"
                      width="67"
                      height="40"
                      rx="12"
                      fill="#111111"
                    />
                    <rect
                      x="174"
                      y="101"
                      width="32"
                      height="8"
                      rx="4"
                      fill="#111111"
                    />
                  </motion.g>
                </svg>
              </div>

              <div>
                <div className="rounded-[24px] border-[3px] border-black bg-[#FFFDF5] p-5 shadow-[5px_5px_0_#111] sm:p-6">
                  <p className="text-xs font-black uppercase tracking-[0.14em] text-black/55">
                    Smile Score
                  </p>

                  <div className="mt-2 flex items-end gap-3">
                    <span className="font-['Fredoka'] text-6xl font-bold leading-none sm:text-7xl">
                      {value}
                    </span>

                    <span className="mb-2 text-sm font-black text-black/50">
                      /100
                    </span>
                  </div>

                  <p className="mt-4 font-['Fredoka'] text-2xl font-bold">
                    {mood.label}
                  </p>

                  <div className="mt-6">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={value}
                      onChange={(event) =>
                        setValue(Number(event.target.value))
                      }
                      aria-label="Smile brightness level"
                      className="smile-range w-full"
                    />

                    <div className="mt-3 flex justify-between gap-3 text-[9px] font-black uppercase tracking-[0.08em] text-black/55 sm:text-[10px] sm:tracking-[0.12em]">
                      <span>Needs love</span>
                      <span className="text-center">Looking good</span>
                      <span className="text-right">Showstopper</span>
                    </div>
                  </div>

                  <motion.div
                    initial={false}
                    animate={{
                      scale: value > 70 ? 1 : 0.98,
                    }}
                    className="mt-6 rounded-2xl border-[3px] border-black bg-[#FFD66B] p-4"
                  >
                    <div className="flex items-start gap-3">
                      <Sparkles
                        className="mt-0.5 shrink-0"
                        size={20}
                        strokeWidth={3}
                      />

                      <p className="text-sm font-bold leading-6">
                        {value > 70
                          ? "Now THAT’S a smile. Bright, confident, and ready for the camera."
                          : value > 33
                            ? "We’re getting there. A little polish goes a long way."
                            : "No judgment here. Every great smile starts somewhere."}
                      </p>
                    </div>
                  </motion.div>

                  <a
                    href="#booking"
                    className="cartoon-button mt-6 inline-flex w-full items-center justify-center rounded-full bg-[#FF8F8F] px-6 py-4 text-sm font-black sm:text-base"
                  >
                    Get My Smile There
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SmileMeter;
