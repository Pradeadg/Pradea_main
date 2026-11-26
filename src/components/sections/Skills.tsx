import { PROFILE_EXPERIENCE } from "@/data/profile";
import { skillGroups, tools } from "@/data/skills";
import ScrollReveal from "../motion/ScrollReveal";
import styles from "./Sections.module.css";

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <p className="eyebrow">Competencies &amp; Tooling</p>
        <ScrollReveal>
          <div className="sectionHeading">
            <h2 id="skills-heading">
              Crafted for Precision
              <br />
              &amp; Scalable Impact
            </h2>
            <p>
              Over {PROFILE_EXPERIENCE.yearsNumeric} years of honed discipline
              in end-to-end product thinking, heuristic research, design
              systems, and visual creative direction.
            </p>
          </div>
        </ScrollReveal>
        {skillGroups.map((group, gi) => (
          <div className={styles.skillGroup} key={group.name}>
            <ScrollReveal>
              <div className={styles.skillHeader}>
                <h3>{group.name}</h3>
                <p>{group.description}</p>
              </div>
            </ScrollReveal>
            <ScrollReveal>
              <ul className={styles.pills}>
                {group.skills.map(([name], i) => (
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
            <h3>Primary Tool Stack &amp; Software</h3>
            <span className="eyebrow">Daily Production Workflow</span>
          </div>
          <div className={styles.tools}>
            {tools.map(([name, description]) => (
              <div key={name}>
                <span className={styles.toolMark} aria-hidden="true">
                  {name
                    .split(" ")
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join("")}
                </span>
                <div>
                  <h4>{name}</h4>
                  <p>{description}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
