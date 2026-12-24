import { useEffect, useRef } from "react";

/**
 * The clifftop, in layers. The cloud strips tile edge to edge and only ever drift one way,
 * so there is no loop point to notice. PrismaHero sets --p, --mx and --my for the parallax.
 */
export function CliffScene({ animate }: { animate: boolean }) {
  const typing = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = typing.current;
    if (!el) return;
    if (!animate) return el.pause();
    // Safari drops a play() made before the clip has loaded, so ask again once it can play.
    // Low power mode may refuse outright; the still picture underneath covers that.
    const play = () => void el.play().catch(() => {});
    play();
    el.addEventListener("canplay", play);
    return () => el.removeEventListener("canplay", play);
  }, [animate]);

  return (
    <div className="cliffs" aria-hidden="true">
      <div className="cliffs-frame">
        <div className="depth depth-sky">
          <div className="drift drift-clouds" />
          <div className="glow" />
        </div>
        <div className="depth depth-mist">
          <div className="drift drift-mist" />
        </div>
        <div className="depth depth-cliff">
          <img src="/hero/cliff.webp" width={1920} height={1074} alt="" draggable={false} />
          <video ref={typing} src="/hero/typing.mp4" loop muted playsInline preload={animate ? "auto" : "none"} tabIndex={-1} />
        </div>
      </div>
    </div>
  );
}
