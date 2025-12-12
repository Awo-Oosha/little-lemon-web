import { Link } from "react-router-dom";
import heroImage from "../assets/restauranfood.jpg";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Little Lemon</h1>
        <h2>Chicago</h2>
        <p>
          We are a family-owned Mediterranean restaurant, focused on traditional
          recipes served with a modern twist. Experience the authentic flavors
          of the Mediterranean in the heart of Chicago.
        </p>

        <Link to="/booking">
          <button className="btn-primary">Reserve a Table</button>
        </Link>
      </div>

      <div className="hero-image">
        <img src={heroImage} alt="Delicious Food" />
      </div>
    </section>
  );
}
