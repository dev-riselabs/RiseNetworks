import React, { useState, useEffect } from 'react'

export interface AccordionItem {
  title: string
  description: string
}

export interface InteractiveAccordionProps {
  title: React.ReactNode
  subtitle?: React.ReactNode
  badge?: React.ReactNode
  image: string
  imageAlt?: string
  items: AccordionItem[]
  imagePosition?: 'left' | 'right'
  activeBgColor?: string
  autoPlayInterval?: number
  defaultIndex?: number
  className?: string
  bgClassName?: string
  titleColorClassName?: string
  inactiveTabClassName?: string
  imageClassName?: string
  headerAlign?: 'center' | 'left'
  headingFontClass?: string
  variant?: 'default' | 'compact'
  showProgressRing?: boolean
  children?: React.ReactNode
}

export const InteractiveAccordion: React.FC<InteractiveAccordionProps> = ({
  title,
  subtitle,
  badge,
  image,
  imageAlt = 'Interactive Feature Showcase',
  items,
  imagePosition = 'left',
  activeBgColor = 'bg-brand-green',
  autoPlayInterval = 5000,
  defaultIndex = 0,
  className = '',
  bgClassName = 'bg-white',
  titleColorClassName = 'text-dark',
  inactiveTabClassName = 'bg-tab-inactive-bg hover:bg-tab-inactive-hover text-dark',
  imageClassName = '',
  headerAlign = 'center',
  headingFontClass = 'font-bricolage',
  variant = 'default',
  showProgressRing = true,
  children,
}) => {
  const [activeIndex, setActiveIndex] = useState(defaultIndex)
  const [timerKey, setTimerKey] = useState(0)

  // Auto-advance timer
  useEffect(() => {
    if (!autoPlayInterval || items.length <= 1) return

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length)
    }, autoPlayInterval)

    return () => clearInterval(interval)
  }, [timerKey, items.length, autoPlayInterval])

  const handleSelect = (idx: number) => {
    setActiveIndex(idx)
    setTimerKey((prev) => prev + 1)
  }

  const isImageLeft = imagePosition === 'left'

  return (
    <section className={`w-full ${bgClassName} py-10 sm:py-16 lg:py-24 ${className}`}>
      <div className="max-w-[95vw] lg:max-w-[92vw] xl:max-w-[80vw] mx-auto px-6 sm:px-8 lg:px-10 xl:px-12 w-full">
        {/* Section Header */}
        <div
          className={
            headerAlign === 'left'
              ? 'text-left max-w-4xl mb-8 sm:mb-10'
              : 'text-center max-w-4xl mx-auto mb-8 sm:mb-14 lg:mb-20'
          }
        >
          {badge && (
            typeof badge === 'string' ? (
              <div className="inline-flex items-center px-6 py-2 rounded-full border border-neutral-200 bg-white shadow-2xs text-[#EE7747] text-xs sm:text-sm font-bold tracking-wider uppercase mb-5">
                {badge}
              </div>
            ) : (
              badge
            )
          )}
          <h2
            className={`${headingFontClass} ${
              headerAlign === 'left'
                ? 'text-3xl sm:text-4xl lg:text-[44px] font-bold'
                : 'text-2xl sm:text-5xl lg:text-[56px] font-medium'
            } ${titleColorClassName} tracking-tight leading-tight ${subtitle ? 'mb-2 sm:mb-4' : ''}`}
          >
            {title}
          </h2>
          {subtitle && (
            <p
              className={`font-sans text-sm sm:text-lg text-muted font-normal leading-relaxed max-w-2xl ${
                headerAlign === 'left' ? '' : 'mx-auto'
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>

        {/* 2-Column Content: Image & Interactive Accordion */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 xl:gap-12 ${
            variant === 'compact' ? 'items-stretch' : 'items-center'
          }`}
        >
          {/* Image Column */}
          <div
            className={`lg:col-span-6 w-full h-full ${
              isImageLeft ? 'order-1' : 'order-1 lg:order-2'
            }`}
          >
            <div
              className={`w-full ${
                variant === 'compact'
                  ? 'h-[320px] sm:h-[420px] lg:h-full lg:min-h-[540px] rounded-[20px] sm:rounded-[28px]'
                  : 'h-[260px] sm:h-[380px] lg:h-[460px] xl:h-[540px] rounded-[24px] sm:rounded-[36px]'
              } overflow-hidden shadow-sm ${imageClassName}`}
            >
              <img
                src={image}
                alt={imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Accordion Tabs Column */}
          <div
            className={`lg:col-span-6 flex flex-col justify-between ${
              variant === 'compact' ? 'gap-3.5 sm:gap-4' : 'space-y-3 sm:space-y-4'
            } ${isImageLeft ? 'order-2' : 'order-2 lg:order-1'}`}
          >
            {items.map((item, idx) => {
              const isActive = activeIndex === idx

              if (variant === 'compact') {
                return (
                  <div
                    key={item.title}
                    onClick={() => handleSelect(idx)}
                    onMouseEnter={() => handleSelect(idx)}
                    className={`transition-all duration-300 rounded-2xl cursor-pointer select-none px-5 sm:px-7 py-5 sm:py-6 flex items-center ${
                      isActive
                        ? `${activeBgColor} text-white shadow-sm`
                        : 'bg-white border border-neutral-100 hover:bg-tab-inactive-bg text-neutral-700 shadow-2xs'
                    }`}
                  >
                    <p
                      className={`font-sans text-sm sm:text-base lg:text-[17px] font-normal leading-relaxed ${
                        isActive ? 'text-white' : 'text-neutral-700'
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                )
              }

              return (
                <div
                  key={item.title}
                  onClick={() => handleSelect(idx)}
                  onMouseEnter={() => handleSelect(idx)}
                  className={`transition-all duration-300 rounded-2xl sm:rounded-[22px] cursor-pointer select-none ${
                    isActive
                      ? `${activeBgColor} text-white p-5 sm:p-7 shadow-sm`
                      : `${inactiveTabClassName} p-4 sm:p-6`
                  }`}
                >
                  {isActive ? (
                    /* Active State with Animated Progress Ring & Description */
                    <div>
                      <div className="flex items-center gap-3">
                        {showProgressRing && (
                          <svg
                            key={`timer-${activeIndex}-${timerKey}`}
                            className="w-5 h-5 shrink-0 -rotate-90 text-white"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              cx="12"
                              cy="12"
                              r="9"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              className="opacity-25"
                              fill="none"
                            />
                            <circle
                              cx="12"
                              cy="12"
                              r="9"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeDasharray="56.55"
                              fill="none"
                              className="animate-progress-ring"
                            />
                          </svg>
                        )}

                        <h3 className={`${headingFontClass} text-xl sm:text-2xl font-medium text-white tracking-tight`}>
                          {item.title}
                        </h3>
                      </div>

                      <p
                        className={`text-white/95 font-sans text-sm sm:text-base font-normal leading-relaxed mt-3 ${
                          showProgressRing ? 'pl-8' : ''
                        }`}
                      >
                        {item.description}
                      </p>
                    </div>
                  ) : (
                    /* Inactive State */
                    <div>
                      <h3 className={`${headingFontClass} text-lg sm:text-xl font-medium text-dark tracking-tight`}>
                        {item.title}
                      </h3>
                    </div>
                  )}
                </div>
              )
            })}

            {children && (
              <div className="pt-2 sm:pt-3">
                {children}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default InteractiveAccordion
