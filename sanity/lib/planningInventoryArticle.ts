const sections = [
  [
    'Start with a record of what exists',
    'An estate-planning conversation is easier when you can describe the accounts, people, and documents involved. You can begin with an inventory even before you know which legal documents you need. The goal of this worksheet is to make missing information visible so you can ask focused questions.',
    'Use a private document with a separate row for each account or asset. Include the institution, account type, owner shown on the statement, approximate value, statement location, and a contact number. Use only the last four digits of account numbers in a working copy. Keep full credentials and sensitive identifiers in a separate, secure system.',
  ],
  [
    'Work through one category at a time',
    'Begin with everyday bank and brokerage accounts, then look for retirement plans, insurance, real estate, business interests, loans, and employer benefits. Old employers and closed email accounts can be useful reminders of benefits you may have forgotten. Mark uncertain entries as questions rather than guessing.',
    'For example, a couple might know about their joint checking account but be unsure whether an older workplace retirement account has a current beneficiary. Record the plan administrator and the date you requested confirmation. That creates a concrete follow-up task for the next conversation.',
  ],
  [
    'Record ownership and beneficiary questions',
    'Keep ownership and beneficiary information in separate columns. Copy what the institution currently shows, then note what you would like to discuss. A label such as “joint” is a prompt to obtain the actual account registration, not a complete explanation of what will happen.',
    'Avoid changing titles or beneficiary forms solely to make your worksheet look consistent. Ask your attorney and the relevant institution how an account fits with your proposed plan, especially when a trust, minor child, blended family, or beneficiary with support needs is involved.',
  ],
  [
    'Create a document-location sheet',
    'List the location of existing wills, trust documents, powers of attorney, health-care directives, property agreements, insurance policies, and business records. Note the date shown on each document and the professional who helped prepare it. Keep signed originals distinguishable from drafts and discussion notes.',
    'The National Institute on Aging recommends organizing important records and ensuring that a trusted person knows where to find them. Decide who should know the location of your records and how they would obtain access in an emergency. Knowing a password and having legal authority to act are separate questions.',
  ],
  [
    'Turn the inventory into a meeting agenda',
    'Choose three questions that would most reduce uncertainty. You might ask which assets need additional records, who could act if you became unable to manage your affairs, or what follow-up work would be required after signing documents. Bring current statements and your question list using the professional’s secure delivery process.',
    'After the meeting, assign an owner and target date to each follow-up task. Review the inventory after major life changes and whenever an institution, account, or key contact changes. This article provides an organizing method. A qualified local professional can advise on the legal and tax consequences of your decisions.',
  ],
]

export const planningInventoryCard = {
  title: 'How to organize an estate-planning inventory before meeting an attorney',
  description:
    'A practical workflow for gathering account records, locating documents, and turning unknowns into questions for your attorney.',
  href: '/insights/estate-planning-inventory',
  category: 'Family planning',
  image: '/images/estate-planning/family-estate-checklist.png',
  alt: 'A family estate-planning checklist with a will and trust',
}

export const planningInventoryArticle = {
  slug: 'estate-planning-inventory',
  title: planningInventoryCard.title,
  excerpt: planningInventoryCard.description,
  authorName: 'Wills.com',
  publishedAt: '2026-12-27T18:00:00Z',
  estimatedReadTime: '4 min read',
  articleType: 'Article',
  coverImage: {asset: {url: planningInventoryCard.image}, alt: planningInventoryCard.alt},
  body: [
    ...sections.flatMap(([title, ...paragraphs], index) => [
      {
        _type: 'block',
        _key: `heading-${index}`,
        style: 'h2',
        markDefs: [],
        children: [{_type: 'span', _key: 'text', marks: [], text: title}],
      },
      ...paragraphs.map((text, paragraph) => ({
        _type: 'block',
        _key: `paragraph-${index}-${paragraph}`,
        style: 'normal',
        markDefs: [],
        children: [{_type: 'span', _key: 'text', marks: [], text}],
      })),
    ]),
    {
      _type: 'block',
      _key: 'source',
      style: 'normal',
      markDefs: [
        {
          _type: 'link',
          _key: 'nia',
          href: 'https://www.nia.nih.gov/health/advance-care-planning/getting-your-affairs-order-checklist-documents-prepare-future?page=1',
        },
      ],
      children: [
        {
          _type: 'span',
          _key: 'source-label',
          marks: [],
          text: 'Further reading from the National Institute on Aging. ',
        },
        {_type: 'span', _key: 'source-link', marks: ['nia'], text: 'Getting your affairs in order'},
      ],
    },
  ],
  display: {
    closingTitle: 'Prepare for a local conversation',
    closingText:
      'Use your inventory to identify the questions you want to discuss with a qualified estate-planning attorney.',
    closingCta: {href: '/find-an-attorney', label: 'Find an attorney', style: 'primary'},
  },
}
