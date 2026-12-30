'use client'

import type {ArticleDirectoryContent} from '@/sanity/lib/articleDirectoryContent'
import type {HomeArticleCard} from '@/sanity/lib/homeArticleCards'
import {stegaClean} from 'next-sanity'
import Link from 'next/link'
import {useEffect, useRef, useState} from 'react'
import {AdSenseUnit} from './AdSenseUnit'
import {searchArticles} from './searchArticleLibrary'

function browseArticles() {
  const target = document.getElementById('all-articles-title')
  if (!target) return
  target.focus({preventScroll: true})
  target.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    block: 'start',
  })
}

export function ArticleSearch({
  cards,
  content,
}: {
  cards: HomeArticleCard[]
  content: ArticleDirectoryContent
}) {
  const input = useRef<HTMLInputElement>(null)
  const panel = useRef<HTMLElement>(null)
  const [query, setQuery] = useState('')
  const results = searchArticles(stegaClean(cards), query)
  const hasQuery = Boolean(query.trim())
  const visible = hasQuery ? results : results.slice(0, 6)

  useEffect(() => {
    function skipOnEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape' || event.defaultPrevented || !panel.current) return
      // Leave Escape to another active control, menu, or dialog elsewhere on the page.
      const focused = document.activeElement
      if (focused && focused !== document.body && !panel.current.contains(focused)) return
      if (document.querySelector('dialog[open]')) return
      const bounds = panel.current.getBoundingClientRect()
      if (bounds.top >= window.innerHeight || bounds.bottom <= 0) return
      event.preventDefault()
      browseArticles()
    }
    document.addEventListener('keydown', skipOnEscape)
    return () => document.removeEventListener('keydown', skipOnEscape)
  }, [])

  return (
    <section
      ref={panel}
      id="article-search"
      tabIndex={-1}
      aria-labelledby="article-search-title"
      aria-describedby="article-search-description"
      className="mx-auto mb-10 w-full max-w-2xl scroll-mt-28 rounded-2xl border border-[#cbdad4] bg-white p-5 text-left text-[#082d4c] shadow-[0_12px_36px_rgba(7,31,51,0.12)] focus:outline-none sm:p-8 md:mb-14"
    >
      <div className="flex items-start justify-between gap-3">
        <h2 id="article-search-title" className="text-2xl font-bold tracking-tight sm:text-3xl">
          {content.searchTitle}
        </h2>
        <button
          type="button"
          onClick={browseArticles}
          aria-label={content.searchSkipLabel}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-2xl hover:bg-[#edf7f2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#007668]"
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>
      <p id="article-search-description" className="mt-2 text-sm leading-6 text-[#547080]">
        {content.searchDescription}
      </p>
      <form role="search" onSubmit={(event) => event.preventDefault()} className="mt-5">
        <label htmlFor="article-search-input" className="text-sm font-semibold">
          {content.searchLabel}
        </label>
        <input
          id="article-search-input"
          ref={input}
          type="search"
          autoComplete="off"
          placeholder={content.searchPlaceholder}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-controls="article-search-results"
          className="mt-2 min-h-12 w-full rounded-xl border border-[#718292] bg-[#f4faf7] px-4 py-3 text-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#007668]"
        />
      </form>
      <div className="mt-5 flex items-center justify-between gap-3">
        <p role="status" className="text-sm font-semibold text-[#547080]">
          {hasQuery
            ? `${results.length} ${results.length === 1 ? content.searchResultLabel : content.searchResultsLabel}`
            : content.searchSuggestionsLabel}
        </p>
        {hasQuery && (
          <button
            type="button"
            onClick={() => {
              setQuery('')
              input.current?.focus()
            }}
            className="min-h-11 text-sm font-semibold text-[#007668] underline underline-offset-4"
          >
            {content.searchClearLabel}
          </button>
        )}
      </div>
      <ul id="article-search-results" className="mt-2 divide-y divide-[#d8e3df]">
        {!hasQuery && (
          <li>
            <AdSenseUnit
              slot="4854240264"
              format="in-feed"
              layoutKey="-hy-1e+w+z+4w"
              presentation="text-row"
              label={content.advertisementLabel}
            />
          </li>
        )}
        {visible.map((article) => (
          <li key={article.href}>
            <Link
              href={article.href}
              className="block rounded-lg px-2 py-4 transition hover:bg-[#edf7f2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#007668]"
            >
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#007668]">
                {article.category}
              </span>
              <span className="mt-1 block text-base font-semibold leading-6">{article.title}</span>
            </Link>
          </li>
        ))}
      </ul>
      {!results.length && (
        <p className="py-7 text-sm leading-6 text-[#547080]">{content.searchEmptyText}</p>
      )}
      <a
        href="#all-articles-title"
        onClick={(event) => {
          event.preventDefault()
          browseArticles()
        }}
        className="mt-5 inline-flex min-h-11 items-center text-sm font-bold text-[#007668] underline underline-offset-4"
      >
        {content.searchBrowseLabel}{' '}
        <span aria-hidden="true" className="ml-2">
          →
        </span>
      </a>
    </section>
  )
}
