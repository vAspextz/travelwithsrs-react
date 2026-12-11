import { Banner } from "../components/VenueGrid";
import VenueGrid from "../components/VenueGrid";

const ITEMS = [
  ["The Cove Bar", "Interior Beach Pool Bar", "sepdc-ext-bar-the-cove-bar-1a-cb-webp.webp", ["Bar serving your favorite tropical cocktails.", "Beach Casual", "10:00 a.m. - 6:00 p.m."]],
  ["Dark Horse Sports Bar", "Sports Bar", "golf-simulator-e9c40118-png.png", ["Where you can sip your favorite cocktails while catching all the big sports events. Enjoy a round on the Golf simulator or challenge your friends at the foosball tables—fun and relaxation all in one spot.", "Casual", "5:00 p.m. - 1:00 a.m."]],
  ["Gypsy Speak Easy", "After-hours Hotspot", "pharmacy-b52a8746-png.png", ["A late-night club featuring a dance floor, light show and a DJ. You need to provide the password to get into the pharmacy after hours.", "10:30 p.m. - 1:00 a.m."]],
  ["Mantarray Swim-Up Bar", "Swim-Up Bar", "sepdc-ext-bar-mantarray-swimup-bar-1a-cb-webp.webp", ["Relax with a refreshing cocktail at this swim-up pool bar.", "Beach Casual", "10:00 a.m. - 6:00 p.m."]],
  ["Moxché Theatre", "Theatre Bar", "sepdc-int-theater-1a-cb-webp.webp", ["Sip your favorite cocktail while enjoying nightly entertainment.", "Casual", "9:30 p.m. - 10:30 p.m."]],
  ["Moxché Lobby Bar", "Lobby Bar", "sepdc-bar-moche-lobby-bar-1a-cb-webp.webp", ["Lobby bar for lounging with a refreshing cocktail.", "Daytime Casual", "10:00 a.m. - 11:00 p.m."]],
  ["Sugar Reef Pool Bar", "Pool Bar", "sepdc-ext-bar-infinity-pool-swimup-1a-cb-webp.webp", ["Bar offering signature cocktails.", "Beach Casual", "10:00 a.m. - 6:00 p.m."]],
];

export default function Bars() {
  return (
    <>
      <Banner image="/images/sepdc-bar-gypsy-2a-cb-webp.webp" title="Secrets Moxche Bars and Lounges" />
      <section className="section">
        <div className="container">
          <VenueGrid
            items={ITEMS.map(([title, meta, file, lines]) => ({
              title,
              meta,
              image: `/images/${file}`,
              lines,
            }))}
          />
        </div>
      </section>
    </>
  );
}
