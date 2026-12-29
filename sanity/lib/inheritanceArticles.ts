import documents from '@/sanity/content/inheritanceArticles.json'

// Sanity insight documents also provide the site's fallback until imported into the CMS.
export const inheritanceArticles = documents.map((document) => ({
  ...document,
  slug: document.slug.current,
}))

export const inheritanceArticleCards = inheritanceArticles.map((article) => ({
  title: article.title,
  description: article.excerpt,
  href: `/insights/${article.slug}`,
  category: article.category,
  image: '/images/estate-planning/will-document.png',
  alt: 'Estate-planning documents and a pen',
}))
