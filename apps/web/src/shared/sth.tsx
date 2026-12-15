
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function sth() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const slides : any = gsap.utils.toArray(".scroll-slide");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          start: "top top",
          end: "+=3000",
          scrub: 1,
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

      // First slide
      tl.addLabel("slide1")
        .fromTo(
          slides[0],
          { autoAlpha: 0, y: 60 },
          { autoAlpha: 1, y: 0, duration: 1 }
        )
        .to({}, { duration: 1.5 })
        .to(slides[0], {
          autoAlpha: 0,
          y: -60,
          duration: 0.7,
        });

      // Second slide
      tl.addLabel("slide2")
        .fromTo(
          slides[1],
          { autoAlpha: 0, y: 60 },
          { autoAlpha: 1, y: 0, duration: 1 }
        )
        .to({}, { duration: 1.5 })
        .to(slides[1], {
          autoAlpha: 0,
          y: -60,
          duration: 0.7,
        });

      // Third slide
      tl.addLabel("slide3")
        .fromTo(
          slides[2],
          { autoAlpha: 0, y: 60 },
          { autoAlpha: 1, y: 0, duration: 1 }
        )
        .to({}, { duration: 1.5 });

      tl.addLabel("end");

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="scroll-section" ref={sectionRef}>
      <div className="scroll-container">

        <div className="scroll-slide">
          <span className="slide-number">01 / 03</span>
          <h1>Build Something Amazing</h1>
          <p>
            Every great project starts with an idea.
            Turn your vision into something real.
          </p>
        </div>

        <div className="scroll-slide">
          <span className="slide-number">02 / 03</span>
          <h1>Design With Purpose</h1>
          <p>
            Create meaningful experiences through
            thoughtful design and technology.
          </p>
        </div>

        <div className="scroll-slide">
          <span className="slide-number">03 / 03</span>
          <h1>Make It Happen</h1>
          <p>
            Transform your ideas into products
            that make a difference.
          </p>
        </div>

      </div>
    </section>
  );
}