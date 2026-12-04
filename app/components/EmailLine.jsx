import { site } from "../content/site.js";
import s from "./EmailLine.module.css";

// The address is the owner's to supply; until then it shows as a blank to fill.
export default function EmailLine({ size = "large" }) {
  return (
    <p className={`${s.line} ${size === "large" ? s.large : ""}`}>
      {site.email ? (
        <a href={`mailto:${site.email}`}>{site.email}</a>
      ) : (
        <span className="fill" data-fill="email">Email address to be added</span>
      )}
    </p>
  );
}
