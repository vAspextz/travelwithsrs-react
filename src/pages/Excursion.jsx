const TOURS = [
  ["Tulum Half Day", "/images/tulum-half-day-b877626b-jpeg.jpg", "Tulum Half Day is a guided half-day tour exploring the ancient Mayan ruins of Tulum along with its stunning beaches and local culture."],
  ["Rio Secreto", "/images/rio-secreto-jpeg-thumbnail-500-2c450-srcset-1.jpg", "Explore an underwater network of rivers and caves, featuring labyrinths, stalactites, and stalagmites. Then, dine on a light lunch of local food."],
  ["Xplor Park", "/images/xplor-park-442f0a3f-jpeg.jpg", "Enjoy a night of adventure with admission to Xplor Park, where you’ll paddle an underground river, soar through the jungle on ziplines, swim into stalactite caves, and drive an amphibious vehicle along narrow trails."],
  ["Anglers Club Fishing", "/images/fish-clubing-ed3ba4af-jpeg.jpg", "Set sail for a fishing adventure off Mexico’s Caribbean coast"],
  ["ATV's & Ziplines", "/images/atv-zipline-aventuras-3dc0e4e1-jpeg.jpg", "Combine a jungle zipline course, an ATV ride, and a swim in a cenote on this half-day, small-group adventure tour to Extreme Adventure Eco Park."],
  ["Cabana Day", "/images/cabana-902aa15e-png.png", "Spend the day poolside with fellow travelers, making new connections and memories together. Enjoy personalized service from our Pool Concierge and wait staff while sharing fresh snacks, tasty bites, and refreshing drinks from Sea Soul."],
];

export default function Excursion() {
  return (
    <article className="section">
      <div className="container prose">
        <h1>Excursion Day Options</h1>
        <p className="kicker">Extend the fun beyond the resort!</p>
        <h2>Life Adventures you can Experience in Playa del Carmen</h2>
        <p>
          Ready to get away from the hotel and explore more of Playa Del Carmen, and other areas close by?
          These tours offer you the opportunity!
        </p>
        <div className="tour-grid">
          {TOURS.map(([title, image, text]) => (
            <article key={title} className="include-card">
              <img src={image} alt="" />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </article>
  );
}
