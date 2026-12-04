import { index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.jsx"),
  route("work", "routes/work.jsx"),
  route("work/:slug", "routes/case.jsx"),
  route("services", "routes/services.jsx"),
  route("about", "routes/about.jsx"),
  route("contact", "routes/contact.jsx"),
  route("*", "routes/not-found.jsx"),
];
