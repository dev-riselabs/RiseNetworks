import React, { useState } from 'react'
import { PageHero } from '../components/ui/PageHero'
import { CtaCard } from '../components/ui/CtaCard'

interface FaqItem {
  question: string
  answer: string
}

interface FaqSection {
  id: string
  title: string
  color: string
  items: FaqItem[]
}

export const Faq: React.FC = () => {
  const [openKey, setOpenKey] = useState<string | null>(null)

  const faqSections: FaqSection[] = [
    {
      id: 'general',
      title: 'General',
      color: '#EE7747',
      items: [
        {
          question: 'Where is Rise Networks based, and do you operate beyond Nigeria?',
          answer:
            'Our headquarters is in Lagos, Nigeria, but we offer our courses and training virtually. However, our programs, research, and collaborations extend across Africa and globally through strategic partnerships.',
        },
        {
          question: 'How is Rise Networks different from other technology or training organizations?',
          answer:
            'Unlike many training-only outfits, Rise Networks works at the intersection of research, training, policy, and advisory. We not only train AI talent but also shape frameworks, build tools, and advise diverse institutions, industries and sectors to ensure ethical, inclusive, and impactful AI adoption.',
        },
        {
          question: 'How does Rise Networks ensure ethical AI?',
          answer:
            'At Rise Networks, ethics is at the heart of our work. We embed fairness, accountability, accuracy, transparency, and inclusivity into all our AI research, training, and solutions. We also advocate for strong policies and governance frameworks to prevent bias and misuse, ensuring AI is developed responsibly.',
        },
        {
          question: 'How can organizations or governments collaborate with you?',
          answer:
            'We welcome collaborations with organizations, institutions, and governments that want to apply data and AI for development. Partnerships may include joint research, workforce training, policy advocacy, co-created projects, or consulting. To explore opportunities, email us at comms@risenetworks.org.',
        },
        {
          question: 'How can I stay updated on Rise Networks’ opportunities?',
          answer:
            'Subscribe to our newsletter, follow us on social media, and check our website regularly for announcements on programs, events, and new opportunities.',
        },
      ],
    },
    {
      id: 'programs',
      title: 'Programs &\nServices',
      color: '#0B996E',
      items: [
        {
          question: 'What kind of training programs does Rise Networks offer?',
          answer:
            'We offer intensive programs in Artificial Intelligence and data, which stretch to fields in Data Science, Machine Learning, Cloud Computing, and other emerging technologies, tailored to equip learners with job-ready and innovation-driven skills. This also applies to captains of industry and professionals in diverse sectors beyond tech.',
        },
        {
          question: 'Who can join your programs?',
          answer:
            'Our programs are open to students, university graduates, early-career professionals, entrepreneurs, organizations, and governments interested in acquiring AI and data-driven skills.',
        },
        {
          question: 'What does “Data and Artificial Intelligence for Development” mean?',
          answer:
            'It means using the power of AI and data technologies to solve real societal challenges such as education, health, jobs, and governance while advancing Africa’s competitiveness in the global digital economy.',
        },
        {
          question: 'Do you offer virtual or hybrid learning?',
          answer:
            'Our programs are offered virtually to ensure accessibility and scalability across Nigeria and beyond — while maintaining the same high standards of learning.',
        },
        {
          question: 'How can I apply for Rise Networks’ training, fellowships, or capacity-building programs?',
          answer:
            'Applications are announced on our website and official social media channels. Interested individuals can apply online by following the instructions on each program’s call for applications.',
        },
        {
          question: 'What industries or sectors do you focus on with your AI and data programs?',
          answer:
            'Our work cuts across diverse sectors, including education, health, agriculture, governance, financial inclusion, and creative industries, anywhere AI and data can accelerate human development.',
        },
        {
          question: 'What does your advisory and consulting service cover?',
          answer:
            'We support governments, corporations, and development institutions with policy design, digital transformation, workforce reskilling, AI strategy, and ethical governance frameworks.',
        },
      ],
    },
    {
      id: 'impact',
      title: 'Impact &\nMission',
      color: '#0284C7',
      items: [
        {
          question: 'How is Rise Networks contributing to building Africa’s next generation of AI talent?',
          answer:
            'We train, mentor, and empower young Africans with technical and ethical AI skills, while creating opportunities for them to innovate and compete on a global stage.',
        },
        {
          question: 'What are some success stories or impact highlights from your work?',
          answer:
            'Over the years, we have trained thousands of young Nigerians, advised international organizations, contributed to policy dialogues, and launched projects that showcase Africa’s ability to lead in ethical AI and digital innovation.',
        },
      ],
    },
    {
      id: 'partnerships',
      title: 'Partnerships &\nCollaboration',
      color: '#A9518B',
      items: [
        {
          question: 'How can I stay updated on Rise Networks’ events, projects, and opportunities?',
          answer:
            'Follow us on our official social media handles and subscribe to our newsletter via our website to receive updates.',
        },
        {
          question: 'Do you provide scholarships, grants, or financial aid for your programs?',
          answer:
            'Yes, some of our programs are fully or partially funded through scholarships and partnerships to ensure inclusivity for talented individuals who may lack financial resources.',
        },
        {
          question: 'How can individuals or organizations support Rise Networks’ mission?',
          answer:
            'You can support by participating in our events, sponsoring our programs, offering financial support, subscribing to our Newsletter or amplifying our initiatives on your media platforms to reach more people. Please send an email to comms@risenetworks.org to start the process.',
        },
        {
          question: 'Who should I contact for media, speaking engagements, or press inquiries?',
          answer:
            'Please reach out to our communications team via comms@risenetworks.org.',
        },
      ],
    },
  ]

  const toggleAccordion = (key: string) => {
    setOpenKey(openKey === key ? null : key)
  }

  return (
    <div className="w-full bg-white">
      {/* Hero Section */}
      <PageHero
        title={
          <>
            Frequently Asked <br />
            Questions
          </>
        }
        subtitle="Got Questions? Here are your answers"
      />

      {/* FAQ Sections List */}
      <section className="w-full py-10 sm:py-16 lg:py-24">
        <div className="max-w-[95vw] lg:max-w-[92vw] xl:max-w-[80vw] mx-auto px-6 sm:px-8 lg:px-12 flex flex-col space-y-12 sm:space-y-20 lg:space-y-32">
          {faqSections.map((section) => (
            <div
              key={section.id}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-8 lg:gap-16 items-start"
            >
              {/* Left Column: Category Name */}
              <div className="md:col-span-4 lg:col-span-4 sticky top-28">
                <h2
                  className="font-bricolage text-2xl sm:text-4xl lg:text-[40px] font-medium tracking-tight whitespace-pre-line leading-tight"
                  style={{ color: section.color }}
                >
                  {section.title}
                </h2>
              </div>

              {/* Right Column: Accordion Questions */}
              <div className="md:col-span-8 lg:col-span-8 divide-y divide-neutral-200 border-t border-b border-neutral-200">
                {section.items.map((item, idx) => {
                  const itemKey = `${section.id}-${idx}`
                  const isOpen = openKey === itemKey

                  return (
                    <div key={idx} className="py-5 sm:py-6 transition-colors">
                      <button
                        type="button"
                        onClick={() => toggleAccordion(itemKey)}
                        className="w-full flex items-center justify-between gap-6 text-left cursor-pointer group"
                        aria-expanded={isOpen}
                      >
                        <span className="font-sans text-base sm:text-lg lg:text-[19px] font-normal text-dark group-hover:text-primary transition-colors leading-snug">
                          {item.question}
                        </span>
                        <span
                          className={`shrink-0 text-2xl font-light transition-all duration-500 ease-in-out transform ${
                            isOpen
                              ? 'rotate-[360deg] text-primary'
                              : 'rotate-0 text-neutral-500 group-hover:text-dark'
                          }`}
                        >
                          {isOpen ? (
                            <svg
                              className="w-5 h-5"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M6 18L18 6M6 6l12 12"
                              />
                            </svg>
                          ) : (
                            <svg
                              className="w-5 h-5"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M12 4v16m8-8H4"
                              />
                            </svg>
                          )}
                        </span>
                      </button>

                      {/* Smooth Collapsible Answer Container */}
                      <div
                        className={`grid transition-all duration-300 ease-in-out ${
                          isOpen
                            ? 'grid-rows-[1fr] opacity-100 mt-3.5'
                            : 'grid-rows-[0fr] opacity-0 mt-0 pointer-events-none'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="pr-8 text-sm sm:text-base text-muted font-normal leading-relaxed">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}

          {/* Still Have Questions Section */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-16 items-start pt-8">
            {/* Left Column */}
            <div className="md:col-span-4 lg:col-span-4">
              <h2 className="font-bricolage text-3xl sm:text-4xl lg:text-[38px] font-medium tracking-tight text-dark leading-tight">
                Still have <br />
                questions?
              </h2>
            </div>

            {/* Right Column */}
            <div className="md:col-span-8 lg:col-span-8 flex items-center">
              <p className="font-sans text-base sm:text-lg lg:text-[19px] text-dark font-normal leading-relaxed">
                Reach us anytime at{' '}
                <a
                  href="mailto:people@risenetworks.org"
                  className="text-[#EE7747] underline underline-offset-4 decoration-[#EE7747]/60 hover:decoration-[#EE7747] font-medium"
                >
                  people@risenetworks.org
                </a>{' '}
                or message us on WhatsApp at{' '}
                <a
                  href="https://wa.me/2347060545018"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#EE7747] underline underline-offset-4 decoration-[#EE7747]/60 hover:decoration-[#EE7747] font-medium"
                >
                  +234 706 054 5018
                </a>{' '}
                for instant support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ready to Shape Africa's Tech Future CTA Card overlapping into Footer */}
      <CtaCard overlapFooter={true} />
    </div>
  )
}

export default Faq
