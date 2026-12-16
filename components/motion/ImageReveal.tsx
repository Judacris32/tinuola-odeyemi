"use client";

import Image, { type StaticImageData } from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { EASE, cn } from "@/lib/utils";

type Props = {
  src: StaticImageData;
  alt: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
};

/** Clip-path wipe plus a settle from zoom. The clip sits on an inner layer so the wrapper still registers as in view. */
export function ImageReveal({ src, alt, className, imgClassName, sizes = "(min-width: 1024px) 50vw, 100vw", priority }: Props) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={cn("relative overflow-hidden bg-navy", className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
    >
      <motion.div
        className="absolute inset-0"
        variants={
          reduce
            ? {}
            : {
                hidden: { clipPath: "inset(0 0 100% 0)" },
                show: { clipPath: "inset(0 0 0% 0)", transition: { duration: 1.1, ease: EASE } },
              }
        }
      >
        <motion.div
          className="absolute inset-0"
          variants={reduce ? {} : { hidden: { scale: 1.18 }, show: { scale: 1, transition: { duration: 1.6, ease: EASE } } }}
        >
          <Image src={src} alt={alt} fill placeholder="blur" sizes={sizes} priority={priority} className={cn("object-cover", imgClassName)} />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
