"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollWatcher() {
    const pathname = usePathname();

    useEffect(() => {
        const elements = document.querySelectorAll("[data-hide-scroll]");
        if (!elements.length) return;

        const handleScrollAndResize = () => {
            elements.forEach((el) => {
                const scrollLimit = Number(el.dataset.hideScroll) || 200;
                const maxScreen = Number(el.dataset.hideScreen) || null;

                const isScrolled = window.scrollY > scrollLimit;
                const matchesScreen = maxScreen ? window.innerWidth <= maxScreen : true;

                // Setting "" removes the inline style so Tailwind's `flex` or `grid` takes back over cleanly
                el.style.display = isScrolled && matchesScreen ? "none" : "";
            });
        };

        handleScrollAndResize();
        window.addEventListener("scroll", handleScrollAndResize, { passive: true });
        window.addEventListener("resize", handleScrollAndResize);

        return () => {
            window.removeEventListener("scroll", handleScrollAndResize);
            window.removeEventListener("resize", handleScrollAndResize);
        };
    }, [pathname]);

    return null;
}
