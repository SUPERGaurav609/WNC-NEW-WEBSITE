import { useState } from "react";
import { FaArrowRight, FaPlus } from "react-icons/fa";
import ScrollReveal from "./ScrollReveal";

export default function ContactFAQ() {
  const [openIndex, setOpenIndex] = useState(0); // First item open by default

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  const faqs = [
    {
      number: "01",
      question: "How do we start a project?",
      answer:
        "Starting is simple. Fill out our project enquiry form or reach out directly via WhatsApp or phone. Our team in Doha will schedule a discovery consultation to understand your requirements, agree on the project scope, and provide a clear proposal with transparent pricing and milestones before any work begins.",
    },
    {
      number: "02",
      question: "How much will my project cost?",
      answer:
        "Project costs depend on your specific scope, features, and technology stack. We provide transparent, itemized milestone proposals with no hidden fees—whether you need a bespoke corporate website, an e-commerce platform, a mobile application, branding identity, or a full digital marketing campaign.",
    },
    {
      number: "03",
      question: "Can I see projects relevant to my business?",
      answer:
        "Yes, absolutely! We have delivered high-performing digital solutions for businesses across Qatar and the GCC—including healthcare, retail, real estate, hospitality, construction, and corporate services. Explore our Projects section or ask our team for custom case studies tailored to your industry.",
    },
    {
      number: "04",
      question: "Do you provide support after launch?",
      answer:
        "Yes, we believe in lasting partnerships. Every build comes with post-launch warranty and technical support. In addition, we offer ongoing maintenance packages, cloud server management, security updates, and performance marketing (SEO, paid Google/Meta ads, social media management) to ensure your business keeps growing.",
    },
    {
      number: "05",
      question: "Where is your team based? Can we meet in Doha?",
      answer:
        "Our team is based locally in Doha, Qatar at Central Complex, B Ring Road. We welcome clients for in-person meetings at our office, or our specialists can visit your company anywhere in Doha to discuss your requirements.",
    },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#faf9f6] relative overflow-hidden border-t border-gray-100">
      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-20 items-start">
          
          {/* LEFT COLUMN: Section Title, Subtitle & Action */}
          <ScrollReveal direction="left" className="lg:col-span-5 text-left">
            {/* Eyebrow Tag */}
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold tracking-wider uppercase text-[#076950] mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#076950]"></span>
              <span>GOOD QUESTIONS</span>
            </div>

            {/* Display Heading */}
            <h2
              style={{ fontFamily: "'Roboto', 'Roboto Variable', sans-serif" }}
              className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#0f172a] tracking-tight leading-[1.15] mb-4 font-roboto"
            >
              Questions before <br className="hidden sm:inline" />
              you get started.
            </h2>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-gray-600 mb-8 font-normal leading-relaxed max-w-sm">
              Still have a question? We&apos;re always happy to talk.
            </p>

            {/* Ask our team Button */}
            <div className="pt-2">
              <a
                href="https://wa.me/97431171127"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3.5 px-7 py-3.5 rounded-lg bg-[#0b132b] hover:bg-[#076950] text-white font-bold text-sm sm:text-base shadow-lg hover:shadow-xl transition-all duration-300 group hover:scale-[1.01] active:scale-[0.99]"
              >
                <span>Ask our team</span>
                <span className="w-7 h-7 rounded-lg bg-[#076950] group-hover:bg-white text-white group-hover:text-[#076950] flex items-center justify-center text-xs transition-colors">
                  <FaArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
                </span>
              </a>
            </div>
          </ScrollReveal>

          {/* RIGHT COLUMN: Accordion FAQ List */}
          <ScrollReveal direction="right" delay={0.1} className="lg:col-span-7 w-full">
            <div className="border-t border-gray-200/90 divide-y divide-gray-200/90">
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index;
                return (
                  <div key={index} className="transition-colors duration-200">
                    <button
                      type="button"
                      onClick={() => toggleFAQ(index)}
                      className="w-full py-5 sm:py-6 flex items-center justify-between text-left group cursor-pointer focus:outline-none"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-center gap-3 sm:gap-4 pr-4 min-w-0">
                        {/* Number */}
                        <span className="text-xs sm:text-sm font-bold text-[#076950] shrink-0 w-6">
                          {faq.number}
                        </span>

                        {/* Question */}
                        <h3 className="text-base sm:text-lg font-bold text-[#0f172a] group-hover:text-[#076950] transition-colors">
                          {faq.question}
                        </h3>
                      </div>

                      {/* Expand / Collapse Icon */}
                      <div className="w-8 h-8 rounded-full bg-gray-100 group-hover:bg-emerald-50 text-gray-500 group-hover:text-[#076950] flex items-center justify-center shrink-0 transition-colors">
                        <FaPlus
                          className={`w-3.5 h-3.5 transition-transform duration-300 ${
                            isOpen ? "rotate-45 text-[#076950]" : ""
                          }`}
                        />
                      </div>
                    </button>

                    {/* Collapsible Answer */}
                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100 pb-5 sm:pb-6"
                          : "grid-rows-[0fr] opacity-0 pb-0"
                      }`}
                    >
                      <div className="overflow-hidden pl-9 sm:pl-10 pr-4 sm:pr-8">
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-normal">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}
