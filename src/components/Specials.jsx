import greekSalad from "../assets/greek-salad.jpg";
import bruschetta from "../assets/bruchetta.svg";
import lemonDessert from "../assets/lemon dessert.jpg";

export default function Specials() {
  return (
    <section className="specials">
      <div className="specials-header">
        <h2>This Week Specials!</h2>
        <button className="btn-primary">Online Menu</button>
      </div>

      <div className="specials-grid">
        <article className="card">
          <img src={greekSalad} alt="Greek Salad" />
          <div className="card-body">
            <h3>
              Greek Salad <span>$12.99</span>
            </h3>
            <p>
              The famous greek salad of crispy lettuce, peppers, olives and
              our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.
            </p>
            <a className="delivery" href="#">
              Order a Delivery 🚚
            </a>
          </div>
        </article>

        <article className="card">
          <img src={bruschetta} alt="Bruschetta" />
          <div className="card-body">
            <h3>
              Bruschetta <span>$5.99</span>
            </h3>
            <p>
              Our Bruschetta is made from grilled bread that has been smeared with
              garlic and seasoned with salt and olive oil.
            </p>
            <a className="delivery" href="#">
              Order a Delivery 🚚
            </a>
          </div>
        </article>

        <article className="card">
          <img src={lemonDessert} alt="Lemon Dessert" />
          <div className="card-body">
            <h3>
              Lemon Dessert <span>$5.00</span>
            </h3>
            <p>
              This comes straight from grandma's recipe book, every last ingredient
              has been sourced and is as authentic as can be imagined.
            </p>
            <a className="delivery" href="#">
              Order a Delivery 🚚
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
