import React, { useState } from 'react';

const FAQSection = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleItem = (index) => {
    if (expandedIndex === index) {
      setExpandedIndex(null);
    } else {
      setExpandedIndex(index);
    }
  };

  const faqData = [
    {
      question: 'Why do I need to create an account?',
      answer: 'You do not need to create an account. You get generate a report every day if you like, but the added benefit of having an account is that you can save your reports, generate unlimited reports every day and use your own API keys to keep your costs much lower than if you signed up to a similar service.',
    },
    {
      question: 'How much does Serpalyser cost?',
      answer: 'Serpalyser is free to use. You can generate up to 3 reports a day without registering. If you require more reports, consider creating an account and adding your own API keys.',
    },
    {
      question: 'What metrics are available in the report?',
      answer: 'Serpalyser uses Natural language processing (NLP) to analyse the top search engine results pages to fetch the most popular keyword phrases, word count of each result and the content structure. We also use AI to generate related keywords you can consider in your content. All these metrics will help you to create better content.',
    },
    {
      question: 'Is it possible to download the report?',
      answer: 'Unfortunately, we haven\'t added that feature yet, but its on the road map becuase we know how important it might be share the results ',
    },
  ];

  return (
    <div className="accordion" id="faqAccordion">
      {faqData.map((item, index) => (
        <div className="accordion-item" key={index}>
          <h3 className="accordion-header" id={`faqHeading${index}`}>
            <button
              className={`accordion-button${expandedIndex === index ? '' : ' collapsed'}`}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target={`#faqCollapse${index}`}
              aria-expanded={expandedIndex === index ? 'true' : 'false'}
              aria-controls={`faqCollapse${index}`}
              onClick={() => toggleItem(index)}
            >
              {item.question}
            </button>
          </h3>
          <div
            id={`faqCollapse${index}`}
            className={`accordion-collapse collapse${expandedIndex === index ? ' show' : ''}`}
            aria-labelledby={`faqHeading${index}`}
            data-bs-parent="#faqAccordion"
          >
            <div className="accordion-body bg-light">
              {item.answer}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FAQSection;
