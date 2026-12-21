import React from 'react'
import { Link } from 'react-router-dom'
import { FlagshipProgrammesSlider } from '../../components/v2/FlagshipProgrammesSlider'
import { InteractiveFeatureList, type InteractiveItem } from '../../components/ui/InteractiveFeatureList'
import { TestimonialsSection } from '../../components/ui/TestimonialsSection'
import { CtaCard } from '../../components/ui/CtaCard'

const heroMetrics = [
  { value: '1,000 +', label: 'Fellows trained' },
  { value: '20 +', label: 'Countries reached' },
  { value: '30 +', label: 'Partner organizations' },
]

const heroHighlights = [
  {
    title: 'AI Education',
    description: 'Academy programs and fellowships built for African talent.',
  },
  {
    title: 'Ethical Tech Policy',
    description: 'Research and advocacy shaping responsible AI governance.',
  },
  {
    title: 'Community Innovation',
    description: 'Networks and projects led by builders on the ground.',
  },
]

const visionMissionCards = [
  {
    title: 'OUR VISION',
    description:
      'An Africa where people, institutions and communities are empowered by knowledge, innovation and technology to achieve their full potential and contribute to a more prosperous, inclusive and sustainable future.',
    image: '/images/why_rise_networks.png',
    alt: 'Rise Networks team and learners',
    overlayClass: 'bg-black/62',
  },
  {
    title: 'OUR MISSION',
    description:
      'To expand access to AI Literacy, future-ready skills and emerging technologies; strengthen institutional and civic capacity; and institutionalise responsible innovation, digital inclusion and technology-driven development across Africa.',
    image: '/images/gov_1.jpg',
    alt: 'Africa Next Forum @ UNGA fellows and partners',
    overlayClass: 'bg-black/72',
  },
]

const impactStats = [
  {
    value: '25k+',
    label: 'People Trained in Data & AI',
  },
  {
    value: '25+',
    label: 'Research, Policy & Innovation Initiatives',
  },
  {
    value: '10+',
    label: 'Partnerships & Ecosystem Engagements',
  },
  {
    value: 'Trusted By',
    label: 'Governments, Academia & Industry',
  },
]

const approachItems = [
  {
    number: '01',
    title: 'People',
    description: 'Youth education, future-ready skills, creative skills and workforce transformation.',
    bgClass: 'bg-footer-bg',
  },
  {
    number: '02',
    title: 'Technology',
    description: 'Artificial intelligence, data science, digital public infrastructure and innovation.',
    bgClass: 'bg-primary',
  },
  {
    number: '03',
    title: 'Society & Institutions',
    description:
      'Technology justice, civic responsibility, digital rights, AI governance and institutional transformation.',
    bgClass: 'bg-footer-bg',
  },
]

const programmePillars = [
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
]

const howWeCreateImpactItems: InteractiveItem[] = [
  {
    title: 'Education & Capacity Development',
    description:
      'Building knowledge, skills and competencies among young people, professionals and institutions.',
    image: '/images/hero_where_we_create_impact.png',
  },
  {
    title: 'Innovation & Technology Development',
    description:
      'Designing and scaling practical AI, data and digital solutions to address Africa’s real-world development challenges.',
    image: '/images/hero_where_we_create_impact.png',
  },
  {
    title: 'Research & Policy',
    description:
      'Producing evidence-based research, ethical frameworks and policy recommendations that shape responsible technology governance.',
    image: '/images/hero_where_we_create_impact.png',
  },
  {
    title: 'Institutional Strengthening',
    description:
      'Supporting public institutions, civic organisations and enterprises with the capacity and systems needed for effective digital transformation.',
    image: '/images/hero_where_we_create_impact.png',
  },
  {
    title: 'Strategic Partnerships',
    description:
      'Collaborating with governments, academia, private sector leaders and development partners to amplify impact and expand access.',
    image: '/images/hero_where_we_create_impact.png',
  },
  {
    title: 'Public Engagement & Knowledge Sharing',
    description:
      'Convening dialogues, publishing insights and sharing stories that advance public awareness, digital literacy and inclusive innovation.',
    image: '/images/hero_where_we_create_impact.png',
  },
]

const partnerLogoRows = [
  [
    { name: 'Ford Foundation', logo: '/logo/ford_foundation_logo.png', heightClass: 'h-9 sm:h-10 lg:h-11' },
    { name: 'Microsoft', logo: '/logo/microsoft_logo.png', heightClass: 'h-7 sm:h-8 lg:h-9' },
    { name: 'Canon', logo: '/logo/canon_logo.png', heightClass: 'h-7 sm:h-8 lg:h-9' },
    { name: 'KPMG', logo: '/logo/kpmg_logo.png', heightClass: 'h-9 sm:h-10 lg:h-11' },
  ],
  [
    { name: 'Microsoft', logo: '/logo/microsoft_logo.png', heightClass: 'h-7 sm:h-8 lg:h-9' },
    { name: 'Ford Foundation', logo: '/logo/ford_foundation_logo.png', heightClass: 'h-9 sm:h-10 lg:h-11' },
    { name: 'KPMG', logo: '/logo/kpmg_logo.png', heightClass: 'h-9 sm:h-10 lg:h-11' },
    { name: 'Canon', logo: '/logo/canon_logo.png', heightClass: 'h-7 sm:h-8 lg:h-9' },
  ],
  [
    { name: 'Microsoft', logo: '/logo/microsoft_logo.png', heightClass: 'h-7 sm:h-8 lg:h-9' },
    { name: 'Ford Foundation', logo: '/logo/ford_foundation_logo.png', heightClass: 'h-9 sm:h-10 lg:h-11' },
    { name: 'KPMG', logo: '/logo/kpmg_logo.png', heightClass: 'h-9 sm:h-10 lg:h-11' },
    { name: 'Canon', logo: '/logo/canon_logo.png', heightClass: 'h-7 sm:h-8 lg:h-9' },
  ],
  [
    { name: 'Microsoft', logo: '/logo/microsoft_logo.png', heightClass: 'h-7 sm:h-8 lg:h-9' },
    { name: 'Ford Foundation', logo: '/logo/ford_foundation_logo.png', heightClass: 'h-9 sm:h-10 lg:h-11' },
    { name: 'KPMG', logo: '/logo/kpmg_logo.png', heightClass: 'h-9 sm:h-10 lg:h-11' },
    { name: 'Canon', logo: '/logo/canon_logo.png', heightClass: 'h-7 sm:h-8 lg:h-9' },
  ],
]

export const V2Home: React.FC = () => {
  return (
    <div className="w-full bg-white">
      {/* V2 Hero Section */}
      <section className="relative w-full overflow-hidden bg-v2-hero pt-32 sm:pt-36 lg:pt-40 pb-12 sm:pb-16 lg:pb-20">
        <div className="relative z-10 max-w-[95vw] lg:max-w-[92vw] xl:max-w-[80vw] mx-auto px-6 sm:px-8 lg:px-10 xl:px-12 w-full">
          {/* Top 2-Column Hero Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 xl:gap-12 items-stretch">
            {/* Left Column */}
            <div className="lg:col-span-7 flex flex-col items-start justify-between">
              <div className="w-full">
                {/* Badge */}
                <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-primary/40 shadow-2xs mb-5 sm:mb-6">
                  <span className="font-sans text-xs sm:text-sm font-medium text-v2-badge-text tracking-tight">
                    Skills · Ethics · Impact · Inclusion
                  </span>
                </div>

                {/* Main Headline (Space Grotesk) */}
                <h1 className="font-space text-3xl sm:text-4xl lg:text-[42px] xl:text-[50px] font-bold tracking-tight leading-[1.1] text-dark mb-5 sm:mb-6">
                  <span className="block">Transforming Africa with</span>
                  <span className="block">Africa’s Innovation by</span>
                  <span className="block">Africa’s people and partners</span>
                  <span className="block text-primary mt-1">
                    Human Centred Innovation
                  </span>
                </h1>

                {/* Sub Paragraph (Inter) */}
                <p className="font-sans text-sm sm:text-base lg:text-[15px] xl:text-[17px] text-neutral-700 font-normal leading-relaxed max-w-xl mb-7 sm:mb-8">
                  A Data and AI for Development social enterprise focused on youth future-ready skills, digital public infrastructure and programmes that strengthen digital inclusion, empower individuals, organizations, governments &amp; development institutions to drive inclusive innovation and societal transformation across Africa.
                </p>

                {/* CTA Buttons (Inter) */}
                <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-9 sm:mb-11">
                  <Link
                    to="/programs"
                    className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-primary hover:bg-primary-hover text-white font-sans text-sm sm:text-base font-medium whitespace-nowrap shadow-sm hover:shadow-md transition-all duration-200 active:scale-95 group"
                  >
                    <span>Explore programmes</span>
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

                  <Link
                    to="/videos"
                    className="inline-flex items-center justify-center px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-white/60 hover:bg-white border border-neutral-300 text-dark font-sans text-sm sm:text-base font-medium whitespace-nowrap transition-all duration-200 active:scale-95"
                  >
                    Watch Our Story
                  </Link>
                </div>
              </div>

              {/* Metrics Row (Numbers in Space Grotesk, Labels in Inter) */}
              <div className="flex flex-wrap items-start gap-8 sm:gap-10 xl:gap-12 pt-1">
                {heroMetrics.map((metric) => (
                  <div key={metric.label} className="flex flex-col">
                    <span className="font-space text-2xl sm:text-3xl xl:text-[34px] font-bold text-dark tracking-tight leading-none mb-1.5">
                      {metric.value}
                    </span>
                    <span className="font-sans text-xs sm:text-sm text-neutral-600 font-normal">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Elongated Framed Hero Image matching full left-column height */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[460px] lg:max-w-none h-full min-h-[420px] sm:min-h-[500px] lg:min-h-0 pt-5 sm:pt-6 pr-4 sm:pr-5 pb-3 sm:pb-4 pl-5 sm:pl-6">
                {/* Purple Accent L-Frame Behind Top & Right */}
                <div
                  aria-hidden="true"
                  className="absolute top-1 right-0 left-12 sm:left-14 bottom-12 sm:bottom-14 rounded-[28px] sm:rounded-[34px] bg-v2-purple"
                />

                {/* Top-Left Orange Circle */}
                <div
                  aria-hidden="true"
                  className="absolute -top-2 sm:-top-3 left-0 sm:-left-1 w-14 h-14 sm:w-[70px] sm:h-[70px] rounded-full bg-v2-orange z-20 shadow-sm"
                />

                {/* Main Elongated Rounded Photo */}
                <div className="relative z-10 w-full h-full min-h-[390px] sm:min-h-[460px] lg:min-h-0 rounded-[24px] sm:rounded-[28px] overflow-hidden shadow-xl bg-neutral-200">
                  <img
                    src="/images/gov_1.jpg"
                    alt="Africa Next Forum @ UNGA — Rise Networks Fellows and Partners"
                    className="w-full h-full object-cover object-[20%_center] select-none"
                  />
                </div>

                {/* Bottom-Right Blue Plus/Clover Shape */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-4 sm:bottom-6 -right-1 sm:-right-2 z-20 w-10 h-10 sm:w-12 sm:h-12 text-partner-blue"
                >
                  <svg viewBox="0 0 48 48" fill="currentColor" className="w-full h-full drop-shadow-xs">
                    <rect x="16" y="2" width="16" height="44" rx="8" />
                    <rect x="2" y="16" width="44" height="16" rx="8" />
                  </svg>
                </div>

                {/* Floating Bottom-Left White Label Card */}
                <div className="absolute bottom-6 sm:bottom-8 left-0 sm:-left-2 z-20 bg-white rounded-xl sm:rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-lg border border-neutral-100 max-w-[190px]">
                  <p className="font-sans text-[11px] sm:text-xs font-bold text-dark leading-tight">
                    Africa Next AI Fellowship
                  </p>
                  <p className="font-sans text-[10px] sm:text-[11px] text-neutral-500 mt-0.5 leading-tight">
                    (Next cohort date)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom 3-Card Highlights Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 mt-10 sm:mt-12 lg:mt-14">
            {heroHighlights.map((item) => (
              <div
                key={item.title}
                className="bg-white/90 backdrop-blur-xs rounded-2xl border border-neutral-200/80 p-5 sm:p-6 shadow-2xs hover:shadow-sm transition-shadow duration-200"
              >
                <h2 className="font-space text-base sm:text-lg font-bold text-dark tracking-tight mb-1.5">
                  {item.title}
                </h2>
                <p className="font-sans text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* V2 Who We Are Section */}
      <section className="relative w-full bg-v2-cream overflow-hidden pt-16 sm:pt-20 lg:pt-24 pb-24 sm:pb-32 lg:pb-40">
        <div className="relative z-10 max-w-[95vw] lg:max-w-[92vw] xl:max-w-[80vw] mx-auto px-6 sm:px-8 lg:px-10 xl:px-12 w-full">
          {/* Eyebrow, Heading & Paragraph */}
          <div className="max-w-5xl mb-8 sm:mb-10">
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <span className="inline-block w-10 sm:w-12 h-[3px] bg-primary rounded-full shrink-0" />
              <span className="font-sans text-xs sm:text-sm font-semibold tracking-wider text-primary uppercase">
                RISE NETWORKS
              </span>
            </div>

            <h2 className="font-space text-3xl sm:text-4xl lg:text-[44px] font-bold text-dark tracking-tight leading-tight mb-4 sm:mb-6">
              Who we are
            </h2>

            <p className="font-sans text-sm sm:text-base lg:text-[18px] text-neutral-700 font-normal leading-relaxed sm:leading-[1.8]">
              Rise Networks is a people first, data and AI for development, social enterprise committed to moving Africa from Tech Consumption to Ownership through youth education, creative skills and digital public infrastructure programmes that strengthen tech justice, civic responsibilities and digital rights to empower individuals, organizations, governments &amp; development institutions to drive inclusive innovation and societal transformation across Africa.
            </p>
          </div>

          {/* Staggered 2-Column Layout: Button + Left Image | Right Image */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-start">
            {/* Left Column: CTA Button + V1 Hero Left Image */}
            <div className="md:col-span-7 flex flex-col items-start w-full">
              <Link
                to="/about-us"
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-primary hover:bg-primary-hover text-white font-sans text-sm sm:text-base font-medium whitespace-nowrap shadow-sm hover:shadow-md transition-all duration-200 active:scale-95 mb-7 sm:mb-10 group"
              >
                <span>Know more about us</span>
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

              <div className="w-full overflow-hidden rounded-[24px] sm:rounded-[32px] shadow-sm">
                <img
                  src="/images/home_hero_img_1.png"
                  alt="Rise Networks AI Fellowship"
                  className="w-full aspect-[1/0.98] object-cover object-top select-none block"
                />
              </div>
            </div>

            {/* Right Column: V1 Hero Right Image aligned with top of button */}
            <div className="md:col-span-5 flex flex-col w-full">
              <div className="w-full overflow-hidden rounded-[24px] sm:rounded-[32px] shadow-sm">
                <img
                  src="/images/home_hero_img_2.png"
                  alt="Rise Networks Community"
                  className="w-full aspect-[1/1.05] object-cover object-top select-none block"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Concentric Circles SVG at Bottom Right */}
        <svg
          width="472"
          height="221"
          viewBox="0 0 472 221"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="pointer-events-none select-none absolute bottom-0 right-0 sm:right-4 lg:right-8 w-[240px] sm:w-[340px] lg:w-[440px] xl:w-[472px] h-auto z-0"
        >
          <circle cx="236" cy="236" r="206" strokeWidth="60" stroke="#EE7747" />
          <circle cx="236" cy="228" r="109.5" strokeWidth="43" stroke="#EE7747" />
        </svg>
      </section>

      {/* V2 Our Vision & Our Mission Section */}
      <section className="w-full bg-white py-16 sm:py-20 lg:py-28">
        <div className="max-w-[95vw] lg:max-w-[92vw] xl:max-w-[80vw] mx-auto px-6 sm:px-8 lg:px-10 xl:px-12 w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {visionMissionCards.map((card) => (
              <div
                key={card.title}
                className="relative w-full min-h-[380px] sm:min-h-[460px] lg:min-h-[500px] xl:min-h-[540px] rounded-[24px] sm:rounded-[32px] overflow-hidden shadow-md group flex items-end p-5 sm:p-8 lg:p-10"
              >
                {/* Background Image */}
                <img
                  src={card.image}
                  alt={card.alt}
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03] select-none"
                />

                {/* Dark Moody Overlay */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 ${card.overlayClass} pointer-events-none`}
                />

                {/* Floating Glassmorphic Card */}
                <div className="relative z-10 w-full rounded-[16px] sm:rounded-[20px] bg-white/[0.08] backdrop-blur-md border border-primary/55 p-5 sm:p-7 lg:p-8 shadow-lg">
                  <h2 className="font-space text-xs sm:text-sm font-bold tracking-wider uppercase text-white mb-2.5 sm:mb-3">
                    {card.title}
                  </h2>
                  <p className="font-sans text-sm sm:text-base lg:text-[17px] text-white/95 font-normal leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* V2 Impact Stats Banner */}
      <section className="w-full bg-white pb-16 sm:pb-20 lg:pb-28">
        <div className="max-w-[95vw] lg:max-w-[92vw] xl:max-w-[80vw] mx-auto px-6 sm:px-8 lg:px-10 xl:px-12 w-full">
          <div className="w-full bg-primary rounded-[24px] sm:rounded-[32px] lg:rounded-[40px] px-6 sm:px-10 lg:px-14 py-10 sm:py-12 lg:py-16 shadow-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-8 items-start text-center">
              {impactStats.map((stat) => (
                <div key={stat.label} className="flex flex-col items-center">
                  <span className="font-space text-3xl sm:text-4xl lg:text-[42px] xl:text-[48px] font-bold text-white tracking-tight leading-none mb-2 sm:mb-3 whitespace-nowrap">
                    {stat.value}
                  </span>
                  <p className="font-sans text-xs sm:text-sm lg:text-[15px] font-normal text-white/95 leading-snug max-w-[210px]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* V2 Our Approach Section */}
      <section className="w-full bg-white pb-16 sm:pb-24 lg:pb-28">
        <div className="max-w-[95vw] lg:max-w-[92vw] xl:max-w-[80vw] mx-auto px-6 sm:px-8 lg:px-10 xl:px-12 w-full">
          {/* Heading & Description */}
          <div className="max-w-5xl mb-10 sm:mb-12">
            <h2 className="font-space text-3xl sm:text-4xl lg:text-[44px] font-bold text-dark tracking-tight leading-tight mb-4 sm:mb-5">
              Our Approach
            </h2>
            <p className="font-sans text-sm sm:text-base lg:text-[18px] text-neutral-700 font-normal leading-relaxed sm:leading-[1.75]">
              We bring together people, technology, research, policy and partnerships to develop practical solutions to complex development challenges. Our approach focuses on building human and institutional capacity, expanding access to emerging technologies, developing innovative solutions to real-world problems, strengthening public institutions and democratic systems, promoting responsible and inclusive technological development and creating opportunities for young Africans to learn, innovate and lead.
            </p>
          </div>

          {/* 3-Column Approach Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {approachItems.map((item) => (
              <div
                key={item.number}
                className={`relative ${item.bgClass} rounded-[20px] sm:rounded-[24px] p-6 sm:p-7 lg:p-8 min-h-[300px] sm:min-h-[340px] lg:min-h-[360px] flex flex-col justify-between overflow-hidden shadow-sm`}
              >
                {/* Number (Space Grotesk) */}
                <span className="relative z-10 font-space text-base sm:text-lg font-bold text-white tracking-tight">
                  {item.number}
                </span>

                {/* Title (Space Grotesk) & Description (Inter) */}
                <div className="relative z-10 mt-14 pb-10 sm:pb-12 max-w-[92%]">
                  <h3 className="font-space text-2xl sm:text-[26px] lg:text-[28px] font-bold text-white tracking-tight leading-tight mb-2.5 sm:mb-3">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm lg:text-[15px] text-white/90 font-normal leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Decorative Bottom-Right Quarter Ring SVG */}
                <svg
                  width="163"
                  height="114"
                  viewBox="0 0 163 114"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute bottom-0 right-0 w-[130px] sm:w-[148px] lg:w-[163px] h-auto z-0"
                >
                  <circle cx="129" cy="129" r="104.5" strokeWidth="49" stroke="white" strokeOpacity="0.6" />
                </svg>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* V2 Six Programme Pillars Section */}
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

          {/* 3-Column Bordered Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 border border-primary/55 border-t-[6px] sm:border-t-[8px] border-t-primary divide-y md:divide-y-0 md:divide-x divide-primary/55 bg-v2-cream/85 backdrop-blur-[2px]">
            {programmePillars.map((pillar) => (
              <div
                key={pillar.label}
                className="p-6 sm:p-8 lg:p-10 min-h-[260px] md:min-h-[380px] lg:min-h-[420px] flex flex-col justify-start"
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
        </div>

        {/* Bottom-Left Decorative Concentric Arcs SVG */}
        <svg
          width="470"
          height="150"
          viewBox="0 0 470 150"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="pointer-events-none select-none absolute bottom-0 left-0 w-[220px] sm:w-[340px] lg:w-[430px] xl:w-[470px] h-auto z-0"
        >
          <circle cx="234" cy="236" r="206" strokeWidth="60" stroke="#EE7747" />
          <circle cx="234" cy="228" r="109.5" strokeWidth="43" stroke="#EE7747" />
        </svg>

        {/* Bottom-Right Decorative Concentric Arcs SVG */}
        <svg
          width="318"
          height="168"
          viewBox="0 0 318 168"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="pointer-events-none select-none absolute bottom-0 right-0 w-[160px] sm:w-[230px] lg:w-[290px] xl:w-[318px] h-auto z-0"
        >
          <circle cx="236" cy="236" r="206" strokeWidth="60" stroke="#EE7747" />
          <circle cx="236" cy="228" r="109.5" strokeWidth="43" stroke="#EE7747" />
        </svg>
      </section>

      {/* V2 Flagship Programmes Interactive Slider */}
      <FlagshipProgrammesSlider />

      {/* V2 How We Create Impact (reusing InteractiveFeatureList) */}
      <InteractiveFeatureList
        title="How we create Impact"
        subtitle="We believe sustainable development requires more than isolated interventions. It requires building the people, institutions, infrastructure and systems that enable progress to endure."
        items={howWeCreateImpactItems}
        defaultIndex={0}
        headingFontClass="font-space"
        showImageOverlay={false}
        className="pt-10 sm:pt-14 lg:pt-16"
      />

      {/* V2 Our Partnerships Section */}
      <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
        <div className="max-w-[95vw] lg:max-w-[92vw] xl:max-w-[80vw] mx-auto px-6 sm:px-8 lg:px-10 xl:px-12 w-full">
          {/* Centered Header, Paragraph & CTA */}
          <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-14">
            <h2 className="font-space text-3xl sm:text-4xl lg:text-[46px] font-bold text-dark tracking-tight leading-tight mb-4 sm:mb-5">
              Our Partnerships
            </h2>

            <p className="font-sans text-sm sm:text-base lg:text-[18px] text-neutral-700 font-normal leading-relaxed sm:leading-[1.75] mb-7 sm:mb-9">
              We recognise that Africa’s development challenges require collaboration across sectors and institutions. Rise Networks works with public institutions, development agencies, philanthropic organisations, technology companies, universities, civil society organisations and private-sector partners to design and implement solutions with lasting impact. We welcome partnerships that promote education, artificial intelligence, digital transformation, youth development, civic innovation, research and inclusive economic development.
            </p>

            <Link
              to="/partners"
              className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-primary hover:bg-primary-hover text-white font-sans text-sm sm:text-base font-medium whitespace-nowrap shadow-sm hover:shadow-md transition-all duration-200 active:scale-95 group"
            >
              <span>Partner with Rise Networks</span>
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

          {/* 4x4 Bordered Logo Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 border-t border-l border-neutral-100">
            {partnerLogoRows.flat().map((partner, idx) => (
              <div
                key={`${partner.name}-${idx}`}
                className="border-r border-b border-neutral-100 py-8 sm:py-10 lg:py-11 px-6 flex items-center justify-center bg-white hover:bg-neutral-50/70 transition-colors"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className={`${partner.heightClass} w-auto object-contain select-none`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* V2 Our Commitment Banner */}
      <section className="relative w-full bg-primary overflow-hidden py-16 sm:py-20 lg:py-24">
        {/* Top-Right Decorative Concentric Arcs SVG */}
        <svg
          width="588"
          height="225"
          viewBox="0 0 588 225"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-0 right-0 sm:right-6 lg:right-14 w-[280px] sm:w-[400px] lg:w-[520px] xl:w-[588px] h-auto z-0"
        >
          <circle cx="294" cy="-69" r="159" strokeWidth="60" stroke="white" strokeOpacity="0.75" />
          <circle cx="294" cy="-69" r="264" strokeWidth="60" stroke="white" strokeOpacity="0.75" />
        </svg>

        {/* Bottom/Diagonal-Right Decorative Concentric Arcs SVG */}
        <svg
          width="318"
          height="242"
          viewBox="0 0 318 242"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="pointer-events-none select-none absolute bottom-0 right-0 w-[180px] sm:w-[240px] lg:w-[290px] xl:w-[318px] h-auto z-0"
        >
          <circle cx="236" cy="236" r="206" strokeWidth="60" stroke="white" strokeOpacity="0.75" />
          <circle cx="236" cy="228" r="109.5" strokeWidth="43" stroke="white" strokeOpacity="0.75" />
        </svg>

        <div className="relative z-10 max-w-[95vw] lg:max-w-[92vw] xl:max-w-[80vw] mx-auto px-6 sm:px-8 lg:px-10 xl:px-12 w-full">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4 sm:mb-5">
              <span className="inline-block w-10 sm:w-12 h-[3px] bg-white rounded-full shrink-0" />
              <span className="font-sans text-xs sm:text-sm font-semibold tracking-wider text-white uppercase">
                OUR COMMITMENT
              </span>
            </div>

            <h2 className="font-space text-3xl sm:text-4xl lg:text-[46px] font-bold text-white tracking-tight leading-[1.08] mb-5 sm:mb-6">
              <span className="block">Technology must serve</span>
              <span className="block">humanity. Africa must help</span>
              <span className="block">shape what comes next</span>
            </h2>

            <p className="font-sans text-sm sm:text-base lg:text-[17px] text-white/95 font-normal leading-relaxed sm:leading-[1.7] max-w-xl">
              We are committed to building an Africa where young people are equipped for the future, institutions are strengthened by innovation, technology serves humanity and the benefits of the digital economy are accessible to all. We believe Africa must have a voice in shaping the technologies that will define its future.
            </p>
          </div>
        </div>
      </section>

      {/* V2 Testimonials Section (reusing V1 card design) */}
      <TestimonialsSection
        headingFontClass="font-space"
        className="pt-16 sm:pt-20 lg:pt-24 pb-10 sm:pb-14 lg:pb-16"
      />

      {/* Ready to Shape Africa's Tech Future CTA Card overlapping into V2Footer */}
      <CtaCard overlapFooter={true} headingFontClass="font-space" />
    </div>
  )
}

export default V2Home
