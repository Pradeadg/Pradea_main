import { getVisibleWork } from "@/data/work";
import { MOVED_SECTION_LINKS } from "@/data/site";
import ScrollReveal from "../motion/ScrollReveal";
import SmartBtn from "../ui/SmartBtn";
import WorkCard from "./WorkCard";
import WorkCursor from "./WorkCursor";
import styles from "./Work.module.css";

export default function Work() {
  const work = getVisibleWork()
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => ["fazch", "credit-risk-management"].includes(item.slug));

  return (
    <section id="work" className="section" aria-labelledby="work-heading">
      <div className="container">
        <p className="eyebrow">Selected Work</p>
        <ScrollReveal>
          <div className="sectionHeading">
            <h2 id="work-heading">
              Featured Case Studies
              <br />
              &amp; Digital Products
            </h2>
            <p>
              An e-commerce storefront and a credit review concept.
            </p>
          </div>
        </ScrollReveal>
        {work.length ? (
          <div className={styles.list}>
            {work.map(({ item, index }) => (
              <ScrollReveal slow key={item.slug}>
                <WorkCard
                  item={item.slug === "fazch" ? {
                    ...item,
                    media: {
                      kind: "image",
                      ref: "/projects/fazch/catalog-cover.webp",
                      alt: "FAZCH storefront catalog with product filters and a grid of clothing",
                    },
                  } : item}
                  index={index}
                />
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <ScrollReveal>
            <div className={styles.empty}>
              <div className={styles.emptyArt} aria-hidden="true">
                <div className={styles.arc} />
                <div className={styles.arc} />
                <div className={styles.arc} />
                <span className={styles.cross}>+</span>
              </div>
              <div className={styles.emptyCopy}>
                <span className="eyebrow">Initiate Collaboration</span>
                <h3>
                  Let’s Build Something
                  <br />
                  Extraordinary Together
                </h3>
                <p>For project inquiries, get in touch.</p>
                <SmartBtn href={MOVED_SECTION_LINKS.contact} variant="soft">
                  Get in Touch
                </SmartBtn>
              </div>
            </div>
          </ScrollReveal>
        )}
      </div>
      <WorkCursor />
    </section>
  );
}
