import { Banner } from "../components/VenueGrid";
import { LINKS } from "../data/site";

const MAYA = [
  "/images/hoyo-10-final-jpg.jpg",
  "/images/cenote-interior-2-jpg.jpg",
  "/images/golf-carousel-09-jpg.jpg",
  "/images/golf-carousel-03-jpg.jpg",
  "/images/golf-carousel-05-jpg.jpg",
  "/images/golf-carousel-07-jpg.jpg",
  "/images/golf-carousel-10-jpg.jpg",
];

export default function Golf() {
  return (
    <>
      <Banner image="/images/golf-carousel-09-jpg.jpg" title="Golf Courses to Explore near Secrets Moxche" />
      <section className="section">
        <div className="container prose">
          <h2>El Camaleón Golf Course at Mayakoba</h2>
          <p className="kicker">Riviera Maya</p>
          <p>
            El Camaleón Golf Course at Mayakoba is one of the most celebrated golf destinations in the world,
            renowned for its prestigious legacy and elite playing experience. As the first PGA Tour venue
            outside of the U.S. and Canada, it made history with the launch of the Mayakoba Golf Classic in
            2007. Since then, it has hosted numerous world-class events including PGA Tour stops, LIV Golf
            tournaments, and the LPGA&apos;s Riviera Maya Open, earning it a prominent place on the international
            golf calendar. This legacy of excellence continues to attract top-tier professionals and avid
            amateurs alike, drawn by the course’s reputation for competitive integrity and scenic grandeur.
          </p>
          <p>
            Designed by golf legend Greg Norman, El Camaleón lives up to its name by winding through a striking
            variety of terrains—from dense jungle and quiet mangroves to stunning Caribbean beachfront. The
            course is home to some of the most iconic and visually unforgettable holes in golf, including Hole
            7, famously known as “Devil’s Mouth,” featuring a dramatic cenote bunker. Holes 15 through 17 offer
            unforgettable ocean views and the challenge of coastal winds. Globally recognized for its
            imaginative layout, meticulous conditioning, and breathtaking setting, El Camaleón consistently
            ranks among the best golf courses in Mexico and beyond. For golfers seeking a destination that
            combines championship pedigree with world-class design, there is simply nothing else like it.
          </p>
          <div className="gallery">
            {MAYA.map((src) => (
              <img key={src} src={src} alt="" />
            ))}
          </div>
          <ul className="facts">
            <li>18 Holes</li>
            <li>7,116 Yards</li>
            <li>Par 72</li>
            <li>Slope 137</li>
            <li>Rating 74.2</li>
            <li>Complimentary Bag Storage Available</li>
            <li>Paspalum Grass</li>
            <li>Golf Carts Equipped with GPS</li>
            <li>Open 365 Days A Year</li>
            <li>On-Course Food & Beverage Cart Service</li>
          </ul>
          <p>Timings : Monday to Sunday , 7:00am - 4:00pm</p>
          <p>Drive : 15-20 mins Shuttle Ride</p>
          <p>
            To Book a Tee time. Email: <a href={LINKS.mayakobaGolf}>info@MayakobaGolf.com</a>
          </p>

          <h2>Gran Coyote Golf at Corasol</h2>
          <p className="kicker">Riviera Maya</p>
          <img className="wide-photo" src="/images/gran-coyote-golf-club-6-xl-jpg.jpg" alt="" />
          <p>
            Gran Coyote Golf in Playa Del Carmen, Mexico, is an 18-hole Par 71 masterpiece artfully routed
            through the magnificent coastal jungle landscape. Designed by three-time major champion Nick Price
            and built with a focus on minimizing its environmental impact, Gran Coyote Golf features
            well-manicured fairways and greens that seamlessly blend into the surrounding beauty.
          </p>
          <p>
            Just steps away from the beachfront, Gran Coyote Golf challenges golfers with tricky winds,
            strategic bunkering and seven acres of water hazards spread throughout the course. The facilities
            at Gran Coyote Golf are top-notch, and use of the clubhouse and beach club with its many amenities
            is included. Gran Coyote Golf is truly one of the best golf experiences in all of Mexico.
          </p>
          <p>Complement your experience by visiting our Pro-Shop, Club House, Coyote Grill, or experience our Golf Academy</p>
          <ul className="facts">
            <li>Opened: Mayo 2011</li>
            <li>Course Designer: Nick Price</li>
            <li>Holes: 18</li>
            <li>Par: 71</li>
            <li>Type of Course: Championship</li>
            <li>Type of Grass: Paspalum Platinum</li>
            <li>Carts: Club Car Tempo w/ GPS</li>
            <li>Rental Clubs: Taylormade & Callaway</li>
          </ul>
          <p>Timings : Monday to Sunday , 6:30am - 7:00pm</p>
          <p>Drive : 5 mins Shuttle Ride</p>
          <p>
            <a href={LINKS.granCoyote} target="_blank" rel="noreferrer">
              Click here
            </a>{" "}
            to book a tee time through their website. Tee times available 130 days out.
          </p>
        </div>
      </section>
    </>
  );
}
