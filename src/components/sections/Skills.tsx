import Image from "next/image";
import {
  brandMotionTools,
  earlierTools,
  exploredTools,
  skillGroups,
  toolCategories,
} from "@/data/skills";
import ScrollReveal from "../motion/ScrollReveal";
import styles from "./Sections.module.css";

const marks: Record<string, string[]> = {
  Figma: ["figma"], FigJam: ["figjam"], Notion: ["notion"],
  "Next.js": ["nextdotjs"], "TypeScript / JavaScript": ["typescript", "javascript"],
  "Node.js": ["nodedotjs"], Supabase: ["supabase"], "AWS Kiro": ["kiro"],
  Orca: ["orca.png"], Photoshop: ["adobephotoshop"], "After Effects": ["adobeaftereffects"],
  "Premiere Pro": ["adobepremierepro"], "Canva Pro": ["canva"], CapCut: ["capcut.png"],
  Illustrator: ["adobeillustrator"], "Adobe XD": ["adobexd"], CorelDRAW: ["coreldraw"],
};

function ToolIcon({ name }: { name: string }) {
  const files = marks[name] ?? [];
  const size = files.length > 1 ? 15 : 21;
  return (
    <span className={styles.toolMark} aria-hidden="true">
      {files.map(file => (
        <Image key={file} unoptimized alt="" width={size} height={size}
          src={`/tools/${file.includes(".") ? file : file + ".svg"}`} />
      ))}
    </span>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <p className="eyebrow">Skills</p>
        <ScrollReveal>
          <div className="sectionHeading">
            <h2 id="skills-heading">What I do, and what I build with</h2>
            <p>
              Creative design since 2018, with a focus on UI/UX and product
              design since 2024.
            </p>
          </div>
        </ScrollReveal>
        {skillGroups.map((group, gi) => (
          <div
            className={
              group.secondary
                ? `${styles.skillGroup} ${styles.skillGroupSecondary}`
                : styles.skillGroup
            }
            key={group.name}
          >
            <ScrollReveal>
              <div className={styles.skillHeader}>
                <h3>{group.name}</h3>
                <p>{group.description}</p>
              </div>
            </ScrollReveal>
            <ScrollReveal>
              <ul
                className={
                  group.secondary
                    ? `${styles.pills} ${styles.pillsSecondary}`
                    : styles.pills
                }
              >
                {group.skills.map((name, i) => (
                  <li
                    key={name}
                    data-palette={
                      ["yellow", "blue", "green", "violet"][(i + gi) % 4]
                    }
                  >
                    {name}
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>
        ))}
        <ScrollReveal>
          <div className={styles.toolsHeader}>
            <h3>Tools I use</h3>
            <span className="eyebrow">Design, build, and AI workflow.</span>
          </div>
          <div className={styles.toolCategories}>
            {toolCategories.map((cat) => (
              <div key={cat.category} className={styles.toolCategoryBlock}>
                <h4 className={styles.toolCategoryTitle}>{cat.category}</h4>
                <div className={styles.tools}>
                  {cat.tools.map((tool) => (
                    <div key={tool.name} className={styles.toolCard}>
                      <ToolIcon name={tool.name} />
                      <div className={styles.toolInfo}>
                        <div className={styles.toolNameRow}>
                          <h5>{tool.name}</h5>
                          {tool.daily && (
                            <span className={styles.dailyBadge}>Daily</span>
                          )}
                        </div>
                        <p>{tool.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className={styles.compactToolsSection}>
            <div className={styles.compactToolGroup}>
              <span className={styles.compactLabel}>Brand &amp; Motion</span>
              <ul className={styles.compactList}>
                {brandMotionTools.map((tool) => (
                  <li key={tool}><ToolIcon name={tool} />{tool}</li>
                ))}
              </ul>
            </div>
            <div className={styles.compactMetaRow}>
              <div className={styles.compactToolGroup}>
                <span className={styles.compactLabel}>Also explored</span>
                <ul className={styles.compactList}>
                  {exploredTools.map((tool) => (
                    <li key={tool}><ToolIcon name={tool} />{tool}</li>
                  ))}
                </ul>
              </div>
              <div className={styles.compactToolGroup}>
                <span className={styles.compactLabel}>Earlier tools</span>
                <ul className={styles.compactList}>
                  {earlierTools.map((tool) => (
                    <li key={tool}><ToolIcon name={tool} />{tool}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
