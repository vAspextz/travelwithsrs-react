export default function ContentPage({ title, note }) {
  return (
    <article className="inner-page">
      <header className="inner-hero">
        <div className="container">
          <h1>{title}</h1>
        </div>
      </header>
      <div className="section">
        <div className="container inner-copy">
          <p>{note}</p>
        </div>
      </div>
    </article>
  );
}
