import type {HomeArticleCard} from '@/sanity/lib/homeArticleCards'

function normalize(text: string) {
  return text
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
}

export function searchArticles(cards: HomeArticleCard[], query: string) {
  const words = normalize(query).split(/\s+/).filter(Boolean)
  return cards.filter((card) => {
    const text = normalize(
      [card.title, card.category, card.description, card.searchText].filter(Boolean).join(' '),
    )
    return words.every((word) => text.includes(word))
  })
}
