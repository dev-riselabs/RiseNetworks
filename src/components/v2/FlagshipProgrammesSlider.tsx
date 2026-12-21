import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

interface FlagshipProgramme {
  number: string
  tabTitle: string
  title: string
  description: string
  image: string
  href: string
}

const FLAGSHIP_PROGRAMMES: FlagshipProgramme[] = [
  {
    number: '01',
    tabTitle: 'AI in Industries',
    title: 'AI in Industries for Africa Townhall Series',
    description:
      'A flagship Rise Networks programme designed to accelerate the adoption, application and responsible deployment of Artificial Intelligence across Africa’s industries and institutions. Through sector-specific programmes, executive dialogues, capacity development, innovation showcases and strategic partnerships, the programme empowers organisations to leverage AI for improved productivity, institutional efficiency, innovation, competitiveness and sustainable economic growth.',
    image: '/images/ai_indus_1.png',
    href: '/ai-for-industries',
  },
  {
    number: '02',
    tabTitle: '#AI4Elections Hackathon',
    title: '#AI4Elections Hackathon',
    description:
      'An innovation challenge uniting developers, researchers, journalists and civic-tech leaders to build AI-powered tools that strengthen election integrity, combat misinformation, protect democratic participation and promote transparent public discourse across Africa.',
    image: '/images/photos_ai_for_elections.png',
    href: '/events',
  },
  {
    number: '03',
    tabTitle: 'CIVIX AI Infrastructure',
    title: 'CIVIX AI Infrastructure',
    description:
      'Building open, secure and locally relevant digital public infrastructure powered by Artificial Intelligence and data systems to modernize public service delivery, strengthen institutional effectiveness and expand equitable access to essential opportunities.',
    image: '/images/our_program_connected_ecosystem.png',
    href: '/projects',
  },
  {
    number: '04',
    tabTitle: 'The AI Childhood',
    title: 'The AI Childhood',
    description:
      'Exploring how Artificial Intelligence shapes learning, safety, creativity and wellbeing for young people across Africa, equipping educators, parents and policymakers with evidence-based guidance for safe, inclusive and human-centred AI adoption.',
    image: '/images/townhall_1.jpg',
    href: '/townhall',
  },
  {
    number: '05',
    tabTitle: 'Africa Next AI Fellowship',
    title: 'Africa Next AI Fellowship',
    description:
      'Africa’s flagship results-driven AI leadership and technical fellowship empowering a new generation of innovators to build homegrown AI solutions, deepen local language integration into global LLMs, and shape global AI innovation and governance.',
    image: '/images/gov_1.jpg',
    href: '/academy',
  },
  {
    number: '06',
    tabTitle: 'Makemation Festivals',
    title: 'Makemation AI Tech Festivals',
    description:
      'A continental celebration blending cinema, artificial intelligence, innovation showcases and immersive storytelling to inspire creativity, problem-solving and youth- and women-led advancement in technology and entrepreneurship across Africa.',
    image: '/images/photos_make_mation_festival.png',
    href: '/events',
  },
  {
    number: '07',
    tabTitle: 'Her Safety First',
    title: 'Her Safety First',
    description:
      'Advancing digital rights, algorithmic fairness and AI-enabled safety interventions that protect women and girls online and offline, fostering equitable participation and leadership in Africa’s growing digital economy.',
    image: '/images/project_shedetectit.png',
    href: '/projects',
  },
]

const AUTOPLAY_INTERVAL_MS = 6000

export const FlagshipProgrammesSlider: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)

  const totalSlides = FLAGSHIP_PROGRAMMES.length
  const activeProgramme = FLAGSHIP_PROGRAMMES[activeIndex]
  const progressPercent = ((activeIndex + 1) / totalSlides) * 100

  useEffect(() => {
    if (!isPlaying) return
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides)
    }, AUTOPLAY_INTERVAL_MS)
    return () => clearInterval(timer)
  }, [isPlaying, activeIndex, totalSlides])

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides)
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalSlides)
  }

  return (
    <section className="w-full bg-white pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-20 lg:pb-24">
      {/* Header Row */}
      <div className="max-w-[95vw] lg:max-w-[92vw] xl:max-w-[80vw] mx-auto px-6 sm:px-8 lg:px-10 xl:px-12 w-full mb-10 sm:mb-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <span className="inline-block w-10 sm:w-12 h-[3px] bg-primary rounded-full shrink-0" />
              <span className="font-sans text-xs sm:text-sm font-semibold tracking-wider text-primary uppercase">
                FLAGSHIP PROGRAMMES
              </span>
            </div>

            <h2 className="font-space text-3xl sm:text-4xl lg:text-[44px] font-bold text-dark tracking-tight leading-[1.12] mb-4">
              Our Programmes &amp; Flagship Interventions
            </h2>

            <p className="font-sans text-sm sm:text-base lg:text-[17px] text-neutral-700 font-normal leading-relaxed">
              Through a growing portfolio of programmes, innovation platforms, fellowships and strategic interventions, Rise Networks translates its institutional priorities into practical outcomes.
            </p>
          </div>

          <Link
            to="/programs"
            className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-primary hover:bg-primary-hover text-white font-sans text-sm sm:text-base font-medium whitespace-nowrap shadow-sm hover:shadow-md transition-all duration-200 active:scale-95 shrink-0 self-start md:self-center group"
          >
            <span>View all flagship programmes</span>
            <svg
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Full-Width Dark Showcase Banner */}
      <div className="relative w-full min-h-[420px] sm:min-h-[460px] lg:min-h-[500px] overflow-hidden bg-footer-bg flex items-center">
        {/* Background Image */}
        <img
          key={activeProgramme.number}
          src={activeProgramme.image}
          alt={activeProgramme.title}
          className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 animate-fade-in select-none"
        />

        {/* Dark Gradient Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/88 via-black/75 to-black/62 pointer-events-none"
        />

        {/* Content */}
        <div className="relative z-10 max-w-[95vw] lg:max-w-[92vw] xl:max-w-[80vw] mx-auto px-6 sm:px-8 lg:px-10 xl:px-12 py-14 sm:py-16 lg:py-20 w-full">
          <div className="max-w-4xl">
            <span className="block font-space text-xl sm:text-2xl lg:text-[26px] font-bold text-white tracking-[0.18em] mb-4 sm:mb-5">
              {activeProgramme.number}
            </span>

            <h3 className="font-space text-2xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight leading-[1.12] max-w-2xl mb-4 sm:mb-6">
              {activeProgramme.title}
            </h3>

            <p className="font-sans text-sm sm:text-base lg:text-[17px] text-white/90 font-normal leading-relaxed sm:leading-[1.75] max-w-3xl mb-7 sm:mb-9">
              {activeProgramme.description}
            </p>

            <Link
              to={activeProgramme.href}
              className="inline-flex items-center gap-1.5 font-sans text-xs sm:text-sm font-bold tracking-wider uppercase text-white underline underline-offset-4 hover:text-primary transition-colors"
            >
              <span>EXPLORE PROGRAMME</span>
              <span aria-hidden="true">&gt;</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Controls Bar & 7 Programme Tabs */}
      <div className="max-w-[95vw] lg:max-w-[92vw] xl:max-w-[80vw] mx-auto px-6 sm:px-8 lg:px-10 xl:px-12 w-full mt-7 sm:mt-8">
        {/* Controls Row: Prev, Next, Progress Track, Play/Pause */}
        <div className="flex items-center gap-3 sm:gap-4 mb-5 sm:mb-6">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous programme"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-neutral-500 text-dark hover:bg-dark hover:text-white hover:border-dark flex items-center justify-center transition-colors shrink-0 cursor-pointer active:scale-95"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next programme"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-neutral-500 text-dark hover:bg-dark hover:text-white hover:border-dark flex items-center justify-center transition-colors shrink-0 cursor-pointer active:scale-95"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>

          {/* Progress Bar Track */}
          <div className="flex-1 h-[3px] bg-neutral-300 rounded-full overflow-hidden">
            <div
              className="h-full bg-dark rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Pause / Play Button */}
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={isPlaying ? 'Pause autoplay' : 'Resume autoplay'}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-neutral-500 text-dark hover:bg-dark hover:text-white hover:border-dark flex items-center justify-center transition-colors shrink-0 cursor-pointer active:scale-95"
          >
            {isPlaying ? (
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <rect x="7" y="5" width="3.5" height="14" rx="1" />
                <rect x="13.5" y="5" width="3.5" height="14" rx="1" />
              </svg>
            ) : (
              <svg className="w-4 h-4 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>
        </div>

        {/* 7 Selector Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 sm:gap-3">
          {FLAGSHIP_PROGRAMMES.map((item, idx) => {
            const isActive = idx === activeIndex
            return (
              <button
                key={item.number}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`text-left rounded-xl p-3 sm:p-3.5 transition-all duration-200 border cursor-pointer flex flex-col justify-start min-h-[76px] sm:min-h-[82px] ${
                  isActive
                    ? 'bg-primary border-primary text-white shadow-sm'
                    : 'bg-white border-neutral-200 text-neutral-400 hover:border-primary/50 hover:text-dark'
                }`}
              >
                <span
                  className={`font-space text-xs font-bold mb-1 ${
                    isActive ? 'text-white' : 'text-neutral-400'
                  }`}
                >
                  {item.number}
                </span>
                <span
                  className={`font-sans text-[11px] sm:text-xs font-medium leading-snug ${
                    isActive ? 'text-white' : 'text-neutral-400'
                  }`}
                >
                  {item.tabTitle}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FlagshipProgrammesSlider
