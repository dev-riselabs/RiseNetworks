import React from 'react'
import { V2PageHero } from '../../components/v2/V2PageHero'
import { InteractiveAccordion, type AccordionItem } from '../../components/ui/InteractiveAccordion'
import { CtaCard } from '../../components/ui/CtaCard'

interface FocusAreaItem {
  title: string
  description: string
  image: string
}

const focusAreas: FocusAreaItem[] = [
  {
    title: 'AI in Education',
    description: 'Personalized learning, skills development and access equity.',
    image: '/images/v2/ai_in_education.png',
  },
  {
    title: 'AI in Healthcare',
    description: 'Precision medicine, public health data and patient-centered innovation.',
    image: '/images/v2/ai_in_healthcare.png',
  },
  {
    title: 'AI in Agriculture',
    description: 'Smart farming, climate adaptation and food security.',
    image: '/images/v2/ai_in_agriculture.png',
  },
  {
    title: 'AI in Governance',
    description: 'Public service delivery, transparency and digital rights.',
    image: '/images/v2/ai_in_goverance.png',
  },
  {
    title: 'AI in Media & Communications',
    description: 'Fact-checking, creative industries and behavioral influence.',
    image: '/images/v2/ai_in_media.png',
  },
  {
    title: 'AI in Energy and Environment',
    description: 'Sustainability, resource optimization and climate intelligence.',
    image: '/images/v2/ai_in_energy.png',
  },
  {
    title: 'AI in Finance',
    description: 'Financial inclusion, digital identity and ethical fintech.',
    image: '/images/v2/ai_in_finance.png',
  },
  {
    title: 'AI in Manufacturing',
    description: 'Smarter machines, transforming industrialization and stronger futures.',
    image: '/images/v2/ai_in_manufacturing.png',
  },
]

const dotGridCols = [2.452, 33.101, 63.75, 94.399, 125.048]
const dotGridRows = Array.from({ length: 16 }, (_, i) => 2.861 + i * 32.903)

const DotGridSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="128"
    height="500"
    viewBox="0 0 128 500"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    {dotGridCols.map((cx) =>
      dotGridRows.map((cy) => (
        <ellipse key={`${cx}-${cy}`} cx={cx} cy={cy} rx={2.452} ry={2.861} fill="#E97546" />
      )),
    )}
  </svg>
)

const objectiveItems: AccordionItem[] = [
  {
    title: 'Simplify AI across key sectors',
    description:
      'Simplify the role of AI across key industries and sectors in Africa’s socio-economic landscape.',
  },
  {
    title: 'Bridge the knowledge gap',
    description:
      'Bridge the knowledge gap between policymakers, private sector leaders, academia, and civil society on practical AI applications.',
  },
  {
    title: 'Generate actionable insights',
    description:
      'Generate actionable insights that inform strategy, regulation and ethical innovation.',
  },
  {
    title: 'Foster ecosystem collaboration',
    description:
      'Foster collaboration among ecosystem stakeholders to drive inclusive, responsible, and locally relevant AI adoption.',
  },
  {
    title: 'Influence public discourse',
    description:
      'Influence public discourse on the role of AI in achieving sustainable development, digital inclusion, and job creation.',
  },
]

export const V2AiForIndustries: React.FC = () => {
  return (
    <div className="w-full bg-white">
      <V2PageHero
        titleFontClass="font-bricolage"
        title={
          <>
            <span className="block">AI in Industries for Africa</span>
            <span className="block">Townhall series</span>
          </>
        }
        description="Connecting industry leaders, institutions and innovators to move from AI conversations to responsible adoption."
        image="/images/v2/ai_in_africa.png"
        imageAlt="AI in Industries for Africa collage map"
        leftColClassName="lg:col-span-6"
        rightColClassName="lg:col-span-6"
        imageClassName="w-full max-w-[420px] sm:max-w-[500px] lg:max-w-none h-auto object-contain select-none"
      />

      {/* Flagship Programmes Overview Section */}
      <section className="w-full bg-v2-cream py-16 sm:py-20 lg:py-24">
        <div className="max-w-[95vw] lg:max-w-[92vw] xl:max-w-[80vw] mx-auto px-6 sm:px-8 lg:px-10 xl:px-12 w-full">
          {/* Eyebrow & Heading */}
          <div className="mb-8 sm:mb-10">
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <span className="inline-block w-10 sm:w-12 h-[3px] bg-primary rounded-full shrink-0" />
              <span className="font-sans text-xs sm:text-sm font-semibold tracking-wider text-primary uppercase">
                FLAGSHIP PROGRAMMES
              </span>
            </div>

            <h2 className="font-space text-3xl sm:text-4xl lg:text-[44px] font-bold text-dark tracking-tight leading-tight">
              A practical platform for meaningful change
            </h2>
          </div>

          {/* Showcase Image (preserves built-in rounded top-right corner) */}
          <div className="w-full mb-8 sm:mb-10">
            <img
              src="/images/v2/flagship_programmes.png"
              alt="African leaders, engineers and researchers collaborating over AI infrastructure"
              className="w-full h-auto block select-none"
            />
          </div>

          {/* Description Paragraph */}
          <p className="font-sans text-sm sm:text-base lg:text-[18px] text-neutral-700 font-normal leading-relaxed sm:leading-[1.75] max-w-5xl">
            A flagship Rise Networks programme designed to accelerate the adoption, application and responsible deployment of Artificial Intelligence across Africa’s industries and institutions. Through sector-specific programmes, executive dialogues, capacity development, innovation showcases and strategic partnerships, the programme empowers organisations to leverage AI for improved productivity, institutional efficiency, innovation, competitiveness and sustainable economic growth.
          </p>
        </div>
      </section>

      {/* Objective Section (reusing V1 InteractiveAccordion behavior) */}
      <InteractiveAccordion
        title="Objective"
        headerAlign="left"
        headingFontClass="font-space"
        activeBgColor="bg-program-pillar-active"
        autoPlayInterval={5000}
        defaultIndex={0}
        image="/images/partner_who_can_partner_img.png"
        imageAlt="Leader interacting with a tablet during an AI strategy session"
        imagePosition="left"
        items={objectiveItems}
        className="py-16 sm:py-20 lg:py-24"
      />

      {/* Focus Areas Section */}
      <section className="relative w-full bg-v2-cream overflow-hidden py-16 sm:py-20 lg:py-28">
        {/* Top-Left Decorative Flowing Wave SVG */}
        <img
          src="/images/v2/focus_wave_top_left.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-0 left-0 w-[300px] sm:w-[460px] lg:w-[600px] h-auto z-0 opacity-90"
        />

        {/* Right Decorative Dot Grid SVG (Upper-Middle) */}
        <DotGridSvg className="absolute top-[22%] right-0 w-[84px] sm:w-[110px] lg:w-[128px] h-auto z-0 opacity-90" />

        {/* Left Decorative Dot Grid SVG (Lower-Middle) */}
        <DotGridSvg className="absolute top-[52%] -left-6 sm:-left-4 lg:left-0 w-[84px] sm:w-[110px] lg:w-[128px] h-auto z-0 opacity-90" />

        {/* Bottom-Left Decorative Flowing Wave SVG */}
        <img
          src="/images/v2/focus_wave_bottom_left.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute -bottom-24 left-0 w-[260px] sm:w-[380px] lg:w-[480px] h-auto z-0 opacity-90"
        />

        {/* Bottom-Right Decorative Flowing Wave SVG (mirrored wave) */}
        <img
          src="/images/v2/focus_wave_bottom_left.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute -bottom-24 right-0 w-[260px] sm:w-[380px] lg:w-[480px] h-auto z-0 opacity-90 -scale-x-100"
        />

        <div className="relative z-10 max-w-[95vw] lg:max-w-[92vw] xl:max-w-[80vw] mx-auto px-6 sm:px-8 lg:px-10 xl:px-12 w-full">
          {/* Section Title */}
          <h2 className="font-space text-center text-3xl sm:text-4xl lg:text-[44px] font-bold text-primary tracking-tight leading-tight mb-12 sm:mb-16">
            Focus Areas
          </h2>

          {/* 2-Column Focus Areas Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-10 gap-y-12 sm:gap-y-16">
            {focusAreas.map((area) => (
              <article key={area.title} className="flex flex-col items-start">
                {/* Pre-framed PNG image (already includes colored rounded backdrop) */}
                <div className="w-full mb-5 sm:mb-6">
                  <img
                    src={area.image}
                    alt={area.title}
                    className="w-full h-auto block select-none"
                  />
                </div>

                {/* Title */}
                <h3 className="font-space text-xl sm:text-[22px] lg:text-[24px] font-bold text-dark tracking-tight leading-snug mb-2">
                  {area.title}
                </h3>

                {/* Description */}
                <p className="font-sans text-xs sm:text-sm lg:text-[15px] text-neutral-700 font-normal leading-relaxed mb-5 max-w-md">
                  {area.description}
                </p>

                {/* Coming Soon Badge Button */}
                <span className="inline-flex p-1 rounded-full bg-primary/40">
                  <span className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full bg-dark text-white font-sans text-xs sm:text-sm font-medium whitespace-nowrap">
                    <span>Coming Soon</span>
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H8M17 7v9" />
                    </svg>
                  </span>
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Ready to Shape Africa's Tech Future CTA Card overlapping into V2Footer */}
      <div className="w-full bg-white h-8 sm:h-12" aria-hidden="true" />
      <CtaCard overlapFooter={true} headingFontClass="font-space" />
    </div>
  )
}

export default V2AiForIndustries
