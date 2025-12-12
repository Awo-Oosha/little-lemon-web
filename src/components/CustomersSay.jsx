export default function CustomersSay() {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      rating: 5,
      image: "/testimonial1.jpg",
      review: "The best Mediterranean food I've ever had! The atmosphere is wonderful and the staff is incredibly friendly.",
    },
    {
      id: 2,
      name: "Michael Chen",
      rating: 5,
      image: "/testimonial2.jpg",
      review: "Little Lemon never disappoints. Their Greek salad is absolutely divine and the service is impeccable.",
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      rating: 5,
      image: "/testimonial3.jpg",
      review: "A hidden gem in Chicago! The flavors are authentic and the portions are generous. Highly recommend!",
    },
    {
      id: 4,
      name: "David Thompson",
      rating: 5,
      image: "/testimonial4.jpg",
      review: "Outstanding food and excellent service. The lemon dessert is to die for. Will definitely be back!",
    },
  ];

  return (
    <section className="testimonials">
      <div className="testimonials-container">
        <h2>What Our Customers Say</h2>
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <article key={testimonial.id} className="testimonial-card">
              <div className="rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="star">⭐</span>
                ))}
              </div>
              <div className="testimonial-header">
                <div className="testimonial-image-placeholder">
                  <span>{testimonial.name.charAt(0)}</span>
                </div>
                <h3>{testimonial.name}</h3>
              </div>
              <p className="testimonial-text">{testimonial.review}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
