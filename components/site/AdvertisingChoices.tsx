'use client'

export function AdvertisingChoices({label}: {label: string}) {
  return (
    <a
      href="https://myadcenter.google.com/"
      onClick={(event) => {
        const consent = (
          window as Window & {
            googlefc?: {callbackQueue: (() => void)[]; showRevocationMessage?: () => void}
          }
        ).googlefc
        if (consent?.showRevocationMessage) {
          event.preventDefault()
          consent.showRevocationMessage()
        }
      }}
      className="font-semibold text-[#08765c] underline underline-offset-4"
    >
      {label}
    </a>
  )
}
