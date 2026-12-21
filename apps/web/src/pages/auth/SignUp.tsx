import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import "./Signup.css";

gsap.registerPlugin(useGSAP);

export default function SignUp() {
  const root = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("customer");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState("");

  // One orchestrated entrance: card rises in, image panel slides in from
  // the left, then the form elements appear one after another.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Skipped automatically for people who prefer reduced motion
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from(".auth-signup-content", {
          opacity: 0,
          y: 40,
          scale: 0.97,
          duration: 0.8,
          clearProps: "transform,opacity",
        })
          .from(
            ".signup-image",
            {
              xPercent: -15,
              opacity: 0,
              duration: 0.9,
              clearProps: "transform,opacity",
            },
            "<0.1"
          )
          .from(
            ".signup-form > *",
            {
              opacity: 0,
              y: 20,
              duration: 0.5,
              stagger: 0.07,
              clearProps: "transform,opacity",
            },
            "-=0.55"
          );
      });

      return () => mm.revert();
    },
    { scope: root }
  );

  // Small shake when validation fails (answers the person's action)
  function shakeForm() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !formRef.current) return;
    gsap.fromTo(
      formRef.current,
      { x: -10 },
      {
        x: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.3)",
        clearProps: "transform",
      }
    );
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      shakeForm();
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      shakeForm();
      return;
    }

    setError("");
    // TODO: connect to your backend / Keycloak registration here
    console.log({ name, email, role });
  }

  return (
    <main className="auth-signup-container" ref={root}>
      <div className="auth-signup-content">
        <div className="signup-image" aria-hidden="true"></div>

        <div className="signup-panel">
          <form className="signup-form" onSubmit={handleSubmit} ref={formRef}>
            <h1 className="signup-title">Create your account</h1>
            <p className="signup-subtitle">
              Join LocalCart to shop, sell or deliver in your neighborhood.
            </p>

            <div className="signup-field">
              <label htmlFor="signup-name">Full name</label>
              <input
                id="signup-name"
                type="text"
                placeholder="Your full name"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="signup-field">
              <label htmlFor="signup-email">Email</label>
              <input
                id="signup-email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="signup-field">
              <label htmlFor="signup-role">I want to join as</label>
              <select
                id="signup-role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="customer">Customer</option>
                <option value="shop-owner">Shop owner</option>
                <option value="driver">Delivery driver</option>
              </select>
            </div>

            <div className="signup-field">
              <label htmlFor="signup-password">Password</label>
              <input
                id="signup-password"
                type="password"
                placeholder="At least 8 characters"
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="signup-field">
              <label htmlFor="signup-confirm">Confirm password</label>
              <input
                id="signup-confirm"
                type="password"
                placeholder="Repeat your password"
                autoComplete="new-password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                required
              />
            </div>

            {error && (
              <p className="signup-error" role="alert">
                {error}
              </p>
            )}

            <label className="signup-terms">
              <input
                type="checkbox"
                checked={accepted}
                onChange={(e) => setAccepted(e.target.checked)}
                required
              />
              <span>
                I agree to the{" "}
                <a href="/terms" className="signup-link">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="/privacy" className="signup-link">
                  Privacy Policy
                </a>
              </span>
            </label>

            <button type="submit" className="signup-button">
              Create account
            </button>

            <p className="signup-switch">
              Already have an account?{" "}
              <a href="/login" className="signup-link">
                Log in
              </a>
            </p>
          </form>
        </div>
      </div>
    </main>
  );
}