import Link from "next/link";
import type { WorkItem } from "@/data/work";
import { TransitionLink } from "../motion/PageTransition";
import styles from "./NextProject.module.css";

function ProjectThumb({ item }: { item: WorkItem }) {
  if (item.media.kind === "image") {
    return (
      <img
        src={item.media.ref}
        alt={item.media.alt ?? item.title}
        className={styles.thumbImg}
        loading="lazy"
      />
    );
  }

  if (item.media.ref === "anvieo") {
    return (
      <div className={styles.thumbInner}>
        <div className={styles.thumbTop}>
          <img
            src="/projects/anvieo/anvieo-mark-light.png"
            alt="Anvieo mark"
            width={22}
            height={22}
            className={styles.thumbLogo}
          />
          <span>{item.category}</span>
        </div>
        <strong className={styles.thumbHeadline}>{item.outcome}</strong>
      </div>
    );
  }

  return (
    <div className={styles.thumbInner}>
      <div className={styles.thumbTop}>
        <span>{item.category}</span>
        <span>{item.period}</span>
      </div>
      <strong className={styles.thumbHeadline}>{item.outcome}</strong>
    </div>
  );
}

export default function NextProject({
  prevItem,
  nextItem,
}: {
  prevItem?: WorkItem | null;
  nextItem?: WorkItem | null;
}) {
  return (
    <section className={styles.backSection} aria-label="More case studies">
      <div className="container">
        <div className={styles.projectNav}>
          {prevItem ? (
            <TransitionLink
              href={prevItem.caseStudyHref ?? `/work/${prevItem.slug}`}
              slug={prevItem.slug}
              className={styles.projectNavItem}
            >
              <div className={styles.projectNavThumb} data-work-img>
                <ProjectThumb item={prevItem} />
              </div>
              <div className={styles.projectNavText}>
                <span className={styles.projectNavLabel}>
                  <span aria-hidden="true">←</span> Previous Project
                </span>
                <span className={styles.projectNavTitle}>{prevItem.title}</span>
              </div>
            </TransitionLink>
          ) : (
            <div />
          )}

          {nextItem ? (
            <TransitionLink
              href={nextItem.caseStudyHref ?? `/work/${nextItem.slug}`}
              slug={nextItem.slug}
              className={`${styles.projectNavItem} ${styles.projectNavItemNext}`}
            >
              <div className={styles.projectNavThumb} data-work-img>
                <ProjectThumb item={nextItem} />
              </div>
              <div className={styles.projectNavText}>
                <span className={styles.projectNavLabel}>
                  Next Project <span aria-hidden="true">→</span>
                </span>
                <span className={styles.projectNavTitle}>{nextItem.title}</span>
              </div>
            </TransitionLink>
          ) : (
            <div />
          )}
        </div>

        <div className={styles.bottomRow}>
          <Link href="/#work" className={styles.backAllLink}>
            <span aria-hidden="true">←</span> Back to all selected work
          </Link>
        </div>
      </div>
    </section>
  );
}
