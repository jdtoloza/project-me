import { useEffect } from "react";

export default function useScrollReveal() {

    useEffect(() => {

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (
            reducedMotion ||
            !("IntersectionObserver" in window)
        ) {
            return;
        }

        const elements = document.querySelectorAll<HTMLElement>(
            "[data-scroll-reveal]"
        );

        const observer = new IntersectionObserver(

            (entries) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.remove(
                            "scroll-reveal-pending"
                        );

                        entry.target.classList.add(
                            "scroll-reveal-visible"
                        );

                        // Animate only once.

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0,
                rootMargin: "0px 0px -40px 0px"
            }

        );

        elements.forEach((element) => {

            const bounds = element.getBoundingClientRect();

            // Leave content already visible on page load unchanged.

            if (bounds.top < window.innerHeight - 40) {
                return;
            }

            element.classList.add("scroll-reveal-pending");

            observer.observe(element);

        });

        return () => {

            observer.disconnect();

            elements.forEach((element) => {

                element.classList.remove(
                    "scroll-reveal-pending",
                    "scroll-reveal-visible"
                );

            });

        };

    }, []);

}