import { FaApple, FaGooglePlay } from "react-icons/fa";

import { APP_STORE_LINKS } from "@/constants/app-stores";
import { cn } from "./utils";

export interface AppStoreButtonsProps {
  tone?: "dark" | "light";
  align?: "start" | "center";
  className?: string;
}

export function AppStoreButtons({ tone = "dark", align = "start", className }: AppStoreButtonsProps) {
  const buttonStyle = cn(
    "inline-flex h-14 min-w-[190px] items-center gap-3 rounded-xl px-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0",
    tone === "dark"
      ? "bg-black text-white hover:bg-slate-800"
      : "bg-white text-slate-900 hover:bg-slate-100"
  );

  return (
    <div
      className={cn(
        "flex flex-wrap gap-3",
        align === "center" ? "justify-center" : "justify-center lg:justify-start",
        className
      )}
    >
      <a href={APP_STORE_LINKS.ios} target="_blank" rel="noopener noreferrer" className={buttonStyle}>
        <FaApple size={28} aria-hidden="true" />
        <span className="flex flex-col text-left leading-tight">
          <span className="text-xs">Download on the</span>
          <span className="text-lg font-semibold">App Store</span>
        </span>
      </a>
      <a href={APP_STORE_LINKS.android} target="_blank" rel="noopener noreferrer" className={buttonStyle}>
        <FaGooglePlay size={24} aria-hidden="true" />
        <span className="flex flex-col text-left leading-tight">
          <span className="text-xs">Get it on</span>
          <span className="text-lg font-semibold">Google Play</span>
        </span>
      </a>
    </div>
  );
}
