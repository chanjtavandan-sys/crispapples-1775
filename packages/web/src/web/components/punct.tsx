/**
 * Bodoni Moda draws hyphens, dashes and plus signs as hairlines that visually
 * disappear at heavy weights. This wraps those characters so they render in the
 * body face instead, which keeps order numbers and ranges legible in display type.
 */
const MARKS = new Set(["+", "-", "–", "—", "·", "×", "/"]);

export function Punct({ children }: { children: string }) {
  const parts: { text: string; mark: boolean }[] = [];
  for (const char of children) {
    const mark = MARKS.has(char);
    const last = parts[parts.length - 1];
    if (last && last.mark === mark) last.text += char;
    else parts.push({ text: char, mark });
  }
  return (
    <>
      {parts.map((part, i) =>
        part.mark ? (
          <span key={i} className="punct">
            {part.text}
          </span>
        ) : (
          part.text
        ),
      )}
    </>
  );
}
