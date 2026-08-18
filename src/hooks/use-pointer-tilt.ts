import gsap from "gsap";
import { useEffect, type RefObject } from "react";

export const usePointerTilt = (
  ref: RefObject<HTMLElement | null>,
  strength = 8
) => {
  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    gsap.set(node, { transformPerspective: 1000, transformStyle: "preserve-3d" });

    const rotateY = gsap.quickTo(node, "rotateY", {
      duration: 0.55,
      ease: "power3.out",
    });
    const rotateX = gsap.quickTo(node, "rotateX", {
      duration: 0.55,
      ease: "power3.out",
    });

    const onMove = (e: MouseEvent) => {
      const { left, top, width, height } = node.getBoundingClientRect();
      rotateY(((e.clientX - left) / width - 0.5) * strength);
      rotateX(((e.clientY - top) / height - 0.5) * -strength);
    };

    const onLeave = () => {
      rotateY(0);
      rotateX(0);
    };

    node.addEventListener("mousemove", onMove);
    node.addEventListener("mouseleave", onLeave);

    return () => {
      node.removeEventListener("mousemove", onMove);
      node.removeEventListener("mouseleave", onLeave);
    };
  }, [ref, strength]);
};
