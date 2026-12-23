"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import popupImage from "@/assets/v2/ambassador-popup.jpg";

const CLOSED_KEY = "po_ambassador_popup_closed";
const CLICKED_KEY = "po_ambassador_popup_clicked";
const REGISTERED_KEY = "po_ambassador_registered";

const HIDDEN_PREFIXES = [
  "/ambassadors",
  "/admin",
  "/login",
  "/host/",
  "/r/",
  "/delete-account",
  "/thank-you",
];

function readStorage(storage: "local" | "session", key: string) {
  try {
    return (storage === "local" ? window.localStorage : window.sessionStorage).getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(storage: "local" | "session", key: string, value: string) {
  try {
    (storage === "local" ? window.localStorage : window.sessionStorage).setItem(key, value);
  } catch {}
}

export function AmbassadorPopup() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = React.useState(false);
  const closeRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    if (pathname === "/thank-you" && readStorage("session", CLICKED_KEY)) {
      writeStorage("local", REGISTERED_KEY, "1");
    }

    const hidden = HIDDEN_PREFIXES.some((prefix) => pathname.startsWith(prefix));
    if (
      hidden ||
      readStorage("local", REGISTERED_KEY) ||
      readStorage("session", CLOSED_KEY)
    ) {
      setOpen(false);
      return;
    }

    const timer = window.setTimeout(() => setOpen(true), 1500);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  const close = React.useCallback(() => {
    writeStorage("session", CLOSED_KEY, "1");
    setOpen(false);
  }, []);

  React.useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
      onClick={close}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Become a ParkingOath Ambassador"
        className="relative w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-md transition hover:bg-white hover:text-black"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
        <Link
          href="/ambassadors"
          onClick={() => {
            writeStorage("session", CLICKED_KEY, "1");
            writeStorage("session", CLOSED_KEY, "1");
            setOpen(false);
          }}
          className="block"
        >
          <Image
            src={popupImage}
            alt="Turn your connections into real money. Join the ParkingOath Ambassador Program and earn 20% of our commission from every booking your hosts receive. Become an Ambassador."
            className="h-auto w-full"
            sizes="(max-width: 768px) 100vw, 768px"
            priority
          />
        </Link>
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-6">
          <p className="text-sm text-slate-600">
            Earn $20 per host you introduce, plus 20% of our commission on their bookings.
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={close}
              className="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition hover:text-black"
            >
              No thanks
            </button>
            <Link
              href="/ambassadors"
              onClick={() => {
                writeStorage("session", CLICKED_KEY, "1");
                writeStorage("session", CLOSED_KEY, "1");
                setOpen(false);
              }}
              className="rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-brand/20 transition hover:opacity-90"
            >
              Become an Ambassador
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
