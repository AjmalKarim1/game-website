import gsap from "gsap";
import type { PropsWithChildren } from "react";
import { useRef } from "react";

import { cn } from "@/lib/utils";

interface MagneticProps {
  className?: string;
  strength?: number;
}

export const Magnetic = ({
  children,
  className,
  strength = 0.35,
}: PropsWithChildren<MagneticProps>) => {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const node = ref.current;
    if (!node) return;

    const { left, top, width, height } = node.getBoundingClientRect();
    const x = (e.clientX - (left + width / 2)) * strength;
    const y = (e.clientY - (top + height / 2)) * strength;

    gsap.to(node, { x, y, duration: 0.35, ease: "power3.out" });
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.7,
      ease: "elastic.out(1, 0.35)",
    });
  };

  return (
    <div
      ref={ref}
      className={cn("inline-flex", className)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
};
