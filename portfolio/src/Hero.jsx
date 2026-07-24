import hero from "./assets/hero.png";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Hello, I'm Sravya 👋</h1>
        <h2>Frontend Developer</h2>

        <p>
          I build responsive and modern web applications using React.
        </p>

        <button>Download Resume</button>
      </div>

      <img src={hero} alt="Hero" />
    </section>
  );
}

export default Hero;