import React, { useState } from 'react'

export interface TestimonialItem {
  quote: string
  name: string
  role: string
  avatar?: string
}

export const defaultTestimonials: TestimonialItem[] = [
  {
    quote:
      'Prior to coming to The Rise Labs boot camp, I had little understanding of Data. After the training, I realized it was more about statistical analysis using programming tools. It enlightened me and completely reshaped my view of Data Science.',
    name: 'Robert Anderson',
    role: 'Software Developer',
  },
  {
    quote:
      'The AI and Machine Learning fellowship gave me the hands-on engineering skills to deploy real-world models. The mentorship and practical project exposure were truly world-class.',
    name: 'Amina Bello',
    role: 'Machine Learning Engineer',
  },
  {
    quote:
      'Rise Networks bridged the gap between academic theory and industry demands. The curriculum prepared me for global tech roles and leadership in ethical technology policy.',
    name: 'Chinedu Okafor',
    role: 'Data Scientist & Policy Analyst',
  },
]

interface TestimonialsSectionProps {
  testimonials?: TestimonialItem[]
  headingFontClass?: string
  badgeLabel?: string
  subheading?: string
  className?: string
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  testimonials = defaultTestimonials,
  headingFontClass = 'font-bricolage',
  badgeLabel = 'Testimonials',
  subheading = 'See what our users are saying about us!',
  className = 'pb-10 sm:pb-14 lg:pb-16',
}) => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))
  }

  const active = testimonials[currentIndex]

  return (
    <section className={`w-full bg-white ${className}`}>
      <div className="max-w-[95vw] lg:max-w-[92vw] xl:max-w-[80vw] mx-auto px-6 sm:px-8 lg:px-10 xl:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Left Column: Badge, Title & Description */}
          <div className="lg:col-span-5 flex flex-col items-start">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-testimonial-badge-bg border border-testimonial-badge-border text-testimonial-badge-text font-sans text-xs sm:text-sm font-medium mb-3 sm:mb-6">
              <svg
                className="w-4 h-4 text-testimonial-badge-text"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              <span>{badgeLabel}</span>
            </div>

            {/* Headline */}
            <h2
              className={`${headingFontClass} text-2xl sm:text-5xl lg:text-[56px] font-medium text-dark tracking-tight leading-[1.1] mb-2 sm:mb-4`}
            >
              Real users. <br />
              Real results.
            </h2>

            {/* Subheading */}
            <p className="font-sans text-sm sm:text-lg text-neutral-700 font-normal leading-relaxed">
              {subheading}
            </p>
          </div>

          {/* Right Column: Testimonial Card with Quotes */}
          <div className="lg:col-span-7">
            <div
              className="relative rounded-[24px] sm:rounded-[36px] overflow-hidden p-6 sm:p-10 lg:p-14 text-white shadow-lg bg-testimonial-card bg-cover bg-center min-h-0 sm:min-h-[380px] flex flex-col justify-between"
              style={{
                backgroundImage: `url('/images/home_testimonial_bg.png')`,
              }}
            >
              {/* Upper Quote SVG */}
              <div className="relative z-10">
                <svg
                  width="73"
                  height="58"
                  viewBox="0 0 73 58"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-8 sm:w-14 h-auto mb-3 sm:mb-4"
                >
                  <path
                    d="M72.75 0C69.75 7.5 67.5833 14.5 66.25 21C65.0833 27.3333 64.3333 33.4167 64 39.25C63.8333 45.0833 63.75 51.1667 63.75 57.5H38.25C38.25 47.8333 38.8333 39.4167 40 32.25C41.3333 25.0833 42.9167 18.9167 44.75 13.75C46.75 8.41667 48.8333 3.83333 51 0H72.75ZM34.5 0C31.5 7.5 29.3333 14.5 28 21C26.8333 27.3333 26.0833 33.4167 25.75 39.25C25.5833 45.0833 25.5 51.1667 25.5 57.5H0C0 47.8333 0.583333 39.4167 1.75 32.25C3.08333 25.0833 4.66667 18.9167 6.5 13.75C8.5 8.41667 10.5 3.83333 12.5 0H34.5Z"
                    fill="black"
                    fillOpacity="0.25"
                  />
                </svg>
              </div>

              {/* Quote text */}
              <div className="relative z-10 pt-1 pb-3 sm:pb-4 flex flex-col">
                <p className="font-sans italic text-white/95 text-sm sm:text-lg lg:text-[19px] font-light leading-relaxed">
                  {active.quote}
                </p>

                {/* Lower Quote SVG */}
                <div className="flex justify-end mt-2 sm:mt-4">
                  <svg
                    width="73"
                    height="58"
                    viewBox="0 0 73 58"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-8 sm:w-14 h-auto"
                  >
                    <path
                      d="M-7.62939e-06 0C2.99999 7.5 5.16666 14.5 6.5 21C7.66666 27.3333 8.41666 33.4167 8.75 39.25C8.91666 45.0833 9 51.1667 9 57.5H34.5C34.5 47.8333 33.9167 39.4167 32.75 32.25C31.4167 25.0833 29.8333 18.9167 28 13.75C26 8.41667 23.9167 3.83333 21.75 0H-7.62939e-06ZM38.25 0C41.25 7.5 43.4167 14.5 44.75 21C45.9167 27.3333 46.6667 33.4167 47 39.25C47.1667 45.0833 47.25 51.1667 47.25 57.5H72.75C72.75 47.8333 72.1667 39.4167 71 32.25C69.6667 25.0833 68.0833 18.9167 66.25 13.75C64.25 8.41667 62.25 3.83333 60.25 0H38.25Z"
                      fill="black"
                      fillOpacity="0.25"
                    />
                  </svg>
                </div>
              </div>

              {/* Footer: Author details & Nav Arrows */}
              <div className="relative z-10 pt-4 sm:pt-6 border-t border-white/20 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                  {active.avatar && (
                    <img
                      src={active.avatar}
                      alt={active.name}
                      className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover object-top shrink-0 border-2 border-white/25"
                    />
                  )}
                  <div className="min-w-0">
                    <h4 className="font-sans font-semibold text-white text-base sm:text-xl leading-snug">
                      {active.name}
                    </h4>
                    <p className="font-sans text-white/80 text-xs sm:text-base">
                      {active.role}
                    </p>
                  </div>
                </div>

                {/* Navigation Buttons */}
                <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/60 hover:border-white text-white bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                    aria-label="Previous testimonial"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 19l-7-7m0 0l7-7m-7 7h18"
                      />
                    </svg>
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white bg-white text-testimonial-card hover:bg-white/90 flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer shadow-xs"
                    aria-label="Next testimonial"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
