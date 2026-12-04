import GridDrawing from "./GridDrawing.jsx";
import HairlineFigure from "./HairlineFigure.jsx";

const loadMark = () => import("../figures/plexia-mark.js");

// The site's signature: the P taken apart over its construction grid.
export default function MarkFigure() {
  return (
    <HairlineFigure
      load={loadMark}
      label="A line drawing of the Plexia P taken apart into three plates: the construction grid, the stem and the bowl. Moving across the drawing opens the gap between them."
      fallback={<GridDrawing />}
    />
  );
}
