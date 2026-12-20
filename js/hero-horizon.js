/* ============================================================================
   ماژول انیمیشن ورود GlowHorizon (پورت دقیق GlowHorizonFM با GSAP محلی)
   ============================================================================ */

const HORIZON_VARIANTS = {
  top:    { axis: "yPercent", scaleProp: "scaleY", enterPct: -100, restPct: -50, sign: -1 },
  bottom: { axis: "yPercent", scaleProp: "scaleY", enterPct:  100, restPct:  50, sign:  1 },
  left:   { axis: "xPercent", scaleProp: "scaleX", enterPct:  100, restPct:  50, sign:  1 },
  right:  { axis: "xPercent", scaleProp: "scaleX", enterPct: -100, restPct: -50, sign: -1 }
};

let horizonTimeline = null;

export function playGlowHorizon(variantKey = "top") {
  const gsap = window.gsap;
  if (!gsap) return;

  const v = HORIZON_VARIANTS[variantKey] || HORIZON_VARIANTS.top;
  const wrapper = document.getElementById("glow-horizon-wrapper");
  if (!wrapper) return;

  const arcs = [
    { el: "#arc-white",  scale: 1.32, offset: null, delay: 1.2 },
    { el: "#arc-violet", scale: 1.20, offset: 40,   delay: 0.6 },
    { el: "#arc-indigo", scale: 1.24, offset: 40,   delay: 0.0 },
    { el: "#arc-core",   scale: 1.20, offset: 40,   delay: 0.0 }
  ];

  if (horizonTimeline) horizonTimeline.kill();
  gsap.killTweensOf([
    wrapper,
    "#arc-white", "#arc-violet", "#arc-indigo", "#arc-core",
    "#hero-badge", "#hero-title", "#hero-subtitle", "#hero-cta-row", "#hero-metrics"
  ]);

  gsap.set(wrapper, { xPercent: 0, yPercent: 0, scaleX: 1, scaleY: 1, opacity: 0, filter: "blur(16px)" });
  gsap.set(wrapper, { [v.axis]: v.enterPct, [v.scaleProp]: 1.5 });

  arcs.forEach((a) => {
    gsap.set(a.el, { xPercent: 0, yPercent: 0, scale: a.scale });
    if (a.offset !== null) {
      gsap.set(a.el, { [v.axis]: v.sign * a.offset });
    }
  });

  const easeExpo = "expo.out";
  horizonTimeline = gsap.timeline();

  horizonTimeline.to(wrapper, {
    [v.axis]: v.restPct,
    [v.scaleProp]: 1,
    opacity: 1,
    filter: "blur(0px)",
    duration: 2.0,
    ease: easeExpo
  }, 0);

  arcs.forEach((a) => {
    if (a.offset !== null) {
      horizonTimeline.to(a.el, { [v.axis]: 0, duration: 2.0, ease: easeExpo }, a.delay);
    }
  });

  horizonTimeline.fromTo(
    ["#hero-badge", "#hero-title", "#hero-subtitle", "#hero-cta-row", "#hero-metrics"],
    { y: 28, opacity: 0, filter: "blur(8px)" },
    { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.0, stagger: 0.12, ease: easeExpo },
    0.35
  );
}
