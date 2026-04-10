const schedule = [
  {
    time: '5:00 PM',
    session: 'Gathering & Welcome',
    detail: 'Guests arrive, settle in, and come together in a spirit of devotion and remembrance.',
  },
  {
    time: '5:15 PM',
    session: 'Keertan — Devotional Bhajans',
    detail: 'Pandit ji leads a soulful session of bhajans and keertan in honour of Mata Rani and in memory of Sh. Hari Krishna Bhansali.',
  },
  {
    time: '6:30 PM',
    session: 'Puja Ceremony',
    detail: 'A heartfelt puja is performed, offering prayers and gratitude to Mata Rani.',
  },
  {
    time: '7:15 PM',
    session: 'Prasad Distribution',
    detail: 'Prasad is shared with all attendees as a blessing to close the evening.',
  },
];

function Program() {
  return (
    <section className="section section--alt" id="program">
      <div className="inner">
        <div className="section-header section-header--centered">
          <span className="section-tag">Schedule</span>
          <h2 className="section-title">Evening Program</h2>
          <p className="section-desc">
            A peaceful and devotional evening — here is how the Chowki will unfold.
          </p>
        </div>
        <div className="program__list">
          {schedule.map((item, i) => (
            <div className="program__item" key={i}>
              <div className="program__time">{item.time}</div>
              <div className="program__dot" />
              <div className="program__body">
                <div className="program__session">{item.session}</div>
                <div className="program__detail">{item.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Program;
