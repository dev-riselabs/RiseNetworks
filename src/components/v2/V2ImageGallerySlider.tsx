import React, { useEffect, useState } from 'react'

export interface GallerySlideItem {
  src: string
  alt: string
}

export interface V2ImageGallerySliderProps {
  items: GallerySlideItem[]
  autoPlayInterval?: number
  className?: string
}

/**
 * Reusable 2-column image gallery carousel matching the FlagshipProgrammesSlider
 * control bar (Prev, Next, progress track, Play/Pause autoplay).
 */
export const V2ImageGallerySlider: React.FC<V2ImageGallerySliderProps> = ({
  items,
  autoPlayInterval = 5000,
  className = '',
}) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)

  const total = items.length

  useEffect(() => {
    if (!isPlaying || !autoPlayInterval || total <= 1) return

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total)
    }, autoPlayInterval)

    return () => clearInterval(timer)
  }, [isPlaying, autoPlayInterval, total])

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1))
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total)
  }

  if (total === 0) return null

  const firstSlide = items[activeIndex]
  const secondSlide = items[(activeIndex + 1) % total]
  const progressPercent = ((activeIndex + 1) / total) * 100

  return (
    <section className={`w-full bg-white py-14 sm:py-16 lg:py-20 ${className}`}>
      <div className="max-w-[95vw] lg:max-w-[92vw] xl:max-w-[80vw] mx-auto px-6 sm:px-8 lg:px-10 xl:px-12 w-full">
        {/* 2-Column Image Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 mb-7 sm:mb-8">
          <div className="w-full">
            <img
              key={`slide-a-${activeIndex}`}
              src={firstSlide.src}
              alt={firstSlide.alt}
              className="w-full h-auto block select-none animate-fade-in"
            />
          </div>

          <div className="w-full hidden md:block">
            <img
              key={`slide-b-${(activeIndex + 1) % total}`}
              src={secondSlide.src}
              alt={secondSlide.alt}
              className="w-full h-auto block select-none animate-fade-in"
            />
          </div>
        </div>

        {/* Controls Row: Prev, Next, Progress Track, Play/Pause */}
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous slide"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-neutral-500 text-dark hover:bg-dark hover:text-white hover:border-dark flex items-center justify-center transition-colors shrink-0 cursor-pointer active:scale-95"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next slide"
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
      </div>
    </section>
  )
}

export default V2ImageGallerySlider
