import { useRef } from "react";
import { motion as Motion, useInView, useReducedMotion } from "framer-motion";

const EASE_SMOOTH = [0.22, 1, 0.36, 1];

/**
 * Bi-directional smooth scroll reveal wrapper powered by Framer Motion.
 * Observes a stationary outer container (`ref`) while animating the inner
 * motion element so `once: false` never oscillates at viewport boundaries.
 */
export default function ScrollReveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.65,
  distance = 44,
  className = "",
  innerClassName = "h-full",
  amount = "some",
  margin = "0px 0px -16px 0px",
  scale = 0.98,
}) {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(ref, {
    once: false,
    amount,
    margin,
  });

  const getHiddenOffset = () => {
    if (shouldReduceMotion) return { x: 0, y: 0, scale: 1 };
    switch (direction) {
      case "left":
        return { x: -distance, y: 0, scale };
      case "right":
        return { x: distance, y: 0, scale };
      case "down":
        return { x: 0, y: -distance, scale };
      case "zoom":
        return { x: 0, y: 16, scale: 0.93 };
      case "fade":
        return { x: 0, y: 0, scale: 1 };
      case "up":
      default:
        return { x: 0, y: distance, scale };
    }
  };

  const hidden = { opacity: 0, ...getHiddenOffset() };
  const visible = { opacity: 1, x: 0, y: 0, scale: 1 };

  return (
    <div ref={ref} className={className}>
      <Motion.div
        className={innerClassName}
        initial={hidden}
        animate={isInView ? visible : hidden}
        transition={{
          duration: shouldReduceMotion ? 0.2 : duration,
          delay,
          ease: EASE_SMOOTH,
        }}
      >
        {children}
      </Motion.div>
    </div>
  );
}
