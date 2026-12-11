const GALLERY = [
  "/images/resort/gallery-01.webp",
  "/images/resort/gallery-02.webp",
  "/images/resort/gallery-03.webp",
  "/images/resort/gallery-04.webp",
  "/images/resort/gallery-05.webp",
  "/images/resort/gallery-06.webp",
  "/images/resort/gallery-07.webp",
  "/images/resort/gallery-08.webp",
  "/images/resort/gallery-09.webp",
];

const AMENITIES = [
  "Non-motorized water sports",
  "Use of the tennis courts (until 6pm)",
  "On Property Golf Course",
  "Concierge service, Pool Service, 24-hour room service",
  "Daily refreshed mini-bar with soft drinks, juice, bottled water and beer",
  "Endless daytime activities and live nightly entertainment",
  "Table games coordinated by our activities department",
  "Standard High Speed Internet Access / Complimentary Wi-Fi",
  "Nightly shows",
  "Bellboy and wait staff gratuity",
  "Refreshment center/Minibar (stocked once daily, second refill for a fee)",
  "Meals at resort restaurants",
];

export default function Resort() {
  return (
    <article>
      <section className="section">
        <div className="container resort-intro">
          <p className="resort-eyebrow">All-Inclusive Luxury</p>
          <h1 className="resort-title">Secrets Moxché Playa Del Carmen</h1>
          <p>
            Exquisite taste and exotic views will capture your heart at Secrets® Moxché Playa del Carmen, a AAA
            Five Diamond resort. Escape into luxury in the heart of the Riviera Maya, just a 10-minute drive
            from Playa del Carmen&apos;s famed Quinta Avenida (Fifth Avenue), and indulge with an expansive and
            unique array of international cuisine from over a dozen restaurants and bars. Set on a pristine
            strip of white sandy beach, all of our 485 lavish suites offer a contemporary experience with an
            earthy feel including luxurious amenities, stunning views, an in-room rolling bar, all-inclusive
            with our signature Unlimited-Luxury® experience.
          </p>
          <img className="resort-hero" src="/images/resort/hero.webp" alt="" />
        </div>
      </section>

      <section className="section resort-amenities">
        <div className="container">
          <h2>Room/Resort Ammenities</h2>
          <ul>
            {AMENITIES.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="resort-gallery">
            {GALLERY.map((src) => (
              <img key={src} src={src} alt="" />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container prose">
          <p className="lead">
            <strong>NOTE</strong>: U.S. citizens must present a <strong>valid passport book</strong> for this
            trip. Allow up to eight weeks to obtain a new or renewed passport.{" "}
            <strong>
              <em>
                Your passport MUST have at least six (6) months validity from the date you will be returning to
                the United States.
              </em>
            </strong>{" "}
            Please refer to The U.S. Department of State website for additional information on obtaining a
            passport{" "}
            <a href="https://travel.state.gov" target="_blank" rel="noreferrer">
              www.travel.state.gov
            </a>
            .
          </p>
          <h2 className="covid-title">Notice on COVID-19</h2>
          <div className="fine-print">
            <p>
              Please understand the contagious nature of COVID-19 and by entering the airplane to embark on
              this trip you voluntarily assume the risk that you may be exposed to or infected by COVID-19
              while traveling. Such exposure or infection may result in personal injury, illness, permanent
              disability, and possible death. By embarking on this journey you voluntarily agree to assume all
              of the foregoing risks and accept sole responsibility for any injury to yourself (including, but
              not limited to, personal injury, disability, and death), illness, damage, loss, claim, liability,
              or expense, of any kind.
            </p>
            <p>
              As travel opens around the world, all destinations, airports, air carriers, hotels, restaurants,
              transfer companies, car rental companies, shops and excursions have established COVID-19 safety
              measures and precautions which may change from day to day. These safety measures may include,
              but are not limited to: curfews, attraction closings and reduced hours, size of group gatherings,
              social distancing requirements, health screenings, self-quarantine requirements and COVID test
              results. By embarking on this trip, you agree that you are ultimately responsibility for yourself
              and your traveling party to have all the necessary provisions for travel (such as COVID test
              results, pre-travel questionnaires, etc.) Moreover, you understand that you are responsible for
              the necessary documents (such as COVID test results, pre-travel questionnaires, etc.) considering
              COVID-19, in order to travel to the above stated destination.
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}
