import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useEffect, useRef, useState } from "react";
import { TiLocationArrow } from "react-icons/ti";

import { VIDEO_LINKS } from "@/constants";
import { usePointerTilt } from "@/hooks/use-pointer-tilt";

import { Button } from "./button";
import { Magnetic } from "./magnetic";

gsap.registerPlugin(useGSAP);
gsap.registerPlugin(ScrollTrigger);

export const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(1);
  const [hasClicked, setHasClicked] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [loadedVideos, setLoadedVideos] = useState(0);
  const nextVideoRef = useRef<HTMLVideoElement>(null);
  const heroLayerRef = useRef<HTMLDivElement>(null);
  usePointerTilt(heroLayerRef, 6);

  const totalVideos = 4;
  const upcomingVideoIndex = (currentIndex % totalVideos) + 1;

  const handleMiniVideoClick = () => {
    setHasClicked(true);

    setCurrentIndex(upcomingVideoIndex);
  };

  const VIDEO_KEYS = ["hero1", "hero2", "hero3", "hero4"] as const;
  const getVideoSrc = (i: number) => {
    const key = VIDEO_KEYS[i - 1];
    return VIDEO_LINKS[key];
  };

  const handleVideoLoad = () => {
    setLoadedVideos((prevVideos) => prevVideos + 1);
  };

  useEffect(() => {
    if (loadedVideos === totalVideos - 1) setIsLoading(false);
  }, [loadedVideos]);

  useGSAP(
    () => {
      if (hasClicked) {
        gsap.set("#next-video", { visibility: "visible" });

        gsap.to("#next-video", {
          transformOrigin: "center center",
          scale: 1,
          width: "100%",
          height: "100%",
          duration: 1,
          ease: "power1.inOut",
          onStart: () => {
            void nextVideoRef.current?.play();
          },
        });

        gsap.from("#current-video", {
          transformOrigin: "center center",
          scale: 0,
          duration: 1.5,
          ease: "power1.inOut",
        });
      }
    },
    { dependencies: [currentIndex], revertOnUpdate: true }
  );

  useGSAP(() => {
    gsap.set("#video-frame", {
      clipPath: "polygon(14% 0%, 72% 0%, 90% 90%, 0% 100%)",
      borderRadius: "0 0 40% 10%",
    });

    gsap.from("#video-frame", {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      borderRadius: "0 0 0 0",
      ease: "power1.inOut",
      scrollTrigger: {
        trigger: "#video-frame",
        start: "center center",
        end: "bottom center",
        scrub: true,
      },
    });
  });

  useGSAP(
    () => {
      if (isLoading) return;

      gsap.set(".hero-title", { rotateX: 32, z: -90, y: 80, opacity: 0 });
      gsap.set(".hero-brand", { rotateY: -22, z: -50, x: 40, opacity: 0 });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.to(".hero-eyebrow", { y: 0, opacity: 1, duration: 0.7 })
        .to(
          ".hero-title",
          { y: 0, opacity: 1, rotateX: 0, z: 40, duration: 1.15 },
          "-=0.35"
        )
        .to(".hero-copy", { y: 0, opacity: 1, duration: 0.7 }, "-=0.55")
        .to(".hero-cta", { y: 0, opacity: 1, duration: 0.6 }, "-=0.4")
        .to(
          ".hero-brand",
          { x: 0, opacity: 1, rotateY: 0, z: 20, duration: 0.95 },
          "-=0.5"
        );
    },
    { dependencies: [isLoading] }
  );

  return (
    <section id="hero" className="relative h-dvh w-screen overflow-x-hidden">
      {isLoading && (
        <div className="flex-center absolute z-100 h-dvh w-screen overflow-hidden bg-blue-200">
          <div className="loader-word">
            {"AURA".split("").map((letter, index) => (
              <span key={letter} style={{ animationDelay: `${index * 0.12}s` }}>
                {letter}
              </span>
            ))}
          </div>
        </div>
      )}

      <div
        id="video-frame"
        className="scene-3d bg-blue-75 relative z-10 h-dvh w-screen overflow-hidden rounded-lg"
      >
        <div className="aurora-orb aurora-orb-1" />
        <div className="aurora-orb aurora-orb-2" />

        <div>
          <div className="mask-clip-path absolute-center absolute z-50 size-64 cursor-pointer overflow-hidden rounded-lg">
            <div
              onClick={handleMiniVideoClick}
              className="origin-center scale-50 opacity-0 transition-all duration-500 ease-in hover:scale-100 hover:opacity-100"
            >
              <video
                ref={nextVideoRef}
                src={getVideoSrc(upcomingVideoIndex)}
                loop
                muted
                id="current-video"
                className="size-64 origin-center scale-150 object-cover object-center"
                onLoadedData={handleVideoLoad}
              />
            </div>
          </div>

          <video
            ref={nextVideoRef}
            src={getVideoSrc(currentIndex)}
            loop
            muted
            id="next-video"
            className="absolute-center invisible absolute z-20 size-64 object-cover object-center"
            onLoadedData={handleVideoLoad}
          />

          <video
            src={getVideoSrc(
              currentIndex === totalVideos - 1 ? 1 : currentIndex
            )}
            autoPlay
            loop
            muted
            className="hero-video absolute top-0 left-0 size-full object-cover object-center"
            onLoadedData={handleVideoLoad}
          />
        </div>

        <div className="pointer-events-none absolute inset-0 z-30 bg-linear-to-t from-black/55 via-transparent to-black/25" />

        <h1 className="special-font hero-heading hero-brand text-blue-75 absolute right-5 bottom-5 z-40">
          A<b>u</b>ra
        </h1>

        <div
          ref={heroLayerRef}
          className="layer-3d absolute top-0 left-0 z-40 size-full"
        >
          <div className="mt-24 px-5 sm:px-10">
            <p className="hero-eyebrow font-general mb-4 translate-y-6 text-[11px] tracking-[0.32em] text-blue-300 uppercase">
              Welcome to Aura
            </p>

            <h1 className="special-font hero-heading hero-title text-blue-100">
              Redefi<b>n</b>ed
            </h1>

            <p className="hero-copy font-robert-regular mb-6 max-w-72 translate-y-7 text-sm leading-relaxed text-blue-100/80">
              A new universe of play. <br />
              Worlds that move with you.
            </p>

            <div className="hero-cta translate-y-6">
              <Magnetic>
                <Button
                  id="watch-trailer"
                  leftIcon={TiLocationArrow}
                  containerClass="bg-yellow-300 flex-center gap-1"
                >
                  Enter Aura
                </Button>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>

      <h1 className="special-font hero-heading absolute right-5 bottom-5 text-black">
        A<b>u</b>ra
      </h1>
    </section>
  );
};
