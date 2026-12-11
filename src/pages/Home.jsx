import { LINKS } from "../data/site";

const AMENITIES_LEFT = [
  "Award winning, 24-hour all-inclusive, all-suite 5-star resort",
  "Limitless access to gourmet à la carte dining options without reservations required",
  "Unlimited international and domestic top-shelf spirits",
  "Attentive pool and beach wait service",
];

const AMENITIES_RIGHT = [
  "Endless daytime activities, theme parties, and live nightly entertainment make every moment memorable",
  "Rooms with outdoor whirlpool tubs and direct swim-up access",
  "Attentive concierge services, daily refreshed mini-bar, and daily maid service",
  "Free Wi-Fi in all rooms and public areas",
];

const VIDEOS = [
  { id: "zGPUuVcJFjw", title: "YouTube video player" },
  { id: "yc5mWhifsIc", title: "YouTube video player" },
];

function isYoutubeId(id) {
  return /^[A-Za-z0-9_-]{11}$/.test(id);
}

const INCLUDES = [
  {
    image: "/images/sepdc-arrival-lobby-md-jpg.jpg",
    alt: "Deluxe Accommodations",
    title: "5 Nights Deluxe Accommodations",
    text: "(based on double occupancy) at the acclaimed Secrets Moxché, Playa del Carmen’s premier beachfront resort.",
  },
  {
    image: "/images/include-air-jpg.jpg",
    alt: "Round Trip Airfare",
    title: "Round-Trip Airfare",
    text: "To the local airport with luggage handling at the airport and at the resort.",
  },
  {
    image: "/images/pexels-pavel-danilyuk-8775057-jpg.jpg",
    alt: "All-Inclusive Meals",
    title: "All-Inclusive Meals & Drinks",
    text: "A luxury package that includes breakfast, lunch, and dinner daily with adult beverages ALL-INCLUSIVE.",
  },
  {
    image: "/images/ceci-new-york-ceci-style-ceci-johnson-luxury-lifestyle-desti.jpg",
    alt: "Welcome Reception",
    title: "A Private Welcome and Farewell Reception",
    text: "A private welcome and farewell reception on the beach with an open bar, music and entertainment.",
  },
  {
    image: "/images/includes-maid-jpeg.jpg",
    alt: "Gratuities & Taxes",
    title: "Gratuities & Taxes Included",
    text: "All maids and porter gratuities plus taxes on included features and scheduled events.",
  },
  {
    image: "/images/img-7491-1-jpg.jpg",
    alt: "Hospitality Desk",
    title: "Hospitality Desk Staffed by GRA",
    text: "& local trip directors to help with optional tours or any information to make your vacation unforgettable.",
  },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="logo-box">
          <img src="/images/srs-logo-4c-543fab5c-png.png" alt="" />
        </div>
        <div className="hero-banner">
          <p className="hero-custom">SRS Distribution Trip Program</p>
          <p className="hero-rubik">Secrets Moxche 2027</p>
          <p className="hero-custom">Playa del Carmen, Mexico</p>
        </div>
      </section>

      <section className="invite">
        <h1>FEBRUARY 2 - 7, 2027</h1>
        <p>
          SRS EAST CORDIALLY INVITES YOU TO TAKE PART IN OUR CUSTOMER INCENTIVE PROGRAM AND JOIN US IN PLAYA
          DEL CARMEN, MEXICO!
        </p>
      </section>

      <section className="leaves">
        <a className="btn btn-late" href={LINKS.lateRegistration} target="_blank" rel="noreferrer">
          Late Registration
        </a>
        <a className="btn btn-question" href={LINKS.question} target="_blank" rel="noreferrer">
          Have a Question? Click Here!
        </a>
      </section>

      <section className="amenities-wrap">
        <div className="amenities-box">
          <h2>
            Amenities that check <span>ALL</span> the boxes!
          </h2>
          <div className="amenities-cols">
            <ul>
              {AMENITIES_LEFT.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <ul>
              {AMENITIES_RIGHT.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <p className="amenities-note">*Please Note: This trip is intended for adults only*</p>
        </div>
        <div className="video-grid">
          {VIDEOS.filter((video) => isYoutubeId(video.id)).map((video) => (
            <div className="video-frame" key={video.id}>
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video.id}`}
                title={video.title}
                loading="lazy"
                allowFullScreen
              />
            </div>
          ))}
        </div>
      </section>

      <section className="includes">
        <h2>Included in Your SRS Distribution Premier Getaway:</h2>
        <div className="include-grid">
          {INCLUDES.map((card) => (
            <article className="include-card" key={card.title}>
              <img src={card.image} alt={card.alt} />
              <div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
