import "./AllRightsReserved.css";

export default function AllRightsReserved() {
  const year = new Date().getFullYear();

  return (
    <section className="rights" aria-label="Copyright">
      <div className="rights__inner">
        <p className="rights__copy">
          &copy; {year} <strong>LocalCart</strong>. All rights reserved.
          <span className="rights__demo">
            Demo project: all shops, products and payments are simulated.
          </span>
        </p>

        <ul className="rights__links">
          <li>
            <a href="/privacy">Privacy Policy</a>
          </li>
          <li>
            <a href="/terms">Terms of Service</a>
          </li>
          <li>
            <a href="/cookies">Cookie Settings</a>
          </li>
        </ul>
      </div>
    </section>
  );
}