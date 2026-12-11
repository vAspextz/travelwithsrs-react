import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <article className="inner-page">
      <header className="inner-hero">
        <div className="container">
          <h1>Page not found</h1>
        </div>
      </header>
      <div className="section">
        <div className="container inner-copy">
          <p>That address is not part of this trip site.</p>
          <p>
            <Link to="/">Back to Home</Link>
          </p>
        </div>
      </div>
    </article>
  );
}
