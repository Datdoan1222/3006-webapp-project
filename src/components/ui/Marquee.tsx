"use client";

import { motion } from "motion/react";

interface MarqueeProps {
  items: React.ReactNode[];
  speed?: number;
}

export default function Marquee({ items, speed = 20 }: MarqueeProps) {
  const duplicated = [...items, ...items];

  return (
    <section className="w-full h-15  overflow-hidden bg-white/40 backdrop-blur-sm">
      <motion.div
        className="flex justify-between h-full w-full items-center gap-12 px-8"
        animate={{
          x: ["0%", "-50%"],
        }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <div className="flex items-center">
          {duplicated.map((item, index) => (
            <div key={index} className="w-auto flex items-center">
              <p className="w-40 mx-6 font-bold tracking-[1px] text-balance leading-relaxed text-center text-sm text-gray-600 sm:text-base">
                {item}
              </p>

              {index !== duplicated.length - 1 && (
                <span className="h-1.5 w-1.5 rounded-full bg-orange-600" />
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
