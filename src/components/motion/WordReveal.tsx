import type { CSSProperties } from "react";

export default function WordReveal({
  text,
  decorative = false,
}: {
  text: string;
  decorative?: boolean;
}) {
  const words = text.split(" ");
  const animated = words.map((word, index) => (
    <span
      key={`${word}-${index}`}
      className="wordClip"
      style={index < words.length - 1 ? { marginRight: ".2em" } : undefined}
    >
      <span
        className="wordInner"
        style={{ "--word-index": index } as CSSProperties}
      >
        {word}
      </span>
      {index < words.length - 1 ? " " : null}
    </span>
  ));

  if (decorative) {
    return <>{animated}</>;
  }

  return (
    <>
      <span className="sr-only">{text} </span>
      <span aria-hidden="true">{animated}</span>
    </>
  );
}

export function LetterReveal({
  text,
  decorative = false,
}: {
  text: string;
  decorative?: boolean;
}) {
  const animated = text.split(" ").map((word, wi, words) => (
    <span className="letterWord" key={wi}>
      {Array.from(word).map((letter, li) => (
        <span
          className="letter"
          style={{ "--letter-index": wi * 3 + li } as CSSProperties}
          key={li}
        >
          {letter}
        </span>
      ))}
      {wi < words.length - 1 ? " " : ""}
    </span>
  ));

  if (decorative) {
    return <>{animated}</>;
  }

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{animated}</span>
    </>
  );
}
