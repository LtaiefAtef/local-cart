import { useRef } from "react";
import "./AboutSection.css";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import card1Background from "../../../assets/about-section/vertical/card1-background.png";
import card2Background from "../../../assets/about-section/vertical/card2-background.png";
import card3Background from "../../../assets/about-section/vertical/card3-background.png";
import card4Background from "../../../assets/about-section/vertical/card4-background.png";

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

        const direction = section.classList.contains("horizontal-section")
          ? "horizontal"
          : "vertical";

        gsap.set(
          Array.from(items).slice(1),
          direction === "horizontal"
            ? { xPercent: 100 }
            : { yPercent: 100 }
        );

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            pin: true,
            start: "top top",
            end: () => `+=${(items.length - 1) * 100}%`,
            scrub: 1,
            invalidateOnRefresh: true,
          },
          defaults: {
            ease: "none",
          },
        });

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

      {/* About Heading */}
      <div className="section">
        <div className="container-medium">
          <div className="padding-vertical">
            <div className="max-width-large">
              <h1 className="heading">
                Built for everyone in your community!
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* About Scroll Section */}
      <div className="scroll-section vertical-section section">
        <div className="wrapper">
          <div role="list" className="list">

            {/* Card 1 - Customers */}
            <div role="listitem" className="item">
              <div className="item_content">
                <h2 className="item_number">01</h2>
                <h2>Discover Your Neighborhood</h2>
                <p className="item_p">
                  Explore local shops, discover products across different
                  categories, and find everything you need right around
                  the corner.
                </p>
              </div>
              <img src={card1Background} alt="Discover local shops" />
            </div>

            {/* Card 2 - Shops */}
            <div role="listitem" className="item">
              <div className="item_content">
                <h2 className="item_number">02</h2>
                <h2>Give Local Businesses a Bigger Reach</h2>
                <p className="item_p">
                  Bring your store online, showcase your products,
                  manage your inventory, and connect with more
                  customers without losing your local identity.
                </p>
              </div>
              <img src={card2Background} alt="Grow local businesses" />
            </div>

            {/* Card 3 - Delivery */}
            <div role="listitem" className="item">
              <div className="item_content">
                <h2 className="item_number">03</h2>
                <h2>Become Part of Our Delivery Network</h2>
                <p className="item_p">
                  Turn your time into opportunities. Join our delivery
                  network, receive delivery requests, and help bring
                  local orders straight to customers' doors.
                </p>
              </div>
              <img src={card3Background} alt="Join the delivery network" />
            </div>

            {/* Card 4 - Community */}
            <div role="listitem" className="item">
              <div className="item_content">
                <h2 className="item_number">04</h2>
                <h2>One Platform. A Stronger Community.</h2>
                <p className="item_p">
                  Customers, shop owners, and delivery partners
                  come together in one place. Shop locally, support
                  neighborhood businesses, and grow together.
                </p>
              </div>
              <img src={card4Background} alt="A connected local community" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}