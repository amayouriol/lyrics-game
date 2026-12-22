"use client";

import { useEffect } from "react";

/**
 * On a phone the keyboard covers the bottom of the page without making it
 * shorter. This tells the styles how much is really visible (--vv-top,
 * --vv-height) and whether the keyboard is open (data-keyboard), so the video,
 * the line and the word box all stay on screen.
 */
export function useVisibleArea() {
  useEffect(() => {
    const view = window.visualViewport;
    if (!view) return;
    const root = document.documentElement;
    const update = () => {
      root.style.setProperty("--vv-top", `${view.offsetTop}px`);
      root.style.setProperty("--vv-height", `${view.height}px`);
      // Typing, with much less than the screen's height left: that's a keyboard.
      const typing = document.activeElement?.tagName === "INPUT";
      root.toggleAttribute("data-keyboard", typing && view.height < window.screen.height * 0.65);
    };
    update();
    view.addEventListener("resize", update);
    view.addEventListener("scroll", update);
    return () => {
      view.removeEventListener("resize", update);
      view.removeEventListener("scroll", update);
      root.style.removeProperty("--vv-top");
      root.style.removeProperty("--vv-height");
      root.removeAttribute("data-keyboard");
    };
  }, []);
}
