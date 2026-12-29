'use client'

import type {ArticleDirectoryContent} from '@/sanity/lib/articleDirectoryContent'
import type {HomeArticleCard} from '@/sanity/lib/homeArticleCards'
import {stegaClean} from 'next-sanity'
import Link from 'next/link'
import {useEffect, useRef, useState} from 'react'
import {searchArticles} from './searchArticleLibrary'

const dismissedKey = 'wills-article-search-dismissed'

export function ArticleSearch({
  cards,
  content,
}: {
  cards: HomeArticleCard[]
  content: ArticleDirectoryContent
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const results = searchArticles(stegaClean(cards), query)
  const hasQuery = Boolean(query.trim())
  const visible = hasQuery ? results : results.slice(0, 6)

  useEffect(() => {
    // Offer search once per tab session; visitors can reopen it at any time.
    try {
      if (sessionStorage.getItem(dismissedKey)) return
    } catch {
      // Search remains usable when browser storage is unavailable.
    }
    if (!dialog.current?.open) {
      dialog.current?.showModal()
      input.current?.focus()
    }
  }, [])

  function close() {
    rememberDismissal()
    dialog.current?.close()
  }

  function rememberDismissal() {
    try {
      sessionStorage.setItem(dismissedKey, '1')
    } catch {
      // Storage is optional, including in private browsing modes.
    }
  }

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-controls="article-search-dialog"
        onClick={() => {
          dialog.current?.showModal()
          input.current?.focus()
        }}
        className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#082d4c] px-5 text-sm font-bold text-white transition hover:bg-[#164765] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#007668]"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="h-5 w-5"
        >
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m16 16 4.5 4.5" />
        </svg>
        {content.searchLabel}
      </button>
      <dialog
        ref={dialog}
        id="article-search-dialog"
        aria-labelledby="article-search-title"
        aria-describedby="article-search-description"
        onClose={rememberDismissal}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault()
            close()
          }
        }}
        className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-2xl overscroll-contain rounded-2xl border border-[#cbdad4] bg-white p-5 text-[#082d4c] shadow-2xl backdrop:bg-[#071f33]/70 sm:p-8"
      >
        <div className="flex items-start justify-between gap-3">
          <h2 id="article-search-title" className="text-2xl font-bold tracking-tight sm:text-3xl">
            {content.searchTitle}
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label={content.searchCloseLabel}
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
            autoFocus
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
              onClick={() => setQuery('')}
              className="min-h-11 text-sm font-semibold text-[#007668] underline underline-offset-4"
            >
              {content.searchClearLabel}
            </button>
          )}
        </div>
        <ul
          id="article-search-results"
          className="mt-2 max-h-[min(45dvh,24rem)] overflow-y-auto overscroll-contain divide-y divide-[#d8e3df]"
        >
          {visible.map((article) => (
            <li key={article.href}>
              <Link
                href={article.href}
                onClick={close}
                className="block rounded-lg px-2 py-4 transition hover:bg-[#edf7f2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#007668]"
              >
                <span className="block text-[11px] font-bold uppercase tracking-wider text-[#007668]">
                  {article.category}
                </span>
                <span className="mt-1 block text-base font-semibold leading-6">
                  {article.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {!results.length && (
          <p className="py-7 text-sm leading-6 text-[#547080]">{content.searchEmptyText}</p>
        )}
        <a
          href="#articles"
          onClick={close}
          className="mt-5 inline-flex min-h-11 items-center text-sm font-bold text-[#007668] underline underline-offset-4"
        >
          {content.searchBrowseLabel}{' '}
          <span aria-hidden="true" className="ml-2">
            →
          </span>
        </a>
      </dialog>
    </>
  )
}
