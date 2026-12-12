import { contact } from "../data/contact";

function Visit() {
  return (
    <section className="visit-section" id="visit">
      <div className="visit-content">
        <p className="eyebrow">VISIT US</p>
        <h2>Come as you are.</h2>

        <div className="visit-details">
          <div>
            <h3>Address</h3>
            <p>{contact.street}</p>
            <p>{contact.city}</p>
          </div>
          <div>
            <h3>Open daily</h3>
            {contact.hours.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <div>
            <h3>Call or email</h3>
            <p>{contact.phone}</p>
            <p>{contact.email}</p>
          </div>
        </div>

        <a
          className="about-link"
          href={contact.mapLink}
          target="_blank"
          rel="noreferrer"
        >
          Get directions ↗
        </a>
        <p className="sample-note">
          Sample address and contact details for this demo site.
        </p>
      </div>

      <div className="visit-map">
        <iframe title="Map showing where HARU is" src={contact.mapEmbed} loading="lazy" />
      </div>
    </section>
  );
}

export default Visit;
