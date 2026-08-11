import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const reviews = [
  {
    quote:
      "My daughter actually asked when we could come back. I never thought I’d hear that after a dentist appointment.",
    name: "Maya R.",
    role: "Happy Parent",
    tilt: "-rotate-1",
    color: "#FFF7DF",
  },
  {
    quote:
      "This is the first dental office that didn’t make me feel anxious the second I walked through the door.",
    name: "Jordan T.",
    role: "New Patient",
    tilt: "rotate-1",
    color: "#FFD66B",
  },
  {
    quote:
      "Everything was explained clearly, nobody rushed me, and somehow the whole experience was actually fun.",
    name: "Alexis M.",
    role: "Smile Club Member",
    tilt: "-rotate-[0.5deg]",
    color: "#A8E6CF",
  },
];

function ReviewBubble({ review, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 35, rotate: 0 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -7,
        rotate: index % 2 === 0 ? 1 : -1,
      }}
      className={`relative ${review.tilt}`}
    >
      <div
        className="relative rounded-[30px] border-[4px] border-black p-6 shadow-[8px_8px_0_#111] sm:p-7 lg:p-8"
        style={{ backgroundColor: review.color }}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, starIndex) => (
              <Star
                key={starIndex}
                size={18}
                strokeWidth={3}
                fill="#FF8F8F"
              />
            ))}
          </div>

          <div className="flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-black bg-[#FF8F8F]">
            <Quote size={19} strokeWidth={3} />
          </div>
        </div>

        <blockquote className="mt-7 font-['Fredoka'] text-2xl font-bold leading-[1.05] tracking-[-0.025em] sm:text-3xl">
          “{review.quote}”
        </blockquote>

        <div className="mt-8 border-t-[3px] border-black pt-5">
          <p className="font-black">{review.name}</p>
          <p className="mt-1 text-xs font-bold uppercase tracking-[0.13em] text-black/50">
            {review.role}
          </p>
        </div>

        <div className="absolute -bottom-7 left-10 h-12 w-12 rotate-45 border-b-[4px] border-r-[4px] border-black bg-inherit" />
      </div>
    </motion.article>
  );
}

function Reviews() {
  return (
    <section
      id="reviews"
      className="relative overflow-hidden border-b-[3px] border-black bg-[#FFB7AC]"
    >
      <div className="pointer-events-none absolute -left-24 top-10 h-56 w-56 rounded-full border-[4px] border-black bg-[#A8E6CF]/50" />

      <div className="pointer-events-none absolute -right-20 bottom-[-80px] h-60 w-60 rounded-full border-[4px] border-black bg-[#FFD66B]/60" />

      <div className="section-shell relative z-10 py-16 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex rounded-full border-[3px] border-black bg-[#FFF7DF] px-4 py-2 shadow-[4px_4px_0_#111]">
            <span className="text-[10px] font-black uppercase tracking-[0.17em] sm:text-xs">
              The Smile Club
            </span>
          </div>

          <h2 className="mt-6 font-['Fredoka'] text-[clamp(3.2rem,8vw,6.8rem)] font-bold leading-[0.86] tracking-[-0.055em]">
            People are talking.
            <span className="block text-[#FFF7DF]">
              Mostly with big smiles.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base font-semibold leading-7 text-black/65 sm:text-lg">
            The best proof isn’t what we say about the experience. It’s what
            people say after they’ve actually lived it.
          </p>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-7">
          {reviews.map((review, index) => (
            <ReviewBubble
              key={review.name}
              review={review}
              index={index}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mx-auto mt-16 max-w-4xl rounded-[30px] border-[4px] border-black bg-[#111111] p-6 text-center text-[#FFF7DF] shadow-[8px_8px_0_#A8E6CF] sm:p-8"
        >
          <p className="text-[10px] font-black uppercase tracking-[0.17em] text-[#FFD66B] sm:text-xs">
            ★ 4.9 Patient Experience
          </p>

          <h3 className="mt-3 font-['Fredoka'] text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Nervous before.
            <span className="text-[#FF8F8F]"> Smiling after.</span>
          </h3>
        </motion.div>
      </div>
    </section>
  );
}

export default Reviews;
