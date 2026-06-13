function App() {
  return (
    <>
      <header>
        <nav className="navbar">
          <h1>MAJA RESTAURANT</h1>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#offers">Offers</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      <section id="home" className="hero">
        <h2>Welcome to MAJA RESTAURANT</h2>
        <p>
          Experience the finest multi-cuisine dining with delicious flavors
          from around the world.
        </p>
        <button>Reserve a Table</button>
      </section>

      <section id="menu" className="menu">
        <h2>Our Special Menu</h2>

        <div className="menu-items">
          <div className="card">
            <h3>Butter Chicken</h3>
            <p>Indian Cuisine</p>
            <span>₹320</span>
          </div>

          <div className="card">
            <h3>Veg Hakka Noodles</h3>
            <p>Chinese Cuisine</p>
            <span>₹220</span>
          </div>

          <div className="card">
            <h3>Grilled Fish</h3>
            <p>Continental Cuisine</p>
            <span>₹450</span>
          </div>
        </div>
      </section>

      <section id="offers" className="offers">
        <h2>Special Offers</h2>

        <div className="offer-card">
          <h3>Weekend Feast</h3>
          <p>Get 20% OFF on orders above ₹1000.</p>
        </div>

        <div className="offer-card">
          <h3>Happy Hours</h3>
          <p>15% OFF between 4 PM and 6 PM.</p>
        </div>
      </section>

      <section id="contact" className="contact">
        <h2>Contact Us</h2>

        <p>📍 MAJA RESTAURANT, Your City</p>
        <p>📞 +91 9876543210</p>
        <p>✉️ info@majarestaurant.com</p>
      </section>
    </>
  );
}

export default App;