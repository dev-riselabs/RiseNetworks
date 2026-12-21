import React, { useState } from 'react'

export interface InteractiveItem {
  title: string
  description?: string
  bulletsHeader?: string
  bullets?: string[]
  image: string
}

export interface InteractiveFeatureListProps {
  title: React.ReactNode
  subtitle?: React.ReactNode
  items: InteractiveItem[]
  defaultIndex?: number
  className?: string
  headingFontClass?: string
  showImageOverlay?: boolean
}

export const InteractiveFeatureList: React.FC<InteractiveFeatureListProps> = ({
  title,
  subtitle,
  items,
  defaultIndex = 0,
  className = '',
  headingFontClass = 'font-bricolage',
  showImageOverlay = true,
}) => {
  const [activeIndex, setActiveIndex] = useState(defaultIndex)

  return (
    <section className={`relative w-full bg-white pb-12 sm:pb-24 lg:pb-36 overflow-visible ${className}`}>
      <div className="relative max-w-[95vw] lg:max-w-[92vw] xl:max-w-[80vw] mx-auto px-6 sm:px-8 lg:px-10 xl:px-12 w-full">
        {/* SVG Background Grid lines */}
        <div className="pointer-events-none absolute right-6 sm:right-8 lg:right-12 top-0 bottom-0 w-1/2 lg:w-5/12 h-full z-0 overflow-hidden hidden sm:block">
          <svg
            viewBox="0 0 500 889"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
            preserveAspectRatio="none"
          >
            <line x1="1" y1="0" x2="1" y2="889" stroke="#A9518B" strokeOpacity="0.3" strokeWidth="1.5" />
            <line x1="100" y1="0" x2="100" y2="889" stroke="#A9518B" strokeOpacity="0.3" strokeWidth="1.5" />
            <line x1="200" y1="0" x2="200" y2="889" stroke="#A9518B" strokeOpacity="0.3" strokeWidth="1.5" />
            <line x1="300" y1="0" x2="300" y2="889" stroke="#A9518B" strokeOpacity="0.3" strokeWidth="1.5" />
            <line x1="400" y1="0" x2="400" y2="889" stroke="#A9518B" strokeOpacity="0.3" strokeWidth="1.5" />
            <line x1="499" y1="0" x2="499" y2="889" stroke="#A9518B" strokeOpacity="0.3" strokeWidth="1.5" />
            <line x1="1" y1="1" x2="499" y2="1" stroke="#A9518B" strokeOpacity="0.3" strokeWidth="1.5" />
          </svg>
        </div>

        {/* Section Header */}
        <div className="relative z-10 mb-6 sm:mb-12 lg:mb-16">
          <h2 className={`${headingFontClass} text-2xl sm:text-5xl lg:text-[56px] font-medium text-dark tracking-tight leading-tight mb-2 sm:mb-4`}>
            {title}
          </h2>
          {subtitle && (
            <p className="font-sans text-sm sm:text-lg text-muted font-normal leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>

        {/* Interactive List */}
        <div className="relative w-full border-b border-impact-grid overflow-visible">
          <div className="relative z-10 flex flex-col w-full overflow-visible">
            {items.map((item, idx) => {
              const isActive = activeIndex === idx

              return (
                <div
                  key={item.title}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`relative w-full cursor-pointer transition-all duration-300 border-t border-impact-grid ${
                    isActive ? 'bg-impact-ai-bg z-20 overflow-visible' : 'hover:bg-slate-50/60'
                  }`}
                >
                  {isActive ? (
                    /* Active Row Layout with Description/Bullets on left and Protruding Image on the Right */
                    <div className="relative py-5 sm:py-9 px-4 sm:px-10 flex flex-col md:flex-row items-start md:items-center justify-between min-h-0 sm:min-h-[180px] overflow-visible">
                      {/* Text content on the left — constrained so floating image never overlaps text */}
                      <div className="w-full md:max-w-[calc(100%-260px)] lg:max-w-[calc(100%-340px)] xl:max-w-[calc(100%-430px)] pr-0 md:pr-6">
                        <h3 className={`${headingFontClass} text-xl sm:text-3xl font-medium text-dark tracking-tight leading-snug mb-2 sm:mb-3`}>
                          {item.title}
                        </h3>

                        {item.description && (
                          <p className="text-xs sm:text-sm lg:text-[15px] text-neutral-700 font-normal leading-relaxed">
                            {item.description}
                          </p>
                        )}

                        {item.bulletsHeader && (
                          <p className="text-xs sm:text-sm font-medium text-dark mt-3 mb-1">
                            {item.bulletsHeader}
                          </p>
                        )}

                        {item.bullets && item.bullets.length > 0 && (
                          <ul className="space-y-1 sm:space-y-1.5 mt-1.5">
                            {item.bullets.map((bullet, bIdx) => (
                              <li
                                key={bIdx}
                                className="flex items-start gap-2 text-xs sm:text-sm lg:text-[14px] text-muted font-normal leading-relaxed"
                              >
                                <span className="inline-block w-1 h-1 rounded-full bg-dark mt-2 shrink-0" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      {/* Floating Image on the Right */}
                      <div className="hidden md:block absolute right-4 sm:right-8 lg:right-12 xl:right-16 top-1/2 -translate-y-1/2 z-30 shrink-0 pointer-events-none">
                        <div className="relative md:w-[230px] md:h-[230px] lg:w-[290px] lg:h-[290px] xl:w-[360px] xl:h-[360px] rounded-[24px] lg:rounded-[28px] overflow-hidden shadow-2xl">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover transition-all duration-300"
                          />
                          {showImageOverlay && (
                            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/15 to-transparent pointer-events-none" />
                          )}
                        </div>
                      </div>

                      {/* Mobile visible image */}
                      <div className="md:hidden mt-4 w-full flex justify-center">
                        <div className="relative w-full max-w-[260px] rounded-[18px] overflow-hidden shadow-md">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-auto object-cover"
                          />
                          {showImageOverlay && (
                            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/15 to-transparent pointer-events-none" />
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Inactive Collapsed Row — also constrained so protruding image from active neighbor never covers title */
                    <div className="py-4 sm:py-8 px-4 sm:px-10 flex items-center justify-between">
                      <h3 className={`w-full md:max-w-[calc(100%-260px)] lg:max-w-[calc(100%-340px)] xl:max-w-[calc(100%-430px)] ${headingFontClass} text-lg sm:text-2xl lg:text-[28px] xl:text-[32px] font-medium text-dark tracking-tight`}>
                        {item.title}
                      </h3>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default InteractiveFeatureList
