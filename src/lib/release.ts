import { cacheLife } from "next/cache";

const RELEASES = "https://github.com/shivsh01/sippy/releases";

export interface Release {
  version: string;
  url: string;
  sizeMb: number;
}

/** Reads the file that the app's own updater uses, so both always agree on the newest version. */
async function fetchLatestRelease(): Promise<Release> {
  "use cache";
  cacheLife("hours");

  const response = await fetch(`${RELEASES}/latest/download/latest.yml`);
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`);
  const text = await response.text();
  const version = /^version: (\d+\.\d+\.\d+)$/m.exec(text)?.[1];
  const file = /^path: ([\w.-]+\.exe)$/m.exec(text)?.[1];
  const size = /^\s+size: (\d+)$/m.exec(text)?.[1];
  if (!version || !file || !size)
    throw new Error("latest.yml has an unknown format");
  return {
    version,
    url: `${RELEASES}/download/v${version}/${file}`,
    sizeMb: Math.round(Number(size) / 1024 ** 2),
  };
}

/** Undefined while GitHub cannot be reached. The next visit tries again. */
export async function getLatestRelease(): Promise<Release | undefined> {
  try {
    return await fetchLatestRelease();
  } catch (error) {
    console.error("Could not look up the latest release:", error);
    return undefined;
  }
}

export const RELEASES_PAGE = `${RELEASES}/latest`;
