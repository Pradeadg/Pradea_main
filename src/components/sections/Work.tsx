import { getSelectedWork } from "@/data/work";
import WorkCard from "./WorkCard";
import WorkCursor from "./WorkCursor";
import styles from "./Work.module.css";

export default function Work() {
  return (
    <section id="work" className={styles.selectedWork} aria-labelledby="work-heading">
      <div className="container">
        <h2 id="work-heading" className={styles.heading}>Selected Work</h2>
        <div className={styles.list}>
          {getSelectedWork().map((item, index) => <WorkCard key={item.slug} item={item} index={index} />)}
        </div>
      </div>
      <WorkCursor />
    </section>
  );
}
