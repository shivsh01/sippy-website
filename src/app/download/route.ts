import { redirect } from "next/navigation";
import { connection } from "next/server";
import { getLatestRelease, RELEASES_PAGE } from "@/lib/release";

/** A lasting address that always starts the download of the newest installer. */
export async function GET() {
  // Without this, the address found while building the site would be used forever.
  await connection();
  const release = await getLatestRelease();
  redirect(release?.url ?? RELEASES_PAGE);
}
