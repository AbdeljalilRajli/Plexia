import { useEffect, useState } from "react";
import { Moon, Sun, SunMoon } from "lucide-react";
import s from "./ModeSwitch.module.css";

const order = ["dark", "light", "system"];
const labels = { dark: "Dark", light: "Light", system: "System" };
const icons = { dark: Moon, light: Sun, system: SunMoon };

function resolve(choice) {
  if (choice === "system") return matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  return choice;
}

export default function ModeSwitch() {
  // Server render shows the default; the real choice is read after hydration.
  const [choice, setChoice] = useState("dark");

  useEffect(() => {
    const saved = localStorage.getItem("plexia-mode");
    if (order.includes(saved)) setChoice(saved);
  }, []);

  useEffect(() => {
    const onChange = (e) => {
      if (e.key === "plexia-mode" && order.includes(e.newValue)) setChoice(e.newValue);
    };
    window.addEventListener("storage", onChange);
    return () => window.removeEventListener("storage", onChange);
  }, []);

  useEffect(() => {
    if (choice !== "system") return;
    const mq = matchMedia("(prefers-color-scheme: light)");
    const apply = () => (document.documentElement.dataset.mode = resolve("system"));
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [choice]);

  const next = order[(order.indexOf(choice) + 1) % order.length];
  const Icon = icons[choice];

  function cycle() {
    localStorage.setItem("plexia-mode", next);
    document.documentElement.dataset.mode = resolve(next);
    window.dispatchEvent(new CustomEvent("plexia-mode", { detail: next }));
    setChoice(next);
  }

  return (
    <button type="button" className={s.switch} onClick={cycle} aria-label={`Colour mode: ${labels[choice]}. Switch to ${labels[next]}`}>
      <Icon size={18} aria-hidden="true" />
      <span className={s.label}>{labels[choice]}</span>
    </button>
  );
}
