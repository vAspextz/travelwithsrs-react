import { Link } from "react-router-dom";
import { LINKS } from "../data/site";

export default function Footer() {
  return (
    <footer>
      <section className="section section-tight">
        <div className="container">
          <hr className="divider" />
          <div className="passport-row">
            <p className="lead">
              <strong>NOTE</strong>: U.S. citizens must present a <strong>valid passport book</strong> for this
              trip. Allow up to eight weeks to obtain a new or renewed passport.{" "}
              <strong>
                <em>
                  Your passport MUST have at least six (6) months validity from the date you will be returning
                  to the United States.
                </em>
              </strong>{" "}
              Please refer to The U.S. Department of State website for additional information on obtaining a
              passport{" "}
              <a href={LINKS.stateDepartment} target="_blank" rel="noreferrer">
                www.travel.state.gov
              </a>
              .
            </p>
            <img src="/images/passport-0097d964-png.png" alt="" width="122" height="100" />
          </div>
          <div className="fine-print">
            <p>
              I understand that travel involves inherent and unpredictable risks, including accidents, delays,
              personal injury, illness, exposure to communicable diseases, disability, and, in rare
              circumstances, death. By participating in this trip, I knowingly and voluntarily assume the
              risks ordinarily associated with travel. I acknowledge that destinations, governmental
              authorities, airlines, hotels, transportation providers, restaurants, attractions, and other
              travel suppliers may establish or modify health, safety, security, entry, or operational
              requirements at any time. These may include health screenings, testing or vaccination
              requirements, travel authorizations, entry forms, quarantine requirements, curfews, closures,
              reduced operating hours, or limitations on activities and gatherings. I accept responsibility
              for ensuring that I and my traveling party are medically and legally able to travel and possess
              all required passports, visas, identification, health documentation, entry forms, authorizations,
              and other necessary travel documents. To the fullest extent permitted by law, I accept
              responsibility for any injury, illness, loss, damage, claim, liability, or expense resulting
              from the inherent risks of travel, my personal circumstances, or my failure to comply with
              applicable travel requirements.
            </p>
          </div>
        </div>
      </section>
      <section className="footer-bar">
        <div className="container footer-grid">
          <img src="/images/gra-logo-white-110x100-290e290e-png.png" alt="The GRA Group" width="110" height="100" />
          <p>
            Copyright 2026 - <a href={LINKS.gra}>The GRA Group</a>
          </p>
          <Link to="/" aria-label="SRS Distribution Trip Site">
            <img src="/images/srs-logo-white-46e81fde-png.png" alt="" width="140" height="100" />
          </Link>
        </div>
      </section>
    </footer>
  );
}
