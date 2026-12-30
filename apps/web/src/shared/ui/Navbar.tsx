import { NavLink } from "react-router";
import logo from "../../assets/logo.svg"
import "./Navbar.css"
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(useGSAP)

const NAV_LINKS = [
    { to: "/catalog", text: "Catalog" },
    { to: "/delivery", text: "Delivery" },
    { to: "/inventory", text: "Inventory" },
    { to: "/notifications", text: "Notifications" },
    { to: "/orders", text: "Orders" },
    { to: "/support", text: "Support" },
    { to: "/admin", text: "Admin" },
    ];
export default function Navbar() {
    // Gsap animations for texts 
    const containerRef = useRef(null);
    useGSAP(
    () => {
        gsap.fromTo(
        ".links .text",
        { opacity: 0, y: -16, scale: 0.9 },
        {
            opacity: 1,
            delay:0.2,
            y: 0,
            scale: 1,
            duration: .3,
            stagger: 0.07,
            ease: "back.out",
            clearProps: "transform,opacity",
        }
        );
        gsap.fromTo(
            ".navbar-logo",
            { opacity: 0, scale: 0.7 },
            {
                opacity: 1,
                scale: 1,
                duration: 1,
                ease: "elastic.out",
                clearProps: "transform,opacity",
            }
        )
        gsap.fromTo(
            ".navbar .auth-button", 
            { opacity:0, scale:.6 },
            {
                opacity:1,
                scale:1,
                duration:1,
                ease:"elastic.out",
                stagger:0.07,
                clearProps: "opacity"
            }
        )
    },
    { scope: containerRef }
    );
    // Animations
    const [hamburgClicked, setHamburgClicked] = useState(false);
    // Nested component for navigation links to avoid repetition
    function NavLinks({ className="links" } : { className?: string, textAnimation?: string }) {
        return <div className={className}>{NAV_LINKS.map((link,index)=><NavLink key={index} className="text" to={link.to} onClick={()=>setHamburgClicked(false)}>{link.text}</NavLink>)}</div>
    }

    return (
        <nav className="navbar" ref={containerRef}>
            <NavLink to="/">
                <img src={logo} alt="Local Cart" className="navbar-logo" />
            </NavLink>
            <NavLinks />
            <div className="auth">
                <NavLink to="/login" className="auth-button">Login</NavLink>
                <NavLink to="/signup" className="auth-button">Sign Up</NavLink>
            </div>
            <div className={`hamburg ${hamburgClicked ? 'active-hamburg' : ''}`} 
            onClick={()=>setHamburgClicked(!hamburgClicked)}>
                <span></span>
                <span></span>
                <span></span>
            </div>
            <div className={`hamburg-menu ${hamburgClicked ? 'active-hamburg-menu' : ''}`}>
                <NavLinks className="nav-dropdown" />
            </div>
        </nav>
    )
}