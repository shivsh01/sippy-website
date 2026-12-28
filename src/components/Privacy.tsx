import { Title } from "./Title";
import { Wave } from "./Wave";

const FACTS = [
  {
    title: "No account",
    text: "Install it and it works. There is nothing to sign up for.",
  },
  {
    title: "No tracking",
    text: "Your settings and sips are saved in a file on your own PC. Nobody else gets them.",
  },
  {
    title: "Almost never online",
    text: "Sippy only goes online to look for a new version of itself on GitHub.",
  },
];

export function Privacy() {
  return (
    <section
      aria-labelledby="privacy-title"
      className="relative my-24 grid gap-x-16 gap-y-12 bg-copper px-5 py-20 sm:px-10 lg:grid-cols-2 lg:px-16 lg:py-28"
    >
      <Wave className="absolute inset-x-0 bottom-[calc(100%-1px)] text-copper" />
      <Wave className="absolute inset-x-0 top-[calc(100%-1px)] rotate-180 text-copper" />
      <Title id="privacy-title" act="wave" text="What you drink is your business." />
      <dl className="space-y-7">
        {FACTS.map(({ title, text }) => (
          <div key={title}>
            <dt className="text-2xl font-bold">{title}</dt>
            <dd className="mt-1.5 max-w-lg text-lg leading-relaxed text-pretty">{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
