import React, { useState } from 'react';

const FAQItem = ({ 
  question, 
  answer, 
  isOpen, 
  onToggle 
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) => {
  return (
    <div className="w-full max-md:max-w-full">
      <button
        onClick={onToggle}
        className="justify-between items-center border bg-[#503B23] flex w-full gap-[40px_100px] flex-wrap px-6 py-4 border-solid border-[#503B23] max-md:max-w-full max-md:px-5 hover:bg-[#6b4d2f] transition-colors"
        aria-expanded={isOpen}
      >
        <div className="self-stretch flex min-w-60 items-stretch text-xl text-white font-normal my-auto">
          <div className="min-w-60">
            <div className="text-xl font-normal leading-[30px]">
              {question}
            </div>
          </div>
        </div>
        <div className="self-stretch flex h-3.5 w-3.5 my-auto">
          <div className="min-h-4 w-3.5 pt-0.5">
            <div className="flex w-3.5">
              <img
                src={isOpen 
                  ? "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/ffb20aa812afd7909a86bbc0642ef1530092afe0?placeholderIfAbsent=true"
                  : "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/97778549d89fd280af98949c3850cfab81fa6f1f?placeholderIfAbsent=true"
                }
                className="aspect-[1] object-contain w-3.5"
                alt={isOpen ? "Collapse" : "Expand"}
              />
            </div>
          </div>
        </div>
      </button>
      {isOpen && (
        <div className="items-stretch border flex w-full flex-col text-base text-[#503b23] font-normal leading-6 justify-center px-8 py-6 border-solid border-[#503B23] max-md:max-w-full max-md:px-5">
          <div className="max-w-full w-[597px]">
            <p className="text-base font-normal leading-6 max-md:max-w-full">
              {answer}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqData = [
    {
      question: "Do I need a consultation before treatment?",
      answer: "Yes. Every client begins with a consultation to ensure your treatment plan matches your skin type, goals, and comfort level."
    },
    {
      question: "How long does a typical session take?",
      answer: "Treatment sessions typically range from 30 minutes to 2 hours, depending on the specific procedure. During your consultation, we'll provide you with an accurate time estimate for your chosen treatment."
    },
    {
      question: "Are the results permanent?",
      answer: "Results vary depending on the treatment type. Some procedures like laser treatments offer long-lasting results, while others like injectables may require maintenance sessions every 3-6 months. We'll discuss expected duration during your consultation."
    },
    {
      question: "What if I need to reschedule?",
      answer: "We understand that schedules can change. Please contact us at least 24 hours in advance to reschedule your appointment without any cancellation fees. Same-day cancellations may incur a fee."
    }
  ];

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="justify-between items-stretch flex w-full gap-[40px_78px] flex-wrap px-10 py-20 max-md:max-w-full max-md:px-5">
      <div className="min-w-60 text-base text-[#503b23] font-normal w-[442px] gap-5 max-md:max-w-full">
        <div className="w-full whitespace-nowrap uppercase tracking-[2px] max-md:max-w-full">
          <h2 className="text-base font-normal leading-6 tracking-[2px] max-md:max-w-full">
            FAQ
          </h2>
        </div>
        <div className="w-full text-[68px] leading-[68px] mt-5 max-md:max-w-full max-md:text-[40px] max-md:leading-[45px]">
          <h3 className="text-[68px] font-normal leading-[68px] max-md:max-w-full max-md:text-[40px] max-md:leading-[45px]">
            Everything you
            <br />
            need to know.
          </h3>
        </div>
        <div className="max-w-[442px] w-full leading-6 mt-5 max-md:max-w-full">
          <p className="text-base font-normal leading-6 max-md:max-w-full">
            Here are some of the most common questions our clients
            <br />
            ask before starting their treatments — so you can feel fully
            <br />
            informed and confident every step of the way.
          </p>
        </div>
      </div>
      
      <div className="min-w-60 w-[663px] max-md:max-w-full">
        <div className="w-full gap-5 max-md:max-w-full">
          {faqData.map((faq, index) => (
            <div key={index} className={index > 0 ? "mt-5" : ""}>
              <FAQItem
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onToggle={() => handleToggle(index)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
