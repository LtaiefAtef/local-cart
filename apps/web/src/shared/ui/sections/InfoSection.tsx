
import { useRef } from "react";
import "./InfoSection.css";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function InfoSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(() => {
    const slides = gsap.utils.toArray<HTMLElement>(
      ".scroll-slide",
      sectionRef.current!
    );

    const steps = gsap.utils.toArray<HTMLElement>(
      ".step",
      sectionRef.current!
    );

    const container = sectionRef.current!.querySelector(
      ".info-section-scroll-container"
    );

    const counter = sectionRef.current!.querySelector(
      ".info-section-counter"
    );

    if (!container || !counter || slides.length !== 4 || steps.length !== 4) {
      console.warn("InfoSection elements are missing");
      return;
    }

    // INITIAL STATE
    gsap.set([container, counter], {
      autoAlpha: 0,
      y: 80,
    });

    // COUNTER UPDATE
    const updateCounter = (activeIndex: number) => {
      steps.forEach((step, index) => {
        step.classList.toggle("is-active-slide", index === activeIndex);
      });
    };

    updateCounter(0);

    // ENTRANCE ANIMATION
    const intro = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
        toggleActions: "play play play reverse",
      },
    });

    intro.to([container, counter], {
      autoAlpha: 1,
      y: 0,
      duration: 1,
      stagger: 0.2,
      ease: "power2.out",
    });

    // MAIN SCROLL TIMELINE
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        pin: true,
        start: "top top",
        end: "+=5000",
        scrub: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        snap: {
          snapTo: "labels",
          duration: { min: 0.2, max: 1 },
          delay: 0.2,
          ease: "power1.inOut",
        },
      },
    });

    // FIRST SLIDE
    tl.addLabel("slide1")
      .to({}, { duration: 2 })
      .to(slides[0], {
        autoAlpha: 0,
        y: 400,
        rotation: 10,
        transformOrigin: "center center",
        ease: "power1.inOut",
        duration: 10,
        onStart: () => updateCounter(1),
        onReverseComplete: () => updateCounter(0),
      });

    // SECOND SLIDE
    tl.addLabel("slide2")
      .to({}, { duration: 2 })
      .to(slides[1], {
        autoAlpha: 0,
        rotation: 10,
        transformOrigin: "center center",
        ease: "power1.inOut",
        y: 400,
        duration: 10,
        onStart: () => updateCounter(2),
        onReverseComplete: () => updateCounter(1),
      });

    // THIRD SLIDE
    tl.addLabel("slide3")
      .to({}, { duration: 2 })
      .to(slides[2], {
        autoAlpha: 0,
        rotation: 10,
        transformOrigin: "center center",
        ease: "power1.inOut",
        y: 400,
        duration: 10, 
        onStart: () => updateCounter(3),
        onReverseComplete: () => updateCounter(2),
      });

    // FOURTH SLIDE
    tl.addLabel("slide4")
      .to({}, { duration: 2 })
      .to(slides[3], {
        onStart: () => updateCounter(3),
        onReverseComplete: () => updateCounter(3),
      });

  }, {
    scope: sectionRef,
  });

  return (
    <section className="info-section" ref={sectionRef}>
      <div className="info-section-counter">
        <div className="step">1</div>
        <div className="step">2</div>
        <div className="step">3</div>
        <div className="step">4</div>
      </div>

      <div className="info-section-scroll-container">
        <div className="scroll-slide">
          <h1>Browse local shops.</h1>
          <p>
            Discover stores near you and search products across all categories.
          </p>
        </div>

        <div className="scroll-slide">
          <h1>Place your order.</h1>
          <p>
            Fill one cart, check out in seconds, and get instant confirmation.
          </p>
        </div>

        <div className="scroll-slide">
          <h1>Track your delivery.</h1>
          <p>
            Follow your order live, from the shop to your doorstep.
          </p>
        </div>
        {/* another slide  */}
        <div className="scroll-slide">
          <h1>Connect with your community.</h1>
          <p>
            Share reviews, ask questions, and build relationships with other customers.
          </p>
        </div>
      </div>
    </section>
  );
}
