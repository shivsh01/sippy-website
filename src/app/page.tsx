import { Desktop } from "@/components/Desktop";
import { DropIcon } from "@/components/WaterDrop";
import { getLatestRelease } from "@/lib/release";

export default async function Home() {
  const release = await getLatestRelease();

  return (
    <main className="relative isolate flex min-h-dvh flex-col overflow-x-clip">
      <header className="flex items-center justify-between px-5 py-5 sm:px-10 lg:px-16">
        <span className="flex items-center gap-2.5 font-display text-2xl">
          <DropIcon className="h-8 w-auto" />
          Sippy
        </span>
        <a
          href="/download"
          className="rounded-full bg-copper px-5 py-3 text-sm font-semibold transition-colors hover:bg-copper-deep"
        >
          Download
        </a>
      </header>

      <div className="px-5 pt-8 pb-10 sm:px-10 lg:px-16 lg:pt-[7vh] lg:pb-32">
        <h1 className="font-display text-[min(12vw,6rem)] lg:text-[clamp(4.5rem,7.6vw,8.5rem)] leading-[0.95] tracking-[-0.01em]">
          Someone’s here
          <br />
          about your
          <br />
          water.
        </h1>
        <p className="mt-7 max-w-md text-lg leading-relaxed text-pretty lg:text-xl lg:leading-relaxed">
          Sippy walks onto your Windows desktop, asks you to take a sip, and
          walks off again.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a
            href="/download"
            className="inline-flex min-h-16 items-center gap-2 rounded-full bg-ember px-4 min-[24rem]:gap-3 min-[24rem]:px-6 whitespace-nowrap sm:px-8 text-xl font-bold transition-colors hover:bg-ember-deep"
          >
            <DownloadIcon />
            Download for Windows
          </a>
          <p className="text-base leading-snug text-white/80">
            Free, for 64-bit Windows 11
            {release && (
              <>
                <br />
                Version {release.version}, {release.sizeMb} MB
              </>
            )}
          </p>
        </div>
      </div>

      <Desktop />
    </main>
  );
}

function DownloadIcon() {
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
      <path d="M12 4v11m-5-5 5 5 5-5M5 20h14" />
    </svg>
  );
}
