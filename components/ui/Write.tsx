/** Text the pen writes: one span per character for the pen, plus the plain text for screen readers. */
export function Write({ text }: { text: string }) {
  return (
    <>
      <span className="sr">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, i) => (
          <span key={i}>
            {i > 0 && " "}
            <span className="w">{[...word].map((c, j) => <span key={j} className="ch">{c}</span>)}</span>
          </span>
        ))}
      </span>
    </>
  );
}
