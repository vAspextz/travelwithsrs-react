import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <article className="section">
      <div className="container prose">
        <h1>Page not found</h1>
        <p>That address is not part of this trip site.</p>
        <p>
          <Link to="/">Back to Home</Link>
        </p>
      </div>
    </article>
  );
}
