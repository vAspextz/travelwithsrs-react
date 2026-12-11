import { Link } from "react-router-dom";
import { LINKS } from "../data/links";

export default function Footer() {
  return (
    <footer className="site-footer">
      <section className="section section-small">
        <div className="container">
          <hr className="divider" />
          <div className="passport-row">
            <div className="passport-copy">
              <p>
                <strong>NOTE</strong>: U.S. citizens must present a <strong>valid passport book</strong> for
                this trip. Allow up to eight weeks to obtain a new or renewed passport.{" "}
                <strong>
                  <em>
                    Your passport MUST have at least six (6) months validity from the date you will be
                    returning to the United States.
                  </em>
                </strong>{" "}
                Please refer to The U.S. Department of State website for additional information on obtaining
                a passport{" "}
                <a href={LINKS.stateDepartment} target="_blank" rel="noreferrer">
                  www.travel.state.gov
                </a>
                .
              </p>
            </div>
            <img className="passport-art" src="/images/passport.svg" alt="" />
          </div>

          <h2 className="covid-title">Notice on COVID-19</h2>
          <div className="covid-copy">
            <p>
              Please understand the contagious nature of COVID-19 and by entering the airplane to embark on
              this trip you voluntarily assume the risk that you may be exposed to or infected by COVID-19
              while traveling. Such exposure or infection may result in personal injury, illness, permanent
              disability, and possible death. By embarking on this journey you voluntarily agree to assume
              all of the foregoing risks and accept sole responsibility for any injury to yourself
              (including, but not limited to, personal injury, disability, and death), illness, damage, loss,
              claim, liability, or expense, of any kind.
            </p>
            <p>
              As travel opens around the world, all destinations, airports, air carriers, hotels,
              restaurants, transfer companies, car rental companies, shops and excursions have established
              COVID-19 safety measures and precautions which may change from day to day. These safety
              measures may include, but are not limited to: curfews, attraction closings and reduced hours,
              size of group gatherings, social distancing requirements, health screenings, self-quarantine
              requirements and COVID test results. By embarking on this trip, you agree that you are
              ultimately responsibility for yourself and your traveling party to have all the necessary
              provisions for travel (such as COVID test results, pre-travel questionnaires, etc.) Moreover,
              you understand that you are responsible for the necessary documents (such as COVID test
              results, pre-travel questionnaires, etc.) considering COVID-19, in order to travel to the above
              stated destination.
            </p>
          </div>
        </div>
      </section>

      <section className="footer-bar">
        <div className="container footer-bar-grid">
          <img src="/images/gra-mark.svg" alt="The GRA Group" />
          <p>
            Copyright 2024 - <a href={LINKS.graGroup}>The GRA Group</a>
          </p>
          <Link to="/" aria-label="SRS Distribution Trip Site">
            <img src="/images/srs-mark.svg" alt="" />
          </Link>
        </div>
      </section>
    </footer>
  );
}
