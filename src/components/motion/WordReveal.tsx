import type { CSSProperties } from "react";

export default function WordReveal({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text} </span>
      <span aria-hidden="true">
        {text.split(" ").map((word, index, words) => (
          <span
            key={`${word}-${index}`}
            className="wordClip"
            style={
              index < words.length - 1 ? { marginRight: ".2em" } : undefined
            }
          >
            <span
              className="wordInner"
              style={{ "--word-index": index } as CSSProperties}
            >
              {word}
            </span>
          </span>
        ))}
      </span>
    </>
  );
}

export function LetterReveal({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, wi) => (
          <span className="letterWord" key={wi}>
            {Array.from(word).map((letter, li) => (
              <span
                className="letter"
                style={{ "--letter-index": wi * 3 + li } as CSSProperties}
                key={li}
              >
                {letter}
              </span>
            ))}{" "}
          </span>
        ))}
      </span>
    </>
  );
}
