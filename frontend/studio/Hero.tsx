import { useEffect, useRef, useState, type PointerEvent } from "react";
import { clamp, useScrub } from "./motion";

const STUD = 44;
const BRICKS = ["#1b5fc9", "#16181a", "#1f7a43", "#8f1620", "#a34a12"];
const MAX_BRICKS = 40;

type Brick = { id: number; col: number; row: number; w: number; color: string };

const LAYERS = ["left", "train", "right", "drones", "figure"] as const;

export function Hero({ motion, onPlace }: { motion: boolean; onPlace: () => void }) {
  const stage = useRef<HTMLElement>(null);
  const title = useRef<HTMLDivElement>(null);
  const layers = useRef<Record<string, HTMLImageElement | null>>({});
  const ghost = useRef<HTMLSpanElement>(null);
  const [bricks, setBricks] = useState<Brick[]>([]);
  const count = useRef(0);
  const [narrow, setNarrow] = useState(() => window.matchMedia("(max-width: 767px)").matches);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const on = () => setNarrow(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useScrub(stage, "pin", motion, ({ p, mx, my }) => {
    // Percentages are of the scene, which is wider than the phone screen, so phones travel less.
    const k = narrow ? 0.55 : 1;
    const put = (name: string, x: number, y: number, s = 1) => {
      const el = layers.current[name];
      if (el) el.style.transform = `translate3d(${x}%, ${y}%, 0) scale(${s})`;
    };
    // Near layers answer the pointer and the scroll most, far ones least.
    put("left", -11 * p * k - mx * 0.9, 2 * p - my * 0.5, 1 + 0.12 * p);
    put("right", 11 * p * k - mx * 0.9, 2 * p - my * 0.5, 1 + 0.12 * p);
    put("train", 11 * p * k + 7 * clamp(p * 2.2) - mx * 0.7, 2 * p - my * 0.4, 1 + 0.12 * p);
    put("drones", -4 * p * k - mx * 1.8, -46 * p * p - 14 * p - my * 1.6, 1 + 0.1 * p);
    put("figure", -mx * 2.2, -my * 0.8, 1 + 0.3 * p);
    if (title.current) title.current.style.transform = `translate3d(${mx * 10}px, ${-9 * p}vh, 0) scale(${1 - 0.08 * p})`;
  });

  function cell(e: PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    return { col: Math.floor((e.clientX - r.left) / STUD), row: Math.floor((e.clientY - r.top) / STUD) };
  }

  function hover(e: PointerEvent<HTMLDivElement>) {
    if (!ghost.current || e.pointerType !== "mouse") return;
    const { col, row } = cell(e);
    ghost.current.style.transform = `translate(${(col - 1) * STUD}px, ${row * STUD}px)`;
    ghost.current.style.opacity = "1";
  }

  function place(e: PointerEvent<HTMLDivElement>) {
    const { col, row } = cell(e);
    const id = count.current++;
    const next = { id, col: col - 1, row, w: 3, color: BRICKS[id % BRICKS.length] };
    setBricks((b) => [...b.slice(1 - MAX_BRICKS), next]);
    onPlace();
  }

  return (
    <header className="hero" id="home" data-section="home" ref={stage}>
      <div className="hero-pin">
        <div
          className="wall"
          aria-hidden="true"
          onPointerMove={hover}
          onPointerLeave={() => ghost.current && (ghost.current.style.opacity = "0")}
          onClick={(e) => place(e as unknown as PointerEvent<HTMLDivElement>)}
        >
          <span className="ghost" ref={ghost} />
          {bricks.map((b) => (
            <span
              key={b.id}
              className="placed"
              style={{ left: b.col * STUD, top: b.row * STUD, width: b.w * STUD, backgroundColor: b.color }}
            />
          ))}
        </div>
        <div className="hero-title" ref={title}>
          <h1>
            <span>Making things</span> <span>feel right</span>
          </h1>
          <p>
            I’m Tanay Mitra, a software engineer working across full stack, AI, and product.
          </p>
        </div>
        <div className="scene" aria-hidden="true">
          {LAYERS.map((name) => (
            <div className={`layer layer-${name}`} key={name}>
              <img
                ref={(el) => {
                  layers.current[name] = el;
                }}
                src={`/scene/${name}.webp`}
                width={2560}
                height={1440}
                alt=""
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
