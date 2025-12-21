'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

type FAQItem = {
  question: string;
  answer: string;
};

const FAQComponent = ({ faqs }: { faqs: FAQItem[] }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => (
        <div 
          key={index} 
          className="border border-slate-200 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-md"
        >
          <button
            className="w-full flex justify-between items-center p-5 text-left bg-white hover:bg-slate-50 transition-colors duration-200"
            onClick={() => toggleFAQ(index)}
            aria-expanded={openIndex === index}
          >
            <span className="font-bold text-slate-800">{faq.question}</span>
            {openIndex === index ? (
              <ChevronUp className="text-slate-600" />
            ) : (
              <ChevronDown className="text-slate-600" />
            )}
          </button>
          
          <div
            className={`overflow-hidden transition-all duration-300 ${
              openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <div className="p-5 bg-slate-50 text-slate-600 border-t border-slate-200">
              {faq.answer}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FAQComponent;