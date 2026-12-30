"use strict";
const profile = window.PROFILE || {};
const $ = id => document.getElementById(id);
function text(id, value) { if (typeof value === "string" && value.trim()) $(id).textContent = value; }
function element(tag, value, className) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (value) el.textContent = value;
  return el;
}
function safeUrl(value) {
  if (!value) return null;
  try {
    const url = new URL(value, location.href);
    if (["https:", "http:"].includes(url.protocol)) return url.href;
  } catch {}
  return null;
}
function link(label, href, className = "text-link") {
  const a = element("a", label + " ↗", className);
  a.href = href;
  if (!href.startsWith("mailto:") && new URL(href).origin !== location.origin) {
    a.target = "_blank"; a.rel = "noopener noreferrer";
  }
  return a;
}
text("role", profile.role);
text("intro", profile.introduction);
text("about-copy", profile.about);
if (Array.isArray(profile.skills) && profile.skills.some(Boolean)) {
  const list = $("skill-list");
  profile.skills.filter(Boolean).forEach(skill => list.append(element("span", skill)));
  list.hidden = false;
}
const resume = safeUrl(profile.resumeUrl);
if (resume) {
  const a = $("resume-link"); a.href = resume; a.hidden = false;
}
const experiences = (profile.experience || []).filter(item => item.role && item.organization);
if (experiences.length) {
  $("experience-empty").hidden = true;
  experiences.forEach(item => {
    const article = element("article", "", "timeline-item");
    article.append(element("p", item.dates || "", "meta"), element("h3", item.role), element("strong", item.organization));
    if (item.description) article.append(element("p", item.description));
    $("experience-list").append(article);
  });
}
const projects = (profile.projects || []).filter(item => item.title);
if (projects.length) {
  $("projects-empty").hidden = true;
  projects.forEach(item => {
    const article = element("article", "", "project-card");
    if (item.category) article.append(element("p", item.category, "meta"));
    article.append(element("h3", item.title));
    if (item.description) article.append(element("p", item.description));
    const url = safeUrl(item.url);
    if (url) article.append(link("View project", url));
    $("project-list").append(article);
  });
}
const contact = profile.contact || {};
const links = [];
if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email || "")) links.push(["Email", "mailto:" + contact.email]);
for (const [label,key] of [["LinkedIn","linkedin"],["GitHub","github"],["Website","website"]]) {
  const url = safeUrl(contact[key]); if (url) links.push([label,url]);
}
if (links.length) {
  $("contact-copy").textContent = "Find me through my professional profile links.";
  for (const [label,href] of links) $("contact-links").append(link(label,href,"button"));
}
$("year").textContent = new Date().getFullYear();
const toggle = document.querySelector(".menu-toggle");
const nav = $("nav");
function closeMenu(){ nav.classList.remove("open"); toggle.setAttribute("aria-expanded","false"); toggle.setAttribute("aria-label","Open navigation"); }
toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") !== "true";
  nav.classList.toggle("open",open);
  toggle.setAttribute("aria-expanded",String(open));
  toggle.setAttribute("aria-label",open ? "Close navigation" : "Open navigation");
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click",closeMenu));
document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
