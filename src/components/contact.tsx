import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useRef } from "react";

import { usePointerTilt } from "@/hooks/use-pointer-tilt";

import { Button } from "./button";
import { Magnetic } from "./magnetic";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(useGSAP);

interface ImageClipBoxProps {
  src: string;
  alt: string;
  clipClass?: string;
}

const ImageClipBox = ({ src, alt, clipClass }: ImageClipBoxProps) => (
  <div className={clipClass}>
    <img src={src} alt={alt} />
  </div>
);

export const Contact = () => {
  const cardRef = useRef<HTMLDivElement>(null);
  usePointerTilt(cardRef, 7);

  useGSAP(() => {
    gsap.from(".contact-reveal", {
      y: 60,
      opacity: 0,
      rotateX: 24,
      z: -80,
      duration: 1,
      stagger: 0.12,
      ease: "power3.out",
      transformPerspective: 1000,
      scrollTrigger: {
        trigger: "#contact",
        start: "top 75%",
      },
    });

    gsap.to(".contact-figure", {
      y: -14,
      rotateY: 8,
      duration: 3.2,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut",
    });
  });

  return (
    <section id="contact" className="scene-3d my-20 min-h-96 w-screen px-10">
      <div
        ref={cardRef}
        className="layer-3d relative overflow-hidden rounded-3xl bg-blue-200 py-24 text-blue-50 sm:overflow-hidden"
      >
        <div className="aurora-orb aurora-orb-1 opacity-40" />
        <div className="aurora-orb aurora-orb-2 opacity-30" />

        <div className="absolute top-0 -left-20 hidden h-full w-72 overflow-hidden sm:block lg:left-20 lg:w-96">
          <ImageClipBox
            src="/img/contact-1.webp"
            alt="Contact bg 1"
            clipClass="contact-clip-path-1"
          />

          <ImageClipBox
            src="/img/contact-2.webp"
            alt="Contact bg 2"
            clipClass="contact-clip-path-2 lg:translate-y-40 translate-y-60"
          />
        </div>

        <div className="contact-figure absolute -top-40 left-20 w-60 sm:top-1/2 md:right-10 md:left-auto lg:top-20 lg:w-80">
          <ImageClipBox
            src="/img/swordman-partial.webp"
            alt="Swordman partial"
            clipClass="absolute md:scale-125"
          />

          <ImageClipBox
            src="/img/swordman.webp"
            alt="Swordman"
            clipClass="sword-man-clip-path md:scale-125"
          />
        </div>

        <div className="relative z-10 flex flex-col items-center text-center">
          <p className="contact-reveal font-general text-[11px] tracking-[0.28em] text-blue-300 uppercase">
            Join Aura
          </p>

          <p className="contact-reveal special-font font-display mt-10 w-full text-5xl leading-[0.9] md:text-[6rem]">
            Let&apos;s b<b>u</b>ild the
            <br /> next era of <br /> pl<b>a</b>y t<b>o</b>gether
          </p>

          <Magnetic className="contact-reveal mt-10">
            <Button containerClass="cursor-pointer">Get in Touch</Button>
          </Magnetic>
        </div>
      </div>
    </section>
  );
};
