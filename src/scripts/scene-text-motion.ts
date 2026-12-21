/**
 * Enter and exit timelines for the homepage chapter text.
 *
 * Each chapter's copy enters as one GSAP timeline when it scrolls into view
 * (eyebrow, heading revealed from a mask, then body, chips and links in a
 * stagger) and reverses when it is scrolled back out from below. Leaving
 * upwards is scrubbed to the scroll position, so the copy lifts and fades
 * with the camera move instead of sliding off at full opacity. The last
 * chapter holds the install command and never exits.
 *
 * Text stays in the DOM in reading order; nothing is split, so headings wrap
 * the same way in every language. Reduced motion skips all of it.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const DETAILS = [
  ":scope > p:not(.scene-eyebrow)",
  ":scope > .scene-video-control",
  ":scope > .scene-agents > span",
  ":scope > .scene-facts > li",
  ":scope > .scene-actions > a",
  ":scope > .scene-link",
  ":scope > .scene-platforms",
  ":scope > .scene-scroll",
  ":scope > #install",
].join(", ");

/** Revealed from a mask a little larger than the box, so no glyph is clipped at rest. */
const SHOWN = "inset(-12% -6% -18% -6%)";
const HIDDEN = "inset(-12% -6% 100% -6%)";

function chapterTimeline(copy: HTMLElement) {
  const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
  const brand = copy.querySelector(":scope > .scene-brand");
  const eyebrow = copy.querySelector(":scope > .scene-eyebrow");
  const heading = copy.querySelector(":scope > h1, :scope > h2");
  const details = copy.querySelectorAll(DETAILS);
  if (brand) {
    tl.fromTo(
      brand,
      { autoAlpha: 0, scale: 0.8, y: 12 },
      { autoAlpha: 1, scale: 1, y: 0, duration: 0.6, ease: "back.out(1.6)" },
    );
  }
  if (eyebrow) {
    tl.fromTo(
      eyebrow,
      { autoAlpha: 0, x: -18, letterSpacing: "0.3em" },
      { autoAlpha: 1, x: 0, letterSpacing: "0.13em", duration: 0.6 },
      brand ? "-=0.3" : 0,
    );
  }
  if (heading) {
    tl.fromTo(
      heading,
      { clipPath: HIDDEN, y: 36, autoAlpha: 0 },
      { clipPath: SHOWN, y: 0, autoAlpha: 1, duration: 0.9, ease: "expo.out" },
      eyebrow || brand ? "-=0.35" : 0,
    );
    const accent = heading.querySelector("em");
    if (accent) {
      tl.fromTo(
        accent,
        { autoAlpha: 0, x: -14 },
        { autoAlpha: 1, x: 0, duration: 0.6 },
        "-=0.55",
      );
    }
  }
  if (details.length) {
    tl.fromTo(
      details,
      { autoAlpha: 0, y: 22 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.6,
        stagger: { each: 0.045, from: "start" },
      },
      "-=0.55",
    );
  }
  return tl;
}

function init() {
  const story = document.querySelector<HTMLElement>(".session-story");
  if (!story) return;
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const chapters = gsap.utils.toArray<HTMLElement>(
      story.querySelectorAll(".scene-chapter"),
    );
    chapters.forEach((chapter, index) => {
      const copy = chapter.querySelector<HTMLElement>(":scope > .scene-copy");
      if (!copy) return;
      const enter = chapterTimeline(copy);
      if (index === 0) {
        enter.delay(0.15).play();
      } else {
        ScrollTrigger.create({
          trigger: copy,
          start: "top 78%",
          onEnter: () => enter.play(),
          onLeaveBack: () => enter.reverse(),
        });
      }
      if (index === chapters.length - 1) return;
      // The wrapper exits; its children belong to the enter timeline, so the
      // two never fight over the same properties.
      gsap.fromTo(
        copy,
        { autoAlpha: 1, y: 0, filter: "blur(0px)" },
        {
          autoAlpha: 0,
          y: -70,
          filter: "blur(6px)",
          ease: "power1.in",
          immediateRender: false,
          scrollTrigger: {
            trigger: copy,
            start: "center 38%",
            end: "bottom 6%",
            scrub: 0.5,
          },
        },
      );
    });
    // Chapter heights settle once fonts and the 3D world have laid out.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  });
}

init();
