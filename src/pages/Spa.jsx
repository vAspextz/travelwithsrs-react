import { Banner } from "../components/VenueGrid";

export default function Spa() {
  return (
    <>
      <Banner image="/images/sepdc-spa-hydrotheraphy-md-webp.webp" title="SPA" />
      <section className="section">
        <div className="container prose">
          <h2>Your Tranquil Retreat at Secrets Spa</h2>
          <p>
            Imagine tranquility, serenity and relaxation in an exquisite setting designed with both of you in
            mind. Our Secrets® Spa is a haven for rejuvenating body and facial treatments, soothing
            hydrotherapy, relaxing massages and pampering salons. And, with award-winning skincare products,
            you’re treated to an unforgettable spa experience.
          </p>
          <div className="split">
            <img src="/images/secrets-2bmoxche-2bplaya-2bdel-2bcarmen-2breview-2b-2863-29.jpg" alt="" />
            <ul>
              <li>16 treatment rooms, including 5 VIP doubles with private plunge pools.</li>
              <li>Elegant interiors combine natural wood, stone accents, and ambient lighting for a calming atmosphere.</li>
              <li>Spa amenities include hydrotherapy circuit, sauna & steam rooms, and outdoor massage spaces with pressure jets and waterfall features.</li>
              <li>Treatment offerings range from massages, facials, and body treatments, to couples&apos; rituals in VIP suites. High-end products like Pevonia, Natura Bissé, and Babor are used.</li>
            </ul>
          </div>
          <div className="split">
            <div>
              <h2>Water Journey</h2>
              <p>
                Experience a guided water escape designed to reconnect you with your very best self. Relax and
                exhale as your stress slips away in our herbal steamed sauna. A blissful aromatic oasis envelops
                your entire being with hints of eucalyptus, rosemary, chamomile, lavender, rose and camphor. As
                you continue your hydrotherapeutic escape, you are escorted to our cool and warm lagoons where
                any remaining tension ebbs away. Your choice of healthy beverage options, like infused mineral
                water and restoring herbal teas, aids in crucial rehydration. Next, experience utter relaxation
                with a dip in our jacuzzi and reinvigorate with a stimulation swim in our pool. Your Secrets
                Water Escape concludes with a refreshing shower using our premium spa-grade amenities.
              </p>
            </div>
            <img src="/images/sepdc-spa-ext-hydro-1a-cb-webp.webp" alt="" />
          </div>
          <img className="wide-photo" src="/images/secim-spa-page-reset-webp.webp" alt="" />
        </div>
      </section>
    </>
  );
}
