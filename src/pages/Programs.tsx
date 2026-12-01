import React, { useState, useEffect, useRef } from 'react'
import { PageHero } from '../components/ui/PageHero'
import { CtaCard } from '../components/ui/CtaCard'
import { InteractiveAccordion } from '../components/ui/InteractiveAccordion'
import { InteractiveFeatureList, type InteractiveItem } from '../components/ui/InteractiveFeatureList'

interface ProgramTrackCard {
  title: string
  description: string
  image: string
}

export const Programs: React.FC = () => {
  // Program Tracks slider state
  const sliderRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const programPillars = [
    {
      title: 'AI Skills Development & Inclusive Workforce Transformation',
      description:
        'We equip Nigerian youth, graduates, and professionals with cutting-edge AI, Machine Learning, and Data Science skills that are locally relevant and globally competitive. Our programs bridge academic knowledge with practical, market-ready expertise while preparing participants with soft skills in leadership, teamwork, and communication. We also champion diversity and inclusion by prioritizing access for women, underserved communities, and people with disabilities.',
    },
    {
      title: 'Industry Aligned Learning & Strategic Partnerships',
      description:
        'Our curriculum is continuously updated to reflect evolving technologies and labour market needs, supported by globally recognized certifications that enhance employability. By collaborating with multinational companies, government agencies, and local employers, we align training outcomes with real-world job opportunities.',
    },
    {
      title: 'Applied AI Research & Innovation',
      description:
        'Through our innovation labs, we drive applied AI research across critical sectors such as agriculture, healthcare, energy, and education. Participants develop AI-powered solutions to Nigeria and Africa’s pressing socio-economic challenges while we nurture entrepreneurship and indigenous innovation.',
    },
    {
      title: 'Policy Advocacy & Global Competitiveness',
      description:
        'We actively shape Nigeria’s AI and digital economy policies through thought leadership, conferences, and community engagement. Our work contributes to digital skills strategies and future-of-work frameworks, ensuring Africa’s voice is represented in global AI debates.',
    },
    {
      title: 'Tech Justice, Digital Rights & AI Safety',
      description:
        'We promote ethical technology use, AI safety, and governance by advocating for policies that protect privacy, freedom of expression, and democratic participation. Through research, advocacy, and stakeholder engagement, we advance digital rights, transparency, accountability, and inclusion.',
    },
  ]

  const ecosystemItems = [
    {
      title: 'Technical Programs',
      description:
        'We offer deep, professional-level Data and AI trainings that go far beyond introductory courses. Carefully designed for accessibility and affordability, equipping students, fresh graduates and youth corpers with hands-on skills in AI, machine learning, and data analytics.',
    },
    {
      title: 'Professional Programs',
      description:
        'Inspired by Singapore’s leading AI education frameworks, these programs target mid-level and senior professionals seeking to integrate AI into strategic decision-making, combining technical knowledge with managerial expertise to drive organizational transformation.',
    },
    {
      title: 'Industry Upskilling Programs',
      description:
        'Tailored to critical industries such as manufacturing, oil & gas, finance, and the public sector, focusing on bridging skills gaps and fostering innovation through hands-on projects, industry case studies, and expert mentorship.',
    },
    {
      title: 'Policy & Social Impact Programs',
      description:
        'Designed for regulators, policymakers, and public institutions, focusing on the ethical, legal, and societal dimensions of AI to leverage AI for governance, improve oversight, and design policies that maximize public benefit.',
    },
  ]

  const programTracks: ProgramTrackCard[] = [
    {
      title: 'Graduate\nDevelopment\nPrograms',
      description:
        'Deep, professional level AI and Data training designed for students, fresh graduates, and youth corps members. Participants gain hands on experience solving real world problems and building job ready portfolios.',
      image: '/images/scholarship_eligibility_img.jpg',
    },
    {
      title: 'Mid Level & Senior\nManagement\nPrograms',
      description:
        'AI strategy and leadership programs for decision makers integrating AI into organizational planning, innovation management, and digital transformation.',
      image: '/images/programs_1.jpg',
    },
    {
      title: 'Industry Upskilling\nPrograms',
      description:
        'Sector specific AI training tailored to manufacturing, oil and gas, finance, and the public sector, focused on operational optimization and innovation adoption.',
      image: '/images/programs_2.jpg',
    },
    {
      title: 'Government &\nPolicy\nPrograms',
      description:
        'Programs for regulators and public institutions addressing the ethical, legal, and societal dimensions of AI, ensuring responsible and impactful governance.',
      image: '/images/scholarship_eligibility_img.jpg',
    },
  ]

  const innovationPlatforms: InteractiveItem[] = [
    {
      title: 'AI Research',
      description:
        'Our research drives applied AI innovation with a focus on solving Africa-specific challenges. From large language models to next-generation AI systems, we explore cutting-edge technologies and methodologies that not only address local needs but also contribute to global AI knowledge and innovation.',
      image: '/images/our_program_innovation_impact_programs.png',
    },
    {
      title: 'Kokokah EdTech',
      description:
        'Kokokah is a next-generation, AI-powered EdTech platform from Nigeria, reimagining K–12 education across Sub-Saharan Africa. With offline-first, gamified, and culturally relevant learning, Kokokah breaks barriers of access, geography, and resources to deliver engaging, future-ready education.',
      image: '/images/our_program_innovation_impact_programs.png',
    },
    {
      title: 'Makemation',
      description:
        'Africa’s first groundbreaking feature film that highlights how young Africans—particularly girls and women—use AI and emerging technologies to solve some of the continent’s biggest problems, evolving into a powerful social impact and innovation platform.',
      image: '/images/our_program_innovation_impact_programs.png',
    },
  ]

  // Slider scroll management
  const updateScrollState = () => {
    if (sliderRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current
      setCanScrollLeft(scrollLeft > 10)
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10)
    }
  }

  useEffect(() => {
    updateScrollState()
    const currentRef = sliderRef.current
    if (currentRef) {
      currentRef.addEventListener('scroll', updateScrollState)
      window.addEventListener('resize', updateScrollState)
    }
    return () => {
      if (currentRef) {
        currentRef.removeEventListener('scroll', updateScrollState)
      }
      window.removeEventListener('resize', updateScrollState)
    }
  }, [])

  const handlePrev = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: -460, behavior: 'smooth' })
    }
  }

  const handleNext = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: 460, behavior: 'smooth' })
    }
  }

  return (
    <div className="w-full bg-white">
      {/* Hero Section */}
      <PageHero
        title="Our Programs"
        subtitle="Building talent, shaping policy, and advancing ethical AI across Africa."
      />

      {/* Our Program Pillars Section (#A9518B) */}
      <InteractiveAccordion
        title="Our Program Pillars"
        image="/images/our_program_img.png"
        imageAlt="Our Program Pillars"
        items={programPillars}
        activeBgColor="bg-program-pillar-active"
        className="border-b border-neutral-100"
      />

      {/* One Connected Ecosystem Section (#EE7747) */}
      <InteractiveAccordion
        title="One Connected Ecosystem"
        subtitle="Our programs connect technical training, professional growth, research and policy to prepare Africa to shape the future of AI."
        image="/images/partner_who_can_partner_img.png"
        imageAlt="One Connected Ecosystem"
        items={ecosystemItems}
        activeBgColor="bg-primary"
        imagePosition="right"
        className="border-b border-neutral-100"
      />

      {/* Program Tracks Slider Section */}
      <section className="w-full bg-white py-10 sm:py-16 lg:py-24 border-b border-neutral-100 overflow-hidden">
        <div className="max-w-[95vw] lg:max-w-[92vw] xl:max-w-[80vw] mx-auto px-6 sm:px-8 lg:px-12 w-full">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-12 lg:mb-16">
            <h2 className="font-bricolage text-2xl sm:text-5xl lg:text-[56px] font-medium text-dark tracking-tight leading-tight mb-2 sm:mb-4">
              Program Tracks
            </h2>
            <p className="font-sans text-sm sm:text-lg lg:text-xl text-neutral-700 font-normal leading-relaxed">
              Targeted programs designed for different career stages and sectors.
            </p>
          </div>

          {/* Horizontal Slider */}
          <div
            ref={sliderRef}
            className="flex items-center gap-4 sm:gap-8 overflow-x-auto scroll-smooth snap-x snap-mandatory py-2 sm:py-4 no-scrollbar [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {programTracks.map((card, idx) => (
              <div
                key={idx}
                className="shrink-0 snap-start w-[280px] sm:w-[360px] lg:w-[450px] h-[380px] sm:h-[480px] lg:h-[530px] rounded-[24px] sm:rounded-[28px] overflow-hidden relative shadow-md group select-none"
              >
                {/* Background Image */}
                <img
                  src={card.image}
                  alt={card.title.replace(/\n/g, ' ')}
                  className="w-full h-full object-cover rounded-[inherit] group-hover:scale-105 transition-transform duration-500"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-black/75 via-black/30 to-black/70 pointer-events-none transition-opacity duration-300" />

                {/* Card Title on top */}
                <div className="absolute top-0 left-0 right-0 p-6 sm:p-10 text-center z-10">
                  <h3 className="font-bricolage text-xl sm:text-3xl lg:text-[32px] font-medium text-white leading-snug tracking-tight whitespace-pre-line drop-shadow-sm">
                    {card.title}
                  </h3>
                </div>

                {/* Floating Bottom Description Card */}
                <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 p-4 sm:p-5 bg-white/95 backdrop-blur-md rounded-[18px] sm:rounded-[22px] shadow-lg border border-white/80 z-10">
                  <p className="font-sans text-xs sm:text-sm text-neutral-700 leading-relaxed font-normal">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Slider Controls (Bottom Right) */}
          <div className="flex items-center justify-end gap-3 mt-4 sm:mt-8 lg:mt-10">
            <button
              type="button"
              onClick={handlePrev}
              disabled={!canScrollLeft}
              aria-label="Previous slide"
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-neutral-300 hover:border-dark text-dark bg-white hover:bg-neutral-50 flex items-center justify-center transition-all duration-200 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed active:scale-95 shadow-xs"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={!canScrollRight}
              aria-label="Next slide"
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#141416] hover:bg-neutral-800 text-white flex items-center justify-center transition-all duration-200 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed active:scale-95 shadow-xs"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Innovation & Impact Platforms Section */}
      <InteractiveFeatureList
        title="Innovation & Impact Platforms"
        subtitle="We also build platforms that shape culture, education and research."
        items={innovationPlatforms}
      />

      {/* Ready to Shape Africa's Tech Future CTA Card overlapping into Footer */}
      <CtaCard overlapFooter={true} />
    </div>
  )
}

export default Programs
