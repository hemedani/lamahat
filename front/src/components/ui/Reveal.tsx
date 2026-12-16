"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

type RevealTag = "div" | "section" | "article" | "li" | "span";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: RevealTag;
}

/**
 * Scroll-triggered reveal that stays fully visible without JavaScript and
 * collapses to a no-op under `prefers-reduced-motion`.
 */
export function Reveal({ children, className = "", delay = 0, as = "div" }: RevealProps) {
  const [node, setNode] = useState<HTMLElement | null>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!node) return;

    let frame = requestAnimationFrame(() => setReady(true));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce || typeof IntersectionObserver === "undefined") {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setReady(true);
        setVisible(true);
      });
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(node);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [node]);

  const style = { "--reveal-delay": `${delay}ms` } as CSSProperties;
  const Tag = as;

  return (
    <Tag
      ref={setNode}
      className={`reveal ${className}`.trim()}
      data-ready={ready ? "true" : "false"}
      data-visible={visible ? "true" : "false"}
      style={style}
    >
      {children}
    </Tag>
  );
}
