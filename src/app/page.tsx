import { Desktop } from "@/components/Desktop";
import { DownloadButton, InstallHelp } from "@/components/DownloadLink";
import { Faq } from "@/components/Faq";
import { Features } from "@/components/Features";
import { Headline } from "@/components/Headline";
import { InstallSteps } from "@/components/InstallSteps";
import { PopUps } from "@/components/PopUps";
import { Privacy } from "@/components/Privacy";
import { Title } from "@/components/Title";
import { TryIt } from "@/components/TryIt";
import { DropIcon } from "@/components/WaterDrop";
import { getLatestRelease, type Release } from "@/lib/release";

const REPOSITORY = "https://github.com/shivsh01/sippy";

export default async function Home() {
  const release = await getLatestRelease();

  return (
    <>
      <main className="overflow-x-clip">
        <div className="hero relative isolate flex min-h-dvh flex-col">
          <Header />
          <div className="px-5 pt-8 pb-10 sm:px-10 lg:px-16 lg:pt-[7vh] lg:pb-32">
            <Headline />
            <p className="mt-7 max-w-md text-lg leading-relaxed text-pretty lg:text-xl lg:leading-relaxed">
              Sippy walks onto your Windows desktop, asks you to take a sip, and walks off again.
            </p>
            <div className="mt-9">
              <Download release={release} />
            </div>
          </div>
          <Desktop />
        </div>

        <TryIt />
        <PopUps />
        <Features />
        <Privacy />

        <section
          id="download"
          aria-labelledby="download-title"
          className="grid gap-x-16 gap-y-12 px-5 py-20 sm:px-10 lg:grid-cols-2 lg:px-16 lg:py-28"
        >
          <div>
            <Title id="download-title">Let Sippy in.</Title>
            <p className="mt-6 mb-9 max-w-md text-lg leading-relaxed text-pretty">
              Run the installer, and the first visit is on its way.
            </p>
            <Download release={release} />
          </div>
          <div>
            <h3 className="mb-6 text-2xl font-bold">After the download</h3>
            <InstallSteps />
          </div>
        </section>

        <Faq />
      </main>

      <footer className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6 border-t border-white/10 bg-taskbar px-5 py-10 sm:px-10 lg:px-16">
        <p className="flex items-center gap-2.5 font-display text-2xl">
          <DropIcon className="h-8 w-auto" />
          Sippy
        </p>
        <ul className="flex flex-wrap gap-x-8 gap-y-2 font-semibold">
          {[
            ["Source code", REPOSITORY],
            ["All versions", `${REPOSITORY}/releases`],
            ["Report a problem", `${REPOSITORY}/issues`],
          ].map(([label, href]) => (
            <li key={label}>
              <a href={href} className="inline-block py-2.5 underline-offset-4 hover:underline">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </footer>

      <InstallHelp>
        <InstallSteps />
      </InstallHelp>
    </>
  );
}

function Header() {
  return (
    <header className="flex items-center justify-between px-5 py-5 sm:px-10 lg:px-16">
      <span className="flex items-center gap-2.5 font-display text-2xl">
        <DropIcon className="h-8 w-auto" />
        Sippy
      </span>
      <nav className="flex items-center gap-7" aria-label="Main">
        {[
          ["Try it", "#try"],
          ["Features", "#features"],
          ["Questions", "#faq"],
        ].map(([label, href]) => (
          <a
            key={href}
            href={href}
            className="hidden py-3 font-semibold underline-offset-4 hover:underline md:block"
          >
            {label}
          </a>
        ))}
        <a
          href="#download"
          className="rounded-full bg-copper px-5 py-3 text-sm font-semibold transition-colors hover:bg-copper-deep"
        >
          Download
        </a>
      </nav>
    </header>
  );
}

function Download({ release }: { release: Release | undefined }) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
      <DownloadButton />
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
  );
}
