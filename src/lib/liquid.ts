interface Point {
  x: number;
  y: number;
}

const POINTS = 9;
const RADIUS = 15;
const RADIUS_ON_LINKS = 27;
/** How fast the front and the tail catch up, per second. */
const FRONT_SPEED = 38;
const TAIL_SPEED = 30;

/** A body of water that flows after the mouse. It is round when at rest. */
export class Liquid {
  private points: Point[] = [];
  private target: Point = { x: 0, y: 0 };
  private radius = 0;
  private growth = 0;
  private goal = 0;

  moveTo(x: number, y: number, over: "page" | "link" | "text") {
    this.target = { x, y };
    // It appears at the mouse, and does not fly in from its last place.
    if (this.radius < 1) this.points = Array.from({ length: POINTS }, () => ({ x, y }));
    this.goal = { page: RADIUS, link: RADIUS_ON_LINKS, text: 0 }[over];
  }

  hide() {
    this.goal = 0;
  }

  /** Squeezes the water, which then wobbles back. */
  press() {
    this.growth -= 260;
  }

  /** Returns whether it still moves. */
  step(seconds: number): boolean {
    // A spring that overshoots a little makes the size wobble.
    this.growth += ((this.goal - this.radius) * 420 - this.growth * 17) * seconds;
    this.radius = Math.max(0, this.radius + this.growth * seconds);

    let ahead = this.target;
    let distance = 0;
    this.points.forEach((point, index) => {
      const share = 1 - Math.exp(-seconds * (index === 0 ? FRONT_SPEED : TAIL_SPEED));
      point.x += (ahead.x - point.x) * share;
      point.y += (ahead.y - point.y) * share;
      distance = Math.max(distance, Math.hypot(ahead.x - point.x, ahead.y - point.y));
      ahead = point;
    });

    const moves =
      distance > 0.1 || Math.abs(this.growth) > 1 || Math.abs(this.goal - this.radius) > 0.1;
    if (!moves) this.radius = this.goal;
    return moves;
  }

  draw(context: CanvasRenderingContext2D) {
    if (this.radius < 1) return;
    const front = this.points[0];
    context.save();
    // A dark and a white rim, so that it shows on every colour. The inside is see-through.
    context.fillStyle = "rgb(7 43 28 / 0.45)";
    this.fill(context, 2.5);
    context.fillStyle = "#d6ecff";
    this.fill(context, 1.25);
    context.globalCompositeOperation = "destination-out";
    this.fill(context, -0.75);
    context.globalCompositeOperation = "source-over";
    context.fillStyle = `rgb(47 149 238 / ${this.goal === RADIUS_ON_LINKS ? 0.22 : 0.62})`;
    this.fill(context, -0.75);
    // The light that it catches.
    context.strokeStyle = "rgb(255 255 255 / 0.9)";
    context.lineWidth = Math.max(1.5, this.radius * 0.13);
    context.lineCap = "round";
    context.beginPath();
    context.arc(front.x, front.y, this.radius * 0.66, Math.PI * 1.08, Math.PI * 1.42);
    context.stroke();
    context.restore();
  }

  /** Fills all circles as one shape, so that they do not show through each other. */
  private fill(context: CanvasRenderingContext2D, extra: number) {
    const gaps = this.points
      .slice(1)
      .map((point, i) => Math.hypot(point.x - this.points[i].x, point.y - this.points[i].y));
    const length = Math.max(
      gaps.reduce((sum, gap) => sum + gap, 0),
      1,
    );
    let passed = 0;
    context.beginPath();
    gaps.forEach((gap, i) => {
      const from = this.points[i];
      const to = this.points[i + 1];
      const steps = Math.min(40, Math.ceil(gap / 2) + 1);
      for (let step = 0; step < steps; step++) {
        const part = step / steps;
        const x = from.x + (to.x - from.x) * part;
        const y = from.y + (to.y - from.y) * part;
        // Thinner towards the end of the tail.
        const size = this.radius * (1 - ((passed + gap * part) / length) * 0.85) + extra;
        if (size <= 0) continue;
        context.moveTo(x + size, y);
        context.arc(x, y, size, 0, Math.PI * 2);
      }
      passed += gap;
    });
    context.fill();
  }
}
