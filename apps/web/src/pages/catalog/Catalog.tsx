import { Link } from "react-router";
import { products, type Product } from "../../shared/ui/DummyData/catalog";
import "./Catalog.css"
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
gsap.registerPlugin(ScrollTrigger);
export default function Catalog() {
    const animationContainer = useRef(null);
    // Animations
useGSAP(() => {
    gsap.fromTo(".product",
        {
            opacity: 0,
            y: 60,
            scale: 0.8,
        },
        {
            opacity: 1,
            y: 0,
            scale: 1,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".products-container",
                start: "top 80%",
                toggleActions: "play none none reverse",
                markers: true,
            }
        }
    );
}, { scope: animationContainer });
    const data : Product[] = products;
    console.log(data[0].category.toLowerCase())
    return (
        <main className="catalog-container">
            <div className="filter-navigation">
            </div>
            <div className="products-section">
                <h1 className="section-title">Browse our products</h1>
                <div className="products-container" ref={ animationContainer }>
                    {
                      data.length > 0 ? data.map((product) => <div className="product">
                        <img src={product?.image ?? ""} width={300} height={120} alt={product.name} />
                        <Link to={`/catalog/${product.name.replace(" ", "-").toLowerCase()}/${product.id}`} className="product-title">{product.name}</Link>
                        <div className="product-analysis">
                            <span className="price">{product.price}DT</span>
                            <span className="rating">{product.rating} <span>★</span></span>
                        </div>
                        <p className="prduct-description">{product.description.split(" ").slice(0,10).join(" ")}</p>
                        <div className={` product-category ${product.category.toLowerCase()}` } >
                            {product.category}
                        </div>
                      </div>) 
                      :
                      <div className="product-not-found">There not products please return later...</div>
                    }
                </div>
            </div>
        </main>
    )
}