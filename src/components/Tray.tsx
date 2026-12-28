import { useSyncExternalStore } from "react";
import { DropIcon } from "./WaterDrop";

function onTick(listener: () => void) {
  const timer = setInterval(listener, 1000);
  return () => clearInterval(timer);
}

/** The right end of a taskbar: the app's icon and the time. */
export function Tray({ className = "" }: { className?: string }) {
  const time = useSyncExternalStore(
    onTick,
    () =>
      new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }),
    () => "",
  );
  return (
    <div
      className={`flex items-center gap-4 whitespace-nowrap ${className}`}
      aria-hidden
    >
      <DropIcon className="h-5 w-auto" />
      <span className="tabular-nums">{time}</span>
    </div>
  );
}
