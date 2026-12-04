import { Fragment } from "react";

// A heading whose words rise into place when it enters the viewport.
// The words stay real text in the DOM, so it reads and copies normally.
// Each space sits between the word boxes, not inside them, so it is never trimmed.
export default function Split({ as = "h2", text, className = "", delay = 0, ...rest }) {
  const Tag = as;
  const words = text.split(" ");
  return (
    <Tag className={`split ${className}`} style={{ "--d": `${delay}ms` }} {...rest}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="w" style={{ "--wi": i }}>
            <span>{w}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
