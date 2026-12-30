import Image from "next/image";
import Link from "next/link";
import type { WorkItem } from "@/data/work";
import styles from "./CaseStudyHero.module.css";

const captures = {
  product: {
    file: "390pdp.png",
    alt: "Black Arkan kurta with gallery thumbnails and a bottom bar showing the price, cart and buy buttons.",
    caption: "The Arkan product page keeps the price and shopping controls below the gallery.",
  },
  catalog: {
    file: "1440catalog.png",
    alt: "FAZCH catalog with filter and sort controls above four product columns.",
    caption: "The desktop catalog presents the collection in a product grid.",
  },
  variant: {
    file: "390variant.png",
    alt: "Brown swatch selected with a photo availability notice and M and L size options.",
    caption: "Selecting Cokelat Tanah reveals a note that a photo of this color is unavailable.",
  },
};

export function StoreCapture({ view }: { view: keyof typeof captures }) {
  const shot = captures[view];
  const desktop = view === "catalog";
  return (
    <figure className={styles.capture}>
      <Image
        src={`/projects/fazch/${shot.file}`}
        width={desktop ? 1440 : 390}
        height={desktop ? 900 : 844}
        priority={view === "product"}
        data-cover-img={view === "product" ? "" : undefined}
        alt={shot.alt}
      />
      <figcaption>
        {shot.caption}
        <span>FAZCH · 30 Dec 2026 · {desktop ? "1440 × 900" : "390 × 844"}</span>
      </figcaption>
    </figure>
  );
}

export default function CaseStudyHero({
  item,
  index,
}: {
  item: WorkItem;
  index: number;
}) {
  if (item.slug === "fazch") {
    return (
      <header className={styles.cover}>
        <div className={`container ${styles.hero}`}>
          <div className={styles.backRow}>
            <Link href="/#work" className={styles.backLink}>← Back to Selected Work</Link>
          </div>
          <section className={styles.quick} id="quick-overview">
            <div>
              <p className={styles.kicker}>Quick Overview · {item.status}</p>
              <h1>{item.title}</h1>
              <p className={styles.byline}>{item.role} · {item.period}</p>
              <p>I designed, built and shipped FAZCH on my own.</p>
              <p>Families compare sizes on mobile. The owner publishes collections.</p>
              <p>I grouped sizes with colors and added a publishing preview.</p>
              <p className={styles.limit}>I reviewed the storefront and variants. Live checkout remains unverified.</p>
              <a className={styles.jump} href="#overview">Detailed design process ↓</a>
            </div>
            <StoreCapture view="product" />
          </section>
        </div>
      </header>
    );
  }

  return (
    <header className={styles.cover}>
      <div className={`container ${styles.hero}`}>
        <div className={styles.backRow}>
          <Link href="/#work" className={styles.backLink}>
            <span aria-hidden="true">←</span> Back to Selected Work
          </Link>
        </div>

        <section
          className={styles.coverContainer}
          data-cover-container
          aria-label={`${item.title} preview`}
        >
          <div
            className={styles.coverImg}
            data-cover-img
            data-case-study-cover
          >
            {item.media.kind === "image" ? (
              <img
                src={item.media.ref}
                alt={
                  item.slug === "credit-risk-management"
                    ? "Credit Risk Management Dashboard Risk Overview UI showing Total Exposure, High Risk Cases, Risk Score, and AI Confidence"
                    : item.media.alt ?? item.title
                }
              />
            ) : item.media.kind === "video" ? (
              <video muted loop playsInline controls aria-label={item.title}>
                {item.media.mobileRef && (
                  <source
                    src={item.media.mobileRef}
                    media="(max-width:768px)"
                  />
                )}
                <source src={item.media.ref} />
              </video>
            ) : item.media.ref === "anvieo" ? (
              // TODO(verify): swap with final Figma exports when ready
              <div className={styles.anvieoCover}>
                <div className={styles.anvieoCoverLeft}>
                  <div className={styles.anvieoCoverTop}>
                    <span className={styles.anvieoCoverBrand}>
                      <img
                        src="/projects/anvieo/anvieo-mark-light.png"
                        alt="Anvieo light brand mark on dark workspace header"
                        width={28}
                        height={28}
                        className={styles.anvieoCoverLogo}
                      />
                      <span>Anvieo Workspace</span>
                    </span>
                    <span className={styles.anvieoLightChip}>
                      <img
                        src="/projects/anvieo/anvieo-mark-dark.png"
                        alt="Anvieo dark brand mark on light badge"
                        width={18}
                        height={18}
                        className={styles.anvieoCoverLogoSm}
                      />
                      <span>Dual-Track ERP + GARDA AI</span>
                    </span>
                  </div>

                  <div className={styles.anvieoCoverCenter}>
                    <span className={styles.mockupClient}>
                      {item.clientOrContext}
                    </span>
                    <strong className={styles.anvieoCoverHeadline}>
                      Calm operational visibility for Indonesian MSMEs—without
                      ERP bloat.
                    </strong>
                  </div>

                  <div className={styles.mockupMetrics}>
                    {item.metrics.map((metric) => (
                      <div key={metric.label} className={styles.mockupMetric}>
                        <span className={styles.mockupMetricVal}>
                          {metric.value}
                        </span>
                        <span className={styles.mockupMetricLbl}>
                          {metric.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={styles.anvieoCoverRight}>
                  <img
                    src="/projects/anvieo/anvieo-msme-couple.png"
                    alt="Indonesian MSME business owners collaborating on a tablet using Anvieo"
                    width={1281}
                    height={1228}
                    className={styles.anvieoCoverCouple}
                  />
                </div>
              </div>
            ) : (
              <div className={styles.mockup}>
                <div className={styles.mockupTop}>
                  <span className={styles.mockupIndex}>
                    {String(index + 1).padStart(2, "0")} / {item.category}
                  </span>
                  <span className={styles.mockupMeta}>
                    {item.period} · {item.deliverables.length} Deliverables
                  </span>
                </div>
                <div className={styles.mockupCenter}>
                  <span className={styles.mockupClient}>
                    {item.clientOrContext}
                  </span>
                  <strong className={styles.mockupHeadline}>
                    {item.overview}
                  </strong>
                </div>
                <div className={styles.mockupMetrics}>
                  {item.metrics.map((metric) => (
                    <div key={metric.label} className={styles.mockupMetric}>
                      <span className={styles.mockupMetricVal}>
                        {metric.value}
                      </span>
                      <span className={styles.mockupMetricLbl}>
                        {metric.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        <div className={styles.heroGrid}>
          <div className={styles.heroLeft}>
            <span className={styles.eyebrowMeta}>
              {item.slug === "credit-risk-management"
                ? "Concept Case Study"
                : "Case Study"}{" "}
              {String(index + 1).padStart(2, "0")} · {item.category}
            </span>
            <h1 className={styles.title}>{item.title}</h1>
            <div className={styles.tags}>
              {item.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className={styles.heroRight}>
            <div className={styles.heroRightText}>
              <p className={styles.description}>{item.tagline}</p>
              <p className={styles.summary}>{item.overview}</p>
            </div>

            <dl className={styles.meta}>
              {item.role ? (
                <div className={styles.metaItem}>
                  <dt className={styles.metaLabel}>Role</dt>
                  <dd className={styles.metaValue}>
                    {item.role}
                    {item.roleScope ? (
                      <span className={styles.metaSub}>{item.roleScope}</span>
                    ) : null}
                  </dd>
                </div>
              ) : (
                <div className={styles.metaItem}>
                  <dt className={styles.metaLabel}>Client / Context</dt>
                  <dd className={styles.metaValue}>{item.clientOrContext}</dd>
                </div>
              )}

              <div className={styles.metaItem}>
                <dt className={styles.metaLabel}>Timeline</dt>
                <dd className={styles.metaValue}>{item.period}</dd>
              </div>

              <div className={styles.metaItem}>
                <dt className={styles.metaLabel}>
                  {item.role ? "Context" : "Discipline"}
                </dt>
                <dd className={styles.metaValue}>
                  {item.role ? item.clientOrContext : item.category}
                </dd>
              </div>

              <div className={styles.metaItem}>
                <dt className={styles.metaLabel}>
                  {item.status ? "Status" : "Headline Outcome"}
                </dt>
                <dd className={styles.metaValue}>
                  {item.status ?? item.outcome}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </header>
  );
}
