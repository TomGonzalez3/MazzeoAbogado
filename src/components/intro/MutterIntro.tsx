"use client";

import { useEffect, useRef, useState } from "react";

import styles from "./MutterIntro.module.css";

const NAME = "Ezequiel\nMazzeo";
const STAR_PATH =
  "M10 0.25 L12.35 6.52 L19.04 6.81 L13.79 10.98 L15.58 17.44 L10 13.74 L4.42 17.44 L6.21 10.98 L0.96 6.81 L7.65 6.52 Z";
const TICK_MS = 40;
const MAX_NOISE = 13;
const TOTAL_TICKS = NAME.length + MAX_NOISE;
const ANIMATION_MS = TOTAL_TICKS * TICK_MS;
const HOLD_MS = 520;
const EXIT_MS = 840;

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

function GoldStar() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 20 19.25">
      <path d={STAR_PATH} fill="currentColor" />
    </svg>
  );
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

export function MutterIntro({
  onLeaveStart,
  onComplete,
}: {
  onLeaveStart?: () => void;
  onComplete: () => void;
}) {
  const [step, setStep] = useState(0);
  const [isLeaving, setIsLeaving] = useState(false);
  const elapsedRef = useRef(0);
  const leavingStartedRef = useRef(false);
  const completedRef = useRef(false);
  const bodyOverflowRef = useRef("");
  const onLeaveStartRef = useRef(onLeaveStart);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onLeaveStartRef.current = onLeaveStart;
    onCompleteRef.current = onComplete;
  }, [onLeaveStart, onComplete]);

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
    const exitDuration = reduceMotion.matches ? 0 : EXIT_MS;

    const syncStep = () => {
      const nextStep = Math.min(TOTAL_TICKS, Math.floor(elapsed / TICK_MS));
      if (nextStep !== displayedStep) {
        displayedStep = nextStep;
        setStep(nextStep);
      }
    };

    const startLeave = () => {
      if (leavingStartedRef.current) return;
      leavingStartedRef.current = true;
      setIsLeaving(true);
      document.body.style.overflow = bodyOverflowRef.current;
      onLeaveStartRef.current?.();
    };

    const finish = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      document.body.style.overflow = bodyOverflowRef.current;
      onCompleteRef.current();
    };

    elapsedRef.current = elapsed;
    syncStep();
    window.scrollTo(0, 0);
    bodyOverflowRef.current = document.body.style.overflow;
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
      const active = pageVisible && (inViewport || leavingStartedRef.current);
      if (active) {
        if (lastFrame > 0) elapsed += now - lastFrame;
        elapsed = Math.max(elapsed, elapsedRef.current);
        elapsedRef.current = elapsed;
        syncStep();

        if (elapsed >= ANIMATION_MS + HOLD_MS) {
          startLeave();
        }

        if (elapsed >= ANIMATION_MS + HOLD_MS + exitDuration) {
          finish();
          return;
        }
      }

      lastFrame = active ? now : 0;
      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frameId);
      observer?.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reduceMotion.removeEventListener("change", onMotionPreferenceChange);
      document.body.style.overflow = bodyOverflowRef.current;
    };
  }, []);

  const scrambledName = getScrambledName(step);
  const skipToSite = () => {
    elapsedRef.current = Math.max(
      elapsedRef.current,
      ANIMATION_MS + HOLD_MS,
    );
    setStep(TOTAL_TICKS);
    if (!leavingStartedRef.current) {
      leavingStartedRef.current = true;
      setIsLeaving(true);
      document.body.style.overflow = bodyOverflowRef.current;
      onLeaveStartRef.current?.();
    }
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

      <span aria-hidden="true" className={styles.signature} data-mutter-stars>
        <GoldStar />
        <GoldStar />
        <GoldStar />
      </span>
    </div>
  );
}
