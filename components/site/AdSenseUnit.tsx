'use client'

import {useEffect, useRef} from 'react'

export function AdSenseUnit({slot, label}: {slot: string; label: string}) {
  const unit = useRef<HTMLModElement>(null)
  const requested = useRef(false)

  useEffect(() => {
    const element = unit.current
    if (!element) return

    function requestAd() {
      if (!element || requested.current || element.dataset.adsbygoogleStatus) return
      const width = element.getBoundingClientRect().width
      if (width <= 0) return
      // Google's supported variable-width, fixed-height responsive banner pattern.
      element.style.height = width >= 728 ? '90px' : '100px'
      requested.current = true
      try {
        const adWindow = window as typeof window & {adsbygoogle?: object[]}
        ;(adWindow.adsbygoogle ||= []).push({})
      } catch (error) {
        console.warn('AdSense could not initialize this ad unit.', error)
      }
    }

    // Responsive units need a measurable width before Google can size them.
    const observer = new ResizeObserver(requestAd)
    observer.observe(element)
    requestAd()
    return () => observer.disconnect()
  }, [])

  return (
    <aside
      aria-label={label}
      className="w-full rounded-xl border border-[#d8e3df] bg-[#f8fbfa] px-3 py-4 sm:px-5"
    >
      <p className="mb-3 text-center text-[10px] font-medium uppercase tracking-[0.14em] text-[#547080]">
        {label}
      </p>
      <div className="min-h-[100px] w-full md:min-h-[90px]">
        <ins
          ref={unit}
          className="adsbygoogle"
          style={{
            display: 'block',
            width: '100%',
            maxWidth: '970px',
            height: '100px',
            margin: '0 auto',
          }}
          data-ad-client="ca-pub-1487868556821029"
          data-ad-slot={slot}
        />
      </div>
    </aside>
  )
}
