type SplashListener = (x: number, y: number, drops: number) => void;

let listener: SplashListener | undefined;

/** Connects the canvas that draws the water. Returns a function that disconnects it. */
export function onSplash(next: SplashListener): () => void {
  listener = next;
  return () => {
    if (listener === next) listener = undefined;
  };
}

/** Throws drops around, starting from a point in the window. */
export function splash(x: number, y: number, drops: number) {
  listener?.(x, y, drops);
}
