import { useState } from "react";
import { Link, useParams } from "react-router";
import "./ProductDescription.css";

type Product = {
    id: number | string;
    name: string;
    image: string;
    price: number;
    rating: number;
    category: string;
    description: string;
    // NEW fields to add to your data
    stock: string;
    highlights: string[];
    delivery: { fee: number; time: string; area: string; returns: string };
    plans: { months: number; interest: number }[]; // 0.03 = 3% on the total
};

// Placeholder: replace with your own data
const products: Product[] = [
    {
        id: 1,
        name: "Lorem Ipsum Product",
        image: "",
        price: 1200,
        rating: 4.5,
        category: "Electronics",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        stock: "Lorem ipsum: in stock",
        highlights: ["Lorem ipsum dolor sit amet", "Consectetur adipiscing elit", "Sed do eiusmod tempor"],
        delivery: { fee: 7, time: "Lorem: 2 to 4 days", area: "Lorem: all of Tunisia", returns: "Lorem: 7-day returns" },
        plans: [
            { months: 3, interest: 0.03 },
            { months: 6, interest: 0.06 },
            { months: 12, interest: 0.12 },
        ],
    },
];

const dt = (n: number) => `${n.toFixed(3)} DT`;

export default function ProductDescription() {
    const { productId } = useParams();
    const [months, setMonths] = useState(1); // 1 = pay in full
    const product = products.find((p) => String(p.id) === productId);

    if (!product) {
        return (
            <main className="pd">
                <p>Product not found. <Link to="/catalog">Back to the catalog</Link></p>
            </main>
        );
    }

    const options = [{ months: 1, interest: 0 }, ...product.plans];
    const plan = options.find((o) => o.months === months) ?? options[0];
    const total = product.price * (1 + plan.interest);
    const [whole, decimals] = (total / plan.months).toFixed(3).split(".");

    return (
        <main className="pd">
            <div className="pd-wrap">
                <nav className="pd-crumbs">
                    <Link to="/catalog">Catalog</Link> / <span>{product.category}</span>
                </nav>

                <div className="pd-grid">
                    <div className="pd-media">
                        {product.image
                            ? <img src={product.image} alt={product.name} />
                            : <span>Lorem ipsum: product photo</span>}
                    </div>

                    <div>
                        <span className={`pd-chip ${product.category.toLowerCase()}`}>{product.category}</span>
                        <h1>{product.name}</h1>
                        <p className="pd-meta"><b>★ {product.rating}</b> {product.stock}</p>
                        <p className="pd-text">{product.description}</p>

                        <p className="pd-price">
                            {whole}<small>.{decimals} DT{plan.months > 1 && " / month"}</small>
                        </p>
                        <p className="pd-meta">
                            {plan.months === 1
                                ? "One payment, no interest"
                                : `${dt(total)} in total, ${dt(total - product.price)} of it interest`}
                        </p>

                        <fieldset className="pd-plans">
                            <legend>Choose how to pay</legend>
                            {options.map((o) => (
                                <label key={o.months}>
                                    <input type="radio" name="plan" checked={o.months === plan.months} onChange={() => setMonths(o.months)} />
                                    <span>{o.months === 1 ? "In full" : `${o.months} months`}</span>
                                    <b>{dt((product.price * (1 + o.interest)) / o.months)}</b>
                                    <small>{o.interest ? `+${Math.round(o.interest * 100)}% interest` : "No interest"}</small>
                                </label>
                            ))}
                        </fieldset>

                        {/* TODO: connect to your cart */}
                        <button type="button" className="pd-buy">Add to cart</button>

                        <ol className="pd-steps">
                            <li><b>You order</b><span>Lorem ipsum dolor</span></li>
                            <li><b>We ship</b><span>{product.delivery.area}</span></li>
                            <li><b>It arrives</b><span>{product.delivery.time}</span></li>
                        </ol>

                        <details open>
                            <summary>Highlights</summary>
                            <ul>{product.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
                        </details>
                        <details>
                            <summary>Delivery and returns</summary>
                            <p>Delivery fee: {dt(product.delivery.fee)}</p>
                            <p>{product.delivery.returns}</p>
                        </details>
                        <details>
                            <summary>Payment terms</summary>
                            <p>Lorem ipsum: who can pay in installments, required documents and late fees.</p>
                        </details>
                    </div>
                </div>
            </div>
        </main>
    );
}