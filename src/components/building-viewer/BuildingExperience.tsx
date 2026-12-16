"use client";

import React, { Component, useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowUpRight, Box, Expand, Hand, LoaderCircle, Minus, Pause, Play, Plus, RotateCcw, Shrink, X } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { PROJECT_CONFIG } from "@/data/project";
import { RESIDENCE_MODEL, type ViewerCommand, type ViewPreset } from "./config";
import { VIEWER_COPY } from "./copy";
import styles from "./BuildingExperience.module.css";

const BuildingCanvas = dynamic(() => import("./BuildingCanvas"), { ssr: false });
const PRESETS: ViewPreset[] = ["overview", "front", "rear", "left", "right"];

class SceneBoundary extends Component<{ children: React.ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onError(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export function BuildingExperience() {
  const { lang } = useLanguage();
  const copy = VIEWER_COPY[lang];
  const host = useRef<HTMLDivElement>(null);
  const fullscreenButton = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [autoRotate, setAutoRotate] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [intersecting, setIntersecting] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [preset, setPreset] = useState<ViewPreset | null>("overview");
  const [command, setCommand] = useState<ViewerCommand>({ id: 0, type: "overview" });

  const onReady = useCallback(() => setReady(true), []);
  const onError = useCallback(() => { setFailed(true); setReady(false); setAutoRotate(false); }, []);
  const onInteract = useCallback(() => { setAutoRotate(false); setPreset(null); }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => { setReducedMotion(media.matches); if (media.matches) setAutoRotate(false); };
    update();
    media.addEventListener("change", update);
    const visibility = () => setPageVisible(document.visibilityState === "visible");
    visibility();
    document.addEventListener("visibilitychange", visibility);
    const observer = new IntersectionObserver(([entry]) => setIntersecting(entry.isIntersecting), { threshold: 0.01 });
    if (host.current) observer.observe(host.current);
    return () => { media.removeEventListener("change", update); document.removeEventListener("visibilitychange", visibility); observer.disconnect(); };
  }, []);

  const closeFullscreen = useCallback(() => {
    if (document.fullscreenElement === host.current) void document.exitFullscreen().catch(() => setExpanded(false));
    else setExpanded(false);
  }, []);

  useEffect(() => {
    const change = () => setExpanded(document.fullscreenElement === host.current);
    document.addEventListener("fullscreenchange", change);
    return () => document.removeEventListener("fullscreenchange", change);
  }, []);

  useEffect(() => {
    if (!expanded) return;
    const oldOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    host.current?.focus({ preventScroll: true });
    const trap = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !document.fullscreenElement) closeFullscreen();
      if (event.key !== "Tab") return;
      const focusable = host.current?.querySelectorAll<HTMLElement>("button:not(:disabled), [tabindex='0']");
      if (!focusable?.length) return;
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === host.current)) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && (document.activeElement === last || document.activeElement === host.current)) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", trap);
    return () => {
      document.body.style.overflow = oldOverflow;
      document.removeEventListener("keydown", trap);
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
    };
  }, [expanded, closeFullscreen]);

  function issue(type: ViewerCommand["type"]) {
    setAutoRotate(false);
    setCommand((current) => ({ id: current.id + 1, type }));
    if (PRESETS.includes(type as ViewPreset)) setPreset(type as ViewPreset);
    else if (type.startsWith("orbit-")) setPreset(null);
  }

  function start() {
    host.current?.focus({ preventScroll: true });
    setFailed(false);
    setReady(false);
    setAttempt((value) => value + 1);
    setActive(true);
    setCommand((current) => ({ id: current.id + 1, type: "overview" }));
    setPreset("overview");
  }

  async function toggleFullscreen() {
    if (expanded) { closeFullscreen(); return; }
    setExpanded(true);
    // The fixed overlay also supports mobile browsers without the Fullscreen API.
    try { await host.current?.requestFullscreen?.(); } catch { /* Retain the full-window overlay. */ }
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (!ready || event.target instanceof HTMLButtonElement) return;
    const shortcuts: Record<string, ViewerCommand["type"]> = {
      ArrowLeft: "orbit-left", ArrowRight: "orbit-right", ArrowUp: "orbit-up", ArrowDown: "orbit-down",
      "+": "zoom-in", "=": "zoom-in", "-": "zoom-out", "0": "overview", Home: "overview",
    };
    const type = shortcuts[event.key];
    if (type) { event.preventDefault(); issue(type); }
  }

  return <section id="project-360" className="bg-[#F5F6F8] py-20 sm:py-24" aria-labelledby="project-360-title">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className={styles.heading}>
        <div>
          <p className="mb-4 text-xs font-semibold tracking-[0.22em] text-[#B99A5B]">{copy.eyebrow}</p>
          <h2 id="project-360-title" className="font-editorial text-3xl font-semibold tracking-[0.04em] text-[#101D4B] sm:text-4xl lg:text-5xl">{copy.title}</h2>
        </div>
        <p className="max-w-md text-sm leading-7 text-[#17213B]/75">{copy.subtitle}</p>
      </div>

      <div ref={host} className={`${styles.viewer} ${expanded ? styles.expanded : ""}`} data-viewer-state={failed ? "fallback" : ready ? "ready" : active ? "loading" : "poster"}
        role={expanded ? "dialog" : "region"} aria-modal={expanded || undefined} aria-label={copy.canvas}
        aria-describedby="viewer-keyboard-help" tabIndex={0} onKeyDown={onKeyDown}>
        <div className={styles.stage}>
          {(!active || !ready || failed) && <div className={styles.poster}>
            <Image src={RESIDENCE_MODEL.fallbackImage} alt={PROJECT_CONFIG.name[lang]} fill sizes="(max-width: 1280px) 100vw, 1216px" className="object-cover" />
            <div className={styles.posterShade} />
          </div>}

          {active && !failed && <div className={styles.canvas}>
            <SceneBoundary key={attempt} onError={onError}>
              <BuildingCanvas command={command} autoRotate={autoRotate} visible={(intersecting || expanded) && pageVisible}
                reducedMotion={reducedMotion} onReady={onReady} onError={onError} onInteract={onInteract} label={copy.canvas} />
            </SceneBoundary>
          </div>}

          <div className={`${styles.stageHeader} ${!ready ? styles.onPoster : ""}`}>
            <div className={styles.identity}><span className={styles.identityMark}><Box size={19} strokeWidth={1.3} /></span><div><span className={styles.projectName}>IKH BUYANT</span><span className={styles.projectEdition}>RESIDENCE — 2</span></div></div>
            <div className={styles.liveBadge}><span />{copy.interactive}</div>
          </div>

          {!active && <div className={styles.entry}>
            <div className={styles.orbitIcon}>360<span>°</span></div>
            <button type="button" className={styles.enterButton} onClick={start}>{copy.explore}<ArrowUpRight size={17} /></button>
            <p>{copy.touchHint}</p>
          </div>}

          {active && !ready && !failed && <div className={styles.entry} role="status"><LoaderCircle className={styles.spinner} size={30} /><p>{copy.loading}</p></div>}
          {failed && <div className={styles.entry} role="status"><p className={styles.failureText}>{copy.unavailable}</p><button type="button" className={styles.enterButton} onClick={start}><RotateCcw size={16} />{copy.retry}</button></div>}

          {ready && <>
            <div className={styles.zoomControls}>
              <button type="button" onClick={() => issue("zoom-in")} aria-label={copy.zoomIn} title={copy.zoomIn}><Plus size={19} /></button>
              <button type="button" onClick={() => issue("zoom-out")} aria-label={copy.zoomOut} title={copy.zoomOut}><Minus size={19} /></button>
            </div>
            <div className={styles.gestureHint}><Hand size={17} strokeWidth={1.4} /><span>{copy.drag}<span className={styles.desktopHint}> · {copy.zoomHint}</span></span></div>
            <span className={styles.sceneLabel}>360°</span>
          </>}
          {expanded && <button type="button" className={styles.closeButton} aria-label={copy.close} onClick={closeFullscreen}><X size={20} /></button>}
        </div>

        <div className={styles.toolbar}>
          <div className={styles.presets} aria-label={copy.overview}>
            {PRESETS.map((view) => <button key={view} type="button" disabled={!ready} aria-pressed={preset === view} className={preset === view ? styles.selected : ""} onClick={() => issue(view)}>{copy[view]}</button>)}
          </div>
          <div className={styles.tools}>
            <button type="button" disabled={!ready} onClick={() => issue("overview")} aria-label={copy.reset} title={copy.reset}><RotateCcw size={17} /><span className={styles.resetText}>{copy.reset}</span></button>
            <button type="button" disabled={!ready} onClick={() => { setAutoRotate(!autoRotate); setPreset(null); }} aria-pressed={autoRotate} aria-label={copy.rotate} title={copy.rotate}>{autoRotate ? <Pause size={17} /> : <Play size={17} />}</button>
            <button ref={fullscreenButton} type="button" onClick={toggleFullscreen} aria-label={expanded ? copy.exitFullscreen : copy.fullscreen} title={expanded ? copy.exitFullscreen : copy.fullscreen}>{expanded ? <Shrink size={18} /> : <Expand size={18} />}</button>
          </div>
        </div>
        <p id="viewer-keyboard-help" className="sr-only">{copy.keyboard}</p>
      </div>

      <div className={styles.details}>
        <div className={styles.facts}>
          <span><strong>{PROJECT_CONFIG.stats.blocks}</strong> {copy.blocks}</span>
          <span><strong>{PROJECT_CONFIG.stats.floors}</strong> {copy.floors}</span>
          <span><strong>{PROJECT_CONFIG.stats.apartments}</strong> {copy.apartments}</span>
          <span><strong>{PROJECT_CONFIG.stats.landAreaSqm.toLocaleString("en-US")}</strong> {copy.area}</span>
        </div>
        <p>{RESIDENCE_MODEL.url ? PROJECT_CONFIG.name[lang] : copy.approximation}</p>
      </div>
    </div>
  </section>;
}
