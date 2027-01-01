'use client'

import {useEffect, useRef} from 'react'

type AdSenseUnitProps = {slot: string; label: string} & (
  | {format?: 'banner' | 'rectangle' | 'square'; layoutKey?: never; presentation?: 'tool-card'}
  | {format: 'in-feed'; layoutKey: string; presentation?: 'card' | 'text-row'}
)

export function AdSenseUnit({
  slot,
  label,
  format = 'banner',
  layoutKey,
  presentation = 'card',
}: AdSenseUnitProps) {
  const unit = useRef<HTMLModElement>(null)
  const requested = useRef(false)

  useEffect(() => {
    const element = unit.current
    if (!element) return

    function requestAd() {
      if (!element || requested.current || element.dataset.adsbygoogleStatus) return
      const width = element.getBoundingClientRect().width
      if (width <= 0) return
      if (format !== 'in-feed') {
        // Fluid In-feed units manage their own height; banners use Google's fixed-height pattern.
        element.style.height =
          format === 'square'
            ? `${Math.min(width, 250)}px`
            : format === 'rectangle'
              ? '280px'
              : width >= 728
                ? '90px'
                : '100px'
      }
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
  }, [format])

  return (
    <aside
      aria-label={label}
      className={
        format === 'in-feed'
          ? presentation === 'text-row'
            ? 'min-w-0 bg-white pt-4'
            : 'min-w-0 rounded-xl border border-[#e0e9ed] bg-white shadow-[0_6px_18px_rgba(8,35,58,0.04)]'
          : presentation === 'tool-card'
            ? 'min-w-0 rounded-2xl border border-[color:var(--border)] bg-white px-7 py-4 shadow-[0_14px_35px_rgba(8,35,58,0.05)]'
            : 'w-full rounded-xl border border-[#d8e3df] bg-[#f8fbfa] px-3 py-4 sm:px-5'
      }
    >
      <p
        className={
          presentation === 'text-row'
            ? 'mb-2 px-2 text-[11px] font-bold uppercase tracking-wider text-[#547080]'
            : `${format === 'in-feed' ? 'px-6 pt-4' : ''} mb-3 text-center text-[10px] font-medium uppercase tracking-[0.14em] text-[#547080]`
        }
      >
        {label}
      </p>
      <div
        className={
          format === 'in-feed'
            ? 'min-h-24 w-full'
            : format === 'square'
              ? 'min-h-[250px] w-full'
              : format === 'rectangle'
                ? 'min-h-[280px] w-full'
                : 'min-h-[100px] w-full md:min-h-[90px]'
        }
      >
        <ins
          ref={unit}
          className="adsbygoogle"
          style={
            format === 'in-feed'
              ? {display: 'block', width: '100%'}
              : {
                  display: 'block',
                  width: '100%',
                  maxWidth:
                    format === 'square' ? '250px' : format === 'rectangle' ? '336px' : '970px',
                  height:
                    format === 'square' ? '250px' : format === 'rectangle' ? '280px' : '100px',
                  margin: '0 auto',
                }
          }
          data-ad-client="ca-pub-1487868556821029"
          data-ad-slot={slot}
          data-ad-format={format === 'in-feed' ? 'fluid' : undefined}
          data-ad-layout-key={format === 'in-feed' ? layoutKey : undefined}
        />
      </div>
    </aside>
  )
}
