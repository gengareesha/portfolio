"use client";
import { useEffect, useRef, useState } from "react";
import { ExternalLink, Github, Linkedin, Mail, Download } from "lucide-react";
import { portfolio } from "@/data/portfolio";

const nav = [{id:"profile", label:"Index"},{id:"projects",label:"Projects"},{id:"experience",label:"Experience"},{id:"skills",label:"Skills"},{id:"contact",label:"Contact"}];
function Header() {
 const [active,setActive] = useState("profile"); const [scrolled,setScrolled] = useState(false); const ref = useRef<HTMLElement>(null);
 useEffect(() => {
  const header = ref.current; if (!header) return;
  const updateHeight = () => { document.documentElement.style.setProperty("--header-height", `${header.offsetHeight}px`); const inner = header.querySelector(".header-inner"); if (inner) document.documentElement.style.setProperty("--content-width", `${inner.getBoundingClientRect().width}px`); };
  const observer = new ResizeObserver(updateHeight); observer.observe(header); updateHeight();
  const updateActive = () => { setScrolled(window.scrollY > 2); const offset = header.offsetHeight + 24; let current = "profile"; for (const item of nav) { const el = document.getElementById(item.id); if (el && el.getBoundingClientRect().top <= offset) current = item.id; } if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = "contact"; setActive(current); };
  window.addEventListener("scroll",updateActive,{passive:true}); window.addEventListener("resize",updateActive); updateActive();
  return () => { observer.disconnect(); window.removeEventListener("scroll",updateActive); window.removeEventListener("resize",updateActive); };
 },[]);
 return <header ref={ref} className={`site-header${scrolled ? " is-scrolled" : ""}`}><div className="header-inner"><a className="brand" href="#profile"><span>{portfolio.name}<span className="cursor">_</span></span></a><nav aria-label="Main navigation"><div className="nav-row">{nav.map(item=><a key={item.id} className={active===item.id?"active":""} aria-current={active===item.id?"location":undefined} href={`#${item.id}`} onClick={()=>setActive(item.id)}>{item.label}</a>)}</div></nav></div></header>;
}
function Heading({number,children}:{number:string;children:React.ReactNode}) {return <h2 className="section-heading"><span>{number}.</span> {children}</h2>}
function ProfileText({ text }: { text: string }) {
 const important = /(builder|worldwide|users)/gi;
 return <p>{text.split(important).map((part, index) => index % 2 === 1 ? <strong key={index}>{part}</strong> : part)}</p>;
}
function Tags({items}:{items:string[]}) {return <div className="tags">{items.map(item=><span key={item}>{item}</span>)}</div>}
function Portrait() {
 const [photo, setPhoto] = useState(false);
 const [transitioning, setTransitioning] = useState(false);
 const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
 const endTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
 useEffect(() => () => { if (timer.current) clearTimeout(timer.current); if (endTimer.current) clearTimeout(endTimer.current); }, []);
 function toggle() {
  if (transitioning) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setPhoto(value => !value); return; }
  setTransitioning(true);
  timer.current = setTimeout(() => setPhoto(value => !value), 450);
  endTimer.current = setTimeout(() => setTransitioning(false), 900);
 }
 return <button type="button" className={`avatar${transitioning ? " avatar-transitioning" : ""}`} onClick={toggle} aria-label={photo ? "Show pixel-art portrait" : "Show photographic portrait"} aria-pressed={photo}><img src={photo ? "/assets/profile/photo-alternate.jpeg" : "/assets/profile/pixel-portrait.png"} alt={photo ? "Photographic portrait of Teesha Khandale" : "Pixel-art portrait of Teesha Khandale"}/><span className="portrait-transition" aria-hidden="true">{transitioning && Array.from({ length: 256 }, (_, index) => <span key={index} className="portrait-pixel" style={{ animationDelay: `${((index * 73) % 256) / 255 * 100}ms` }} />)}</span></button>;
}
type Petal = { top: number; start: number; delay: number; duration: number; size: number; drift: number; travel: number; color: string; lift: boolean; flutter: number; shape: number };
function FallingPetals() {
 const [petals, setPetals] = useState<Petal[]>([]);
 useEffect(() => {
  const colors = ["#fa4f99", "#ff8abc", "#f8bad4", "#d72b78"];
  setPetals(Array.from({ length: 56 }, (_, index) => ({
   top: -3 + Math.random() * 27, start: Math.random() * 22 - 3, delay: -(index * .43 + Math.random() * 4),
   duration: 11 + Math.random() * 14, size: 3 + Math.floor(Math.random() * 10),
   drift: 60 + Math.random() * 55, travel: 25 + Math.random() * 100, color: colors[index % colors.length], lift: index % 4 === 0, flutter: 1.1 + Math.random() * 2, shape: index % 3
  })));
 }, []);
 return <div className="petal-layer" aria-hidden="true">{petals.map((petal, index) => <span className={`petal-flight${petal.lift ? " petal-flight-lift" : ""}`} key={index} style={{ top: `${petal.top}vh`, left: `${petal.start}vw`, animationDelay: `${petal.delay}s`, animationDuration: `${petal.duration}s`, "--petal-drift": `${petal.drift}vh`, "--petal-travel": `${petal.travel}vw`, "--petal-size": `${petal.size}px`, "--petal-color": petal.color, "--petal-flutter": `${petal.flutter}s` } as React.CSSProperties}><span className={`petal-shape petal-shape-${petal.shape}`}/></span>)}</div>;
}
type RestingPetal = { id: number; x: number; y: number; size: number; color: string; drift: number };
function RestingPetals() {
 const [petals, setPetals] = useState<RestingPetal[]>([]);
 useEffect(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const interval = window.setInterval(() => {
   const candidates = Array.from(document.querySelectorAll<HTMLElement>(".profile-copy p, .avatar, .section-heading, .carousel-project, .timeline-item h3, .skill-row h3, .contact-title"))
    .filter(element => { const rect = element.getBoundingClientRect(); return rect.width > 25 && rect.top > 0 && rect.top < window.innerHeight - 40; });
   if (!candidates.length) return;
   const target = candidates[Math.floor(Math.random() * candidates.length)];
   const rect = target.getBoundingClientRect();
   const petal = { id: Date.now(), x: window.scrollX + rect.left + rect.width * (.15 + Math.random() * .7), y: window.scrollY + rect.top, size: 6 + Math.random() * 4, color: ["#fa4f99", "#ff8abc", "#f8bad4"][Math.floor(Math.random() * 3)], drift: 15 + Math.random() * 30 };
   setPetals(current => [...current.slice(-1), petal]);
  }, 8500);
  return () => window.clearInterval(interval);
 }, []);
 return <div className="resting-petal-layer" aria-hidden="true">{petals.map(petal => <span key={petal.id} className="resting-petal" style={{ left: petal.x, top: petal.y, width: petal.size, height: petal.size, backgroundColor: petal.color, "--resting-drift": `${petal.drift}px` } as React.CSSProperties} onAnimationEnd={() => setPetals(current => current.filter(item => item.id !== petal.id))}/>)}</div>;
}
function Artwork(){return <div className="artwork" aria-hidden="true"><img className="corner cherry" src="/assets/corners/cherry-blossom.png" alt=""/><img className="corner moon" src="/assets/corners/moon-clouds.png" alt=""/><img className="corner metro" src="/assets/corners/metro-city.png" alt=""/><img className="corner launch" src="/assets/corners/starship-launchpad.png" alt=""/></div>}
function ProjectCarousel() {
 const track = useRef<HTMLDivElement>(null);
 const [page, setPage] = useState(0);
 function move(direction: number) {
  const element = track.current;
  if (!element) return;
  element.scrollBy({ left: direction * element.clientWidth, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
 }
 function syncPage() { const element = track.current; if (element) setPage(Math.round(element.scrollLeft / Math.max(1, element.scrollWidth - element.clientWidth))); }
 return <div className="project-carousel" role="region" aria-label="Projects carousel" aria-roledescription="carousel">
  <div className="carousel-track" ref={track} onScroll={syncPage}>
   {portfolio.projects.map(project => <a className="carousel-project" key={project.name} href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name}`}><img src={project.image} alt={`${project.name} project thumbnail`} /></a>)}
  </div>
  <div className="carousel-controls"><button type="button" onClick={() => move(-1)} disabled={page === 0} aria-label="Previous projects">&#8592;</button><span aria-live="polite">{page + 1} / 2</span><button type="button" onClick={() => move(1)} disabled={page === 1} aria-label="Next projects">&#8594;</button></div>
 </div>;
}
const icons = [Mail, Github, Linkedin];
function ContactIcon({ index }: { index: number }) {
 if (index === 3) return <span className="x-icon" aria-hidden="true">X</span>;
 const Icon = icons[index]; return <Icon size={24} aria-hidden="true" />;
}
function ContactSection() {
 const resume = portfolio.contacts.find(contact => contact.label === "Résumé");
 const socials = portfolio.contacts.filter(contact => contact.label !== "Résumé");
 return <section id="contact" className="contact-section"><Heading number="05">CONTACT</Heading>
  <h2 className="contact-title">Let’s <span>Work</span> Together.</h2>
  <p className="contact-intro">Have a project, opportunity or an idea?<br/>I’m open to collaborations, freelance work and full-time roles.</p>
  {resume?.url ? <a className="resume-button" href={resume.url} target="_blank" rel="noopener noreferrer" download><Download size={22}/> Download My Résumé</a> : <button className="resume-button" type="button" disabled><Download size={22}/> Download My Résumé</button>}
  <div className="contact-links">{socials.map((contact, index) => contact.url ? <a key={contact.label} href={contact.url} target="_blank" rel="noopener noreferrer"><ContactIcon index={index}/><span>{contact.label}</span><ExternalLink className="contact-arrow" size={17}/></a> : <button key={contact.label} type="button" disabled><ContactIcon index={index}/><span>{contact.label}</span><ExternalLink className="contact-arrow" size={17}/></button>)}</div>
 </section>;
}
export default function Home(){return <><Artwork/><Header/><FallingPetals/><RestingPetals/><main className="content"><section id="profile"><Heading number="01">PROFILE</Heading><div className="profile-layout"><div className="profile-copy">{portfolio.profile.map(p=><ProfileText key={p} text={p}/>)}<p><a className="profile-resume-link" href="#contact">Download my résumé <span aria-hidden="true">→</span></a></p></div><Portrait/></div></section>
<section id="projects"><Heading number="02">PROJECTS</Heading><ProjectCarousel/></section>
<section id="experience"><Heading number="03">EXPERIENCE</Heading><div className="timeline">{portfolio.experience.map(item=><article className="timeline-item" key={item.role}><div className="experience-title"><h3>{item.role} <span>@ {item.company}</span></h3><time>{item.date}</time></div><ul className="experience-bullets">{item.bullets.map(bullet=><li key={bullet}>{bullet}</li>)}</ul></article>)}</div></section>
<section id="skills"><Heading number="04">SKILLS</Heading><div className="skills">{Object.entries(portfolio.skills).map(([category,items])=><div className="skill-row" key={category}><h3>{category}</h3><p>{items.join(", ")}</p></div>)}</div></section>
<ContactSection/></main></>}
