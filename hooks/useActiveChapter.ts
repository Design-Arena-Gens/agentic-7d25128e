"use client";

import { useEffect, useState } from "react";

export const useActiveChapter = (sectionIds: string[]) => {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? "");

  useEffect(() => {
    if (sectionIds.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
          return;
        }

        for (const entry of entries) {
          if (entry.boundingClientRect.top < 0) {
            setActiveId(entry.target.id);
            return;
          }
        }
      },
      {
        rootMargin: "-40% 0px -55% 0px",
        threshold: [0, 0.5, 1]
      }
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
};
