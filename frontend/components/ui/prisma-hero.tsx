import { useEffect, useRef, type MouseEventHandler } from "react";
import { domAnimation, LazyMotion, MotionConfig, useInView } from "framer-motion";
import * as m from "framer-motion/m";
import { ArrowRight } from "lucide-react";
import { useScrub } from "@/studio/motion";

/* Adapted from PrismaHero by @rahil1202: https://21st.dev/@rahil1202/components/prisma-hero */

const EASE = [0.16, 1, 0.3, 1] as const;

export function WordsPullUp({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const words = text.split(" ");
  return (
    <span ref={ref} className="inline-flex flex-wrap">
      {words.map((word, i) => (
        <m.span
          key={i}
          className="inline-block"
          style={{ marginRight: i === words.length - 1 ? 0 : "0.25em" }}
          initial={{ y: "0.2em", opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: i * 0.08, ease: EASE }}
        >
          {word}
        </m.span>
      ))}
    </span>
  );
}

interface PrismaHeroProps {
  /** The giant word. */
  word: string;
  /** Full page heading for screen readers and search engines. */
  heading: string;
  text: string;
  cta: { label: string; href: string; onClick?: MouseEventHandler<HTMLAnchorElement> };
  video: string;
  poster: string;
  /** False stops the video, the parallax and the entrance movement. */
  animate: boolean;
}

export function PrismaHero({ word, heading, text, cta, video, poster, animate }: PrismaHeroProps) {
  const stage = useRef<HTMLElement>(null);
  const clip = useRef<HTMLVideoElement>(null);
  const title = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = clip.current;
    if (!el) return;
    // A browser may refuse autoplay (low power mode); the poster stays up in that case.
    if (animate) el.play().catch(() => {});
    else el.pause();
  }, [animate]);

  useScrub(stage, "pin", animate, ({ p, mx, my }) => {
    if (clip.current) clip.current.style.transform = `translate3d(${mx * -1.6}%, ${my * -1.6 + p * 5}%, 0) scale(${1.04 + p * 0.12})`;
    if (title.current) title.current.style.transform = `translate3d(0, ${p * -26}svh, 0)`;
  });

  return (
    <LazyMotion features={domAnimation} strict>
    <MotionConfig reducedMotion={animate ? "never" : "always"}>
      <header className="relative h-[200svh] bg-[#0c0c0c] text-[#e1e0cc]" id="home" data-section="home" ref={stage}>
        <div className="sticky top-0 h-svh min-h-[480px] overflow-hidden rounded-2xl md:rounded-[2rem]">
          <video
            ref={clip}
            className="absolute inset-x-0 top-0 h-[82%] w-full object-cover object-[52%_50%] md:h-full will-change-transform"
            src={video}
            poster={poster}
            preload={animate ? "auto" : "none"}
            loop
            muted
            playsInline
            aria-hidden="true"
            tabIndex={-1}
          />
          <div className="noise-overlay pointer-events-none absolute inset-0 opacity-70 mix-blend-overlay" />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/30 via-transparent via-35% to-[#0c0c0c] to-78% md:via-45% md:to-black/85 md:to-100%" />

          <div ref={title} className="absolute inset-x-0 bottom-0 px-5 pb-28 md:px-10 md:pb-12">
            <div className="grid grid-cols-12 items-end gap-x-6 gap-y-5">
              <h1 className="col-span-12 text-[min(33vw,40svh)] leading-[0.95] font-medium tracking-[-0.06em] text-[#e1e0cc]! lg:col-span-8 lg:text-[min(24vw,56svh)]">
                <span className="sr-only">{heading}</span>
                <span aria-hidden="true">
                  <WordsPullUp text={word} />
                </span>
              </h1>
              <div className="col-span-12 flex flex-col items-start gap-6 lg:col-span-4 lg:pb-[2.5vw]">
                <m.p
                  className="max-w-[34ch] text-lg leading-snug font-medium lg:text-xl"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
                >
                  {text}
                </m.p>
                <m.a
                  className="group inline-flex items-center gap-3 rounded-full bg-[#e1e0cc] py-1 pr-1 pl-6 font-medium text-black"
                  href={cta.href}
                  onClick={cta.onClick}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.42, ease: EASE }}
                >
                  {cta.label}
                  <span className="flex size-11 items-center justify-center rounded-full bg-black text-[#e1e0cc] transition-transform duration-200 group-hover:scale-105 group-active:scale-95">
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </m.a>
              </div>
            </div>
          </div>
        </div>
      </header>
    </MotionConfig>
    </LazyMotion>
  );
}
