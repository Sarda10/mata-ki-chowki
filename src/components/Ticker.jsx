const MESSAGE = 'Hare Krishna Hare Krishna, Krishna Krishna Hara Hare';

function Ticker() {
  // Repeat enough times to fill any screen width seamlessly
  const items = Array(8).fill(MESSAGE);

  return (
    <div className="ticker">
      <div className="ticker__track">
        {items.map((text, i) => (
          <span className="ticker__item" key={i}>
            {text}
            <span className="ticker__dot">🪷</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default Ticker;
