import type { CSSProperties } from "react";

type Month = [year: number, month: number];
type Job = { org: string; text: string; from: Month; to?: Month; color: string; ink?: string };

/** Newest first, so the wall reads as built from the bottom up. */
const JOBS: Job[] = [
  {
    org: "Kratos Gamers Network (KGen) and Humyn Labs",
    text: "SDE intern on a prediction market. Trading APIs, database integrity, SEO, and generative search.",
    from: [2026, 8],
    color: "#1b5fc9",
  },
  {
    org: "Samsung PRISM, SRI-B",
    text: "Project intern. Improved small language model reasoning by 15% with simulated annealing and NLP pipelines.",
    from: [2026, 6],
    color: "#b9c2c9",
    ink: "#16181a",
  },
  {
    org: "Cerify.ai",
    text: "Fine-tuned models on 10K+ legal and smart-contract samples and wired inference into audit workflows.",
    from: [2026, 1],
    to: [2026, 6],
    color: "#f6b91c",
    ink: "#16181a",
  },
  {
    org: "Unstop",
    text: "Campus ambassador. Promoted hackathons and hiring challenges on campus.",
    from: [2025, 9],
    to: [2025, 12],
    color: "#1f7a43",
  },
  {
    org: "Bluestock",
    text: "SDE intern. Built and improved core features of a stock market research platform.",
    from: [2025, 8],
    to: [2025, 12],
    color: "#1b5fc9",
  },
  {
    org: "TakeUForward",
    text: "Campus ambassador. Introduced 50+ students to DSA and ran coding workshops at VIT Chennai.",
    from: [2025, 7],
    to: [2025, 12],
    color: "#e8692c",
    ink: "#16181a",
  },
  {
    org: "Perplexity",
    text: "Campus ambassador. Introduced students to AI-powered research tools.",
    from: [2025, 7],
    to: [2025, 12],
    color: "#16181a",
  },
  {
    org: "EazyByts",
    text: "Web development intern. Responsive interfaces wired to REST APIs.",
    from: [2025, 7],
    to: [2025, 10],
    color: "#f6b91c",
    ink: "#16181a",
  },
  {
    org: "Devswarm.ai",
    text: "GTM engineer. HubSpot automation, lead scoring, and routing. Manual sales work down 40%.",
    from: [2025, 6],
    to: [2025, 12],
    color: "#c4262f",
  },
];

const START: Month = [2025, 6];
const at = ([y, m]: Month) => y * 12 + m - 1;
const NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const label = ([y, m]: Month) => `${NAMES[m - 1]} ${y}`;

export function Experience() {
  const today = new Date();
  const now: Month = [today.getFullYear(), today.getMonth() + 1];
  const total = at(now) - at(START) + 1;
  const years = Array.from({ length: now[0] - START[0] + 1 }, (_, i) => START[0] + i);

  return (
    <section className="plate experience" id="experience" data-section="experience">
      <div className="wrap">
        <div className="head">
          <h2>Experience, counted in studs</h2>
          <p>One stud is one month.</p>
        </div>

        <article className="job next">
          <div className="job-text">
            <h3>Futures First</h3>
            <p className="when">Upcoming, from May 2027</p>
            <p>
              Intern, International Markets, at a proprietary trading firm. Two internships, with a full-time offer on
              completion.
            </p>
          </div>
          <div className="planned">
            <div style={{ "--n": 3 } as CSSProperties}>May to Jul 2027</div>
            <div style={{ "--n": 6 } as CSSProperties}>Jan to Jun 2028</div>
          </div>
        </article>

        <div className="months" style={{ "--months": total } as CSSProperties}>
          <div className="job axis" aria-hidden="true">
            <span />
            <div className="track">
              {years.map((y) => {
                const first = Math.max(0, at([y, 1]) - at(START));
                return (
                  <span key={y} style={{ gridColumnStart: first + 1 }}>
                    {y}
                  </span>
                );
              })}
            </div>
          </div>
          {JOBS.map((job) => {
            const from = at(job.from) - at(START);
            const size = at(job.to ?? now) - at(job.from) + 1;
            return (
              <article className="job" key={job.org} data-build>
                <div className="job-text">
                  <h3>{job.org}</h3>
                  <p className="when">
                    {label(job.from)} to {job.to ? label(job.to) : "now"}
                  </p>
                  <p>{job.text}</p>
                </div>
                <div className="track">
                  <div
                    className="bar"
                    style={
                      {
                        gridColumn: `${from + 1} / span ${size}`,
                        "--brick": job.color,
                        "--n": size,
                        color: job.ink ?? "#fff",
                      } as CSSProperties
                    }
                  >
                    <span>{size} mo</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="school">
          <h2>Education</h2>
          <article>
            <h3>B.Tech, Computer Science</h3>
            <p>Vellore Institute of Technology, Chennai. CGPA 9.09.</p>
            <p className="when">2024 to 2028</p>
          </article>
          <article>
            <h3>Clubs at VIT Chennai</h3>
            <p>Robotics Club, technical member. Joined Sep 2024.</p>
            <p>Tech Researchers Club, web developer. Joined Sep 2024.</p>
            <p>IoTHINC, technical team. Joined Feb 2025.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
