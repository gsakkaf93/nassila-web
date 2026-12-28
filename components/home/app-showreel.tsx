'use client'

import { useLocale } from 'next-intl'
import { useRef, useState } from 'react'

const SHOWREEL_VIDEO = '/media/showreel.mp4'
const SHOWREEL_POSTER = '/media/showreel-poster.jpg'

export function AppShowreel() {
  const locale = useLocale()
  const isArabic = locale === 'ar'
  const videoRef = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)

  function handlePlay() {
    setStarted(true)
    const el = videoRef.current
    if (el) {
      el.play().catch(() => {})
    }
  }

  return (
    <section
      id="showcase"
      className="border-b border-border bg-background py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              {isArabic ? 'عرض مرئي · 60 ثانية' : '60-SECOND SHOWCASE · NASSILA 3.1'}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {isArabic
                ? 'شاهد ناسيلا في العمل'
                : 'See Nassila in sixty seconds'}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            {isArabic
              ? 'تدقيق الادعاءات محليًا عبر سند 7B، دعم أصيل للعربية RTL، وتنظيف قائمة المراجع بنقرة واحدة — دون رفع حرف واحد إلى السحابة.'
              : 'Local Sanad 7B claim grounding, native Arabic RTL + Waraqa OCR, and one-click Bibliography Studio — with zero cloud uploads.'}
          </p>
        </div>

        <div className="relative overflow-hidden rounded-xl border border-border/80 bg-[#0a0b0f] shadow-2xl">
          <div className="relative aspect-video w-full">
            <video
              ref={videoRef}
              className="h-full w-full object-cover"
              controls={started}
              playsInline
              preload="metadata"
              poster={SHOWREEL_POSTER}
              onPlay={() => setStarted(true)}
            >
              <source src={SHOWREEL_VIDEO} type="video/mp4" />
            </video>

            {!started && (
              <button
                type="button"
                onClick={handlePlay}
                aria-label={isArabic ? 'تشغيل العرض المرئي لناسيلا' : 'Play Nassila showcase video'}
                className="group absolute inset-0 flex items-center justify-center bg-black/25 transition-colors hover:bg-black/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="flex h-20 w-20 items-center justify-center rounded-full border border-primary/60 bg-[#101216]/90 text-primary shadow-xl backdrop-blur-sm transition-transform duration-200 group-hover:scale-105 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="ms-1 h-8 w-8"
                  >
                    <path d="M8 5.14v14l11-7-11-7z" />
                  </svg>
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
