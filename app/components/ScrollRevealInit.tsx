"use client";

import { useEffect } from "react";

/**
 * Mounts the scroll-reveal IntersectionObserver on the client.
 * This renders nothing visible — it purely handles the JS side-effect
 * so page.tsx can stay a Server Component.
 */
export default function ScrollRevealInit() {
    useEffect(() => {
        const targets = document.querySelectorAll(
            ".reveal, .reveal-left, .reveal-right"
        );
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                    }
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
        );
        targets.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return null; // renders nothing
}
