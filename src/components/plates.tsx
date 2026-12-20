"use client";

/**
 * Project plates.
 *
 * These are drawn, not photographed. A portfolio that shows fabricated
 * screenshots of its own projects is worse than one that shows nothing, so each
 * plate is a schematic of the system as described in `content/work.ts`: the
 * boxes are components that exist and the arrows are the paths data actually
 * takes. The single red element on each plate marks the thing that made the
 * project worth building.
 *
 * All three share one drawing language: hairline rules, mono labels, 1120 wide.
 * When a plate scrolls into view, its connectors draw themselves once. The
 * self-drawing-path pattern comes from Scrolltide; it is implemented with the
 * Web Animations API so it adds no dependency.
 */

import { useEffect, useRef } from "react";

import type { PlateName } from "@/content/work";
import { CodewalkArchitecture } from "./codewalk-architecture";
import { LocalLlmStudioArchitecture } from "./local-llm-studio-architecture";
import { VoiceFlowArchitecture } from "./voiceflow-architecture";

/**
 * A plate is drawn at a fixed readable width and panned horizontally inside its
 * own frame. Scaling a schematic down to phone width makes every label
 * illegible, and letting it size to the viewport pushes the page sideways.
 *
 * The sheet renders a wide plate outside its own padded block, so the pan
 * surface reaches both edges of the sheet. Inside that padding a wide drawing
 * can only pan within the padded column, which clips the first characters of
 * every left-hand label.
 */
const FRAME = "w-full overflow-x-auto";

function Frame({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`${FRAME} ${className ?? ""}`}>
      <div className="w-[600px] sm:w-[720px]">{children}</div>
    </div>
  );
}

/**
 * A dense, wide drawing needs a much larger frame than a simple one. At a
 * portrait aspect the diagram fits the sheet's width and is read by scrolling
 * the page; at 1780 x 1265 it is small enough that squeezing it into the sheet
 * would make every label unreadable. The frame is what decides that, so it is a
 * property of the plate.
 */
function WideFrame({ children }: { children: React.ReactNode }) {
  // The width lives on the drawing's own padded wrapper, so this is only the
  // scroll surface.
  return <div className="w-full overflow-x-auto">{children}</div>;
}

export const plates: Record<
  PlateName,
  React.ComponentType<{ className?: string; compact?: boolean }>
> = {
  // All three plates are platform architecture diagrams drawn for their own repo.
  // The earlier hand-drawn schematics are in the git history.
  codewalk: CodewalkArchitecture,
  "local-llm-studio": LocalLlmStudioArchitecture,
  "voice-flow": VoiceFlowArchitecture,
};

const WIDE: PlateName[] = ["codewalk", "local-llm-studio", "voice-flow"];

/**
 * Whether this plate is worth showing as a hover thumbnail. A dense drawing
 * scaled into a 19rem box is a grey smudge: it says "there is a diagram" and
 * nothing else. Plates that need the wide frame are read in the sheet instead.
 */
export function hasThumbnail(name: PlateName): boolean {
  return !WIDE.includes(name);
}

export function Plate({
  name,
  className,
  variant = "full",
}: {
  name: PlateName;
  className?: string;
  /** `compact` drops the pannable frame and scales the whole plate to fit. */
  variant?: "full" | "compact";
}) {
  const Render = plates[name];
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (variant !== "full") return;

    const node = root.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const paths = Array.from(node.querySelectorAll<SVGPathElement>(".ln, .lnr"));
    if (paths.length === 0) return;

    let observer: IntersectionObserver | undefined;
    const animations: Animation[] = [];

    const draw = () => {
      paths.forEach((path, index) => {
        const length = path.getTotalLength();
        if (!length) return;
        path.style.strokeDasharray = `${length}`;
        animations.push(
          path.animate(
            [{ strokeDashoffset: `${length}` }, { strokeDashoffset: "0" }],
            {
              duration: 620,
              delay: Math.min(index * 12, 420),
              easing: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
              fill: "both",
            },
          ),
        );
      });
    };

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer?.disconnect();
            draw();
          }
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
      );
      observer.observe(node);
    } else {
      draw();
    }

    return () => {
      observer?.disconnect();
      animations.forEach((animation) => animation.cancel());
      paths.forEach((path) => {
        path.style.strokeDasharray = "";
      });
    };
  }, [name, variant]);

  if (variant === "compact") {
    // A preview is a signpost, not a reading surface: scale the drawing to the
    // box rather than holding a readable width and spilling past the page.
    return (
      <div className={`overflow-hidden ${className ?? ""}`}>
        <Render compact />
      </div>
    );
  }

  const content = (
    <div ref={root}>
      <Render />
    </div>
  );

  return WIDE.includes(name) ? (
    <WideFrame>{content}</WideFrame>
  ) : (
    <Frame className={className}>{content}</Frame>
  );
}
