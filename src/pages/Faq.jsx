import { LINKS } from "../data/site";

function Q({ q, children }) {
  return (
    <>
      <h3>{q}</h3>
      <div>{children}</div>
    </>
  );
}

export default function Faq() {
  return (
    <article className="section">
      <div className="container prose">
        <p className="kicker">SRS Customer trip program</p>
        <h1>Frequently Asked Questions</h1>

        <h2>Registration:</h2>
        <Q q="Can I bring a guest who is 17?">
          <p>
            The resort has a strict 18+ age requirement. Guests under 18 cannot stay on property and would need
            to be accommodated elsewhere.
          </p>
        </Q>
        <Q q="What should I do if I need to update my registration information, and whom should I contact?">
          <p>
            Please use the contact us link or email us at <a href={LINKS.srsEmail}>SRS@thegragroup.com</a> with
            the details of the information that needs to be updated.
          </p>
        </Q>

        <h2>Flights:</h2>
        <Q q="How many pieces of luggage am I allowed to bring?">
          <p>
            Your ticket permits one personal item and all checked bags will incur a fee. All baggage that
            incurs a fee will have to be paid directly to the airline. For specific luggage details and fees
            please consult your airline website:{" "}
            <a href={LINKS.american} target="_blank" rel="noreferrer">American Airlines</a>,{" "}
            <a href={LINKS.united} target="_blank" rel="noreferrer">United</a>,{" "}
            <a href={LINKS.delta} target="_blank" rel="noreferrer">Delta</a>.
          </p>
        </Q>
        <Q q="Whom should I contact if I have questions regarding flights?">
          <p>
            For flight-related inquiries, please reach out to our air department via email Lynn at{" "}
            <a href={LINKS.airEmail}>groupair.gra@altour.com</a>. They will respond within 24 hours.
          </p>
        </Q>
        <Q q="Is it possible to pay for an upgraded seat?">
          <p>
            Yes, you can pay extra for an upgraded seat provided that upgraded seats are available. The air
            department will need your credit card to pay for the upgraded seat at the time of the request. In
            addition to the cost of the upgrade, all upgrades will incur a $40.00 processing fee per ticket.
          </p>
        </Q>
        <Q q="Can I use airline miles to upgrade my seat?">
          <p>
            Certainly. Please contact the airline directly to arrange the use of miles for seat upgrades. Lynn
            in the air department is not able to apply miles to your ticket.
          </p>
        </Q>
        <Q q="What if you are not seated with your travel companion?">
          <p>
            We apologize for the inconvenience. We will make every effort to ensure that you are seated
            together. Please contact Lynn at <a href={LINKS.airEmail}>groupair.gra@altour.com</a> for
            assistance.
          </p>
        </Q>
        <Q q="What if you are departing or returning from a different airport than indicated on your ticket?">
          <p>
            Please email <a href={LINKS.srsEmail}>SRS@thegragroup.com</a> with the details of the new airport,
            and we will assist in making the necessary adjustments.
          </p>
        </Q>
        <Q q="What if you are traveling on dates other than February 2-7, 2027?">
          <p>
            Kindly email <a href={LINKS.srsEmail}>SRS@thegragroup.com</a> with your actual travel dates, and we
            will update your itinerary accordingly.
          </p>
        </Q>
        <Q q="How can you add additional nights to the beginning or end of your trip?">
          <p>
            Please email <a href={LINKS.srsEmail}>SRS@thegragroup.com</a> with the number of additional nights
            you wish to include. We will inform you of the costs associated with modifying your flights and
            extending your hotel reservation.
          </p>
        </Q>
        <Q q="What if there is a discrepancy between the name on my ticket and my passport?">
          <p>
            Please email <a href={LINKS.srsEmail}>SRS@thegragroup.com</a> with the correct spelling of your
            name. We will then ensure that the necessary corrections are made.
          </p>
        </Q>
        <Q q="What should you do if you can no longer go on the trip?">
          <p>Please contact your sales representative to discuss the next steps.</p>
        </Q>

        <h2>Dining</h2>
        <Q q="Does the resort take dinner reservations?">
          <p>No, this resort does not require dinner reservations:</p>
          <ul>
            <li>Allora - Italian Cuisine</li>
            <li>Barefoot Grill– Light Lunch Specialties</li>
            <li>Bamboo – Southeast Asian cuisine</li>
            <li>Bisou – French Cuisine</li>
            <li>Dos Almas – Mexican Cuisine</li>
            <li>Ember - Fire Kitchen</li>
            <li>Market Café - International Buffet</li>
            <li>Seasoul - Fresh Seafood</li>
            <li>Suki - Pan-Asian Cuisine</li>
          </ul>
        </Q>

        <h2>Rooms:</h2>
        <Q q="Who should I contact if I have questions regarding the rooms?">
          <p>
            For room-related inquiries, please use the contact us link or email{" "}
            <a href={LINKS.srsEmail}>SRS@thegragroup.com</a> with your question.
          </p>
        </Q>

        <h2>Transportation:</h2>
        <Q q="Will transportation be provided to and from the airport?">
          <p>
            Yes, your transportation has been arranged to and from the resort on the dates of group arrival
            and departure. Any additional transportation requests will incur an extra charge. Transportation
            for those doing pre or post nights is not included.
          </p>
        </Q>

        <h2>General:</h2>
        <Q q="When will I receive my travel information">
          <p>Trips wallets with all of your travel details will be mailed out on January 6th.</p>
        </Q>
        <Q q="What is included in the trip?">
          <ul>
            <li>Round-trip airfare</li>
            <li>Round-trip transportation to and from the resort</li>
            <li>5 nights of room accommodation</li>
            <li>Hospitality desk staffed daily by The GRA Group</li>
            <li>Breakfast, lunch, dinner & snacks in Hotel outlets</li>
            <li>Selected international liquors, local beers, and local brand alcoholic and non-alcoholic drinks</li>
            <li>24-hour room service</li>
            <li>Mini Bar Drinks (No charge for mini bar or 1st refill/day. There is a charge for 2nd refill)</li>
            <li>Attentive concierge services, daily refreshed mini-bar, and daily maid service</li>
            <li>Complimentary Wi-Fi in all rooms and public areas</li>
          </ul>
        </Q>
        <Q q="What additional costs should I be aware of?">
          <p>Including but not limited to:</p>
          <ul>
            <li>Services at the world-class Spa and Beauty Salon</li>
            <li>Golf, greens fees, cart, F&B cart, driving range, club or shoe rentals</li>
            <li>Gift shop, coffee lounge, & stores</li>
            <li>Motorized water and land sports (ATV’s, Jet Skis, etc.)</li>
            <li>Lessons/Clinics: tennis, water sports, scuba, golf</li>
            <li>Bottles of wine or liquor</li>
            <li>Telephone usage</li>
            <li>Laundry and dry-cleaning services</li>
            <li>Medical services</li>
            <li>Additional mini bar refills (1st refill/day is included)</li>
          </ul>
        </Q>

        <a className="btn btn-questions" href={LINKS.moreQuestions} target="_blank" rel="noreferrer">
          Still Have Questions? Click Here!
        </a>

        <p className="fine-print">
          SRS and its’ affiliates act only as an agent for the services furnished as such. SRS does not
          provide liability insurance for protection of individuals who may participate in the trip program.
          Participant’s hereby release SRS from any lost, cost, injury, expense or damage to persons or
          property which results directly or indirectly from any act, whether negligent or otherwise, of
          commission or omission (including but not limited to delays) of any person, firm or corporation which
          provides products or services in connection with the trip; including but not limited to
          transportation services, lodging, food and beverage, excursions, sightseeing, luggage handling, tour
          guiding or escorting.
        </p>
      </div>
    </article>
  );
}
