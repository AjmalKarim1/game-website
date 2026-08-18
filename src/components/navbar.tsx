import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { TiLocationArrow } from "react-icons/ti";
import { useWindowScroll } from "react-use";

import { NAV_ITEMS } from "@/constants";
import { cn } from "@/lib/utils";

import { Button } from "./button";
import { Magnetic } from "./magnetic";

export const Navbar = () => {
  const navContainerRef = useRef<HTMLDivElement>(null);
  const audioElementRef = useRef<HTMLAudioElement>(null);

  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isIndicatorActive, setIsIndicatorActive] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isNavVisible, setIsNavVisible] = useState(false);

  const { y: currentScrollY } = useWindowScroll();

  const toggleAudioIndicator = () => {
    setIsAudioPlaying((prevAudioPlaying) => !prevAudioPlaying);
    setIsIndicatorActive((prevIndicatorActive) => !prevIndicatorActive);
  };

  useEffect(() => {
    if (isAudioPlaying) void audioElementRef.current?.play();
    else audioElementRef.current?.pause();
  }, [isAudioPlaying]);

  useEffect(() => {
    if (currentScrollY === 0) {
      setIsNavVisible(true);
      navContainerRef.current?.classList.remove("floating-nav");
    } else if (currentScrollY > lastScrollY) {
      setIsNavVisible(false);
      navContainerRef.current?.classList.add("floating-nav");
    } else if (currentScrollY < lastScrollY) {
      setIsNavVisible(true);
      navContainerRef.current?.classList.add("floating-nav");
    }

    setLastScrollY(currentScrollY);
  }, [currentScrollY, lastScrollY]);

  useEffect(() => {
    gsap.to(navContainerRef.current, {
      y: isNavVisible ? 0 : -100,
      opacity: isNavVisible ? 1 : 0,
      duration: 0.45,
      ease: "power3.out",
    });
  }, [isNavVisible]);

  return (
    <header
      ref={navContainerRef}
      className="fixed inset-x-0 top-4 z-50 h-16 border-none transition-all duration-700 sm:inset-x-6"
    >
      <div className="absolute top-1/2 w-full -translate-y-1/2">
        <nav className="flex size-full items-center justify-between p-4">
          <div className="flex items-center gap-7">
            <Magnetic strength={0.25}>
              <a href="#hero" className="group flex items-center gap-2.5">
                <span className="flex size-9 items-center justify-center rounded-full bg-linear-to-br from-blue-300 to-violet-300 text-[11px] font-black tracking-tight text-black shadow-[0_0_24px_rgba(126,240,224,0.45)]">
                  A
                </span>
                <span className="font-general text-sm tracking-[0.28em] text-blue-50 uppercase transition group-hover:text-blue-300">
                  Aura
                </span>
              </a>
            </Magnetic>

            <Magnetic className="hidden md:inline-flex">
              <Button
                id="product-button"
                rightIcon={TiLocationArrow}
                containerClass="bg-blue-50 md:flex hidden items-center justify-center gap-1"
              >
                Enter Aura
              </Button>
            </Magnetic>
          </div>

          <div className="flex h-full items-center">
            <div className="hidden md:block">
              {NAV_ITEMS.map(({ label, href }) => (
                <a key={href} href={href} className="nav-hover-btn">
                  {label}
                </a>
              ))}
            </div>

            <button
              onClick={toggleAudioIndicator}
              className="ml-10 flex items-center space-x-1 rounded-full p-2 transition hover:bg-white/10"
              title="Play Audio"
            >
              <audio
                ref={audioElementRef}
                src="/audio/loop.mp3"
                className="hidden"
                loop
              />

              {Array(4)
                .fill("")
                .map((_, i) => {
                  return (
                    <div
                      key={i + 1}
                      className={cn(
                        "indicator-line",
                        isIndicatorActive && "active"
                      )}
                      style={{ animationDelay: `${(i + 1) * 0.1}s` }}
                    />
                  );
                })}
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};
