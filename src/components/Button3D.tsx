"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useRef, MouseEvent } from "react";

interface Button3DProps {
  children: React.ReactNode;
  onClick?: () => void;
}

export default function Button3D({ children, onClick }: Button3DProps) {
  const ref = useRef<HTMLButtonElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 500, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 500, damping: 30 });

  const rotateX = useTransform(
    mouseYSpring,
    [-0.5, 0.5],
    ["17.5deg", "-17.5deg"]
  );
  const rotateY = useTransform(
    mouseXSpring,
    [-0.5, 0.5],
    ["-17.5deg", "17.5deg"]
  );

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className="perspective-1000">
      <motion.button
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        whileTap={{ scale: 0.95 }}
        className="relative px-12 py-6 text-2xl font-bold text-white bg-linear-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-2xl shadow-2xl cursor-pointer border-none outline-none transition-shadow duration-200 hover:shadow-[0_20px_40px_rgba(139,92,246,0.5)]"
      >
        {/* Button face */}
        <motion.div
          className="relative z-10"
          style={{
            transform: "translateZ(40px)",
            transformStyle: "preserve-3d",
          }}
        >
          {children}
        </motion.div>

        {/* Shine effect */}
        <motion.div
          className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-200 hover:opacity-100"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 50%)",
            transform: "translateZ(1px)",
          }}
        />

        {/* Shadow layers for depth */}
        <div
          className="absolute inset-0 bg-indigo-600 rounded-2xl"
          style={{ transform: "translateZ(-10px)" }}
        />
        <div
          className="absolute inset-0 bg-indigo-700 rounded-2xl"
          style={{ transform: "translateZ(-20px)" }}
        />
        <div
          className="absolute inset-0 bg-indigo-800 rounded-2xl"
          style={{ transform: "translateZ(-30px)" }}
        />
        <div
          className="absolute inset-0 bg-indigo-900 rounded-2xl"
          style={{ transform: "translateZ(-40px)" }}
        />
      </motion.button>
    </div>
  );
}
