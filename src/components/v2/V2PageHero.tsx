import React from 'react'

export interface V2PageHeroProps {
  title?: React.ReactNode
  description?: string
  image?: string
  imageAlt?: string
  imageClassName?: string
  leftColClassName?: string
  rightColClassName?: string
  titleFontClass?: string
  topBandClassName?: string
  bannerClassName?: string
  bannerPaddingClassName?: string
  showBottomRightArc?: boolean
  fullBleedRight?: React.ReactNode
  children?: React.ReactNode
}

/**
 * Reusable V2 Page Hero layout.
 * Includes the cream top header strip for the shared NavBar, the orange banner background
 * with the top-left and bottom-right white concentric arc SVGs, and either a default
 * 2-column (text + image) layout or custom `children`.
 */
export const V2PageHero: React.FC<V2PageHeroProps> = ({
  title,
  description,
  image,
  imageAlt = '',
  imageClassName = 'w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[400px] h-auto object-contain select-none',
  leftColClassName = 'lg:col-span-6 xl:col-span-7',
  rightColClassName = 'lg:col-span-6 xl:col-span-5',
  titleFontClass = 'font-bricolage',
  topBandClassName = 'bg-v2-cream',
  bannerClassName = 'bg-primary',
  bannerPaddingClassName = 'py-12 sm:py-16 lg:py-20',
  showBottomRightArc = true,
  fullBleedRight,
  children,
}) => {
  return (
    <div className="w-full">
      {/* Cream header backdrop behind the shared absolute NavBar */}
      <div className={`w-full h-[108px] sm:h-[116px] ${topBandClassName}`} aria-hidden="true" />

      {/* Orange Hero Banner */}
      <section className={`relative w-full overflow-hidden ${bannerClassName} ${bannerPaddingClassName}`}>
        {/* Top-Left Diagonal Concentric Arcs SVG */}
        <svg
          width="190"
          height="124"
          viewBox="0 0 190 124"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-0 left-0 w-[120px] sm:w-[160px] lg:w-[190px] h-auto z-0"
        >
          <circle cx="35.5" cy="-30.5" r="124.5" strokeWidth="60" stroke="white" strokeOpacity="0.7" />
          <circle cx="35.5" cy="-35.5" r="64" strokeWidth="43" stroke="white" strokeOpacity="0.7" />
        </svg>

        {/* Bottom-Right Diagonal Arc SVG */}
        {showBottomRightArc && (
          <svg
            width="155"
            height="150"
            viewBox="0 0 155 150"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="pointer-events-none select-none absolute bottom-0 right-0 w-[100px] sm:w-[130px] lg:w-[155px] h-auto z-0"
          >
            <circle cx="131" cy="131" r="109.5" strokeWidth="43" stroke="white" strokeOpacity="0.7" />
          </svg>
        )}

        {/* Optional Full-Bleed Right Media (touches top/right/bottom banner edges) */}
        {fullBleedRight}

        {/* Inner Content */}
        <div className="relative z-10 max-w-[95vw] lg:max-w-[92vw] xl:max-w-[80vw] mx-auto px-6 sm:px-8 lg:px-10 xl:px-12 w-full">
          {children ? (
            children
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Text Column */}
              <div className={`${leftColClassName} flex flex-col items-start`}>
                {title && (
                  <h1
                    className={`${titleFontClass} text-3xl sm:text-4xl lg:text-[46px] xl:text-[52px] font-bold text-white tracking-tight leading-[1.1] mb-4 sm:mb-5`}
                  >
                    {title}
                  </h1>
                )}

                {description && (
                  <p className="font-sans text-sm sm:text-base lg:text-[17px] text-white/95 font-normal leading-relaxed max-w-lg">
                    {description}
                  </p>
                )}
              </div>

              {/* Right Image Column */}
              {image && (
                <div className={`${rightColClassName} flex justify-center lg:justify-end`}>
                  <img
                    src={image}
                    alt={imageAlt}
                    className={imageClassName}
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default V2PageHero
