import { Banner } from "../components/VenueGrid";
import VenueGrid from "../components/VenueGrid";

const ITEMS = [
  ["Allora", "Italian Cuisine", "sepdc-res-allora-1a-cb-webp.webp", ["Delectable Italian cuisine, served à la carte.", "Casual Elegance", "6:00 p.m. - 11:00 p.m.", "Additional Information: Wine cellar for private dining is available"]],
  ["Bamboo", "Southeast Asian cuisine", "sepdc-res-bamboo-1a-cb-webp.webp", ["Delectable Southeast Asian cuisine with alternative plant-based menu, served à la carte.", "Casual", "Lunch: 12:00 p.m. – 5:00 p.m."]],
  ["Barefoot Grill", "Light Lunch Specialties", "sepdc-res-barefootgrill-1a-cb-webp.webp", ["Light lunch in casual and relaxed outdoor setting.", "Casual", "12:00 p.m. – 6:00 p.m."]],
  ["Bisou", "French Cuisine", "sepdc-res-bisou-1a-cb-webp.webp", ["AAA FOUR DIAMOND RESTAURANT", "À la carte French fare in a romantic, elegant atmosphere.", "Formal", "6:00 p.m. – 11:00 p.m."]],
  ["Dos Almas", "Mexican Cuisine", "sepdc-res-dos-almas-1a-cb-webp.webp", ["Authentic Mexican, à la carte cuisine, including a taco tasting bar with Tequila/Mezcal tastings.", "Casual Elegance", "6:00 p.m. – 11:00 p.m."]],
  ["Ember", "Fire Kitchen", "sepdc-res-ember-1a-cb-webp.webp", ["Open fire grill and smoke house, served à la carte.", "Casual Elegance", "6:00 p.m. – 11:00 p.m."]],
  ["Market Café", "International Buffet", "sepdc-res-market-cafe-1a-cb-webp.webp", ["A buffet-style restaurant serving a variety of local and international cuisine.", "Casual", "Breakfast: 7:00 a.m. - 11:00 a.m. | Lunch: 12:00 p.m. - 4:00 p.m. | Dinner: 6:00 p.m. - 11:00 p.m."]],
  ["Seasoul", "Fresh Seafood", "sepdc-res-seasoul-2a-cb-webp.webp", ["Seafood served in open-air, quiet and romantic seaside setting.", "Casual", "Lunch: 12:30 p.m.-5:00 p.m. | Dinner: 7:00 p.m. -11:00 p.m.", "Additional Information: Casual Elegance required for dinner."]],
  ["Suki", "Pan-Asian Cuisine", "sepdc-res-suki-2a-cb-webp.webp", ["Asian fusion à la carte specialties with sushi bar and Teppanyaki tables.", "Casual Elegance", "6:00 p.m. – 11:00 p.m.", "Additional Information: Reservation required for Hibachi/Teppanyaki table, Omakase – Sushi Bar"]],
];

export default function Restaurants() {
  return (
    <>
      <Banner
        image="/images/sepdc-ext-observatory-1a-cb-webp.webp"
        title="Incredible Dining Choices"
      />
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
