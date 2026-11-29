import styles from "./ResearchQuote.module.css";

export default function ResearchQuote({
  quote,
  attribution,
  label,
}: {
  quote: string;
  attribution?: string;
  label?: string;
}) {
  return (
    <figure className={styles.quote}>
      {label ? <span className={styles.label}>{label}</span> : null}
      <blockquote className={styles.text}>
        <p>“{quote}”</p>
      </blockquote>
      {attribution ? (
        <figcaption className={styles.attribution}>{attribution}</figcaption>
      ) : null}
    </figure>
  );
}
