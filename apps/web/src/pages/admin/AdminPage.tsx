
import { useGSAP } from "@gsap/react";
import "./AdminPage.css";
import gsap from "gsap";
import { useRef } from "react";
import ScrollTrigger from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger)
export default function AdminPage() {
    const container = useRef<HTMLDivElement>(null);
    useGSAP(()=>{
        const tl = gsap.timeline({
            scrollTrigger : {
                trigger: ".box",
                start: "top center",
                end:"+=1000 center",
                scrub: 1,
                pin: true,
                markers:true
            }
        });
        tl.to(".box", { x: 800, rotation: 360, duration: 3 })
    }, { scope:container })
    return (
        <main className="admin-container" ref={container}>
            <div className="box" style={{marginTop:800}}>
            </div>
        </main>
    );
}
