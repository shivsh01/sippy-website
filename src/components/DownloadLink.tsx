"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";

const HELP_ID = "install-help";
const TOUCH_ONLY = "(hover: none) and (pointer: coarse)";

function onTouchChange(listener: () => void) {
  const query = window.matchMedia(TOUCH_ONLY);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
}

/** Phones and tablets. Windows laptops with a touch screen also have a mouse or touchpad. */
function useIsPhone() {
  return useSyncExternalStore(
    onTouchChange,
    () => window.matchMedia(TOUCH_ONLY).matches,
    () => false,
  );
}

/**
 * Downloads the installer and explains what comes next. A phone cannot run the installer, so
 * there the button sends the link to a PC instead.
 */
export function DownloadButton() {
  const isPhone = useIsPhone();
  const [copied, setCopied] = useState(false);
  const className =
    "inline-flex min-h-16 items-center gap-2 rounded-full bg-ember px-4 text-xl font-bold whitespace-nowrap transition-colors hover:bg-ember-deep min-[24rem]:gap-3 min-[24rem]:px-6 sm:px-8";

  if (!isPhone) {
    return (
      <a
        href="/download"
        className={className}
        onClick={() => {
          (document.getElementById(HELP_ID) as HTMLDialogElement | null)?.showModal();
        }}
      >
        <Icon path="M12 4v11m-5-5 5 5 5-5M5 20h14" />
        Download for Windows
      </a>
    );
  }

  const send = async () => {
    const url = window.location.origin;
    try {
      if (navigator.share) {
        await navigator.share({ title: "Sippy", url });
      } else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
      }
    } catch {
      // The visitor closed the share menu.
    }
  };
  return (
    <button type="button" className={`${className} cursor-pointer`} onClick={send}>
      <Icon path="M12 15V4m-5 5 5-5 5 5M5 20h14" />
      <span aria-live="polite">{copied ? "Link copied" : "Send link to my PC"}</span>
    </button>
  );
}

export function InstallHelp({ children }: { children: ReactNode }) {
  return (
    <dialog
      id={HELP_ID}
      aria-labelledby={`${HELP_ID}-title`}
      className="m-auto w-[min(36rem,calc(100vw-2rem))] rounded-3xl bg-white p-6 text-forest backdrop:bg-[#03170f]/80 sm:p-9"
      onClick={(event) => {
        // A click on the dimmed page around the window.
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <h2 id={`${HELP_ID}-title`} className="font-display text-3xl leading-tight">
        Your download is starting
      </h2>
      <div className="mt-6">{children}</div>
      <form method="dialog" className="mt-8">
        <button className="min-h-12 cursor-pointer rounded-full bg-copper px-7 font-bold text-white transition-colors hover:bg-copper-deep focus-visible:outline-forest">
          Got it
        </button>
      </form>
    </dialog>
  );
}

function Icon({ path }: { path: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={path} />
    </svg>
  );
}
