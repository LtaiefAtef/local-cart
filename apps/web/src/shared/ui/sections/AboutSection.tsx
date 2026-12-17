
import { useRef } from "react";
import "./AboutSection.css";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import card1Background from "../../../assets/about-section/vertical/card1-background.png"
import card2Background from "../../../assets/about-section/vertical/card2-background.png"
import card3Background from "../../../assets/about-section/vertical/card3-background.png"
import card4Background from "../../../assets/about-section/vertical/card4-background.png"
gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const sections =
        sectionRef.current?.querySelectorAll<HTMLElement>(".scroll-section");

      sections?.forEach((section) => {
        const wrapper = section.querySelector<HTMLElement>(".wrapper");

        if (!wrapper) return;

        const items = wrapper.querySelectorAll<HTMLElement>(".item");


        // Determine direction
        const direction = section.classList.contains("horizontal-section")
          ? "horizontal"
          : "vertical";

        // Initial states
        gsap.set(Array.from(items).slice(1),
          direction === "horizontal"
            ? { xPercent: 100 }
            : { yPercent: 100 }
        );

        // Timeline
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            pin: true,
            start: "top top",
            end: () => `+=${(items.length - 1) * 100}%`,
            scrub: 1,
            invalidateOnRefresh: true,
            // markers: true,
          },
          defaults: {
            ease: "none",
          },
        });

        // Slide animations
        for (let index = 0; index < items.length - 1; index++) {
          timeline.to(items[index], {
            scale: 0.9,
            borderRadius: "10px",
          });

          timeline.to(
            items[index + 1],
            direction === "horizontal"
              ? { xPercent: 0 }
              : { yPercent: 0 },
            "<"
          );
        }
      });

      ScrollTrigger.refresh();

    },
    { scope: sectionRef }
  );

  return (
    <main ref={sectionRef} className="main-wrapper">

      {/* Vertical Scroll Heading */}
      <div className="section">
        <div className="container-medium">
          <div className="padding-vertical">
            <div className="max-width-large">
              <h1 className="heading">
                Built for everyone in your community !
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* Vertical Scroll Section */}
      <div className="scroll-section vertical-section section">
        <div className="wrapper">
          <div role="list" className="list">

            <div role="listitem" className="item">
              <div className="item_content">
                <h2 className="item_number">1</h2>
                <h2>Wildlife in Action: A Glimpse into Nature’s Daily Drama</h2>
                <p className="item_p">
                  Witness the fascinating lives of animals in their natural
                  habitats, from playful cubs to stealthy predators.
                </p>
              </div>
              <img src={card1Background} />
            </div>

            <div role="listitem" className="item">
              <div className="item_content">
                <h2 className="item_number">2</h2>
                <h2>The Changing Seasons: Nature’s Everlasting Cycle</h2>
                <p className="item_p">
                  Experience the beauty of nature's transitions, from blooming
                  spring flowers to snowy winter landscapes.
                </p>
              </div>
              <img src={card2Background} />
            </div>

            <div role="listitem" className="item">
              <div className="item_content">
                <h2 className="item_number">3</h2>
                <h2>Guardians of Nature: Protecting Our Planet’s Future</h2>
                <p className="item_p">
                  Learn about the importance of conservation and how we can work
                  together to preserve the beauty of nature for generations to
                  come.
                </p>
              </div>
              <img src={card3Background} />
            </div>

            <div role="listitem" className="item">
              <div className="item_content">
                <h2 className="item_number">4</h2>
                <h2>Astral Aesthetics: Portraits from the Infinite</h2>
                <p className="item_p">
                  Experience the boundless beauty of the cosmos through striking
                  portraits that capture its infinite aesthetic appeal.
                </p>
              </div>
              <img src={card4Background} />
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}
