import React from 'react'
import { V2PageHero } from '../../components/v2/V2PageHero'
import { V2ImageGallerySlider, type GallerySlideItem } from '../../components/v2/V2ImageGallerySlider'
import { InteractiveAccordion, type AccordionItem } from '../../components/ui/InteractiveAccordion'
import { CtaCard } from '../../components/ui/CtaCard'

const gallerySlides: GallerySlideItem[] = Array.from({ length: 6 }, (_, i) => ({
  src: '/images/v2/flagship_img_small.png',
  alt: `#AI4Elections Hackathon World Press Conference slide ${i + 1}`,
}))

const hackathonObjectives: AccordionItem[] = [
  {
    title: 'Develop Practical Electoral Solutions',
    description:
      'Equip multidisciplinary teams to design, prototype and test practical AI-driven tools tailored to electoral needs.',
  },
  {
    title: 'Strengthen Electoral Integrity',
    description:
      'Support responsible technologies that enhance transparency, credibility and trustworthy information throughout the electoral cycle.',
  },
  {
    title: 'Support Election Observation',
    description:
      'Provide observers, civic groups and institutions with data-driven tools that improve monitoring, reporting and verification.',
  },
  {
    title: 'Promote Democratic Participation',
    description:
      'Develop innovative solutions that improve access to civic participation and encourage meaningful democratic engagement.',
  },
  {
    title: 'Address Real Electoral Challenges',
    description:
      'Tackle concrete challenges in voter education, accessibility, disinformation resilience and logistics with locally relevant solutions.',
  },
  {
    title: 'Promote Responsible Technology Innovation',
    description:
      'Advance ethical, inclusive and human-centred AI development grounded in digital rights and public accountability.',
  },
]

const focusAreaItems: AccordionItem[] = [
  {
    title: 'AI and Trustworthy Electoral Information',
    description:
      'Tools and systems that detect, verify and counter electoral disinformation, deepfakes and misleading narratives while strengthening access to credible public information.',
  },
  {
    title: 'Electoral Data Analysis, Operational Insights and Decision Support',
    description:
      'Responsible AI applications for analysing authorised electoral datasets, improving data quality, processing public documents, supporting logistics analysis and identifying data anomalies for human review. Solutions must not independently declare electoral results or substitute algorithmic outputs for legally authorised electoral processes.',
  },
  {
    title: 'Inclusive and Multilingual Electoral/Civic Technology',
    description:
      'Accessible, voice-enabled and local-language civic platforms that help citizens—including women, youth and persons with disabilities—navigate voter information and democratic processes.',
  },
  {
    title: 'Electoral Cybersecurity and Resilience',
    description:
      'Defensive technologies and capacity tools that safeguard electoral information ecosystems, digital infrastructure and civic platforms against cyber threats and manipulation.',
  },
  {
    title: 'Election Observation and Citizen Accountability',
    description:
      'Data-driven reporting, verification and monitoring tools that empower accredited observers, civil society and citizens to uphold electoral transparency and accountability.',
  },
]

export const V2Ai4Elections: React.FC = () => {
  return (
    <div className="w-full bg-white">
      <V2PageHero
        bannerPaddingClassName="py-0"
        showBottomRightArc={false}
        fullBleedRight={
          <div className="hidden lg:flex lg:items-stretch lg:justify-end absolute inset-y-0 right-0 w-[44%] xl:w-[42%] pointer-events-none select-none z-0">
            <img
              src="/images/v2/ai4elections_hero_img.png"
              alt="#AI4Elections Hackathon participants and speaker"
              className="h-full w-auto max-w-full object-cover object-left block"
            />
          </div>
        }
      >
        <div className="relative z-10 lg:w-[56%] xl:w-[58%] pt-16 sm:pt-20 lg:py-24 xl:py-28 pb-8 lg:pr-8 flex flex-col items-start justify-center lg:min-h-[430px] xl:min-h-[470px]">
          <h1 className="font-bricolage text-3xl sm:text-4xl lg:text-[42px] xl:text-[48px] font-bold text-white tracking-tight leading-[1.12] mb-4 sm:mb-5">
            <span className="block">#AI4Elections Hackathon,</span>
            <span className="block">Elections Development Hub and</span>
            <span className="block">Electoral Community of Practice</span>
          </h1>

          <p className="font-sans text-sm sm:text-base lg:text-[17px] text-white/95 font-normal leading-relaxed max-w-xl">
            Mobilising multidisciplinary innovators to develop responsible technology for electoral integrity and inclusion.
          </p>
        </div>

        {/* Mobile / Tablet Curved Image below copy */}
        <div className="lg:hidden w-[calc(100%+1.5rem)] sm:w-[calc(100%+2rem)] -mr-6 sm:-mr-8 flex justify-end mt-2">
          <img
            src="/images/v2/ai4elections_hero_img.png"
            alt="#AI4Elections Hackathon participants and speaker"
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
              alt="#AI4Elections Hackathon World Press Conference and Ecosystem Roundtable"
              className="w-full h-auto block select-none"
            />
          </div>

          {/* Description Paragraph */}
          <p className="font-sans text-sm sm:text-base lg:text-[18px] text-neutral-700 font-normal leading-relaxed sm:leading-[1.75] max-w-5xl mb-7 sm:mb-9">
            The #AI4Elections Hackathon is a nonpartisan, public-interest innovation programme convened by Rise Networks to mobilise Nigerian innovators, developers, researchers, students and technology entrepreneurs to develop responsible AI solutions addressing challenges around elections, democratic participation and electoral accountability.
          </p>

          {/* CTA Button */}
          <a
            href="#"
            className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-primary hover:bg-primary-hover text-white font-sans text-sm sm:text-base font-medium whitespace-nowrap shadow-sm hover:shadow-md transition-all duration-200 active:scale-95 group"
          >
            <span>Visit official #AI4Elections Hackathon website</span>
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

      {/* Gallery Slider Section */}
      <V2ImageGallerySlider items={gallerySlides} />

      {/* Objectives of the #AI4Elections Hackathon (reusing InteractiveAccordion) */}
      <InteractiveAccordion
        title="Objectives of the #AI4Elections Hackathon"
        headerAlign="left"
        headingFontClass="font-space"
        activeBgColor="bg-v2-coral"
        autoPlayInterval={5000}
        defaultIndex={3}
        image="/images/our_program_img.png"
        imageAlt="Innovator working on electoral technology solutions"
        imagePosition="left"
        items={hackathonObjectives}
        className="py-16 sm:py-20 lg:py-24"
      />

      {/* Focus Areas Section (reusing InteractiveAccordion) */}
      <InteractiveAccordion
        title="Focus Areas"
        headerAlign="center"
        headingFontClass="font-space"
        bgClassName="bg-v2-sand"
        titleColorClassName="text-v2-amber"
        activeBgColor="bg-partner-blue"
        inactiveTabClassName="bg-white/65 hover:bg-white/90 text-dark border border-white/60 shadow-2xs"
        autoPlayInterval={5000}
        defaultIndex={1}
        image="/images/our_program_connected_ecosystem.png"
        imageAlt="Connected ecosystem stakeholders shaking hands"
        imagePosition="left"
        items={focusAreaItems}
        className="py-16 sm:py-20 lg:py-24"
      />

      {/* Ready to Shape Africa's Tech Future CTA Card overlapping into V2Footer */}
      <div className="w-full bg-white h-8 sm:h-12" aria-hidden="true" />
      <CtaCard overlapFooter={true} headingFontClass="font-space" />
    </div>
  )
}

export default V2Ai4Elections
