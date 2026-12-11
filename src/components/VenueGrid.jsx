export default function VenueGrid({ items }) {
  return (
    <div className="venue-grid">
      {items.map((item) => (
        <article className="venue-card" key={item.title}>
          {item.image ? <img src={item.image} alt="" /> : null}
          <h3>{item.title}</h3>
          {item.meta ? <p className="venue-meta">{item.meta}</p> : null}
          {item.lines.map((line) => (
            <p key={line} className={line.startsWith("**") ? "venue-strong" : undefined}>
              {line.replace(/^\*\*/, "")}
            </p>
          ))}
        </article>
      ))}
    </div>
  );
}

export function Banner({ image, title, kicker }) {
  return (
    <header className="banner" style={{ backgroundImage: `url(${image})` }}>
      <div className="container">
        {kicker ? <p className="banner-kicker">{kicker}</p> : null}
        <h1>{title}</h1>
      </div>
    </header>
  );
}
