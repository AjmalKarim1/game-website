import type { PropsWithChildren } from "react";
import type { IconType } from "react-icons";

import { cn } from "@/lib/utils";

interface ButtonProps {
  id?: string;
  leftIcon?: IconType;
  rightIcon?: IconType;
  containerClass?: string;
}

export const Button = ({
  id,
  children,
  containerClass,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
}: PropsWithChildren<ButtonProps>) => {
  return (
    <button
      id={id}
      className={cn(
        "group relative z-10 flex w-fit cursor-pointer items-center gap-1 overflow-hidden rounded-full bg-violet-50 px-7 py-3 text-black transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_36px_rgba(139,124,255,0.4)]",
        containerClass
      )}
    >
      {LeftIcon ? (
        <LeftIcon className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5" />
      ) : null}

      <p className="font-general relative z-10 inline-flex overflow-hidden text-xs tracking-[0.16em] uppercase">
        {children}
      </p>

      {RightIcon ? (
        <RightIcon className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5" />
      ) : null}

      <span className="absolute inset-0 -z-0 translate-y-full bg-linear-to-r from-blue-300 to-violet-300 transition-transform duration-300 group-hover:translate-y-0" />
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
    </button>
  );
};
