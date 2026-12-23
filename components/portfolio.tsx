"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  SiDocker,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiJavascript,
  SiKubernetes,
  SiLangchain,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostman,
  SiPython,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { links, projects, Project, skillGroups } from "@/lib/portfolio-data";
import styles from "./portfolio.module.scss";
import atlas from "./voyage.module.scss";
import log from "./crew-log.module.scss";
import { FiCompass, FiArrowUpRight, FiDownload } from "react-icons/fi";
import PortfolioLoader from "./portfolio-loader";
import LogoLoop from "./logo-loop";
import Merry, { harbors, type MerryVoyage } from "./merry-voyage";

const skillLogos = [
  { node: <SiReact />, title: "React", href: "https://react.dev", hoverColor: "#61dafb" },
  { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org", hoverColor: "#111111" },
  { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org", hoverColor: "#3178c6" },
  { node: <SiJavascript />, title: "JavaScript", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", hoverColor: "#f7df1e" },
  { node: <SiPython />, title: "Python", href: "https://www.python.org", hoverColor: "#3776ab" },
  { node: <SiNodedotjs />, title: "Node.js", href: "https://nodejs.org", hoverColor: "#5fa04e" },
  { node: <SiExpress />, title: "Express", href: "https://expressjs.com", hoverColor: "#777777" },
  { node: <SiMongodb />, title: "MongoDB", href: "https://www.mongodb.com", hoverColor: "#47a248" },
  { node: <SiMysql />, title: "MySQL", href: "https://www.mysql.com", hoverColor: "#4479a1" },
  { node: <SiRedis />, title: "Redis", href: "https://redis.io", hoverColor: "#dc382d" },
  { node: <SiLangchain />, title: "LangChain", href: "https://www.langchain.com", hoverColor: "#1c3c3c" },
  { node: <SiDocker />, title: "Docker", href: "https://www.docker.com", hoverColor: "#2496ed" },
  { node: <SiKubernetes />, title: "Kubernetes", href: "https://kubernetes.io", hoverColor: "#326ce5" },
  { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com", hoverColor: "#38bdf8" },
  { node: <SiGit />, title: "Git", href: "https://git-scm.com", hoverColor: "#f05032" },
  { node: <SiGithub />, title: "GitHub", href: "https://github.com", hoverColor: "#6e5494" },
  { node: <SiFigma />, title: "Figma", href: "https://www.figma.com", hoverColor: "#f24e1e" },
  { node: <SiPostman />, title: "Postman", href: "https://www.postman.com", hoverColor: "#ff6c37" },
];

type ContactIconName = "linkedin" | "github" | "leetcode" | "phone" | "download";

function ContactIcon({ name }: { name: ContactIconName }) {
  if (name === "linkedin") {
    return <svg className={styles.linkIcon} viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" /></svg>;
  }
  if (name === "github") {
    return <svg className={styles.linkIcon} viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.31-3.76-1.31-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.8 2.72 3.57 2.28.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.14a10.6 10.6 0 0 1 5.57 0c2.12-1.44 3.06-1.14 3.06-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.24-5.1 5.51.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" /></svg>;
  }
  if (name === "leetcode") {
    return <svg className={styles.linkIcon} viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m8.4 16.3 3.8-4.1-3.8-4.1M15.8 8.1h4.1M15.8 15.9h4.1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="m13.7 3.5-7.4 7.2a1.8 1.8 0 0 0 0 2.6l7.4 7.2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>;
  }
  if (name === "phone") {
    return <svg className={styles.linkIcon} viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M21 16.4v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.1 3.7 2 2 0 0 1 3.1 1.5h3a2 2 0 0 1 2 1.7c.12.9.34 1.8.66 2.64a2 2 0 0 1-.45 2.1L7 9.2a16 16 0 0 0 6 6l1.25-1.25a2 2 0 0 1 2.1-.45c.85.32 1.74.54 2.64.66a2 2 0 0 1 2.01 2.24Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  }
  return <svg className={styles.linkIcon} viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3v12m-5-5 5 5 5-5M5 20h14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

const HeroScene = dynamic(() => import("./hero-scene"), {
  ssr: false,
});

const crewPortraits: Record<string, string> = {
  banao: "/images/crew-luffy.webp",
  veritasai: "/images/crew-zoro.webp",
  moodify: "/images/crew-brook.webp",
  snitch: "/images/crew-sanji.webp",
  knit: "/images/crew-franky.webp",
};

const tourStops = [
  { id: "work", island: "Water Seven", x: 25, y: 41, portX: 37, portY: 42, title: "Projects", note: "Start with Banão. Deepanshu built a tool that turns a prompt into a working React app. Open the case study to see how each preview runs in its own sandbox." },
  { id: "capabilities", island: "Egghead", x: 74, y: 40, portX: 60, portY: 39, title: "Technical skills", note: "Start with Generative AI for Deepanshu’s work with LLMs, retrieval, and agents. Frontend and Backend cover the tools he uses to turn those systems into working applications." },
  { id: "background", island: "Ohara", x: 25, y: 87, portX: 49, portY: 73, title: "Education", note: "Deepanshu is a final-year computer science student at SRM University, Sonipat. His CGPA is 9.25 out of 10, and he topped his semester twice." },
  { id: "contact", island: "Dawn Island", x: 76, y: 86, portX: 58, portY: 88, title: "Contact", note: "Deepanshu is looking for GenAI engineering internships and placement roles. He’s also open to full-stack development. Email him directly or take a copy of his résumé." },
] as const;

function ProjectArtwork({ kind }: { kind: Project["kind"] }) {
  return (
    <div className={`${styles.artwork} ${styles[`art_${kind}`]}`} aria-hidden="true">
      <div className={styles.artTop}><i /> <i /> <i /><span>PROJECT PREVIEW</span><b>↗</b></div>
      <div className={styles.artBody}>
        {kind === "builder" && <>
          <div className={styles.codePanel}><small>APP / PAGE.TSX</small><span className={styles.codeLine} /><span className={styles.codeLine} /><span className={styles.codeLine} /><span className={styles.codeLine} /><span className={styles.codeLine} /><span className={styles.codeLine} /></div>
          <div className={styles.previewPanel}><span className={styles.previewTag}>PROMPT → PREVIEW</span><strong>Make it<br />feel alive.</strong><div className={styles.previewButton}>Generate ↗</div></div>
        </>}
        {kind === "chat" && <>
          <div className={styles.chatRail}><span>V /</span><i /><i /><i /></div>
          <div className={styles.chatPreview}><small>VERITAS / SEARCH ON</small><p>What would you like to know?</p><div className={styles.chatBubble}>A grounded answer, with sources you can follow.</div><div className={styles.chatInput}>Ask anything <b>↑</b></div></div>
        </>}
        {kind === "music" && <>
          <div className={styles.musicOrb}><span>MOOD<br />DETECTED</span><b>CALM</b></div>
          <div className={styles.trackList}><small>MADE FOR THIS MOMENT</small><strong>slow mornings</strong><span>01 &nbsp; Golden Hour</span><span>02 &nbsp; Sweet Disposition</span><span>03 &nbsp; Space Song</span><div className={styles.waveform}>▂ ▅ ▃ ▇ ▄ ▆ ▂ ▅ ▇ ▃ ▄ ▆ ▂ ▇ ▅</div></div>
        </>}
        {kind === "commerce" && <>
          <div className={styles.shopSidebar}><b>S /</b><span>Discover</span><span>Collections</span><span>For you</span></div>
          <div className={styles.shopGrid}><small>INDEPENDENT GOODS / 2025</small><strong>Goods with<br />a point of view.</strong><div className={styles.products}><i /><i /><i /></div></div>
        </>}
        {kind === "food" && <>
          <div className={styles.recipeHero}><small>FIND YOUR NEXT FAVOURITE</small><strong>Something<br />good is cooking.</strong><span>Search recipes, ingredients, or moods…</span></div>
          <div className={styles.recipeTiles}><i /><i /><i /></div>
        </>}
        {kind === "community" && <>
          <div className={styles.communityHead}><small>SRM · ALUMNI NETWORK</small><strong>Better things<br />happen together.</strong><span>Find your people. Share what you know.</span></div>
          <div className={styles.communityCards}><i /><i /><i /><i /></div>
        </>}
        {kind === "network" && <>
          <div className={styles.networkHeading}><small>LOCAL CLUSTER / LIVE</small><strong>One model.<br />Many machines.</strong><span>FAULT-TOLERANT INFERENCE</span></div>
          <div className={styles.networkDiagram}>
            <div className={styles.networkMaster}><b>MASTER</b><span>orchestrator</span></div>
            <div className={styles.networkWorkers}><i><b>01</b><span>LAYERS 0–26</span></i><i><b>02</b><span>LAYERS 27–53</span></i><i><b>03</b><span>LAYERS 54–79</span></i></div>
          </div>
        </>}
      </div>
      <div className={styles.artGrain} />
    </div>
  );
}

export default function Portfolio() {
  const [gearFive, setGearFive] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const spread = useRef<HTMLElement>(null);
  const contact = useRef<HTMLElement>(null);
  const [showQuickLinks, setShowQuickLinks] = useState(false);
  useEffect(() => {
    const element = spread.current;
    const lastStop = contact.current;
    if (!element || !lastStop) return;
    const observer = new IntersectionObserver(() => {
      setShowQuickLinks(element.getBoundingClientRect().bottom <= 0 &&
        lastStop.getBoundingClientRect().top > window.innerHeight);
    });
    observer.observe(element);
    observer.observe(lastStop);
    return () => observer.disconnect();
  }, []);
  const preloader = useRef<HTMLDivElement>(null);
  const lenisInstance = useRef<import("lenis").default | null>(null);
  const [loading, setLoading] = useState(true);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const caseDialog = useRef<HTMLDialogElement>(null);
  const posterTrigger = useRef<HTMLButtonElement>(null);
  const [tourStep, setTourStep] = useState<number | null>(null);
  const [port, setPort] = useState<number | null>(null);
  const [underway, setUnderway] = useState<number | null>(null);
  const merry = useRef<MerryVoyage>(null);
  const tourHeading = useRef<HTMLHeadingElement>(null);
  const tourLauncher = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (tourStep === null && underway === null) return;
    tourHeading.current?.focus({ preventScroll: true });
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") closeTour();
    }
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [tourStep, underway]);

  function closeTour() {
    merry.current?.cancel();
    setUnderway(null);
    setTourStep(null);
    if (tourStep !== null) {
      document.getElementById(tourStops[tourStep].id)?.querySelector("h2")?.focus({ preventScroll: true });
    } else {
      tourLauncher.current?.focus({ preventScroll: true });
    }
  }

  function sailTo(index: number) {
    setTourStep(null);
    setUnderway(index);
    setPort(index);
    const stop = tourStops[index];
    const map = document.getElementById("voyage-map")!;
    const bounds = map.getBoundingClientRect();
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches &&
        (bounds.top < 70 || bounds.bottom > window.innerHeight)) {
      const offset = -Math.max(70, (window.innerHeight - bounds.height) / 2);
      if (lenisInstance.current) lenisInstance.current.scrollTo(map, { offset, immediate: true });
      else window.scrollTo({ top: window.scrollY + bounds.top + offset, behavior: "instant" });
    }
    merry.current?.sail(stop.id, () => {
      setUnderway(null);
      navigateTo("#" + stop.id);
      setTourStep(index);
    });
  }

  function handleInPageNavigation(event: React.MouseEvent<HTMLDivElement>) {
    const source = event.target;
    if (!(source instanceof Element)) return;
    const anchor = source.closest<HTMLAnchorElement>('a[href^="#"]');
    const hash = anchor?.getAttribute("href");
    if (!hash || hash === "#") return;
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    merry.current?.cancel();
    setUnderway(null);
    setPort(null);
    setTourStep(null);
    navigateTo(hash);
  }

  function navigateTo(hash: string) {
    const destination = document.querySelector<HTMLElement>(hash);
    if (!destination) return;

    window.history.replaceState(null, "", hash);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (lenisInstance.current && !reducedMotion) {
      lenisInstance.current.scrollTo(destination, {
        duration: 1.25,
        easing: (progress) => 1 - Math.pow(1 - progress, 4),
        offset: -100,
      });
    } else {
      destination.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    }
  }

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lenis: import("lenis").default | undefined;
    let raf: ((time: number) => void) | undefined;
    let ctx: gsap.Context | undefined;

    if (!reduceMotion) {
      void import("lenis").then(({ default: Lenis }) => {
        if (!root.current) return;
        lenis = new Lenis({ autoRaf: false, smoothWheel: true, lerp: 0.075 });
        lenisInstance.current = lenis;
        lenis.on("scroll", ScrollTrigger.update);
        raf = (time) => lenis?.raf(time * 1000);
        gsap.ticker.add(raf);
        gsap.ticker.lagSmoothing(0);
      });
    }

    const loaderExit = preloader.current && !reduceMotion
      ? gsap.to(preloader.current, {
          yPercent: -100,
          delay: 0.85,
          duration: 0.55,
          ease: "power3.inOut",
          onComplete: () => setLoading(false),
        })
      : null;
    if (!loaderExit) setLoading(false);

    if (root.current && !reduceMotion) {
      ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
          gsap.fromTo(element, { autoAlpha: 0, y: 24 }, {
            autoAlpha: 1,
            y: 0,
            duration: 0.72,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true },
          });
        });
      }, root);
    }

    return () => {
      loaderExit?.kill();
      ctx?.revert();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      if (raf) gsap.ticker.remove(raf);
      lenis?.destroy();
      lenisInstance.current = null;
    };
  }, []);

  useEffect(() => {
    const dialog = caseDialog.current;
    if (!selectedProject || !dialog) return;
    const trigger = posterTrigger.current;
    dialog.showModal();
    const lenis = lenisInstance.current;
    const previousOverflow = document.body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;
    lenis?.stop();
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.overflow = previousRootOverflow;
      lenis?.start();
      dialog.close();
      trigger?.focus({ preventScroll: true });
    };
  }, [selectedProject]);

  return (
    <div id="top" className={`${styles.site} ${styles.lightTheme} ${log.logbook}`} data-theme={gearFive ? "gear-five" : "light"} ref={root} onClick={handleInPageNavigation}>
      {loading && <PortfolioLoader ref={preloader} />}

      <header className={log.masthead} onKeyDown={event => {
        if (mobileNavOpen && event.key === "Escape") {
          setMobileNavOpen(false);
          event.currentTarget.querySelector("button")?.focus();
        }
      }}>
        <a href="#top" className={log.signature} aria-label="Deepanshu Sharma home" onClick={() => setMobileNavOpen(false)}>
          <span className={log.fruitSeal}><Image src="/images/gum-gum.webp" width={29} height={36} alt="" /></span>
          <strong>Deepanshu Sharma</strong>
        </a>
        <nav id="primary-navigation" className={log.portIndex} data-open={mobileNavOpen} aria-label="Main navigation" onClick={() => setMobileNavOpen(false)}>
          {tourStops.map(stop => <a key={stop.id} href={"#" + stop.id}>
            <small>{stop.island}</small>
            <strong>{stop.id === "capabilities" ? "Skills" : stop.title}</strong>
          </a>)}
        </nav>
        <button
          type="button"
          className={log.indexToggle}
          aria-label={mobileNavOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-controls="primary-navigation"
          aria-expanded={mobileNavOpen}
          onClick={() => setMobileNavOpen((open) => !open)}
        >
          <FiCompass aria-hidden="true" /> {mobileNavOpen ? "Close" : "Menu"}
        </button>
        <a className={log.navCv} href="/resume.pdf" download><FiDownload aria-hidden="true" /> Résumé</a>
      </header>

      <main>
        <section ref={spread} className={atlas.spread} aria-labelledby="hero-title">
          <div className={atlas.spreadInner}>
            <div className={atlas.intro}>
              <p className={atlas.kicker}><FiCompass aria-hidden="true" /> A ONE PIECE PORTFOLIO</p>
              <h1 id="hero-title"><span id="hat-perch" className={atlas.hatPerch}>My</span> Grand<br /><em>Line.</em></h1>
              <p className={atlas.role}>GenAI Engineer &amp; Full-Stack Developer</p>
              <p className={atlas.bio}>I’m Deepanshu. One Piece is my favorite adventure. On this map you’ll find a website builder that starts with a prompt, a chat app that cites its sources, and the full-stack systems behind them.</p>
              <div className={atlas.actions}><a href="#work">See my projects <FiArrowUpRight /></a><a href="/resume.pdf" download><FiDownload /> Résumé</a></div>
              <p className={atlas.availability}><i /> Open to internships &amp; placements</p>
            </div>
            <nav className={atlas.chart} id="voyage-map" aria-label="Portfolio island map">
              <Image className={atlas.ocean} src="/images/voyage-atlas.webp" alt="" fill preload sizes="(max-width: 760px) 100vw, 65vw" />
              <Merry ref={merry} />
              {tourStops.map((stop, index) => <a key={stop.id} className={atlas.island}
                href={"#" + stop.id} data-current={port === index} style={{ left: stop.x + "%", top: stop.y + "%" }}
                onClick={event => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                  event.preventDefault();
                  sailTo(index);
                }}>
                <small>{stop.island}</small><b>{stop.title} ↗</b>
              </a>)}
            </nav>
          </div>
          <div className={atlas.crewDeck}>
          <div className={atlas.navigator}>
            <Image src="/images/nami.webp" alt="" width={55} height={55} />
            <div><strong>Nami, your navigator</strong><p role="status">{underway === null
              ? "Choose an island on the map, or sail all four with me."
              : `Next port, ${tourStops[underway].island}! I’ll show you ${tourStops[underway].title.toLowerCase()} when we dock.`}</p></div>
            <button type="button" ref={tourLauncher} onClick={() => sailTo(0)}>Start guided voyage <span>→</span></button>
          </div>
          <div className={atlas.captain}>
            <div className={atlas.captainPortrait} aria-hidden="true">
              <Image src="/images/crew-luffy.webp" alt="" fill sizes="104px" />
              <Image src="/images/luffy-gear-five.webp" alt="" fill sizes="104px" className={atlas.awakenedPortrait} />
            </div>
            <div><strong>{gearFive ? "Gear 5 Luffy" : "Monkey D. Luffy"}</strong>
              <button type="button" aria-label="Transform Luffy into Gear 5 and change the portfolio theme"
                aria-pressed={gearFive} onClick={() => setGearFive(active => !active)}>
                {gearFive ? "Return to normal" : "Transform to Gear 5"} <span aria-hidden="true">✦</span>
              </button>
            </div>
          </div>
          </div>
        </section>

        <section className={log.manifest} aria-label="Technology manifest">
          <a className={log.manifestTitle} href="#capabilities"><Image src="/images/going-merry.webp" width={51} height={51} alt="" /><span>Ship’s toolkit</span></a>
          <LogoLoop
            logos={skillLogos}
            speed={30}
            direction="left"
            logoHeight={20}
            gap={22}
            hoverSpeed={0}
            labels="inline"
            muted={0}
            ariaLabel="Technology and tools"
          />
        </section>

        <section id="work" className={styles.workSection} aria-labelledby="work-title">
          <div className={`${styles.sectionHeading} ${atlas.islandHeading}`} data-reveal>
            <div><p className={styles.sectionLabel}>Water Seven · Shipyard</p><h2 tabIndex={-1} id="work-title">Selected projects</h2></div>
            <a className={atlas.chartLink} href="#top"><FiCompass /> Back to map</a>
          </div>
          <div className={log.bountyBoard}>
            {projects.map(project => (
              <article key={project.id} className={log.poster} data-reveal>
                <div className={log.wanted} aria-hidden="true">Wanted</div>
                <div className={log.portrait}>
                  <Image src={gearFive && project.id === "banao" ? "/images/luffy-gear-five.webp" : crewPortraits[project.id]} alt="" fill sizes="(max-width: 620px) 95vw, (max-width: 1040px) 47vw, 32vw" />
                </div>
                <span className={log.category}>{project.category}</span>
                <h3>{project.name}</h3>
                <p className={log.summary}>{project.summary}</p>
                <p className={log.stack}>{project.stack.join(" · ")}</p>
                <div className={log.posterActions}>
                  <button type="button" aria-haspopup="dialog" onClick={event => {
                    posterTrigger.current = event.currentTarget;
                    merry.current?.cancel();
                    setUnderway(null);
                    setTourStep(null);
                    setSelectedProject(project);
                  }} aria-label={`View project details for ${project.name}`}>Case study ↗</button>
                  {project.availableLinks?.map(item => <a key={item.label} href={item.href} target="_blank" rel="noreferrer">{item.label} ↗</a>)}
                </div>
              </article>
            ))}
          </div>
          <p className={styles.projectFootnote}><span>↗</span><span>Open a project for its full case study.</span><a href={links.github} target="_blank" rel="noreferrer">Explore more repositories @deepanshu855 ↗</a></p>
        </section>

        <section id="capabilities" className={styles.capabilitiesSection} aria-labelledby="capabilities-title">
          <div className={`${styles.sectionHeading} ${atlas.islandHeading}`} data-reveal><div><p className={styles.sectionLabel}>Egghead · Workshop</p>
            <h2 tabIndex={-1} id="capabilities-title">Technical skills</h2></div><a className={atlas.chartLink} href="#top"><FiCompass /> Back to map</a>
          </div>
          <div className={log.workshop}>
            <figure className={log.workshopCover}>
              <Image src="/images/crew-franky.webp" alt="Franky at his workbench" width={480} height={480} />
              <figcaption>Franky’s workshop</figcaption>
            </figure>
            <div className={log.skillLedger}>
              {skillGroups.map(group => <article key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.skills.join(" · ")}</p>
              </article>)}
            </div>
          </div>
        </section>

        <section id="background" className={styles.backgroundSection} aria-labelledby="background-title">
          <div className={`${styles.sectionHeading} ${atlas.islandHeading}`} data-reveal>
            <div><p className={styles.sectionLabel}>Ohara · Library</p><h2 tabIndex={-1} id="background-title">Education</h2></div><a className={atlas.chartLink} href="#top"><FiCompass /> Back to map</a>
          </div>
          <article className={log.archive}>
            <figure><Image src="/images/crew-robin.webp" alt="Robin studying in the library" width={420} height={420} /><figcaption>Ohara Library</figcaption></figure>
            <div className={log.record}>
              <p className={log.category}>2023 — 2027 · Sonipat, India</p>
              <h3>SRM University</h3>
              <p>B.Tech in Computer Science and Engineering · Final year</p>
              <dl>
                <div><dt>CGPA</dt><dd>9.25 / 10</dd></div>
                <div><dt>Semester topper × 2</dt><dd>9.68 &amp; 9.72 SGPA</dd></div>
                <div><dt>Class XII · DPS · 2022</dt><dd>91.6%</dd></div>
                <div><dt>Class X · DPS · 2020</dt><dd>91.2%</dd></div>
              </dl>
            </div>
          </article>
        </section>

        <section id="contact" ref={contact} className={styles.contactSection} aria-labelledby="contact-title">
          <div className={atlas.keepsake}><HeroScene /></div>
          <div className={atlas.harbour}>
            <p className={styles.sectionLabel}>Dawn Island · Home port</p>
            <h2 tabIndex={-1} id="contact-title"><Image className={log.snailSeal} src="/images/crew-snail.webp" width={55} height={55} alt="" /> Get in touch</h2>
            <a className={styles.contactEmail} href={links.email}>{links.email.slice(7)} ↗</a>
            <div className={styles.contactLinks}>
              <a href="/resume.pdf" download>Download résumé ↓</a>
              <a href="tel:+919319276626">Call +91 93192 76266</a>
            </div>
          </div>
        </section>
      </main>

      <footer className={log.colophon}>
        <div className={log.signoff}>
          <div className={log.shipStamp}>
            <Image src="/images/going-merry.webp" alt="" width={76} height={76} />
          </div>
          <div><strong>Deepanshu Sharma</strong><p>GenAI Engineer · Full-Stack Developer</p></div>
        </div>
        <nav className={log.profileLinks} aria-label="Professional profiles">
          <a href={links.linkedin} target="_blank" rel="noreferrer"><ContactIcon name="linkedin" /> LinkedIn</a>
          <a href={links.github} target="_blank" rel="noreferrer"><ContactIcon name="github" /> GitHub</a>
          <a href={links.leetcode} target="_blank" rel="noreferrer"><ContactIcon name="leetcode" /> LeetCode</a>
        </nav>
        <div className={log.imprint}>
          <small>© {new Date().getFullYear()} Deepanshu Sharma</small>
          <a href="#top"><FiCompass aria-hidden="true" /> Back to the map ↑</a>
        </div>
      </footer>

      {showQuickLinks && <div className={styles.fastTrack} aria-label="Recruiter quick links">
        <a href="/resume.pdf" download title="Download résumé" aria-label="Download résumé">CV <ContactIcon name="download" /></a>
        <a href={links.github} target="_blank" rel="noreferrer" title="GitHub" aria-label="GitHub"><ContactIcon name="github" /></a>
        <a href={links.linkedin} target="_blank" rel="noreferrer" title="LinkedIn" aria-label="LinkedIn"><ContactIcon name="linkedin" /></a>
        <a href={links.leetcode} target="_blank" rel="noreferrer" title="LeetCode" aria-label="LeetCode"><ContactIcon name="leetcode" /></a>
      </div>}

      {tourStep !== null && <aside className={styles.tourPanel} aria-label="Nami’s portfolio tour">
        <Image src="/images/nami.webp" alt="" width={66} height={66} />
        <div className={styles.tourContent}>
          <div className={atlas.miniChart} aria-hidden="true"><Image src="/images/going-merry.webp" alt="" width={24} height={24} style={{ left: harbors[tourStops[tourStep].id][0] / 1536 * 100 + "%", top: harbors[tourStops[tourStep].id][1] / 1024 * 100 + "%" }} /></div>
          <small>NAMI · {tourStops[tourStep].island.toUpperCase()} &nbsp; {tourStep + 1} / {tourStops.length}</small>
          <h3 ref={tourHeading} tabIndex={-1}>{tourStops[tourStep].title}</h3>
          <p>{tourStops[tourStep].note}</p>
          <div className={styles.tourActions}>
            {tourStep > 0 && <button onClick={() => sailTo(tourStep - 1)}>← Back</button>}
            <button onClick={() => tourStep + 1 < tourStops.length ? sailTo(tourStep + 1) : closeTour()}>
              {tourStep + 1 < tourStops.length ? "Next: " + tourStops[tourStep + 1].title + " →" : "Finish tour"}
            </button>
          </div>
        </div>
        <button className={styles.tourClose} onClick={closeTour} aria-label="Close tour">×</button>
      </aside>}

      {selectedProject && <dialog ref={caseDialog} className={log.casebook} aria-labelledby="entry-title"
        onCancel={event => { event.preventDefault(); setSelectedProject(null); }}
        onClick={event => { if (event.target === event.currentTarget) setSelectedProject(null); }}>
        <div className={`${log.leaf} log-scroll`} data-lenis-prevent>
          <header className={log.entryBar}>
            <span><FiCompass aria-hidden="true" /> Ship’s log <i> / Water Seven</i></span>
            <button type="button" autoFocus onClick={() => setSelectedProject(null)} aria-label="Close project details">Close <b aria-hidden="true">×</b></button>
          </header>
          <div className={log.entryBody}>
            <div className={log.entryIntro}>
              <small>{selectedProject.category}</small>
              <h2 id="entry-title">{selectedProject.name}</h2>
              <p>{selectedProject.summary}</p>
              <div className={log.entryLinks}>{selectedProject.availableLinks?.map(item =>
                <a key={item.href} href={item.href} target="_blank" rel="noreferrer">
                  {item.label === "GitHub" ? "View source" : item.label === "Live" ? "Live demo" : item.label} <FiArrowUpRight aria-hidden="true" />
                </a>)}</div>
            </div>
            <figure className={log.mountedPrint}>
              <div className={log.casePreview}>
                {selectedProject.image
                  ? <Image src={selectedProject.image} alt={selectedProject.name + " application screenshot"} width={1000} height={540} sizes="(max-width: 680px) 90vw, 360px" />
                  : <ProjectArtwork kind={selectedProject.kind} />}
              </div>
              <figcaption>{selectedProject.image ? "Application preview" : "System architecture"}</figcaption>
            </figure>
            <section className={log.engineering}>
              <h3>The problem</h3><p>{selectedProject.problem}</p>
              <h3>How it works</h3><ul>{selectedProject.implementation.map(note => <li key={note}>{note}</li>)}</ul>
            </section>
            <section className={log.entryStack}>
              <h3>Tech stack</h3><ul>{selectedProject.stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
            </section>
            <div className={log.folio}><i>Deepanshu Sharma</i><span>Log entry {selectedProject.number} / {String(projects.length).padStart(2, "0")}</span></div>
          </div>
        </div>
      </dialog>}
    </div>
  );
}
