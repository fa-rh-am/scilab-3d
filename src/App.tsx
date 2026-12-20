import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { Activity, Atom, Beaker, BookOpen, ChevronDown, CircleHelp, Gauge, Globe2, Layers3, Maximize2, Pause, Play, RotateCcw, Settings2, SlidersHorizontal, Sparkles, Timer, Waves } from "lucide-react";
import Scene3D from "./components/Scene3D";
import { experiments } from "./experiments/catalog";
import { pendulumPeriod, projectileFlightTime, projectileRange } from "./physics/mechanics";
import type { ExperimentId, Locale } from "./types";

const copy = {
  en: {
    subtitle: "INTERACTIVE SCIENCE ENVIRONMENT", home: "Workspace", experiments: "Experiments", library: "Theory library",
    mechanics: "MECHANICS LAB", title: "Simple pendulum", desc: "Investigate how string length and release angle affect the oscillation of a pendulum.",
    run: "Run experiment", pause: "Pause", reset: "Reset", setup: "EXPERIMENT SETUP", length: "String length", angle: "Initial angle",
    gravity: "Gravity", results: "LIVE MEASUREMENTS", period: "Period (theory)", frequency: "Frequency", amplitude: "Amplitude",
    time: "Elapsed time", theory: "THEORY & NOTES", theoryText: "For small angles, a simple pendulum behaves approximately as harmonic motion. Its period depends on length and local gravitational acceleration, but not on the bob's mass.",
    equation: "T = 2π √(L / g)", labNote: "Small-angle approximation", noteText: "The model uses the small-angle approximation. Accuracy decreases as the initial angle becomes large.",
    choose: "EXPERIMENTS", available: "AVAILABLE", soon: "COMING SOON", physics: "Physics", chemistry: "Chemistry",
    projectile: "Projectile motion", coming: "This experiment is in the roadmap. The pendulum lab is ready to explore.",
    speed: "Launch speed", launchAngle: "Launch angle", range: "Theoretical range", flight: "Flight time", launch: "PROJECTILE LAB",
    footer: "A browser-based open science laboratory", resetTip: "Reset simulation"
  },
  fa: {
    subtitle: "محیط تعاملی علوم", home: "فضای کار", experiments: "آزمایش‌ها", library: "کتابخانه تئوری",
    mechanics: "آزمایشگاه مکانیک", title: "آونگ ساده", desc: "بررسی تأثیر طول نخ و زاویه رهاسازی بر نوسان آونگ.",
    run: "اجرای آزمایش", pause: "توقف", reset: "بازنشانی", setup: "تنظیم آزمایش", length: "طول نخ", angle: "زاویه اولیه",
    gravity: "شتاب گرانش", results: "اندازه‌گیری زنده", period: "دوره تناوب (نظری)", frequency: "بسامد", amplitude: "دامنه",
    time: "زمان سپری‌شده", theory: "تئوری و یادداشت‌ها", theoryText: "برای زاویه‌های کوچک، آونگ ساده تقریباً مانند حرکت هماهنگ ساده رفتار می‌کند. دوره تناوب به طول نخ و شتاب گرانش وابسته است، اما به جرم وزنه وابسته نیست.",
    equation: "T = 2π √(L / g)", labNote: "تقریب زاویه کوچک", noteText: "این مدل از تقریب زاویه کوچک استفاده می‌کند. با افزایش زاویه اولیه، دقت این تقریب کاهش می‌یابد.",
    choose: "آزمایش‌ها", available: "آماده", soon: "به‌زودی", physics: "فیزیک", chemistry: "شیمی",
    projectile: "حرکت پرتابی", coming: "این آزمایش در نقشه راه قرار دارد. آزمایش آونگ آماده اجراست.",
    speed: "سرعت پرتاب", launchAngle: "زاویه پرتاب", range: "برد نظری", flight: "زمان پرواز", launch: "آزمایشگاه حرکت پرتابی",
    footer: "آزمایشگاه علمی متن‌باز تحت وب", resetTip: "بازنشانی شبیه‌سازی"
  }
};

export default function App() {
  const [locale, setLocale] = useState<Locale>("en");
  const [experiment, setExperiment] = useState<"pendulum" | "projectile">("pendulum");
  const [running, setRunning] = useState(false);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(1.4);
  const [angle, setAngle] = useState(24);
  const [gravity, setGravity] = useState(9.81);
  const [speed, setSpeed] = useState(8);
  const [launchAngle, setLaunchAngle] = useState(48);
  const t = copy[locale];
  const isFa = locale === "fa";

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setTime(v => v + 0.025), 25);
    return () => window.clearInterval(id);
  }, [running]);

  const period = useMemo(() => pendulumPeriod(length, gravity), [length, gravity]);
  const frequency = 1 / period;
  const range = projectileRange(speed, launchAngle, gravity);
  const flight = projectileFlightTime(speed, launchAngle, gravity);
  const reset = () => { setRunning(false); setTime(0); };

  const selectExperiment = (id: ExperimentId) => {
    if (id === "pendulum" || id === "projectile") { setExperiment(id); reset(); }
  };

  return <div className={`app ${isFa ? "rtl" : ""}`}>
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Atom size={22}/></div><div><strong>SciLab <em>3D</em></strong><small>OPEN SCIENCE LAB</small></div></div>
      <div className="side-label">{t.home}</div>
      <button className="nav-item active"><Layers3 size={17}/>{t.experiments}<span className="nav-count">04</span></button>
      <button className="nav-item"><BookOpen size={17}/>{t.library}</button>
      <div className="side-label category-label">{t.choose}</div>
      <div className="category-title"><Waves size={15}/>{t.physics}</div>
      {experiments.filter(e => e.category === "Mechanics").map(e => <button key={e.id} onClick={() => selectExperiment(e.id)} className={`experiment-link ${experiment === e.id ? "selected" : ""}`}><span className="experiment-bullet"/><span>{e.id === "pendulum" ? t.title : e.id === "projectile" ? t.projectile : e.title}</span>{e.status === "coming-soon" && <span className="soon-dot"/>}</button>)}
      <div className="category-title chem-title"><Beaker size={15}/>{t.chemistry}</div>
      <button className="experiment-link disabled"><span className="experiment-bullet"/><span>Solutions & pH</span><span className="soon-dot"/></button>
      <div className="sidebar-bottom"><div className="avatar">SL</div><div><strong>SciLab Community</strong><small>v0.1.0 · Preview</small></div><ChevronDown size={15}/></div>
    </aside>

    <main className="main">
      <header className="topbar">
        <div className="breadcrumbs"><span>SciLab 3D</span><span>/</span><strong>{t.mechanics}</strong></div>
        <div className="top-actions"><span className="status-pill"><span className="live-dot"/> SIMULATION READY</span><button className="icon-btn" title="Help"><CircleHelp size={17}/></button><button className="language-btn" onClick={() => setLocale(locale === "en" ? "fa" : "en")}><Globe2 size={16}/>{locale === "en" ? "EN" : "فا"}</button></div>
      </header>

      <div className="content">
        <div className="page-heading"><div><div className="eyebrow"><Sparkles size={13}/>{experiment === "pendulum" ? t.mechanics : t.launch}</div><h1>{experiment === "pendulum" ? t.title : t.projectile}</h1><p>{experiment === "pendulum" ? t.desc : "Explore the path of a launched object and the influence of initial conditions."}</p></div><button className="outline-btn"><Maximize2 size={15}/> Workspace</button></div>

        <div className="lab-layout">
          <section className="visual-column">
            <div className="scene-card">
              <Scene3D experiment={experiment} running={running} time={time} length={length} angle={angle} speed={speed} launchAngle={launchAngle} gravity={gravity}/>
              <div className="scene-toolbar"><span><span className="live-dot"/> {running ? "LIVE" : "PAUSED"}</span><span>WORLD SCALE · 1:1</span></div>
            </div>
            <div className="transport">
              <button className={`play-btn ${running ? "playing" : ""}`} onClick={() => setRunning(v => !v)}>{running ? <Pause size={17} fill="currentColor"/> : <Play size={17} fill="currentColor"/>}{running ? t.pause : t.run}</button>
              <button className="reset-btn" onClick={reset} title={t.resetTip}><RotateCcw size={16}/>{t.reset}</button>
              <div className="time-readout"><Timer size={15}/><span>{time.toFixed(2)} s</span></div>
            </div>
            <div className="measurement-grid">
              {experiment === "pendulum" ? <>
                <Metric icon={<Activity size={16}/>} label={t.period} value={`${period.toFixed(3)} s`} />
                <Metric icon={<Waves size={16}/>} label={t.frequency} value={`${frequency.toFixed(3)} Hz`} />
                <Metric icon={<Gauge size={16}/>} label={t.amplitude} value={`${angle.toFixed(0)}°`} />
              </> : <>
                <Metric icon={<Activity size={16}/>} label={t.range} value={`${range.toFixed(2)} m`} />
                <Metric icon={<Timer size={16}/>} label={t.flight} value={`${flight.toFixed(2)} s`} />
                <Metric icon={<Gauge size={16}/>} label={t.speed} value={`${speed.toFixed(1)} m/s`} />
              </>}
            </div>
          </section>

          <aside className="control-panel">
            <div className="panel-heading"><div className="panel-icon"><SlidersHorizontal size={17}/></div><div><h2>{t.setup}</h2><p>ADJUST PARAMETERS</p></div><Settings2 size={17} className="muted-icon"/></div>
            {experiment === "pendulum" ? <>
              <Slider label={t.length} value={length} min={0.5} max={2.8} step={0.05} unit="m" onChange={setLength}/>
              <Slider label={t.angle} value={angle} min={5} max={45} step={1} unit="°" onChange={setAngle}/>
              <Slider label={t.gravity} value={gravity} min={1} max={20} step={0.01} unit="m/s²" onChange={setGravity}/>
            </> : <>
              <Slider label={t.speed} value={speed} min={2} max={18} step={0.1} unit="m/s" onChange={setSpeed}/>
              <Slider label={t.launchAngle} value={launchAngle} min={5} max={85} step={1} unit="°" onChange={setLaunchAngle}/>
              <Slider label={t.gravity} value={gravity} min={1} max={20} step={0.01} unit="m/s²" onChange={setGravity}/>
            </>}
            <div className="panel-divider"/>
            <div className="panel-subheading"><Activity size={15}/>{t.results}</div>
            <div className="result-row"><span>{t.time}</span><strong>{time.toFixed(2)} s</strong></div>
            {experiment === "pendulum" && <div className="result-row"><span>Angular velocity (ω)</span><strong>{Math.sqrt(gravity / length).toFixed(3)} rad/s</strong></div>}
            {experiment === "projectile" && <div className="result-row"><span>Maximum height</span><strong>{(speed ** 2 * Math.sin(launchAngle * Math.PI / 180) ** 2 / (2 * gravity)).toFixed(2)} m</strong></div>}
            <div className="tip-box"><Sparkles size={15}/><div><strong>{t.labNote}</strong><p>{t.noteText}</p></div></div>
          </aside>
        </div>

        <section className="theory-card"><div className="theory-head"><div className="theory-icon"><BookOpen size={17}/></div><div><h2>{t.theory}</h2><p>UNDERSTAND THE MODEL</p></div></div><div className="theory-body"><p>{experiment === "pendulum" ? t.theoryText : "Ignoring air resistance, horizontal velocity remains constant while vertical velocity changes under gravity. The trajectory is a parabola."}</p><div className="equation">{experiment === "pendulum" ? t.equation : "x = v₀ cos(θ)t   ·   y = v₀ sin(θ)t − ½gt²"}</div><span className="model-tag">IDEALIZED MODEL · NO AIR RESISTANCE</span></div></section>
        <footer>{t.footer}<span>BUILT FOR CURIOSITY <Sparkles size={12}/></span></footer>
      </div>
    </main>
  </div>;
}

function Metric({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return <div className="metric-card"><div className="metric-icon">{icon}</div><div><span>{label}</span><strong>{value}</strong></div></div>;
}
function Slider({ label, value, min, max, step, unit, onChange }: { label: string; value: number; min: number; max: number; step: number; unit: string; onChange: (v: number) => void }) {
  return <div className="slider-block"><div className="slider-label"><label>{label}</label><output>{value.toFixed(step < 0.1 ? 2 : 1)} <small>{unit}</small></output></div><input type="range" min={min} max={max} step={step} value={value} onChange={e => onChange(Number(e.target.value))}/><div className="range-ends"><span>{min} {unit}</span><span>{max} {unit}</span></div></div>;
}