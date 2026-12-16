import { profile } from "@/data/profile";
import SmartBtn from "../ui/SmartBtn";
import styles from "./Sections.module.css";

export function RecruiterContact() {
  return (
    <section id="contact" className={`section ${styles.scanSection}`} aria-labelledby="contact-heading">
      <div className="container">
        <p className="eyebrow">Contact</p>
        <h2 id="contact-heading" className={styles.aboutTitle}>Open to remote Product &amp; UI/UX roles.</h2>
        <ul className={styles.compactList}>
          <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li><SmartBtn href={profile.linkedin} variant="soft">LinkedIn</SmartBtn></li>
        </ul>
      </div>
    </section>
  );
}
