import {CustomPortableText} from '@/components/CustomPortableText'
import {AdvertisingChoices} from '@/components/site/AdvertisingChoices'
import {PageHero} from '@/components/site/PageHero'
import {advertisingPrivacy} from '@/sanity/lib/advertisingPrivacy'
import {getDynamicFetchOptions, sanityFetch, sanityFetchMetadata} from '@/sanity/lib/live'
import {fallbackPrivacyPage} from '@/sanity/lib/siteFallbacks'
import {privacyPageQuery} from '@/sanity/lib/siteQueries'
import type {Metadata} from 'next'

export async function generateMetadata(): Promise<Metadata> {
  const {data} = await sanityFetchMetadata({query: privacyPageQuery, perspective: 'published'})
  const seo = (data as any)?.seo || fallbackPrivacyPage.seo
  return {
    title: seo.title || fallbackPrivacyPage.seo.title,
    description: seo.description || fallbackPrivacyPage.seo.description,
  }
}

function privacyContact(body: any[]) {
  return body.map((block) => {
    if (block._type !== 'block' || !Array.isArray(block.children)) return block

    const markDefs = [...(block.markDefs || [])]
    const children = block.children.flatMap((child: any) => {
      const oldAddress = 'gbruck@bruckcpa.com'
      if (child._type !== 'span' || !child.text?.includes(oldAddress)) return [child]

      const [before, ...after] = child.text.split(oldAddress)
      const linkKey = `${child._key}-privacy-contact`
      markDefs.push({_key: linkKey, _type: 'link', href: 'mailto:partnerships@wills.com'})
      return [
        {...child, text: before},
        {
          ...child,
          _key: `${child._key}-email`,
          text: 'partnerships@wills.com',
          marks: [...(child.marks || []), linkKey],
        },
        {...child, _key: `${child._key}-after`, text: after.join(oldAddress)},
      ]
    })
    return {...block, children, markDefs}
  })
}

export default async function PrivacyPage() {
  const fetchOptions = await getDynamicFetchOptions()
  const {data} = await sanityFetch({query: privacyPageQuery, ...fetchOptions})
  const page = {...fallbackPrivacyPage, ...(data as any)}
  const advertising = {...advertisingPrivacy, ...page.advertising}

  return (
    <div className="space-y-12">
      <PageHero eyebrow={page.eyebrow} title={page.title} description={page.overview} />
      <section className="max-w-4xl rounded-2xl border border-[color:var(--border-strong)] bg-white p-6 text-base leading-8 text-[color:var(--muted)] md:p-8 [&_a[href^='mailto:']]:font-bold [&_a[href^='mailto:']]:text-[#08765c]">
        <CustomPortableText id={null} type={null} path={[]} value={privacyContact(page.body)} />
      </section>
      <section className="max-w-4xl space-y-5 rounded-2xl border border-[color:var(--border-strong)] bg-white p-6 text-base leading-8 text-[color:var(--muted)] md:p-8">
        <h2 className="font-serif text-3xl text-[color:var(--fg)]">{advertising.title}</h2>
        <p className="text-sm">
          {advertising.updatedLabel}{' '}
          <time dateTime={advertising.updatedAt}>{advertising.updatedAt}</time>
        </p>
        {advertising.paragraphs.map((paragraph: string) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <ul className="list-disc space-y-2 pl-6">
          {advertising.links.map(({label, href}: {label: string; href: string}) => (
            <li key={href}>
              <a className="text-[#08765c] underline underline-offset-4" href={href}>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <AdvertisingChoices label={advertising.choicesLabel} />
      </section>
    </div>
  )
}
