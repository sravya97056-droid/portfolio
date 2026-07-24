function Contact() {
  return (
    <section id="contact" className="contact section">

      <h2>Contact Me</h2>

      <form className="contact-form">

        <input
          type="text"
          placeholder="Your Name"
        />

        <input
          type="email"
          placeholder="Email"
        />

        <textarea
          rows="6"
          placeholder="Message"
        ></textarea>

        <button>Send Message</button>

      </form>

    </section>
  );
}

export default Contact;