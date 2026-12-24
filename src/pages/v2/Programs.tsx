import React from 'react'
import { Link } from 'react-router-dom'
import { V2PageHero } from '../../components/v2/V2PageHero'
import { CtaCard } from '../../components/ui/CtaCard'

interface FlagshipProgrammeCard {
  title: string
  description: string
  image: string
  alt: string
  href: string
  preRoundedTop?: boolean
  fullWidth?: boolean
  imageClassName?: string
}

const flagshipProgrammes: FlagshipProgrammeCard[] = [
  {
    title: 'AI in Industries for Africa Townhall Series',
    description:
      'A flagship Rise Networks programme designed to accelerate the adoption, application and responsible deployment of Artificial Intelligence across Africa’s industries and institutions….',
    image: '/images/gov_1.jpg',
    alt: 'AI in Industries for Africa Townhall Series',
    href: '/v2/ai-for-industries',
    preRoundedTop: false,
    imageClassName: 'object-cover object-center',
  },
  {
    title: '#AI4Elections Hackathon, Elections Development Hub and Electoral Community of Practice',
    description:
      'A flagship Rise Networks programme designed to accelerate the adoption, application and responsible deployment of Artificial Intelligence across Africa’s industries and institutions….',
    image: '/images/v2/ai4elections.png',
    alt: '#AI4Elections Hackathon, Elections Development Hub and Electoral Community of Practice',
    href: '/v2/ai4elections',
    preRoundedTop: true,
    imageClassName: 'object-cover object-top',
  },
  {
    title: 'CIVIX AI Infrastructure Hub',
    description:
      'A flagship Rise Networks programme designed to accelerate the adoption, application and responsible deployment of Artificial Intelligence across Africa’s industries and institutions….',
    image: '/images/v2/civix_ai.png',
    alt: 'CIVIX AI Infrastructure Hub',
    href: '/v2/civix-ai',
    preRoundedTop: true,
    imageClassName: 'object-cover object-center',
  },
  {
    title: 'The AI Childhood Project',
    description:
      'A flagship Rise Networks programme designed to accelerate the adoption, application and responsible deployment of Artificial Intelligence across Africa’s industries and institutions….',
    image: '/images/v2/ai_childhood_project_img.png',
    alt: 'The AI Childhood Project',
    href: '/programs',
    preRoundedTop: true,
    imageClassName: 'object-cover object-center',
  },
  {
    title: 'Africa Next AI Fellowship Programme',
    description:
      'A flagship Rise Networks programme designed to accelerate the adoption, application and responsible deployment of Artificial Intelligence across Africa’s industries and institutions….',
    image: '/images/gov_1.jpg',
    alt: 'Africa Next AI Fellowship Programme',
    href: '/academy',
    preRoundedTop: false,
    imageClassName: 'object-cover object-center',
  },
  {
    title: 'Makemation National Youth AI Festivals',
    description:
      'A flagship Rise Networks programme designed to accelerate the adoption, application and responsible deployment of Artificial Intelligence across Africa’s industries and institutions….',
    image: '/images/v2/make-mation_youth_festival_img.png',
    alt: 'Makemation National Youth AI Festivals',
    href: '/events',
    preRoundedTop: true,
    imageClassName: 'object-cover object-center',
  },
  {
    title: 'Her Safety First (HSF)',
    description:
      'A flagship Rise Networks programme designed to accelerate the adoption, application and responsible deployment of Artificial Intelligence across Africa’s industries and institutions….',
    image: '/images/v2/her_safety_first_img.png',
    alt: 'Her Safety First (HSF)',
    href: '/programs',
    preRoundedTop: true,
    fullWidth: true,
    imageClassName: 'object-cover object-center',
  },
]

const pillarRows = [
  [
    {
      label: 'PILLAR 01',
      title: 'Youth Development, Education & Future-Ready Skills',
      description:
        'Equipping young people with the knowledge, competencies and opportunities required to thrive in a rapidly evolving world through education, digital literacy, STEM, artificial intelligence, leadership development, employability and entrepreneurship.',
    },
    {
      label: 'PILLAR 02',
      title: 'Artificial Intelligence, Innovation & Workforce Transformation',
      description:
        'Expanding access to AI and emerging technologies, developing local talent and strengthening the capacity of individuals, organisations and industries to participate in the future of work and the digital economy.',
    },
    {
      label: 'PILLAR 03',
      title: 'Digital Public Infrastructure & Technology for Development',
      description:
        'Drive digital infrastructure, data systems and technology-enabled solutions that improve public service delivery, institutional effectiveness and access to essential opportunities and services.',
    },
  ],
  [
    {
      label: 'PILLAR 04',
      title: 'Democracy, Civic Innovation & Digital Governance',
      description:
        'Applying technology, research and civic participation to strengthen trustworthy information in elections, democratic institutions, public accountability, citizen engagement and inclusive governance.',
    },
    {
      label: 'PILLAR 05',
      title: 'Digital Rights, Inclusion & Responsible Technology',
      description:
        'Promoting equitable access to technology, digital inclusion, technology justice, online safety and the protection of fundamental rights in an increasingly connected society.',
    },
    {
      label: 'PILLAR 06',
      title: 'AI Safety, Governance, Research & Public Policy',
      description:
        'Conducting research, policy dialogues and institutional capacity development around artificial intelligence, AI safety, responsible deployment, ethics, accountability, national security and emerging technology governance.',
    },
  ],
]

export const V2Programs: React.FC = () => {
  return (
    <div className="w-full bg-white">
      <V2PageHero
        titleFontClass="font-bricolage"
        title={
          <>
            <span className="block">Programmes built for a</span>
            <span className="block">changing continent.</span>
          </>
        }
        description="Seven flagship initiatives translate our mission into practical work across AI adoption, youth development, civic innovation, research, digital rights and inclusion."
        image="/images/v2/programmes_hero_img.png"
        imageAlt="Rise Networks Programmes Icon Grid"
      />

      {/* Explore Flagship Programmes Section */}
      <section className="w-full bg-v2-cream py-16 sm:py-20 lg:py-24">
        <div className="max-w-[95vw] lg:max-w-[92vw] xl:max-w-[80vw] mx-auto px-6 sm:px-8 lg:px-10 xl:px-12 w-full">
          {/* Eyebrow & Heading */}
          <div className="mb-10 sm:mb-12">
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <span className="inline-block w-10 sm:w-12 h-[3px] bg-primary rounded-full shrink-0" />
              <span className="font-sans text-xs sm:text-sm font-semibold tracking-wider text-primary uppercase">
                FLAGSHIP PROGRAMMES
              </span>
            </div>

            <h2 className="font-space text-3xl sm:text-4xl lg:text-[44px] font-bold text-dark tracking-tight leading-tight">
              Explore our flagship programmes
            </h2>
          </div>

          {/* 2-Column Programmes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {flagshipProgrammes.map((programme) => (
              <article
                key={programme.title}
                className={`group flex flex-col h-full ${
                  programme.fullWidth ? 'md:col-span-2' : ''
                }`}
              >
                {/* Image Container (preserves pre-rounded top corners on PNG assets) */}
                <div
                  className={`w-full overflow-hidden shrink-0 ${
                    programme.fullWidth ? 'aspect-[2480/1224]' : 'aspect-square'
                  } ${programme.preRoundedTop ? '' : 'rounded-t-[20px] sm:rounded-t-[24px]'}`}
                >
                  <img
                    src={programme.image}
                    alt={programme.alt}
                    className={`w-full h-full block transition-transform duration-500 group-hover:scale-[1.02] select-none ${
                      programme.imageClassName ?? 'object-cover object-center'
                    }`}
                  />
                </div>

                {/* Card Content */}
                <div className="bg-white rounded-b-[20px] sm:rounded-b-[24px] p-6 sm:p-7 lg:p-8 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-space text-xl sm:text-[22px] lg:text-[24px] font-bold text-dark tracking-tight leading-snug mb-3">
                      {programme.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm lg:text-[15px] text-neutral-600 font-normal leading-relaxed mb-6">
                      {programme.description}
                    </p>
                  </div>

                  <div>
                    <Link
                      to={programme.href}
                      className="inline-flex items-center gap-1 font-sans text-sm sm:text-[15px] font-semibold text-primary hover:text-primary-hover border-b border-primary hover:border-primary-hover pb-0.5 transition-colors duration-200"
                    >
                      <span>Explore programme</span>
                      <span aria-hidden="true">&gt;</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Six Programme Pillars Section */}
      <section className="relative w-full bg-v2-cream overflow-hidden pt-20 sm:pt-24 lg:pt-28 pb-28 sm:pb-36 lg:pb-44">
        {/* Top-Right Decorative Concentric Arcs SVG */}
        <svg
          width="588"
          height="190"
          viewBox="0 0 588 190"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-0 right-0 sm:right-6 lg:right-12 w-[260px] sm:w-[400px] lg:w-[540px] xl:w-[588px] h-auto z-0"
        >
          <circle cx="294" cy="-93" r="159" strokeWidth="60" stroke="#EE7747" />
          <circle cx="294" cy="-104" r="264" strokeWidth="60" stroke="#EE7747" />
        </svg>

        <div className="relative z-10 max-w-[95vw] lg:max-w-[92vw] xl:max-w-[80vw] mx-auto px-6 sm:px-8 lg:px-10 xl:px-12 w-full">
          {/* Eyebrow, Heading & CTA */}
          <div className="max-w-3xl mb-10 sm:mb-12">
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <span className="inline-block w-10 sm:w-12 h-[3px] bg-primary rounded-full shrink-0" />
              <span className="font-sans text-xs sm:text-sm font-semibold tracking-wider text-primary uppercase">
                SIX PROGRAMME PILLARS
              </span>
            </div>

            <h2 className="font-space text-3xl sm:text-4xl lg:text-[46px] font-bold text-dark tracking-tight leading-[1.12] mb-6 sm:mb-8">
              <span className="block">We deliver our work through 6</span>
              <span className="block">interconnected programme pillars.</span>
            </h2>

            <Link
              to="/programs"
              className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-primary hover:bg-primary-hover text-white font-sans text-sm sm:text-base font-medium whitespace-nowrap shadow-sm hover:shadow-md transition-all duration-200 active:scale-95 group"
            >
              <span>View all programme pillars</span>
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

          {/* Two 3-Column Bordered Pillar Rows */}
          <div className="flex flex-col gap-4 sm:gap-5">
            {pillarRows.map((row, rowIndex) => (
              <div
                key={rowIndex}
                className="grid grid-cols-1 md:grid-cols-3 border border-primary/55 border-t-[6px] sm:border-t-[8px] border-t-primary divide-y md:divide-y-0 md:divide-x divide-primary/55 bg-v2-cream/85 backdrop-blur-[2px]"
              >
                {row.map((pillar) => (
                  <div
                    key={pillar.label}
                    className="p-6 sm:p-8 lg:p-10 min-h-[260px] md:min-h-[380px] lg:min-h-[410px] flex flex-col justify-start"
                  >
                    <span className="font-sans text-xs font-bold tracking-wider text-primary uppercase mb-6 sm:mb-8">
                      {pillar.label}
                    </span>

                    <h3 className="font-space text-xl sm:text-[22px] lg:text-[24px] font-bold text-dark tracking-tight leading-snug mb-4">
                      {pillar.title}
                    </h3>

                    <p className="font-sans text-xs sm:text-sm lg:text-[15px] text-neutral-700 font-normal leading-relaxed sm:leading-[1.7]">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom-Left Decorative Concentric Arcs SVG */}
        <svg
          width="355"
          height="139"
          viewBox="0 0 355 139"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="pointer-events-none select-none absolute bottom-0 left-0 w-[190px] sm:w-[270px] lg:w-[330px] xl:w-[355px] h-auto z-0"
        >
          <circle cx="119" cy="236" r="206" strokeWidth="60" stroke="#EE7747" />
          <circle cx="119" cy="228" r="109.5" strokeWidth="43" stroke="#EE7747" />
        </svg>

        {/* Bottom-Right Decorative Concentric Arcs SVG */}
        <svg
          width="376"
          height="139"
          viewBox="0 0 376 139"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="pointer-events-none select-none absolute bottom-0 right-0 w-[190px] sm:w-[280px] lg:w-[345px] xl:w-[376px] h-auto z-0"
        >
          <circle cx="236" cy="236" r="206" strokeWidth="60" stroke="#EE7747" />
          <circle cx="236" cy="228" r="109.5" strokeWidth="43" stroke="#EE7747" />
        </svg>
      </section>

      {/* Ready to Shape Africa's Tech Future CTA Card overlapping into V2Footer */}
      <div className="w-full bg-white h-8 sm:h-12" aria-hidden="true" />
      <CtaCard overlapFooter={true} headingFontClass="font-space" />
    </div>
  )
}

export default V2Programs
