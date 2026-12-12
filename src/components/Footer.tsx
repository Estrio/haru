import { contact } from "../data/contact";

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-top">
        <div>
          <h2>
            HARU<span>.</span>
          </h2>
          <p>Thoughtful food. Meaningful moments.</p>
        </div>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#menu">Menu</a>
          <a href="#reservation">Reservations</a>
          <a href="#visit">Visit us</a>
        </div>

        <div className="footer-info">
          <p>Contact</p>
          <span>{contact.street}</span>
          <span>{contact.city}</span>
          <span>{contact.phone}</span>
          <span>{contact.email}</span>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} HARU Restaurant</p>
        <p>Made with care.</p>
      </div>
    </footer>
  );
}

export default Footer;
