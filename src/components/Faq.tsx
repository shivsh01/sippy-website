import type { ReactNode } from "react";
import { Title } from "./Title";

const QUESTIONS: { question: string; answer: ReactNode }[] = [
  {
    question: "Is Sippy on my screen all the time?",
    answer:
      "No. It walks in when a reminder is due, waits for your answer and leaves. In between you only see a small drop near the clock.",
  },
  {
    question: "Will it interrupt my typing?",
    answer:
      "It appears on top of your work, but it never takes over the keyboard, so what you type still goes where it should.",
  },
  {
    question: "Why does Windows warn me about it?",
    answer:
      "Windows warns about apps that are not signed with a paid certificate, and Sippy does not have one yet. Only install it from this page. The source code is public if you want to look inside.",
  },
  {
    question: "What does it cost?",
    answer: "Nothing. There is no trial and no paid version.",
  },
  {
    question: "How much space does it need?",
    answer:
      "The download is about 110 MB, and the installed app takes about 320 MB. Most of that is the browser engine it is built on.",
  },
  {
    question: "Does it work on Windows 10, Mac or Linux?",
    answer: "It is made for 64-bit Windows 11. There is no Mac or Linux version for now.",
  },
  {
    question: "How does it update?",
    answer:
      "It looks for a new version every few hours, downloads it in the background and installs it when you restart the app. Your settings and history stay.",
  },
  {
    question: "How do I remove it?",
    answer:
      "Open Windows Settings, then Apps, and uninstall Sippy. Your settings stay in the folder %APPDATA%\\Sippy, and you can delete that too.",
  },
];

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="grid gap-x-16 gap-y-10 px-5 py-20 sm:px-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:px-16 lg:py-28"
    >
      <Title id="faq-title" act="rise" text="Before you let it in" />
      <div className="divide-y divide-white/20 border-y border-white/20">
        {QUESTIONS.map(({ question, answer }) => (
          <details key={question} className="group">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-xl font-bold [&::-webkit-details-marker]:hidden">
              {question}
              <svg
                viewBox="0 0 24 24"
                className="size-6 shrink-0 transition-transform duration-200 group-open:rotate-45"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                aria-hidden
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </summary>
            <p className="max-w-2xl pb-6 text-lg leading-relaxed text-pretty">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
