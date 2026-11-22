import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

// Measure real layout so the trail stays connected when copy wraps or fonts load.
export function AboutTimeline({ children }: { children: ReactNode }) {
  const container = useRef<HTMLDivElement>(null);
  const [path, setPath] = useState("");

  useLayoutEffect(() => {
    const root = container.current;
    if (!root) return;
    const measure = () => {
      const bounds = root.getBoundingClientRect();
      const phoneLayout = window.matchMedia("(max-width: 640px)").matches;
      // Use actual media/copy edges, including narrower photos, as a safe corridor.
      let corridorLeft = 0;
      let corridorRight = bounds.width;
      if (!phoneLayout) {
        root.querySelectorAll<HTMLElement>(".about-story").forEach((story) => {
          const items = Array.from(story.children).map((child) => child.getBoundingClientRect()).sort((a, b) => a.left - b.left);
          corridorLeft = Math.max(corridorLeft, items[0].right - bounds.left + 18);
          corridorRight = Math.min(corridorRight, items[1].left - bounds.left - 18);
        });
      }
      const points = Array.from(root.querySelectorAll<HTMLElement>("[data-waypoint]")).map((node) => {
        const story = node.closest<HTMLElement>(".about-story-step");
        const copy = story?.querySelector<HTMLElement>(".about-story-copy");
        if (story && copy) {
          // Offset geometry excludes the Reveal transform, keeping the trail steady.
          let top = copy.offsetHeight / 2;
          let element: HTMLElement | null = copy;
          while (element && element !== story) {
            top += element.offsetTop;
            element = element.offsetParent as HTMLElement | null;
          }
          node.style.top = `${top}px`;
          if (!phoneLayout) {
            const copyBounds = copy.getBoundingClientRect();
            const storyBounds = story.getBoundingClientRect();
            const reversed = story.classList.contains("about-step-reversed");
            const target = reversed ? copyBounds.right + 34 : copyBounds.left - 34;
            node.style.left = `${target - storyBounds.left}px`;
          } else {
            node.style.removeProperty("left");
          }
        }
        const rect = node.getBoundingClientRect();
        return { x: rect.left - bounds.left + rect.width / 2, y: rect.top - bounds.top + rect.height / 2 };
      });
      const dashes: string[] = [];
      points.slice(1).forEach((point, segmentIndex) => {
        const previous = points[segmentIndex];
        const distance = point.y - previous.y;
        // Broad alternating arcs; keep the phone rail inside its narrow gutter.
        const phone = window.matchMedia("(max-width: 640px)").matches;
        const tablet = window.matchMedia("(max-width: 900px)").matches;
        const bend = phone ? 14 : bounds.width * (tablet ? .07 : .12);
        // Shared handles on either side of a waypoint give matching tangents.
        const before = segmentIndex > 0 ? previous.y - points[segmentIndex - 1].y : distance;
        const after = points[segmentIndex + 2] ? points[segmentIndex + 2].y - point.y : distance;
        const outgoing = Math.min(before, distance) / 3;
        const incoming = Math.min(distance, after) / 3;
        const direction = segmentIndex % 2 === 0 ? 1 : -1;
        const curve = document.createElementNS("http://www.w3.org/2000/svg", "path");
        const keepInGap = (x: number) => phoneLayout ? x : Math.max(corridorLeft, Math.min(corridorRight, x));
        curve.setAttribute("d", `M ${previous.x} ${previous.y} C ${keepInGap(previous.x + bend * direction)} ${previous.y + outgoing}, ${keepInGap(point.x + bend * direction)} ${point.y - incoming}, ${point.x} ${point.y}`);
        const length = curve.getTotalLength();
        // Continue the dashed trail underneath each ring.
        const clearance = 0;
        let cursor = clearance;
        let seed = segmentIndex + 1;
        while (cursor < length - clearance) {
          // Seeded variation stays stable during resize and React re-renders.
          seed = (seed * 1664525 + 1013904223) >>> 0;
          // Round caps add 3px: visible lengths range from 9px to 13.5px.
          const dashLength = 6 + (seed / 4294967296) * 4.5;
          if (cursor + dashLength > length - clearance) break;
          const samples = Math.ceil(dashLength);
          const dash = Array.from({ length: samples + 1 }, (_, index) => {
            const position = curve.getPointAtLength(cursor + dashLength * index / samples);
            return `${index === 0 ? "M" : "L"} ${position.x} ${position.y}`;
          }).join(" ");
          dashes.push(dash);
          cursor += dashLength + 11;
        }
      });
      setPath(dashes.join(" "));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    root.querySelectorAll<HTMLElement>("[data-waypoint]").forEach((node) => {
      if (node.parentElement) observer.observe(node.parentElement);
    });
    measure();
    return () => observer.disconnect();
  }, []);

  return (
    <div className="about-journey" ref={container}>
      <svg className="about-trail" aria-hidden="true"><path d={path} /></svg>
      {children}
    </div>
  );
}
