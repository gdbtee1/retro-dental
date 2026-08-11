import { motion } from "framer-motion";

function ToothMascot() {
  return (
    <div className="relative mx-auto w-full max-w-[500px]">
      {/* Decorative stars */}
      <motion.div
        className="absolute left-[2%] top-[8%] text-4xl sm:text-5xl"
        animate={{
          rotate: [0, 15, -10, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{
          duration: 2.4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        ✦
      </motion.div>

      <motion.div
        className="absolute right-[2%] top-[18%] text-3xl sm:text-4xl"
        animate={{
          rotate: [0, -15, 10, 0],
          scale: [1, 0.9, 1.2, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.3,
        }}
      >
        ✦
      </motion.div>

      <motion.div
        className="absolute right-[10%] bottom-[8%] text-2xl sm:text-3xl"
        animate={{
          y: [0, -8, 0],
          rotate: [0, 12, 0],
        }}
        transition={{
          duration: 1.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        ✨
      </motion.div>

      {/* Mascot */}
      <motion.div
        animate={{
          y: [0, -14, 0],
          rotate: [-1.5, 1.5, -1.5],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <svg
          viewBox="0 0 520 520"
          className="h-auto w-full overflow-visible"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Happy cartoon tooth mascot"
        >
          {/* Left arm */}
          <motion.path
            d="M159 248C112 239 91 209 73 180"
            fill="none"
            stroke="#111111"
            strokeWidth="13"
            strokeLinecap="round"
            animate={{
              d: [
                "M159 248C112 239 91 209 73 180",
                "M159 248C112 231 96 199 80 166",
                "M159 248C112 239 91 209 73 180",
              ],
            }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Right arm */}
          <motion.path
            d="M361 245C405 232 429 201 444 168"
            fill="none"
            stroke="#111111"
            strokeWidth="13"
            strokeLinecap="round"
            animate={{
              d: [
                "M361 245C405 232 429 201 444 168",
                "M361 245C411 238 436 216 454 187",
                "M361 245C405 232 429 201 444 168",
              ],
            }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Gloves */}
          <g>
            <motion.g
              animate={{ rotate: [-5, 8, -5] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: "74px 169px" }}
            >
              <path
                d="M49 178C36 169 35 153 45 145C53 139 61 141 65 147C67 134 76 129 84 134C91 138 92 146 89 153C98 149 107 154 108 163C109 174 98 186 86 191C71 197 58 188 49 178Z"
                fill="#FFFDF5"
                stroke="#111111"
                strokeWidth="8"
                strokeLinejoin="round"
              />
            </motion.g>

            <motion.g
              animate={{ rotate: [5, -8, 5] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: "446px 167px" }}
            >
              <path
                d="M468 176C481 166 481 150 470 143C463 138 455 141 451 147C448 134 439 130 431 135C424 139 424 148 427 154C417 151 409 157 409 166C409 177 421 187 434 191C449 196 460 186 468 176Z"
                fill="#FFFDF5"
                stroke="#111111"
                strokeWidth="8"
                strokeLinejoin="round"
              />
            </motion.g>
          </g>

          {/* Legs */}
          <motion.path
            d="M215 368C207 410 203 435 195 459"
            fill="none"
            stroke="#111111"
            strokeWidth="14"
            strokeLinecap="round"
            animate={{
              d: [
                "M215 368C207 410 203 435 195 459",
                "M215 368C217 408 211 434 202 459",
                "M215 368C207 410 203 435 195 459",
              ],
            }}
            transition={{
              duration: 1.3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <motion.path
            d="M306 369C315 410 320 435 326 458"
            fill="none"
            stroke="#111111"
            strokeWidth="14"
            strokeLinecap="round"
            animate={{
              d: [
                "M306 369C315 410 320 435 326 458",
                "M306 369C301 407 307 434 316 458",
                "M306 369C315 410 320 435 326 458",
              ],
            }}
            transition={{
              duration: 1.3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Shoes */}
          <motion.path
            d="M187 447C163 445 145 454 143 468C141 481 159 490 184 487C205 484 217 474 211 461C207 452 197 449 187 447Z"
            fill="#111111"
            stroke="#111111"
            strokeWidth="5"
            animate={{ rotate: [-2, 5, -2] }}
            transition={{ duration: 1.3, repeat: Infinity }}
            style={{ transformOrigin: "190px 465px" }}
          />

          <motion.path
            d="M332 447C357 444 375 453 378 467C380 480 362 490 337 488C316 486 303 476 309 463C313 453 322 450 332 447Z"
            fill="#111111"
            stroke="#111111"
            strokeWidth="5"
            animate={{ rotate: [2, -5, 2] }}
            transition={{ duration: 1.3, repeat: Infinity }}
            style={{ transformOrigin: "330px 465px" }}
          />

          {/* Tooth body */}
          <path
            d="
              M260 54
              C214 25 151 32 120 72
              C86 116 99 171 119 215
              C135 250 142 287 143 326
              C144 367 163 394 188 396
              C211 398 221 369 231 337
              C238 315 246 304 260 304
              C275 304 283 315 290 337
              C300 369 309 398 333 396
              C359 394 377 366 378 326
              C379 286 386 250 402 215
              C423 170 433 114 399 72
              C366 31 307 25 260 54Z
            "
            fill="#FFFDF5"
            stroke="#111111"
            strokeWidth="11"
            strokeLinejoin="round"
          />

          {/* Tooth highlight */}
          <path
            d="M151 105C166 80 190 68 215 66"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="16"
            strokeLinecap="round"
            opacity="0.9"
          />

          {/* Eyes */}
          <g>
            <ellipse
              cx="211"
              cy="170"
              rx="28"
              ry="38"
              fill="#111111"
            />

            <ellipse
              cx="309"
              cy="170"
              rx="28"
              ry="38"
              fill="#111111"
            />

            {/* Pie-eye wedges */}
            <path
              d="M211 132L211 170L190 144C196 137 203 133 211 132Z"
              fill="#FFFDF5"
            />

            <path
              d="M309 132L309 170L288 144C294 137 301 133 309 132Z"
              fill="#FFFDF5"
            />
          </g>

          {/* Nose */}
          <path
            d="M257 196C263 202 266 208 263 214"
            fill="none"
            stroke="#111111"
            strokeWidth="7"
            strokeLinecap="round"
          />

          {/* Smile */}
          <path
            d="M205 229C220 259 245 272 262 272C284 272 307 258 317 229"
            fill="#FF8F8F"
            stroke="#111111"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Tongue */}
          <path
            d="M242 261C253 253 274 252 287 261C280 268 270 272 261 272C254 272 248 269 242 261Z"
            fill="#F56F7D"
          />

          {/* Cheeks */}
          <ellipse
            cx="166"
            cy="220"
            rx="18"
            ry="10"
            fill="#FF8F8F"
            opacity="0.65"
          />

          <ellipse
            cx="352"
            cy="220"
            rx="18"
            ry="10"
            fill="#FF8F8F"
            opacity="0.65"
          />
        </svg>
      </motion.div>

      {/* Ground shadow */}
      <motion.div
        className="mx-auto -mt-6 h-5 w-[48%] rounded-[50%] bg-black/15 blur-[1px]"
        animate={{
          scaleX: [1, 0.82, 1],
          opacity: [0.18, 0.1, 0.18],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}

export default ToothMascot;
