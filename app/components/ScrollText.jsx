// A statement whose words light up one by one as it scrolls through the viewport.
// Without scroll-driven animation support, or under reduced motion, it is plain text.
export default function ScrollText({ as = "p", text, className = "", ...rest }) {
  const Tag = as;
  const words = text.split(" ");
  const n = words.length;
  return (
    <Tag className={`scroll-text ${className}`} {...rest}>
      {words.map((w, i) => (
        <span key={i} style={{ "--k": (i / n).toFixed(3) }}>
          {w}
          {i < n - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
