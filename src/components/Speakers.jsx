const leaders = [
  {
    initials: '🪔',
    name: 'Pandit Ji',
    title: 'Ceremony Leader',
    company: 'Durga Mandir',
    bio: 'Pandit ji will lead the evening with devotional bhajans, keertan, and the puja ceremony, guiding all in prayer and song.',
    color: '#f97316',
    isEmoji: true,
  },
];

function Speakers() {
  return (
    <section className="section section--white" id="speakers">
      <div className="inner">
        <div className="section-header section-header--centered">
          <span className="section-tag">Ceremony Leader</span>
          <h2 className="section-title">Leading the Evening</h2>
          <p className="section-desc">
            The Chowki will be led with devotion and care by our respected Pandit ji.
          </p>
        </div>
        <div className="speakers__grid" style={{ maxWidth: '320px', margin: '0 auto' }}>
          {leaders.map((s, i) => (
            <div className="speaker-card" key={i}>
              <div
                className="speaker-card__avatar"
                style={{
                  background: s.isEmoji ? '#fef3c7' : s.color,
                  fontSize: s.isEmoji ? '2.2rem' : undefined,
                  border: s.isEmoji ? '2px solid #fed7aa' : undefined,
                }}
              >
                {s.initials}
              </div>
              <div className="speaker-card__name">{s.name}</div>
              <div className="speaker-card__title">{s.title}</div>
              <div className="speaker-card__company">{s.company}</div>
              <div className="speaker-card__bio">{s.bio}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Speakers;
