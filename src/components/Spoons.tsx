const PUBS = [
  ["The Thomas Ingoldsby", "Canterbury", "pink"],
  ["The West Gate Inn", "Canterbury", "lime"],
  ["The Railway", "Rainham", "blue"],
  ["The Barrel Vault", "St Pancras, London", "yellow"],
  ["The Hengler\u2019s Circus", "Glasgow", "lilac"],
  ["The Booking Office", "Edinburgh", "green"],
] as const;

/** One drip mat per Wetherspoons visited, and the usual order. */
export default function Spoons() {
  return (
    <section className="spoons" aria-labelledby="spoons-h">
      <div className="spoons-head">
        <svg viewBox="0 0 64 96" width="64" height="96" aria-hidden>
          <path d="M42 4 33 80" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />
          <path d="M11 30h42l-4 56a5 5 0 0 1-5 4H20a5 5 0 0 1-5-4Z" fill="#d3264b" opacity=".88" />
          <rect x="18" y="35" width="14" height="14" rx="3" fill="#fff" opacity=".5" transform="rotate(-12 25 42)" />
          <rect x="32" y="44" width="14" height="14" rx="3" fill="#fff" opacity=".4" transform="rotate(14 39 51)" />
          <path d="M9 14h46l-5 72a6 6 0 0 1-6 5H20a6 6 0 0 1-6-5Z" fill="none" stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="53" cy="16" r="9" fill="#c9e265" stroke="var(--ink)" strokeWidth="2" />
          <path d="M53 9v14M46 16h14" stroke="var(--ink)" strokeWidth="1.2" />
        </svg>
        <div>
          <h2 id="spoons-h">Spoons so far</h2>
          <p>
            Wetherspoons is a monument of British culture, so I&rsquo;m collecting them. Six so far, from Canterbury to
            Edinburgh. Usual order: a vodka cranberry.
          </p>
        </div>
      </div>
      <ul className="mats rv-list">
        {PUBS.map(([name, town, tone]) => (
          <li key={name} className={`mat rv t-${tone}`}>
            <b>{name}</b>
            <span>{town}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
