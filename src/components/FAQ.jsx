import { useState } from 'react';

const faqs = [
  {
    question: 'Is there a rain date if the weather is bad?',
    answer:
      'No, there is no alternate rain date. The event will be held as planned on April 12th at Durga Mandir regardless of weather. Please dress appropriately for the season.',
  },
  {
    question: 'Is there adequate parking available?',
    answer:
      'Yes, there is adequate parking available at and near Durga Mandir. Please arrive a few minutes early if you can, as the evening is expected to be well attended.',
  },
  {
    question: 'Is this event open to everyone?',
    answer:
      'Absolutely. All family members, friends, and well-wishers are warmly welcome to join us in paying tribute to Sh. Hari Krishna Bhansali and seeking Mata Rani\'s blessings.',
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section className="section section--alt" id="faq">
      <div className="inner">
        <div className="section-header section-header--centered">
          <span className="section-tag">FAQ</span>
          <h2 className="section-title">Questions & Answers</h2>
          <p className="section-desc">
            A few things you may want to know before you arrive.
          </p>
        </div>
        <div className="faq__list">
          {faqs.map((item, i) => (
            <div
              className={`faq__item${openIndex === i ? ' faq__item--open' : ''}`}
              key={i}
            >
              <button
                className="faq__question"
                onClick={() => toggle(i)}
                aria-expanded={openIndex === i}
              >
                <span className="faq__question-text">{item.question}</span>
                <span className="faq__icon">+</span>
              </button>
              <div className="faq__answer">
                <div className="faq__answer-inner">{item.answer}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
