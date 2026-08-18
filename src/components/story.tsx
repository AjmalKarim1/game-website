import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useRef } from "react";

import { AnimatedTitle } from "./animated-title";
import { Button } from "./button";
import { Magnetic } from "./magnetic";
import { RoundedCorners } from "./rounded-corners";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(useGSAP);

export const Story = () => {
  const frameRef = useRef<HTMLImageElement>(null);

  const handleMouseLeave = () => {
    const element = frameRef.current;

    if (!element) return;

    gsap.to(element, {
      duration: 0.45,
      rotateX: 0,
      rotateY: 0,
      z: 0,
      ease: "power3.out",
    });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLImageElement>) => {
    const { clientX, clientY } = e;
    const element = frameRef.current;

    if (!element) return;

    const rect = element.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -16;
    const rotateY = ((x - centerX) / centerX) * 16;

    gsap.to(element, {
      duration: 0.25,
      rotateX,
      rotateY,
      z: 50,
      transformPerspective: 800,
      ease: "power2.out",
    });
  };

  useGSAP(() => {
    gsap.from(".story-copy", {
      y: 36,
      opacity: 0,
      rotateX: 18,
      z: -60,
      duration: 0.95,
      ease: "power3.out",
      transformPerspective: 900,
      scrollTrigger: {
        trigger: ".story-copy",
        start: "top 90%",
      },
    });

    gsap.fromTo(
      ".story-img-content img",
      { rotateY: -18, rotateX: 8, z: -80, opacity: 0.7 },
      {
        rotateY: 0,
        rotateX: 0,
        z: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
        transformPerspective: 1000,
        scrollTrigger: {
          trigger: ".story-img-container",
          start: "top 75%",
        },
      }
    );
  });

  return (
    <section id="story" className="min-h-dvh w-screen bg-black text-blue-50">
      <div className="scene-3d flex size-full flex-col items-center py-10 pb-24">
        <p className="font-general text-[11px] tracking-[0.28em] text-blue-300 uppercase md:text-[10px]">
          Beyond the screen
        </p>

        <div className="relative size-full">
          <AnimatedTitle containerClass="mt-5 pointer-events-none mix-blend-difference relative z-10">
            {"The St<b>o</b>ry of <br /> a hidden a<b>u</b>ra"}
          </AnimatedTitle>

          <div className="story-img-container">
            <div className="story-img-mask">
              <div className="story-img-content">
                <img
                  ref={frameRef}
                  onMouseLeave={handleMouseLeave}
                  onMouseUp={handleMouseLeave}
                  onMouseEnter={handleMouseLeave}
                  onMouseMove={handleMouseMove}
                  src="/img/entrance.webp"
                  alt="Entrance"
                  className="object-contain"
                />
              </div>
            </div>

            <RoundedCorners />
          </div>
        </div>

        <div className="-mt-80 flex w-full justify-center md:me-44 md:-mt-64 md:justify-end">
          <div className="story-copy flex h-full w-fit flex-col items-center md:items-start">
            <p className="font-circular-web mt-3 max-w-sm text-center text-violet-50/80 md:text-start">
              Aura is where worlds meet. Step in, uncover what waits beyond the
              veil, and write the next chapter.
            </p>

            <Magnetic className="mt-5">
              <Button id="realm-button">Explore the World</Button>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
};
