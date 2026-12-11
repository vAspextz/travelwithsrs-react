import { Link } from "react-router-dom";
import { LINKS } from "../data/links";

const AMENITIES = [
  "Award winning, 24-hour all-inclusive, all-suite 5-star resort",
  "Limitless access to gourmet à la carte dining options without reservations required",
  "Unlimited international and domestic top-shelf spirits",
  "Attentive pool and beach wait service",
  "Endless daytime activities, theme parties, and live nightly entertainment make every moment memorable.",
  "Rooms with outdoor whirlpool tubs and direct swim-up access",
  "Attentive concierge services, daily refreshed mini-bar, and daily maid service.",
  "Free Wi-Fi in all rooms and public areas",
];

function Cta({ href, children, external }) {
  if (external) {
    return (
      <a className="cta" href={href} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link className="cta" to={href}>
      {children}
    </Link>
  );
}

export default function Home() {
  return (
    <>
      <section className="hero" aria-label="2025 East Region Trip">
        <div className="container hero-grid">
          <div className="hero-logo-col">
            <img className="hero-logo" src="/images/srs-mark.svg" alt="" />
            <Cta href="/trip-grid">View Trip Grid</Cta>
          </div>
          <div className="hero-copy">
            <p className="hero-line">2025 East Region Trip</p>
            <p className="hero-line hero-line-large">February 10-15, 2025!</p>
            <p className="hero-line">Guanacaste, Costa Rica</p>
            <Cta href={LINKS.questionForm} external>
              Have a question? Click Here!
            </Cta>
          </div>
          <div className="hero-register">
            <Cta href={LINKS.registration} external>
              Register Here*
            </Cta>
          </div>
        </div>
      </section>

      <section className="section section-invite">
        <div className="container">
          <h1 className="invite-title">
            *Be sure to check out the Excursion Day Options page before registration*
            <span className="invite-gap" />
            SRS East cordially invites you to take part in our customer incentive program and join us in
            Guanacaste, Costa Rica!
          </h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Amenities that check ALL the boxes!</h2>
          <ul className="amenity-list">
            {AMENITIES.map((item) => (
              <li key={item}>
                <span className="check" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22">
                    <path
                      fill="currentColor"
                      d="M9.2 16.6 4.8 12.2l1.4-1.4 3 3 8.6-8.6 1.4 1.4z"
                    />
                  </svg>
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <h2 className="section-title adults-note">*Please Note: This trip is intended for adults only*</h2>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <h2 className="includes-title">Your SRS Distribution Luxury Vacation Includes:</h2>
          <div className="card-grid">
            <article className="card">
              <img src="/images/include-destination.jpg" alt="Llanos de Cortez waterfall in Guanacaste, Costa Rica" />
              <div className="card-body">
                <p>
                  5 nights deluxe accommodations (based on double occupancy) at the gorgeous Wild Orchid in
                  Montego Bay.
                </p>
              </div>
            </article>
            <article className="card">
              <div className="card-missing">
                <p>Photograph not in the archive</p>
                <p className="card-missing-file">include-air.jpeg</p>
              </div>
              <div className="card-body">
                <p>Roundtrip airfare to the local airport with luggage handling at the airport and at the resort.</p>
              </div>
            </article>
            <article className="card">
              <img src="/images/include-golf.jpg" alt="Golf course beside the Pacific at the resort" />
              <div className="card-body">
                <p>A luxury package that includes breakfast, lunch, dinner daily with adult beverages ALL-INCLUSIVE.</p>
              </div>
            </article>
            <article className="card">
              <img src="/images/include-reception.jpg" alt="Golfers on a green overlooking the water" />
              <div className="card-body">
                <p>A private welcome reception with open bar, music, and entertainment.</p>
              </div>
            </article>
            <article className="card">
              <div className="card-missing">
                <p>Photograph not in the archive</p>
                <p className="card-missing-file">includes-maid.jpeg</p>
              </div>
              <div className="card-body">
                <p>All maids and porter gratuities plus taxes on included features and scheduled events.</p>
              </div>
            </article>
            <article className="card">
              <div className="card-missing">
                <p>Photograph not in the archive</p>
                <p className="card-missing-file">includes-desk.jpeg</p>
              </div>
              <div className="card-body">
                <p>
                  Hospitality desk staffed by GRA and local trip directors to help you with any{" "}
                  <Link to="/optional-tours">optional tours</Link>, directions or information that will help
                  make your vacation an unforgettable experience.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
