
import { useRef } from "react"
import "./IntroSection.css"
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
gsap.registerPlugin(useGSAP);
gsap.registerPlugin(SplitText);
export default function IntroSection() {
        const containerRef = useRef<HTMLElement | null>(null);
    const split = SplitText.create(".hero-text", { type: "words" });
    useGSAP(
        () => {
            const tl = gsap.timeline();

            tl.from(".hero-title", {
                clipPath: "inset(0% 50% 0% 50%)",
                duration: 1,
                ease: "power3.inOut",
            });

            tl.from(
                ".hero-highlight",
                {
                    rotationY: 90,
                    rotationX: 45,
                    opacity: 0,
                    scale: 0.5,
                    transformPerspective: 800,
                    ease: "power3.out",
                },
                0.4
            );

            SplitText.create(".hero-text", {
                type: "words",
                autoSplit: true,
                onSplit(self) {
                    return gsap.from(self.words, {
                        opacity: 0,
                        y: 15,
                        stagger: 0.02,
                        ease: "power2.out",
                        delay: 0.6,
                    });
                },
            });
            tl.from(".hero-buttons .btn", {
                opacity:0,
                scale:.6,
                ease:"elastic.out",
                stagger:0.07,
                clearProps: "opacity"
            })
            tl.from(".hero-note", {
                opacity:0,
                ease:"back.out"
            })
        },
        { scope: containerRef }
    );
    return  <main className="hero" ref={containerRef}>
            <div className="container">
                <h1 className="hero-title">
                    Your neighborhood, <span className="hero-highlight">delivered</span>
                </h1>
                <h4 className="hero-text">
                    Shop from local stores, track your order in real time, and support the businesses around you, all in one place.
                </h4>
                <div className="hero-buttons">
                    <button className="btn btn-primary">Start Shopping</button>
                    <button className="btn btn-secondary">Open Your Shop</button>
                </div>
                <small className="hero-note">Free to join. No credit card needed.</small>
            </div>
        </main>
}