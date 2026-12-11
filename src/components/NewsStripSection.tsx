import { useRef } from 'react'
import Container from './Container'
import NazarBoncuguIcon from './NazarBoncuguIcon'
import SectionHeading from './SectionHeading'
import { newsItems } from '../data/news'
import { useTranslation } from '../i18n/useTranslation'

function NewsStripSection() {
  const { t, language } = useTranslation()
  const scrollerRef = useRef<HTMLUListElement>(null)

  const scrollByCard = (direction: 1 | -1) => {
    const scroller = scrollerRef.current
    if (!scroller) return

    const firstCard = scroller.querySelector('li')
    const step = firstCard ? firstCard.getBoundingClientRect().width + 16 : 280
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    scroller.scrollBy({
      left: direction * step,
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }

  const arrowClass =
    'hidden h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white text-lg text-[#2f2a72] shadow-[0_8px_20px_rgba(0,0,0,0.06)] transition hover:bg-[#2f2a72] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2f2a72] focus-visible:ring-offset-2 md:inline-flex'

  return (
    <section
      id="news"
      aria-labelledby="news-heading"
      className="border-b border-black/5 bg-[#f3ede5] py-14 sm:py-16 md:py-20"
    >
      <Container>
        <div className="flex items-end justify-between gap-6">
          <div id="news-heading" className="max-w-[44rem]">
            <SectionHeading
              eyebrow={t.newsStrip.eyebrow}
              title={t.newsStrip.title}
              description={t.newsStrip.description}
              eyebrowIcon={
                <NazarBoncuguIcon className="h-[24px] w-[24px] sm:h-[28px] sm:w-[28px]" />
              }
            />
          </div>

          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label={t.newsStrip.previous}
              className={arrowClass}
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label={t.newsStrip.next}
              className={arrowClass}
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </Container>

      <div className="mx-auto mt-8 w-full max-w-6xl sm:mt-10">
        <ul
          ref={scrollerRef}
          tabIndex={0}
          aria-label={t.newsStrip.regionLabel}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-4 [scrollbar-width:none] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2f2a72] focus-visible:ring-offset-2 md:scroll-px-6 md:px-6 [&::-webkit-scrollbar]:hidden"
        >
          {newsItems.map((item, index) => {
            const title = item.title[language]

            return (
              <li
                key={item.id}
                className="w-[72vw] max-w-[19rem] shrink-0 snap-start sm:w-[16.5rem] md:w-[17.5rem]"
              >
                <figure className="flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-black/5 bg-white shadow-[0_10px_24px_rgba(0,0,0,0.04)] sm:rounded-[2rem]">
                  <a
                    href={item.image}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${t.newsStrip.openPoster}: ${title}`}
                    className="block aspect-[2/3] bg-[#f7f3ee] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2f2a72]"
                  >
                    <img
                      src={item.image}
                      width={item.width}
                      height={item.height}
                      alt={`${title} – ${item.caption[language]}`}
                      loading={index < 2 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="h-full w-full object-contain"
                    />
                  </a>

                  <figcaption className="flex flex-1 flex-col gap-1 px-4 pb-5 pt-4">
                    <span className="text-base font-semibold text-[#2f2a72]">
                      {title}
                    </span>
                    <span className="text-sm leading-6 text-neutral-600">
                      {item.caption[language]}
                    </span>
                  </figcaption>
                </figure>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default NewsStripSection
