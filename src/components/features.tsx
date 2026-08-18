import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { PropsWithChildren, useRef, useState } from "react";
import { TiLocationArrow } from "react-icons/ti";

import { VIDEO_LINKS } from "@/constants";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(useGSAP);

interface BentoTiltProps {
  className?: string;
}

const BentoTilt = ({
  children,
  className = "",
}: PropsWithChildren<BentoTiltProps>) => {
  const [transformStyle, setTransformStyle] = useState("");
  const itemRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!itemRef.current) return;

    const { left, top, width, height } =
      itemRef.current.getBoundingClientRect();

    const relativeX = (e.clientX - left) / width;
    const relativeY = (e.clientY - top) / height;

    itemRef.current.style.setProperty("--x", `${relativeX * 100}%`);
    itemRef.current.style.setProperty("--y", `${relativeY * 100}%`);

    const tiltX = (relativeY - 0.5) * 14;
    const tiltY = (relativeX - 0.5) * -16;

    const newTransform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateZ(36px) scale3d(0.96, 0.96, 0.96)`;

    setTransformStyle(newTransform);
  };
  const handleMouseLeave = () => {
    setTransformStyle("");
  };

  return (
    <div
      ref={itemRef}
      className={cn("group", className)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: transformStyle,
        transition: transformStyle
          ? "transform 0.08s linear"
          : "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      {children}
      <div className="bento-shine" />
    </div>
  );
};

interface BentoCardProps {
  src: string;
  title: React.ReactNode;
  description?: string;
}

const BentoCard = ({ src, title, description }: BentoCardProps) => {
  return (
    <article className="relative size-full overflow-hidden">
      <video
        src={src}
        loop
        muted
        autoPlay
        className="absolute top-0 left-0 size-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/15 to-transparent" />

      <div className="relative z-10 flex size-full flex-col justify-between p-5 text-blue-50">
        <div>
          <h1 className="bento-title special-font">{title}</h1>
          {description && (
            <p className="font-general mt-3 max-w-64 text-sm text-blue-50/80 md:text-base">
              {description}
            </p>
          )}
        </div>
      </div>
    </article>
  );
};

export const Features = () => {
  const nexusRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".feature-copy", {
      y: 40,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".feature-copy",
        start: "top 85%",
      },
    });

    gsap.from(".bento-hero-card", {
      y: 80,
      opacity: 0,
      rotateX: 18,
      z: -120,
      duration: 1.1,
      ease: "power4.out",
      transformPerspective: 1200,
      scrollTrigger: {
        trigger: ".bento-hero-card",
        start: "top 85%",
      },
    });

    gsap.from(".nexus-heading", {
      y: 50,
      opacity: 0,
      rotateX: 28,
      duration: 1,
      ease: "power3.out",
      transformPerspective: 900,
      scrollTrigger: {
        trigger: "#nexus",
        start: "top 80%",
      },
    });

    gsap.fromTo(
      ".nexus-bg-title",
      { yPercent: 18, opacity: 0 },
      {
        yPercent: -28,
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "#nexus",
          start: "top bottom",
          end: "bottom top",
          scrub: 1.1,
        },
      }
    );

    const cards = gsap.utils.toArray<HTMLElement>("#nexus-grid .nexus-card");

    cards.forEach((card, index) => {
      const fromLeft = index % 2 === 0;

      gsap.from(card, {
        x: fromLeft ? -140 : 140,
        y: 90,
        rotateY: fromLeft ? 48 : -48,
        rotateX: 16,
        z: -240,
        opacity: 0,
        filter: "blur(14px)",
        duration: 1.2,
        ease: "power4.out",
        transformPerspective: 1400,
        transformOrigin: fromLeft ? "left center" : "right center",
        scrollTrigger: {
          trigger: card,
          start: "top 88%",
        },
      });
    });
  }, { scope: nexusRef });

  return (
    <section ref={nexusRef} className="bg-black pb-52">
      <div className="scene-3d container mx-auto px-3 md:px-10">
        <div className="feature-copy px-5 py-32">
          <p className="font-general mb-3 text-[11px] tracking-[0.28em] text-blue-300 uppercase">
            The Aura Layer
          </p>

          <p className="font-display text-3xl font-extrabold tracking-tight text-blue-50 md:text-5xl">
            One world. Infinite play.
          </p>

          <p className="font-general mt-3 max-w-md text-lg text-blue-50/50">
            Worlds, players, and experiences fold into a single living layer —
            always on, always evolving.
          </p>
        </div>

        <BentoTilt className="bento-hero-card border-hsla relative mb-7 h-96 w-full overflow-hidden rounded-2xl md:h-[65vh]">
          <BentoCard
            src={VIDEO_LINKS.feature1}
            title={
              <>
                radia<b>n</b>t
              </>
            }
            description="A connected layer that turns every session into one continuous adventure."
          />
        </BentoTilt>

        <div id="nexus" className="relative mt-24 pt-6">
          <p className="nexus-bg-title">NEXUS</p>

          <div className="nexus-heading relative z-10 mb-10 px-5">
            <p className="font-general mb-3 text-[11px] tracking-[0.32em] text-blue-300 uppercase">
              Enter the grid
            </p>
            <h2 className="font-display text-4xl font-extrabold tracking-tight text-blue-50 md:text-7xl">
              Nexus
            </h2>
          </div>

          <div
            id="nexus-grid"
            className="relative z-10 grid h-[135vh] grid-cols-2 grid-rows-3 gap-7"
          >
            <BentoTilt className="bento-tilt_1 nexus-card row-span-1 md:col-span-1 md:row-span-2">
              <BentoCard
                src={VIDEO_LINKS.feature2}
                title={
                  <>
                    zig<b>m</b>a
                  </>
                }
                description="A visual collection built to travel across every world in Aura."
              />
            </BentoTilt>

            <BentoTilt className="bento-tilt_1 nexus-card nexus-frame is-nexus row-span-1 ms-32 md:col-span-1 md:ms-0">
              <BentoCard
                src={VIDEO_LINKS.feature3}
                title={
                  <>
                    n<b>e</b>xus
                  </>
                }
                description="A social space where every conversation opens a new way to play."
              />
            </BentoTilt>

            <BentoTilt className="bento-tilt_1 nexus-card me-14 md:col-span-1 md:me-0">
              <BentoCard
                src={VIDEO_LINKS.feature4}
                title={
                  <>
                    az<b>u</b>l
                  </>
                }
                description="An AI companion that keeps play sharp, fast, and always in motion."
              />
            </BentoTilt>

            <BentoTilt className="bento-tilt_2 nexus-card">
              <div className="flex size-full flex-col justify-between bg-linear-to-br from-violet-300 to-blue-300 p-5">
                <h1 className="bento-title special-font max-w-64 text-black">
                  M<b>o</b>re co<b>m</b>ing so<b>o</b>n!
                </h1>

                <TiLocationArrow className="m-5 scale-[5] self-end text-black/70" />
              </div>
            </BentoTilt>

            <BentoTilt className="bento-tilt_2 nexus-card">
              <video
                src={VIDEO_LINKS.feature5}
                loop
                muted
                autoPlay
                className="size-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
              />
            </BentoTilt>
          </div>
        </div>
      </div>
    </section>
  );
};
