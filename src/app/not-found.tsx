import type { Metadata } from "next";
import Link from "next/link";
import { WaterDrop } from "@/components/WaterDrop";

export const metadata: Metadata = { title: "Page not found | Sippy" };

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-content-center justify-items-center px-5 text-center">
      <WaterDrop className="character is-idle w-36" />
      <h1 className="mt-8 font-display text-5xl">Nothing to drink here.</h1>
      <p className="mt-4 text-lg">This page does not exist.</p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-copper px-6 py-3.5 font-bold transition-colors hover:bg-copper-deep"
      >
        Back to Sippy
      </Link>
    </main>
  );
}
