import { useCallback, useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { createPortal } from 'react-dom'
import Container from './Container'
import NazarBoncuguIcon from './NazarBoncuguIcon'
import SectionHeading from './SectionHeading'
import { newsItems } from '../data/news'
import { useTranslation } from '../i18n/useTranslation'

// Edge padding that lines the first card up with the page container
// (max-w-6xl = 72rem, px-4 / md:px-6) while the strip itself runs full width.
const edgePadding =
  '[padding-inline:max(1rem,calc((100%-72rem)/2+1rem))] md:[padding-inline:max(1.5rem,calc((100%-72rem)/2+1.5rem))] ' +
  '[scroll-padding-inline:max(1rem,calc((100%-72rem)/2+1rem))] md:[scroll-padding-inline:max(1.5rem,calc((100%-72rem)/2+1.5rem))]'

const arrowClass =
  'hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-[#2f2a72] shadow-[0_8px_20px_rgba(0,0,0,0.06)] transition hover:bg-[#2f2a72] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2f2a72] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-35 sm:inline-flex'

function ArrowIcon({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-5 w-5 ${direction === 'left' ? 'rotate-180' : ''}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

function Lightbox({
  index,
  onClose,
  onChange,
}: {
  index: number
  onClose: () => void
  onChange: (next: number) => void
}) {
  const { t, language } = useTranslation()
  const closeRef = useRef<HTMLButtonElement>(null)
  const prevRef = useRef<HTMLButtonElement>(null)
  const nextRef = useRef<HTMLButtonElement>(null)
  const item = newsItems[index]
  const count = newsItems.length
  const go = useCallback(
    (step: 1 | -1) => onChange((index + step + count) % count),
    [index, count, onChange],
  )

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      else if (event.key === 'ArrowLeft') go(-1)
      else if (event.key === 'ArrowRight') go(1)
      else if (event.key === 'Tab') {
        // Keep keyboard focus inside the dialog.
        const order = [prevRef.current, nextRef.current, closeRef.current].filter(
          (el): el is HTMLButtonElement => Boolean(el),
        )
        const at = order.indexOf(document.activeElement as HTMLButtonElement)
        const nextAt = event.shiftKey
          ? (at <= 0 ? order.length - 1 : at - 1)
          : (at === order.length - 1 ? 0 : at + 1)
        event.preventDefault()
        order[nextAt]?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, onClose])

  const title = item.title[language]
  const caption = item.caption[language]

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#14112e]/88 px-4 py-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label={t.newsStrip.close}
        className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-white/90 text-[#2f2a72] shadow-md transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#14112e] sm:right-5 sm:top-5"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      <figure
        className="flex max-h-full w-full max-w-md flex-col items-center"
        onClick={(event) => event.stopPropagation()}
      >
        <img
          key={item.id}
          src={item.image}
          width={item.width}
          height={item.height}
          alt={`${title}: ${caption}`}
          className="max-h-[72vh] w-auto max-w-full rounded-[1.5rem] object-contain shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] sm:max-h-[78vh]"
        />
        <figcaption className="mt-4 text-center text-white">
          <span className="block text-[1.05rem] font-semibold">{title}</span>
          <span className="mt-1 block text-[0.9rem] leading-6 text-white/72">
            {caption}
          </span>
        </figcaption>
      </figure>

      <div
        className="mt-4 flex items-center gap-4"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={prevRef}
          type="button"
          onClick={() => go(-1)}
          aria-label={t.newsStrip.previous}
          className="grid h-11 w-11 place-items-center rounded-full bg-white/90 text-[#2f2a72] transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <ArrowIcon direction="left" />
        </button>
        <span
          aria-live="polite"
          className="min-w-[4.5rem] text-center text-[0.8rem] font-semibold tabular-nums tracking-[0.14em] text-white/80"
        >
          {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
        </span>
        <button
          ref={nextRef}
          type="button"
          onClick={() => go(1)}
          aria-label={t.newsStrip.next}
          className="grid h-11 w-11 place-items-center rounded-full bg-white/90 text-[#2f2a72] transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <ArrowIcon direction="right" />
        </button>
      </div>
    </div>
  )
}

function NewsStripSection() {
  const { t, language } = useTranslation()
  const scrollerRef = useRef<HTMLUListElement>(null)
  const drag = useRef({ active: false, startX: 0, startLeft: 0, moved: false })
  const [isDragging, setIsDragging] = useState(false)
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  const closeLightbox = useCallback(() => {
    setOpenIndex(null)
    triggerRef.current?.focus()
  }, [])
  const [metrics, setMetrics] = useState({ start: 0, size: 1 })

  const updateMetrics = useCallback(() => {
    const el = scrollerRef.current
    if (!el || el.scrollWidth === 0) return

    const size = Math.min(1, el.clientWidth / el.scrollWidth)
    const max = el.scrollWidth - el.clientWidth
    const start = max > 0 ? (el.scrollLeft / max) * (1 - size) : 0
    setMetrics({ start, size })
  }, [])

  useEffect(() => {
    const el = scrollerRef.current
    if (!el) return

    const observer = new ResizeObserver(updateMetrics)
    observer.observe(el)
    return () => observer.disconnect()
  }, [updateMetrics])

  const atStart = metrics.start <= 0.002
  const atEnd = metrics.start + metrics.size >= 0.998

  const scrollByCard = (direction: 1 | -1) => {
    const el = scrollerRef.current
    if (!el) return

    const firstCard = el.querySelector('li')
    const step = firstCard ? firstCard.getBoundingClientRect().width + 20 : 280
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    el.scrollBy({
      left: direction * step,
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }

  // Mouse drag-to-scroll (touch and trackpads already scroll natively).
  const onPointerDown = (event: ReactPointerEvent<HTMLUListElement>) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return
    const el = scrollerRef.current
    if (!el) return

    drag.current = {
      active: true,
      startX: event.clientX,
      startLeft: el.scrollLeft,
      moved: false,
    }
  }

  const onPointerMove = (event: ReactPointerEvent<HTMLUListElement>) => {
    const el = scrollerRef.current
    const state = drag.current
    if (!el || !state.active) return

    const dx = event.clientX - state.startX
    if (!state.moved && Math.abs(dx) > 6) {
      state.moved = true
      // Disable snapping right away; the class change only lands after a re-render.
      el.style.scrollSnapType = 'none'
      setIsDragging(true)
      el.setPointerCapture(event.pointerId)
    }
    if (state.moved) el.scrollLeft = state.startLeft - dx
  }

  const endDrag = () => {
    if (!drag.current.active) return
    drag.current.active = false
    if (scrollerRef.current) scrollerRef.current.style.scrollSnapType = ''
    setIsDragging(false)
  }

  return (
    <section
      id="news"
      aria-labelledby="news-heading"
      className="overflow-hidden border-b border-black/5 bg-[#f3ede5] py-14 sm:py-16 md:py-20"
    >
      <Container>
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
      </Container>

      <div className="relative mt-8 sm:mt-10">
        <ul
          ref={scrollerRef}
          tabIndex={0}
          aria-label={t.newsStrip.regionLabel}
          onScroll={updateMetrics}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onDragStart={(event) => event.preventDefault()}
          onClickCapture={(event) => {
            if (drag.current.moved) {
              event.preventDefault()
              event.stopPropagation()
              drag.current.moved = false
            }
          }}
          className={`flex gap-5 overflow-x-auto pb-6 pt-1 [scrollbar-width:none] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2f2a72] [&::-webkit-scrollbar]:hidden ${edgePadding} ${
            isDragging
              ? 'cursor-grabbing select-none snap-none'
              : 'snap-x snap-mandatory md:cursor-grab'
          }`}
        >
          {newsItems.map((item, index) => {
            const title = item.title[language]
            const caption = item.caption[language]

            return (
              <li
                key={item.id}
                className="w-[68vw] max-w-[17.5rem] shrink-0 snap-start sm:w-[16.5rem] lg:w-[18.5rem]"
              >
                <a
                  href={item.image}
                  target="_blank"
                  rel="noreferrer"
                  draggable={false}
                  onClick={(event) => {
                    // Plain clicks open the in-page viewer; modified clicks
                    // (new tab etc.) still go to the image file.
                    if (
                      event.metaKey ||
                      event.ctrlKey ||
                      event.shiftKey ||
                      event.button !== 0
                    )
                      return
                    event.preventDefault()
                    triggerRef.current = event.currentTarget
                    setOpenIndex(index)
                  }}
                  aria-label={`${t.newsStrip.openPoster}: ${title}`}
                  className="group block rounded-[1.75rem] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2f2a72] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f3ede5]"
                >
                  <figure>
                    <div className="relative aspect-[2/3] overflow-hidden rounded-[1.75rem] bg-[#e7ddcf] shadow-[0_22px_40px_-22px_rgba(47,42,114,0.45)] ring-1 ring-black/5 transition duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_28px_48px_-22px_rgba(47,42,114,0.55)] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
                      <img
                        src={item.image}
                        width={item.width}
                        height={item.height}
                        alt={`${title}: ${caption}`}
                        loading={index < 2 ? 'eager' : 'lazy'}
                        decoding="async"
                        draggable={false}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />

                      <span
                        aria-hidden="true"
                        className="absolute left-3 top-3 rounded-full bg-black/45 px-2.5 py-1 text-[11px] font-semibold tabular-nums tracking-[0.14em] text-white backdrop-blur-sm"
                      >
                        {String(index + 1).padStart(2, '0')} / {String(newsItems.length).padStart(2, '0')}
                      </span>

                      <span
                        aria-hidden="true"
                        className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-[#2f2a72] shadow-sm backdrop-blur-sm transition duration-300 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />
                        </svg>
                      </span>
                    </div>

                    <figcaption className="px-1 pt-4">
                      <span className="block text-[1.08rem] font-semibold tracking-tight text-[#2f2a72]">
                        {title}
                      </span>
                      <span className="mt-1 block text-[0.92rem] leading-6 text-neutral-600">
                        {caption}
                      </span>
                    </figcaption>
                  </figure>
                </a>
              </li>
            )
          })}
        </ul>

        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#f3ede5] to-transparent transition-opacity duration-300 sm:w-14 ${
            atStart ? 'opacity-0' : 'opacity-100'
          }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#f3ede5] to-transparent transition-opacity duration-300 sm:w-14 ${
            atEnd ? 'opacity-0' : 'opacity-100'
          }`}
        />
      </div>

      <Container>
        <div className="mt-2 flex items-center gap-5">
          <div
            aria-hidden="true"
            className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-black/10"
          >
            <span
              className="absolute inset-y-0 rounded-full bg-[#2f2a72] transition-[left,width] duration-150 motion-reduce:transition-none"
              style={{
                left: `${metrics.start * 100}%`,
                width: `${metrics.size * 100}%`,
              }}
            />
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={atStart}
              aria-label={t.newsStrip.previous}
              className={arrowClass}
            >
              <ArrowIcon direction="left" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={atEnd}
              aria-label={t.newsStrip.next}
              className={arrowClass}
            >
              <ArrowIcon direction="right" />
            </button>
          </div>
        </div>
      </Container>

      {openIndex !== null &&
        createPortal(
          <Lightbox
            index={openIndex}
            onClose={closeLightbox}
            onChange={setOpenIndex}
          />,
          document.body,
        )}
    </section>
  )
}

export default NewsStripSection
