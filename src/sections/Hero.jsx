import { motion } from "framer-motion";
import { ArrowDownRight, CalendarDays, Sparkles } from "lucide-react";
import ToothMascot from "../components/ToothMascot";

function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b-[3px] border-black bg-[#FFF7DF]"
    >
      {/* Decorative background shapes */}
      <div className="pointer-events-none absolute -left-24 top-[22%] h-52 w-52 rounded-full border-[4px] border-black bg-[#A8E6CF]/55 sm:-left-28 sm:h-64 sm:w-64 md:-left-32 md:h-72 md:w-72 lg:top-[20%]" />

      <div className="pointer-events-none absolute -right-20 bottom-[-80px] h-52 w-52 rounded-full border-[4px] border-black bg-[#FFB7AC]/65 sm:-right-24 sm:h-64 sm:w-64 md:h-72 md:w-72 lg:-right-28 lg:h-80 lg:w-80" />

      <motion.div
        className="pointer-events-none absolute left-[46%] top-20 hidden text-4xl lg:block"
        animate={{
          rotate: [0, 15, -10, 0],
          scale: [1, 1.12, 0.96, 1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        ✦
      </motion.div>

      <div className="section-shell relative z-10">
        <div
          className="
            grid
            min-h-[calc(100svh-78px)]
            items-center
            gap-7
            py-8

            sm:gap-10
            sm:py-10

            md:min-h-[calc(100svh-78px)]
            md:py-12

            lg:grid-cols-[1.08fr_0.92fr]
            lg:gap-6
            lg:py-10

            xl:grid-cols-[1.06fr_0.94fr]
          "
        >
          {/* MASCOT */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.75,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              order-1
              flex
              items-center
              justify-center

              lg:order-2
            "
          >
            <div
              className="
                relative
                w-full
                max-w-[250px]

                min-[390px]:max-w-[280px]

                sm:max-w-[330px]

                md:max-w-[390px]

                lg:max-w-[510px]

                xl:max-w-[560px]
              "
            >
              <motion.div
                className="
                  absolute
                  inset-[8%]
                  rounded-[42%_58%_46%_54%/51%_41%_59%_49%]
                  border-[4px]
                  border-black
                  bg-[#A8E6CF]
                  shadow-[7px_7px_0_#111]

                  sm:shadow-[9px_9px_0_#111]
                "
                animate={{
                  borderRadius: [
                    "42% 58% 46% 54% / 51% 41% 59% 49%",
                    "52% 48% 58% 42% / 44% 56% 44% 56%",
                    "42% 58% 46% 54% / 51% 41% 59% 49%",
                  ],
                  rotate: [-1, 1.2, -1],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              <div className="relative z-10 px-4 py-1 sm:px-5 md:px-6">
                <ToothMascot />
              </div>

              <motion.div
                className="
                  absolute
                  bottom-[8%]
                  -left-1
                  z-20
                  rounded-xl
                  border-[3px]
                  border-black
                  bg-[#FFF7DF]
                  px-3
                  py-2
                  shadow-[4px_4px_0_#111]

                  sm:-left-4
                  sm:bottom-[12%]
                  sm:px-4
                  sm:py-3

                  lg:bottom-[14%]
                "
                animate={{
                  y: [0, -6, 0],
                  rotate: [-3, -1, -3],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <p className="font-['Fredoka'] text-xs font-bold sm:text-sm md:text-base">
                  Smile more!
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* COPY */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              order-2
              text-center

              lg:order-1
              lg:text-left
            "
          >
            <div
              className="
                mb-5
                inline-flex
                items-center
                gap-2
                rounded-full
                border-[3px]
                border-black
                bg-[#FFD66B]
                px-3.5
                py-2
                shadow-[4px_4px_0_#111]

                sm:px-4

                lg:mb-6
              "
            >
              <Sparkles size={15} strokeWidth={3} />

              <span className="text-[10px] font-black uppercase tracking-[0.17em] sm:text-xs">
                No Fear. Just Cheer.
              </span>
            </div>

            <h1
              className="
                mx-auto
                max-w-[680px]
                font-['Fredoka']
                text-[clamp(3rem,15vw,4.6rem)]
                font-bold
                leading-[0.88]
                tracking-[-0.055em]

                sm:text-[clamp(4rem,11vw,5.8rem)]

                md:max-w-[760px]
                md:text-[clamp(4.8rem,9vw,6.5rem)]

                lg:mx-0
                lg:max-w-[760px]
                lg:text-[clamp(5rem,6.2vw,7.2rem)]

                xl:max-w-[820px]
              "
            >
              The dentist
              <br />
              office you'll
              <br />

              <span className="relative inline-block text-[#FF7878]">
                actually love.

                <svg
                  viewBox="0 0 520 28"
                  preserveAspectRatio="none"
                  className="
                    absolute
                    -bottom-2
                    left-0
                    h-3
                    w-full

                    sm:-bottom-3
                    sm:h-4
                  "
                >
                  <path
                    d="M5 16C110 3 225 25 515 8"
                    fill="none"
                    stroke="#111111"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p
              className="
                mx-auto
                mt-7
                max-w-[540px]
                text-[15px]
                font-semibold
                leading-6
                text-black/70

                sm:max-w-[600px]
                sm:text-base
                sm:leading-7

                md:text-lg

                lg:mx-0
                lg:mt-8
                lg:max-w-[620px]
                lg:text-xl
                lg:leading-8
              "
            >
              Friendly faces, gentle care, and zero scary dentist energy.
              We're turning checkups into something worth smiling about.
            </p>

            <div
              className="
                mx-auto
                mt-7
                flex
                max-w-[460px]
                flex-col
                gap-3

                sm:mt-8
                sm:max-w-none
                sm:flex-row
                sm:justify-center
                sm:gap-4

                lg:mx-0
                lg:justify-start
              "
            >
              <a
                href="#booking"
                className="
                  cartoon-button
                  inline-flex
                  min-h-[54px]
                  w-full
                  items-center
                  justify-center
                  gap-3
                  rounded-full
                  bg-[#FF8F8F]
                  px-6
                  py-4
                  text-sm
                  font-black

                  sm:w-auto
                  sm:px-7
                  sm:text-base
                "
              >
                <CalendarDays size={19} strokeWidth={3} />
                Book a Visit
              </a>

              <a
                href="#smile-meter"
                className="
                  cartoon-button
                  inline-flex
                  min-h-[54px]
                  w-full
                  items-center
                  justify-center
                  gap-3
                  rounded-full
                  bg-[#A8E6CF]
                  px-6
                  py-4
                  text-sm
                  font-black

                  sm:w-auto
                  sm:px-7
                  sm:text-base
                "
              >
                See the Magic
                <ArrowDownRight size={19} strokeWidth={3} />
              </a>
            </div>

            <div
              className="
                mt-7
                flex
                flex-wrap
                items-center
                justify-center
                gap-x-4
                gap-y-2
                text-[10px]
                font-black
                uppercase
                tracking-[0.1em]
                text-black/60

                sm:mt-8
                sm:gap-x-5
                sm:text-xs

                lg:justify-start
              "
            >
              <span>✦ Gentle Care</span>
              <span>✦ All Ages</span>
              <span>✦ Same-Week Visits</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Marquee */}
      <div className="overflow-hidden border-t-[3px] border-black bg-[#111111] py-3 text-[#FFF7DF] sm:py-4">
        <div className="marquee-track">
          <div className="flex shrink-0 items-center">
            {Array.from({ length: 8 }).map((_, index) => (
              <span
                key={`first-${index}`}
                className="flex items-center whitespace-nowrap px-4 font-['Fredoka'] text-xs font-bold uppercase tracking-[0.12em] sm:px-7 sm:text-sm md:text-base"
              >
                Happy Teeth
                <span className="ml-6 text-[#FF8F8F] sm:ml-7">✦</span>
              </span>
            ))}
          </div>

          <div className="flex shrink-0 items-center">
            {Array.from({ length: 8 }).map((_, index) => (
              <span
                key={`second-${index}`}
                className="flex items-center whitespace-nowrap px-4 font-['Fredoka'] text-xs font-bold uppercase tracking-[0.12em] sm:px-7 sm:text-sm md:text-base"
              >
                Happy Teeth
                <span className="ml-6 text-[#FF8F8F] sm:ml-7">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;