import React from 'react'
import { V2PageHero } from '../../components/v2/V2PageHero'
import { InteractiveAccordion, type AccordionItem } from '../../components/ui/InteractiveAccordion'
import { CtaCard } from '../../components/ui/CtaCard'

const civixFocusItems: AccordionItem[] = [
  {
    title: 'Information Integrity & Anti-Misinformation',
    description:
      'Building resilient verification frameworks and AI-enabled tools that counter misinformation and strengthen trust in public information ecosystems.',
  },
  {
    title: 'Capacity Building & Training',
    description:
      'Scaling programs to train women and youth in civic AI literacy.',
  },
  {
    title: 'Needs Assessment & Local Impact',
    description:
      'Conducting community-level research to align data infrastructure and digital tools with real civic priorities and measurable local outcomes.',
  },
  {
    title: 'Accountable Technology',
    description:
      'Promoting transparent, ethical and rights-respecting technology standards that reinforce citizen trust and institutional accountability.',
  },
]

export const V2CivixAi: React.FC = () => {
  return (
    <div className="w-full bg-white">
      <V2PageHero
        bannerPaddingClassName="py-0"
        showBottomRightArc={false}
        fullBleedRight={
          <div className="hidden lg:flex lg:items-stretch lg:justify-end absolute inset-y-0 right-0 w-[44%] xl:w-[42%] pointer-events-none select-none z-0">
            <img
              src="/images/v2/ai4elections_hero_img.png"
              alt="CIVIX AI Infrastructure Hub civic dialogue"
              className="h-full w-auto max-w-full object-cover object-left block"
            />
          </div>
        }
      >
        <div className="relative z-10 lg:w-[56%] xl:w-[58%] pt-16 sm:pt-20 lg:py-24 xl:py-28 pb-8 lg:pr-8 flex flex-col items-start justify-center lg:min-h-[430px] xl:min-h-[470px]">
          <h1 className="font-bricolage text-3xl sm:text-4xl lg:text-[44px] xl:text-[50px] font-bold text-white tracking-tight leading-[1.12] mb-4 sm:mb-5">
            CIVIX AI Infrastructure Hub
          </h1>

          <p className="font-sans text-sm sm:text-base lg:text-[17px] text-white/95 font-normal leading-relaxed max-w-xl">
            Strengthening civic participation and public accountability through data and digital infrastructure.
          </p>
        </div>

        {/* Mobile / Tablet Curved Image below copy */}
        <div className="lg:hidden w-[calc(100%+1.5rem)] sm:w-[calc(100%+2rem)] -mr-6 sm:-mr-8 flex justify-end mt-2">
          <img
            src="/images/v2/ai4elections_hero_img.png"
            alt="CIVIX AI Infrastructure Hub civic dialogue"
            className="w-full max-w-[520px] h-auto object-contain object-right block select-none"
          />
        </div>
      </V2PageHero>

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
              src="/images/v2/flagship_programmes_image.png"
              alt="CIVIX AI Infrastructure Hub press conference and ecosystem roundtable"
              className="w-full h-auto block select-none"
            />
          </div>

          {/* Description Paragraph */}
          <p className="font-sans text-sm sm:text-base lg:text-[18px] text-neutral-700 font-normal leading-relaxed sm:leading-[1.75] max-w-5xl mb-7 sm:mb-9">
            A technology and innovation infrastructure hub focused on utilising data, digital tools and emerging technologies to strengthen civic participation, public accountability and the relationship between citizens and public institutions.
          </p>

          {/* CTA Button */}
          <a
            href="#"
            className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-primary hover:bg-primary-hover text-white font-sans text-sm sm:text-base font-medium whitespace-nowrap shadow-sm hover:shadow-md transition-all duration-200 active:scale-95 group"
          >
            <span>Visit official CIVIX AI Infrastructure Hub website</span>
            <svg
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </section>

      {/* Key Focus Areas and Objectives (reusing InteractiveAccordion) */}
      <InteractiveAccordion
        title="Key Focus Areas and Objectives"
        headerAlign="left"
        headingFontClass="font-space"
        activeBgColor="bg-partner-blue"
        autoPlayInterval={5000}
        defaultIndex={1}
        image="/images/our_program_connected_ecosystem.png"
        imageAlt="Connected civic ecosystem stakeholders shaking hands"
        imagePosition="left"
        items={civixFocusItems}
        className="py-16 sm:py-20 lg:py-24"
      />

      {/* Ready to Shape Africa's Tech Future CTA Card overlapping into V2Footer */}
      <div className="w-full bg-white h-8 sm:h-12" aria-hidden="true" />
      <CtaCard overlapFooter={true} headingFontClass="font-space" />
    </div>
  )
}

export default V2CivixAi
