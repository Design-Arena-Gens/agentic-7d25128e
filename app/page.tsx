"use client";

import styles from "./page.module.css";
import { chapters } from "@/content/ebook";
import { useActiveChapter } from "@/hooks/useActiveChapter";

const doctrineCount = chapters.reduce((sum, chapter) => sum + chapter.doctrine.length, 0);
const practiceCount = chapters.reduce((sum, chapter) => sum + chapter.practices.length, 0);
const reflectionCount = chapters.reduce(
  (sum, chapter) => sum + chapter.reflectionPrompts.length,
  0
);

const metrics = [
  { label: "Chapters", value: chapters.length.toString() },
  { label: "Doctrine Anchors", value: doctrineCount.toString() },
  { label: "Action Protocols", value: practiceCount.toString() },
  { label: "Reflection Prompts", value: reflectionCount.toString() }
];

const ctaCards = [
  {
    title: "Run the 90-Day Mission Sprint",
    description:
      "Execute the mission lock-in framework with weekly debriefs and a battle rhythm that rallies your family or team behind clear wins.",
    action: "Map your 90-day sprint"
  },
  {
    title: "Lead a Brotherhood Circle",
    description:
      "Gather a crew of men committed to excellence. Use the chapter prompts as conversation fuel and accountability structures.",
    action: "Design your first gathering"
  },
  {
    title: "Architect Your Legacy Codex",
    description:
      "Capture stories, lessons, and financial frameworks so your children inherit both wisdom and infrastructure.",
    action: "Start your codex today"
  }
];

const chapterIds = chapters.map((chapter) => chapter.id);

export default function Page() {
  const activeChapter = useActiveChapter(chapterIds);

  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (!element) return;
    element.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleDownload = () => {
    window.print();
  };

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.badge}>The Resolute Path</span>
          <h1 className={styles.heroTitle}>
            A Strategic Ebook for Men Leading with Conviction
          </h1>
          <p className={styles.heroSubtitle}>
            Forge the discipline, mission clarity, and relational strength required to steward
            your calling. This field manual delivers frameworks, rituals, and reflection tools to
            help masculine men lead in their homes, enterprises, and communities.
          </p>
          <div className={styles.heroActions}>
            <button className={styles.primaryButton} onClick={handleDownload}>
              <DownloadIcon /> Download for print
            </button>
            <button
              className={styles.secondaryButton}
              onClick={() => handleScroll(chapterIds[0])}
            >
              <TargetIcon /> Jump to first chapter
            </button>
          </div>
          <div className={styles.metrics}>
            {metrics.map((metric) => (
              <div className={styles.metricCard} key={metric.label}>
                <span className={styles.metricValue}>{metric.value}</span>
                <span className={styles.metricLabel}>{metric.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.downloadBanner} download-banner`}>
        <p>
          Want the complete experience offline? Use the download option above to print or save this
          ebook as a PDF. Each chapter is optimized for clean formatting when printed.
        </p>
        <button className={styles.downloadButton} onClick={handleDownload}>
          <DownloadIcon /> Save a PDF copy
        </button>
      </section>

      <div className={styles.layout}>
        <nav className={styles.toc} aria-labelledby="toc-label">
          <h2 id="toc-label" className={styles.tocTitle}>
            Table of Contents
          </h2>
          <ul className={styles.tocList}>
            {chapters.map((chapter, index) => (
              <li key={chapter.id}>
                <button
                  className={`${styles.tocButton} ${
                    activeChapter === chapter.id ? styles.tocButtonActive : ""
                  }`}
                  onClick={() => handleScroll(chapter.id)}
                >
                  <span className={styles.chapterNumber}>Chapter {index + 1}</span>
                  <br />
                  {chapter.title}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.contentArea}>
          {chapters.map((chapter, index) => (
            <article className={styles.chapterCard} id={chapter.id} key={chapter.id}>
              <header className={styles.chapterHeader}>
                <span className={styles.chapterNumber}>Chapter {index + 1}</span>
                <h2 className={styles.chapterTitle}>{chapter.title}</h2>
                <p className={styles.chapterSubtitle}>{chapter.subtitle}</p>
                <blockquote className={styles.quote}>{chapter.quote}</blockquote>
              </header>

              <p>{chapter.overview}</p>

              <section>
                <h3 className={styles.sectionLabel}>Doctrine</h3>
                <div className={styles.gridTwo}>
                  {chapter.doctrine.map((point) => (
                    <div className={styles.doctrineCard} key={point.title}>
                      <h4 className={styles.doctrineTitle}>{point.title}</h4>
                      <p>{point.detail}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className={styles.sectionLabel}>Practices</h3>
                <div className={styles.gridTwo}>
                  {chapter.practices.map((practice) => (
                    <div className={styles.practiceCard} key={practice.title}>
                      <h4 className={styles.practiceTitle}>{practice.title}</h4>
                      <ol className={styles.stepList}>
                        {practice.steps.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className={styles.sectionLabel}>Reflection Prompts</h3>
                <div className={styles.reflectionCard}>
                  <ul className={styles.bulletList}>
                    {chapter.reflectionPrompts.map((prompt) => (
                      <li key={prompt}>{prompt}</li>
                    ))}
                  </ul>
                </div>
              </section>

              <section>
                <h3 className={styles.sectionLabel}>Success Indicators</h3>
                <div className={styles.indicatorCard}>
                  <ul className={styles.bulletList}>
                    {chapter.successIndicators.map((indicator) => (
                      <li key={indicator}>{indicator}</li>
                    ))}
                  </ul>
                </div>
              </section>
            </article>
          ))}

          <section className={`${styles.ctaGrid} cta-grid`}>
            {ctaCards.map((card) => (
              <div className={styles.ctaCard} key={card.title}>
                <h3 className={styles.ctaTitle}>{card.title}</h3>
                <p>{card.description}</p>
                <button className={styles.ctaButton}>{card.action}</button>
              </div>
            ))}
          </section>

          <footer className={styles.footer}>
            <span>Hold the Line</span>
            <p>
              This ebook is a living document. Revisit it quarterly, annotate your journey, and
              refine the protocols that keep you anchored as a masculine leader.
            </p>
          </footer>
        </div>
      </div>
    </main>
  );
}

function DownloadIcon() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
  );
}

function TargetIcon() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="2.5" />
      <line x1="12" y1="2" x2="12" y2="5" />
      <line x1="12" y1="19" x2="12" y2="22" />
      <line x1="4" y1="12" x2="7" y2="12" />
      <line x1="17" y1="12" x2="20" y2="12" />
    </svg>
  );
}
