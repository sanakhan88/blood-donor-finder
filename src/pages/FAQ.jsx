import { useState } from "react";
import PageTransition from "../components/PageTransition";

function FAQ() {
  const [open, setOpen] = useState(null);

  const faqData = [
    {
      question: "Who can donate blood?",
      answer:
        "Healthy people between 18 and 60 years old with suitable weight can donate blood.",
    },
    {
      question: "How often can I donate blood?",
      answer:
        "Generally, you can donate whole blood every 3 months.",
    },
    {
      question: "Is blood donation safe?",
      answer:
        "Yes. Blood donation is completely safe because sterile and disposable equipment is used.",
    },
    {
      question: "How long does blood donation take?",
      answer:
        "The complete process usually takes about 15 to 20 minutes.",
    },
    {
      question: "Who can receive my blood?",
      answer:
        "Your blood may help accident victims, surgery patients, cancer patients, and many others.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpen(open === index ? null : index);
  };

  return (
    <PageTransition>
    <div className="faq-container">

      <h1>Frequently Asked Questions</h1>

      {faqData.map((item, index) => (
        <div className="faq-item" key={index}>

          <div
            className="faq-question"
            onClick={() => toggleFAQ(index)}
          >
            <h3>{item.question}</h3>
            <span>{open === index ? "-" : "+"}</span>
          </div>

          {open === index && (
            <p className="faq-answer">
              {item.answer}
            </p>
          )}

        </div>
      ))}

    </div>
    </PageTransition>
  );
}

export default FAQ;