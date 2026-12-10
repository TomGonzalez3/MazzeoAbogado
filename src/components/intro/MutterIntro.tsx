"use client";

import { useEffect, useRef, useState } from "react";

import styles from "./MutterIntro.module.css";

const NAME = "Ezequiel\nMazzeo";
const TICK_MS = 40;
const MAX_NOISE = 13;
const TOTAL_TICKS = NAME.length + MAX_NOISE;
const ANIMATION_MS = TOTAL_TICKS * TICK_MS;
const HOLD_MS = 760;
const FADE_MS = 650;

function getScrambledName(step: number) {
  const resolved = Math.min(NAME.length, step);
  const noiseCount = Math.min(MAX_NOISE, NAME.length - resolved);

  return Array.from(NAME, (character, index) => {
    const isLetter = /^[a-z]$/i.test(character);
    const isUnresolved =
      index >= resolved && index < resolved + noiseCount && isLetter;

    if (!isUnresolved) return character;

    const noiseIndex = (step * 17 + (index - resolved) * 7 + 3) % 26;
    return String.fromCharCode(97 + noiseIndex);
  }).join("");
}

function NameLines({ value }: { value: string }) {
  const [firstLine, secondLine] = value.split("\n");

  return (
    <>
      <span className={styles.firstLine}>{firstLine}</span>
      <span className={styles.secondLine}>{secondLine}</span>
    </>
  );
}

export function MutterIntro({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(0);
  const [isLeaving, setIsLeaving] = useState(false);
  const elapsedRef = useRef(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const section = document.querySelector<HTMLElement>(
      "[data-mutter-intro]",
    );

    let elapsed = reduceMotion.matches ? ANIMATION_MS : 0;
    let lastFrame = 0;
    let frameId = 0;
    let inViewport = true;
    let pageVisible = document.visibilityState === "visible";
    let displayedStep = -1;
    let leavingStarted = false;
    const fadeDuration = reduceMotion.matches ? 0 : FADE_MS;

    const syncStep = () => {
      const nextStep = Math.min(TOTAL_TICKS, Math.floor(elapsed / TICK_MS));
      if (nextStep !== displayedStep) {
        displayedStep = nextStep;
        setStep(nextStep);
      }
    };

    elapsedRef.current = elapsed;
    syncStep();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const observer =
      section && "IntersectionObserver" in window
        ? new IntersectionObserver((entries) => {
            const entry = entries[0];
            if (entry) inViewport = entry.isIntersecting;
          })
        : null;

    if (section) observer?.observe(section);

    const onVisibilityChange = () => {
      pageVisible = document.visibilityState === "visible";
      lastFrame = 0;
    };

    const onMotionPreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        elapsed = ANIMATION_MS;
        elapsedRef.current = elapsed;
        syncStep();
      }
      lastFrame = 0;
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    reduceMotion.addEventListener("change", onMotionPreferenceChange);

    const tick = (now: number) => {
      if (pageVisible && inViewport) {
        if (lastFrame > 0) elapsed += now - lastFrame;
        elapsed = Math.max(elapsed, elapsedRef.current);
        elapsedRef.current = elapsed;
        syncStep();

        if (elapsed >= ANIMATION_MS + HOLD_MS && !leavingStarted) {
          leavingStarted = true;
          setIsLeaving(true);
        }

        if (elapsed >= ANIMATION_MS + HOLD_MS + fadeDuration) {
          onComplete();
          return;
        }
      }

      lastFrame = pageVisible && inViewport ? now : 0;
      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frameId);
      observer?.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reduceMotion.removeEventListener("change", onMotionPreferenceChange);
      document.body.style.overflow = previousOverflow;
    };
  }, [onComplete]);

  const scrambledName = getScrambledName(step);
  const skipToSite = () => {
    elapsedRef.current = ANIMATION_MS + HOLD_MS;
    setStep(TOTAL_TICKS);
    setIsLeaving(true);
  };

  return (
    <div
      aria-label="Presentación del Dr. Ezequiel Mazzeo"
      aria-modal="true"
      className={`${styles.page} ${isLeaving ? styles.leaving : ""}`}
      data-mutter-intro
      role="dialog"
    >
      <section
        className={styles.stage}
      >
        <button
          aria-label="Continuar al sitio del Dr. Ezequiel Mazzeo"
          className={styles.nameLink}
          onClick={skipToSite}
          type="button"
        >
          <span aria-hidden="true" className={styles.animatedName}>
            <NameLines value={scrambledName} />
          </span>
          <span aria-hidden="true" className={styles.reducedMotionName}>
            <NameLines value={NAME} />
          </span>
        </button>
      </section>
    </div>
  );
}
