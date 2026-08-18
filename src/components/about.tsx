import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

import { AnimatedTitle } from "./animated-title";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(useGSAP);

export const About = () => {
  useGSAP(() => {
    gsap.from(".about-kicker", {
      y: 20,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: "#about",
        start: "top 80%",
      },
    });

    gsap.set(".mask-clip-path", {
      rotateX: 16,
      rotateY: -8,
      z: -120,
      transformPerspective: 1400,
      transformOrigin: "center center",
    });

    const clipAnimation = gsap.timeline({
      scrollTrigger: {
        trigger: "#clip",
        start: "center center",
        end: "+=800 center",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
      },
    });

    clipAnimation.to(".mask-clip-path", {
      width: "100vw",
      height: "100vh",
      borderRadius: 0,
      rotateX: 0,
      rotateY: 0,
      z: 0,
    });
  });

  return (
    <div id="about" className="min-h-screen w-screen">
      <div className="relative mt-36 mb-8 flex flex-col items-center gap-5">
        <p className="about-kicker font-general text-[11px] tracking-[0.28em] text-black/60 uppercase md:text-[10px]">
          Welcome to Aura
        </p>

        <AnimatedTitle containerClass="mt-5 !text-black text-center">
          {"Disc<b>o</b>ver a l<b>u</b>minous <br /> shared universe"}
        </AnimatedTitle>

        <div className="about-subtext">
          <p>Your world is the next great game</p>
          <p>Aura connects every player, every world, every moment</p>
        </div>
      </div>

      <div className="h-dvh w-screen scene-3d" id="clip">
        <div className="mask-clip-path about-image">
          <img
            src="/img/about.webp"
            alt="Background"
            className="hero-video absolute top-0 left-0 size-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};
