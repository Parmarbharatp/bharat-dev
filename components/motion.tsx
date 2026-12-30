"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { usePathname } from "next/navigation";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector);

/** Turns an element towards the pointer. Returns the function that stops it. */
function followPointer(area: HTMLElement, target: Element, strength: number) {
  const turnY = gsap.quickTo(target, "rotationY", { duration: 0.9, ease: "power3" });
  const turnX = gsap.quickTo(target, "rotationX", { duration: 0.9, ease: "power3" });
  const move = (e: PointerEvent) => {
    const box = area.getBoundingClientRect();
    turnY(((e.clientX - box.left) / box.width - 0.5) * strength);
    turnX(((e.clientY - box.top) / box.height - 0.5) * -strength);
  };
  const leave = () => { turnY(0); turnX(0); };
  area.addEventListener("pointermove", move);
  area.addEventListener("pointerleave", leave);
  return () => {
    area.removeEventListener("pointermove", move);
    area.removeEventListener("pointerleave", leave);
  };
}

/**
 * Every animation of the site. The page is complete without it: styles hold the final state,
 * and nothing runs for people who ask their device for less motion.
 */
export function Motion() {
  const path = usePathname();

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add({ motion: "(prefers-reduced-motion: no-preference)", mouse: "(hover: hover) and (pointer: fine)" }, (context) => {
        const { motion, mouse } = context.conditions as { motion: boolean; mouse: boolean };
        if (!motion) return;
        const stops: (() => void)[] = [];

        // First screen: words swing up, then the scene flies together.
        all("[data-intro]").forEach((el) => gsap.set(el, { autoAlpha: 1 }));
        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
        all("[data-title]").forEach((el) => {
          const { words } = SplitText.create(el, { type: "words" });
          intro.from(words, { yPercent: 90, rotationX: -75, autoAlpha: 0, transformPerspective: 700, transformOrigin: "50% 100%", duration: 0.95, stagger: 0.055 }, 0.05);
        });
        const after = all("[data-after]");
        if (after.length) intro.from(after, { y: 28, autoAlpha: 0, duration: 0.8, stagger: 0.09 }, 0.45);

        const tiles = all(".tile");
        if (tiles.length) {
          intro.from(tiles, { rotationX: -85, y: 60, autoAlpha: 0, transformPerspective: 900, transformOrigin: "50% 100%", duration: 1, stagger: 0.1, ease: "back.out(1.3)" }, 0.95);
          intro.from(".tile-logos span", { scale: 0.4, autoAlpha: 0, duration: 0.5, stagger: 0.06, ease: "back.out(2)" }, 1.45);
          // Each tile leans towards the pointer and catches the light where it is.
          if (mouse) tiles.forEach((tile) => {
            const light = (e: PointerEvent) => { const b = tile.getBoundingClientRect(); tile.style.setProperty("--x", `${e.clientX - b.left}px`); tile.style.setProperty("--y", `${e.clientY - b.top}px`); };
            tile.addEventListener("pointermove", light);
            stops.push(followPointer(tile, tile, 14), () => tile.removeEventListener("pointermove", light));
          });
        }
        all(".floor i").forEach((ring, i) => gsap.to(ring, { rotation: i % 2 ? -360 : 360, duration: 26 + i * 9, repeat: -1, ease: "none" }));

        const scene = document.querySelector<HTMLElement>(".scene");
        if (scene) {
          intro.from(".scene .rig", { rotationY: -78, z: -700, autoAlpha: 0, duration: 1.7, ease: "expo.out" }, 0.1);
          const around = all(".scene .enter");
          if (around.length) intro.from(around, { z: 620, y: 90, rotationY: 50, autoAlpha: 0, duration: 1.3, stagger: 0.12, ease: "expo.out" }, 0.65);
          all(".scene .float").forEach((el, i) => gsap.to(el, { y: i % 2 ? 13 : -13, rotationZ: i % 2 ? 0.9 : -0.9, duration: 3.2 + i * 0.45, repeat: -1, yoyo: true, ease: "sine.inOut" }));
          gsap.to(".scene .scrub", { rotationY: 24, rotationX: 10, y: -30, z: -140, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.6 } });
          if (mouse) stops.push(followPointer(document.querySelector<HTMLElement>(".hero")!, scene.querySelector(".pointer")!, 17));
        }

        // Project stages: the screens lie flat, then stand up while the visitor scrolls.
        all(".stage").forEach((stage) => {
          const drawing = stage.querySelector(".draw");
          gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: stage, start: "top 96%", end: "top 18%", scrub: 0.7 } })
            .from(stage.querySelector(".rise"), drawing ? { rotationX: 48, rotationY: -40, rotationZ: 10, scale: 0.72 } : { rotationX: 60, rotationZ: -26, scale: 0.6, yPercent: 16 }, 0)
            .from(stage.querySelectorAll(".lift"), { z: (i: number) => 150 + i * 130 }, 0);
          if (mouse) stops.push(followPointer(stage, stage.querySelector(".tilt")!, 9));
        });

        // The websites scroll inside their devices: by themselves on the first screen, with the visitor below it.
        all("[data-page]").forEach((page, i) => {
          const travel = () => Math.min(0, page.parentElement!.offsetHeight - page.offsetHeight);
          const stage = page.closest(".stage");
          if (stage) gsap.fromTo(page, { y: 0 }, { y: travel, ease: "none", scrollTrigger: { trigger: stage, start: "top 13%", end: "bottom 5%", scrub: 0.8, invalidateOnRefresh: true } });
          else gsap.to(page, { y: travel, duration: 16 + i * 3, delay: 3.4 + i, repeat: -1, yoyo: true, repeatDelay: 1.6, ease: "sine.inOut" });
        });

        // The two drawings play their story while they are on screen.
        const play = (el: Element) => gsap.timeline({ repeat: -1, repeatDelay: 3.2, scrollTrigger: { trigger: el, start: "top 62%", end: "bottom 10%", toggleActions: "play pause resume pause" } });
        all(".login").forEach((el) => play(el)
          .from(el.querySelectorAll(".otp b"), { rotationX: -95, autoAlpha: 0, transformPerspective: 300, transformOrigin: "50% 0%", duration: 0.45, stagger: 0.22, ease: "back.out(1.8)" })
          .fromTo(el.querySelectorAll("path"), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8, ease: "power2.inOut" }, "+=0.15")
          .from(el.querySelectorAll("li"), { opacity: 0.35, duration: 0.4, stagger: 0.12 }, "-=0.2")
          .from(el.querySelectorAll("li i, li small"), { scale: 0, transformOrigin: "0% 50%", duration: 0.5, stagger: 0.06, ease: "back.out(2.2)" }, "<"));
        all(".receipt").forEach((el) => play(el)
          .fromTo(el.querySelector(".scan"), { top: "0%", autoAlpha: 1 }, { top: "96%", duration: 1.7, ease: "sine.inOut" })
          .to(el.querySelector(".scan"), { autoAlpha: 0, duration: 0.2 })
          .from(el.querySelectorAll("dd"), { x: -26, autoAlpha: 0, duration: 0.55, stagger: 0.22, ease: "power3.out" }, 0.7));

        // Dark sections open up from a card to the full width.
        all(".layers-band, .site-footer").forEach((el) => gsap.fromTo(el, { clipPath: "inset(0% 5% 0% 5% round 48px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: el, start: "top 98%", end: "top 45%", scrub: true } }));

        gsap.fromTo(".progress", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

        if (mouse) all(".button").forEach((button) => {
          const x = gsap.quickTo(button, "x", { duration: 0.5, ease: "power3" });
          const y = gsap.quickTo(button, "y", { duration: 0.5, ease: "power3" });
          const move = (e: PointerEvent) => { const b = button.getBoundingClientRect(); x((e.clientX - b.left - b.width / 2) * 0.22); y((e.clientY - b.top - b.height / 2) * 0.3); };
          const leave = () => { x(0); y(0); };
          button.addEventListener("pointermove", move);
          button.addEventListener("pointerleave", leave);
          stops.push(() => { button.removeEventListener("pointermove", move); button.removeEventListener("pointerleave", leave); });
        });

        const layers = document.querySelector<HTMLElement>(".layers-view");
        if (layers && mouse) stops.push(followPointer(layers, layers.querySelector(".iso-tilt")!, 14));

        // Roles: each card slides over the last one, which tips back.
        const cards = all(".deck > li");
        cards.slice(0, -1).forEach((li, i) => {
          gsap.to(li.firstElementChild, {
            scale: 1 - (cards.length - 1 - i) * 0.035, rotationX: -5, transformPerspective: 1100, transformOrigin: "50% 0%", ease: "none",
            scrollTrigger: { trigger: cards[i + 1], start: "top 88%", end: "top 22%", scrub: true },
          });
        });

        all("[data-split]").forEach((el) => {
          const { words } = SplitText.create(el, { type: "words" });
          gsap.from(words, { yPercent: 80, rotationX: -70, autoAlpha: 0, transformPerspective: 700, transformOrigin: "50% 100%", duration: 0.9, ease: "power3.out", stagger: 0.06, scrollTrigger: { trigger: el, start: "top 88%", once: true } });
        });
        all("[data-letters]").forEach((el) => {
          const { chars } = SplitText.create(el, { type: "words,chars" });
          gsap.from(chars, { yPercent: 60, rotationX: -95, autoAlpha: 0, transformPerspective: 500, transformOrigin: "50% 100%", duration: 0.7, ease: "back.out(1.5)", stagger: 0.022, scrollTrigger: { trigger: el, start: "top 94%", once: true } });
        });
        // Long statements darken word by word at reading speed.
        all("[data-read]").forEach((el) => {
          const { words } = SplitText.create(el, { type: "words" });
          gsap.from(words, { color: "#a3abba", stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 48%", scrub: true } });
        });
        all("[data-keys]").forEach((el) => gsap.from(el.querySelectorAll("dd"), {
          y: 46, rotationX: -88, autoAlpha: 0, transformPerspective: 500, duration: 0.7, ease: "back.out(1.7)", stagger: 0.018, clearProps: "all",
          scrollTrigger: { trigger: el, start: "top 82%", once: true },
        }));
        all("[data-rows]").forEach((el) => gsap.from(el.children, {
          y: 44, autoAlpha: 0, duration: 0.8, ease: "power3.out", stagger: 0.09, clearProps: "all",
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        }));

        return () => stops.forEach((stop) => stop());
      });
    },
    { dependencies: [path], revertOnUpdate: true },
  );

  return null;
}
