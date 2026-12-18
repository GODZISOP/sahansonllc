export function scrollToSection(id: string) {
  if (typeof window === "undefined") return;
  const cleanId = id.replace(/^#/, "");
  const el = document.getElementById(cleanId);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}
