import { Fragment, useEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent } from "react";
import { useLocation } from "react-router-dom";
import { ArrowUpRight, Check, Copy, FileText, Volume2, VolumeX } from "lucide-react";
import "../studio.css";
import { StackLine } from "../stackMarks";
import { PrismaHero } from "@/components/ui/prisma-hero";
import { CliffScene } from "../studio/CliffScene";
import { Experience } from "../studio/Experience";
import { Mosaic } from "../studio/Mosaic";
import { useBuildIn, useScrub } from "../studio/motion";
import { PERSONAL, WORK } from "../studio/projects";
import { thock } from "../studio/sound";

const EMAIL = "tanaymitra9@gmail.com";

const NAV = [
  ["about", "About"],
  ["experience", "Experience"],
  ["work", "Work"],
  ["contact", "Contact"],
] as const;

const TOOLKIT = [
  ["Languages", [["Python", "python"], ["TypeScript", "typescript"], ["JavaScript", "javascript"], ["Java", "java"], ["C", "c"], ["C++", "cplusplus"]]],
  ["Frontend", [["React", "react"], ["Next.js", "next"], ["Tailwind CSS", "tailwind"], ["HTML", "html"], ["CSS", "css"]]],
  ["Backend", [["Node.js", "node"], ["Express", "express"], ["Flask", "flask"], ["FastAPI", "fastapi"], ["Spring Boot", "spring"]]],
  ["AI", [["scikit-learn", "sklearn"], ["TensorFlow", "tensorflow"], ["LangChain", "langchain"], ["NLP", "nlp"]]],
  ["Data", [["Postgres", "postgres"], ["Firebase", "firebase"], ["Supabase", "supabase"], ["MongoDB", "mongodb"], ["MySQL", "mysql"]]],
  ["Cloud and tools", [["AWS", "aws"], ["Docker", "docker"], ["Kubernetes", "kubernetes"], ["Linux", "linux"], ["Git", "git"]]],
] as const;

function chennaiTime() {
  return new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit" });
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

export function StudioPage() {
  const root = useRef<HTMLDivElement>(null);
  const contact = useRef<HTMLElement>(null);
  const figure = useRef<HTMLImageElement>(null);
  const { hash } = useLocation();
  const reduced = useReducedMotion();
  const [micro, setMicro] = useState(true);
  const [section, setSection] = useState("home");
  const [muted, setMuted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [clock, setClock] = useState(chennaiTime);
  const motion = micro && !reduced;

  useBuildIn(root);
  useScrub(contact, "enter", motion, ({ p }) => {
    if (figure.current) figure.current.style.transform = `translate3d(0, ${(1 - p) * 70}%, 0)`;
  });

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  useEffect(() => {
    const sections = [...(root.current?.querySelectorAll("[data-section]") ?? [])];
    const crossing = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) crossing[e.isIntersecting ? "add" : "delete"](e.target);
        // Plates overlap the pinned hero, so the one lowest in the page is the one on top.
        const top = sections.filter((n) => crossing.has(n)).pop();
        if (top) setSection(top.getAttribute("data-section") ?? "home");
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    sections.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => setClock(chennaiTime()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  function go(e: MouseEvent, id: string) {
    e.preventDefault();
    thock(muted, 0.9, 0.7);
    document.getElementById(id)?.scrollIntoView({ behavior: motion ? "smooth" : "auto" });
    window.history.replaceState(window.history.state, "", id === "home" ? "/" : `#${id}`);
  }

  async function copyEmail() {
    thock(muted);
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }

  return (
    <div className="studio" data-motion={motion ? "on" : "off"} ref={root}>
      <nav className="bar-nav" aria-label="Sections">
        <a className="bar-name" href="#home" onClick={(e) => go(e, "home")}>
          Tanay Mitra
        </a>
        {NAV.map(([id, name]) => (
          <a key={id} href={`#${id}`} aria-current={section === id ? "true" : undefined} onClick={(e) => go(e, id)}>
            {name}
          </a>
        ))}
        <button type="button" aria-pressed={!muted} aria-label="Sound" title={muted ? "Sound off" : "Sound on"} onClick={() => setMuted((m) => !m)}>
          {muted ? <VolumeX aria-hidden="true" /> : <Volume2 aria-hidden="true" />}
        </button>
      </nav>

      <PrismaHero
        word="Tanay"
        heading="Tanay Mitra, software engineer"
        text="I’m Tanay Mitra, a software engineer working across full stack, AI, and product. I like making things feel right."
        cta={{ label: "See the work", href: "#work", onClick: (e) => go(e, "work") }}
        animate={motion}
      >
        <CliffScene animate={motion} />
      </PrismaHero>

      <section className="plate about" id="about" data-section="about">
        <div className="wrap">
          <p className="lead">
            <Lit from={0}>
              Shipping product engineering at KGen, and research at Samsung PRISM. I build full stack systems and machine
              learning, with a soft spot for
            </Lit>
            <span className="micro lit" style={{ "--i": 22 } as CSSProperties}>
              micro
              <button
                className="switch"
                type="button"
                role="switch"
                aria-checked={motion}
                aria-label="Motion on this page"
                disabled={reduced}
                onClick={() => {
                  setMicro((v) => !v);
                  thock(muted, micro ? 0.85 : 1.05);
                }}
              >
                <i />
              </button>
            </span>{" "}
            <Lit from={23}>interactions: the small moments that make a product feel right.</Lit>
          </p>
          <div className="actions">
            <a className="btn btn-red" href="/Tanay-Mitra-Resume.pdf" target="_blank" rel="noreferrer">
              <FileText aria-hidden="true" /> Résumé (PDF)
            </a>
            <a className="btn btn-ink" href="#work" onClick={(e) => go(e, "work")}>
              See the work
            </a>
          </div>

          <dl className="kit">
            {TOOLKIT.map(([name, items]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>
                  <StackLine items={items.map(([n, icon]) => ({ name: n, icon }))} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Experience />

      <section className="plate work" id="work" data-section="work">
        <div className="wrap">
          <h2 className="big">Selected work</h2>
          <div className="stack">
            {WORK.map((p, i) => (
              <article className={`slab slab-${p.color}`} key={p.id} style={{ "--i": i, "--mine": `--slab-${i}`, "--next": `--slab-${i + 1}` } as CSSProperties} data-build>
                <div className="slab-text">
                  <h3>{p.title}</h3>
                  <p className="kicker">{p.kicker}</p>
                  <p className="blurb">{p.blurb}</p>
                  <dl>
                    <div>
                      <dt>Role</dt>
                      <dd>{p.role}</dd>
                    </div>
                    <div>
                      <dt>Built with</dt>
                      <dd>{p.stack}</dd>
                    </div>
                  </dl>
                  {p.href && <RepoLink href={p.href} title={p.title} />}
                </div>
                <Mosaic rows={p.mosaic} />
              </article>
            ))}
          </div>

          <h2 className="big" id="projects">Personal projects</h2>
          <div className="bricks" onPointerMove={tilt} onPointerOut={untilt}>
            {PERSONAL.map((p) => (
              <article className="brick" key={p.id} data-build>
                <Mosaic rows={p.mosaic} />
                <div>
                  <h3>{p.title}</h3>
                  <p className="kicker">{p.kicker}</p>
                </div>
                <p className="blurb">{p.blurb}</p>
                <p className="with">{p.stack}</p>
                {p.href && <RepoLink href={p.href} title={p.title} />}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="plate contact" id="contact" data-section="contact" ref={contact}>
        <div className="wrap">
          <h2>Let’s make something feel right</h2>
          <p className="open">
            Open to software engineering roles. It’s {clock} in Chennai, India.
          </p>
          <div className="links">
            <button className="btn btn-white" type="button" onClick={copyEmail}>
              {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
              <span aria-live="polite">{copied ? "Email address copied" : EMAIL}</span>
            </button>
            <a className="btn btn-ink" href="https://www.linkedin.com/in/tanaymitra9" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a className="btn btn-ink" href="https://github.com/tanaymitra54" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a className="btn btn-ink" href="https://leetcode.com/tanaymitra98" target="_blank" rel="noreferrer">
              LeetCode
            </a>
          </div>
        </div>
        <div className="figure-box" aria-hidden="true">
          <img ref={figure} src="/scene/portrait.webp" alt="" width={500} height={460} loading="lazy" draggable={false} />
        </div>
      </section>
      <footer className="foot">
        <div className="wrap">
          <span>© {new Date().getFullYear()} Tanay Mitra</span>
          <a href="#home" onClick={(e) => go(e, "home")}>
            Back to top
          </a>
        </div>
      </footer>
    </div>
  );
}

/** Words that light up one after another as the paragraph scrolls through the screen. */
function Lit({ children, from }: { children: string; from: number }) {
  return children.split(" ").map((word, i) => (
    <Fragment key={i}>
      <span className="lit" style={{ "--i": from + i } as CSSProperties}>
        {word}
      </span>{" "}
    </Fragment>
  ));
}

/** A brick leans towards the mouse, as if pressed on that side. */
function tilt(e: PointerEvent<HTMLElement>) {
  const brick = (e.target as Element).closest<HTMLElement>(".brick");
  if (!brick || e.pointerType !== "mouse") return;
  const r = brick.getBoundingClientRect();
  brick.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 9}deg`);
  brick.style.setProperty("--rx", `${((e.clientY - r.top) / r.height - 0.5) * -9}deg`);
}

function untilt(e: PointerEvent<HTMLElement>) {
  const brick = (e.target as Element).closest<HTMLElement>(".brick");
  if (!brick || brick.contains(e.relatedTarget as Node | null)) return;
  brick.style.removeProperty("--rx");
  brick.style.removeProperty("--ry");
}

function RepoLink({ href, title }: { href: string; title: string }) {
  return (
    <a className="repo" href={href} target="_blank" rel="noreferrer" aria-label={`${title} repository on GitHub`}>
      View repo <ArrowUpRight aria-hidden="true" />
    </a>
  );
}
