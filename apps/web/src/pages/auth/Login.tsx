"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import "./Login.css";
import { Link } from "react-router";

gsap.registerPlugin(useGSAP);

export default function Login() {
  const root = useRef<HTMLElement>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  // One orchestrated entrance: card rises in, image panel slides in,
  // then the form elements appear one after another.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Skipped automatically for people who prefer reduced motion
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from(".auth-login-content", {
          opacity: 0,
          y: 40,
          scale: 0.97,
          duration: 0.8,
          clearProps: "transform,opacity",
        })
          .from(
            ".secondary-content",
            {
              xPercent: 15,
              opacity: 0,
              duration: 0.9,
              clearProps: "transform,opacity",
            },
            "<0.1"
          )
          .from(
            ".login-form > *",
            {
              opacity: 0,
              y: 20,
              duration: 0.5,
              stagger: 0.08,
              clearProps: "transform,opacity",
            },
            "-=0.55"
          );
      });

      return () => mm.revert();
    },
    { scope: root }
  );

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: connect to your backend / Keycloak login here
    console.log({ email, remember });
  }

  return (
    <main className="auth-login-container" ref={root}>
      <div className="auth-login-content">
        <div className="primary-content">
          <form className="login-form" onSubmit={handleSubmit}>
            <h1 className="login-title">Welcome back</h1>
            <p className="login-subtitle">
              Log in to track your orders and shop from local stores.
            </p>

            <div className="login-field">
              <label htmlFor="login-email">Email</label>
              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="login-field">
              <label htmlFor="login-password">Password</label>
              <input
                id="login-password"
                type="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="login-options">
              <label className="login-remember">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                Remember me
              </label>
              <a href="/forgot-password" className="login-link">
                Forgot password?
              </a>
            </div>

            <button type="submit" className="login-button">
              Log in
            </button>

            <p className="login-switch">
              New to LocalCart?{" "}
              <Link to="/signup" className="login-link">
                Create an account
              </Link>
            </p>
          </form>
        </div>

        <div className="secondary-content" aria-hidden="true"></div>
      </div>
    </main>
  );
}