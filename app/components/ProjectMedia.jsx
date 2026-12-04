import s from "./ProjectMedia.module.css";

// An image shown whole: the frame takes the image's own proportions, so it is never cropped.
// The project's tone fills the frame while the image loads.
export function Shot({ image, tone, priority = false, sizes, className = "" }) {
  return (
    <div className={`${s.frame} ${className}`} style={{ "--ratio": `${image.w} / ${image.h}`, "--tone": tone ? `var(${tone})` : undefined }}>
      <img
        src={image.src}
        alt={image.alt}
        width={image.w}
        height={image.h}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
      />
    </div>
  );
}

export function ProjectCover({ project, priority = false, className = "" }) {
  return <Shot image={project.cover} tone={project.tone} priority={priority} className={className} />;
}

// The palette a project uses, as tall swatches.
export function PaletteBoard({ project }) {
  return (
    <div className={s.palette}>
      {project.palette.map((p) => (
        <div key={p.token} className={s.swatch} style={{ background: `var(${p.token})` }}>
          <span>{p.name}</span>
        </div>
      ))}
    </div>
  );
}
