const sections = [
  {
    title: 'Retirement brings the pieces of an estate plan together',
    paragraphs: [
      'Retirement planning usually starts with a question about income. Estate planning adds two more. Who could manage that income if you became unable to do so, and what should happen to the remaining assets after your death? These questions belong in the same conversation because the money supporting your retirement may also be the money you hope to leave to others.',
      'Leaving a job can mean changing insurance, consolidating accounts, choosing pension benefits, moving, or selling a business. A document signed years earlier may still name people or describe circumstances that have changed. Retirement is a useful checkpoint for comparing your current finances with your will, trust, beneficiary forms, and decision-making documents.',
      'Start with the plan you have today. List what you own, how each account is titled, the beneficiaries currently recorded by each institution, and the people named to act for you. This gives your advisers a shared starting point before they recommend changes.',
    ],
  },
  {
    title: 'Withdrawals affect both your spending plan and your legacy',
    paragraphs: [
      'A withdrawal can pay living expenses, create a tax bill, and reduce the balance that may eventually pass to beneficiaries. Looking only at this year’s tax return can miss that longer connection. Your CPA can compare withdrawal choices across traditional retirement accounts, Roth accounts, and other savings while accounting for your actual spending needs.',
      'Required minimum distributions, or RMDs, impose annual withdrawals on many retirement accounts. The applicable starting age and available exceptions depend on your birth year, account type, and circumstances. Roth IRAs do not require lifetime RMDs for the original owner. Traditional retirement-account withdrawals are generally taxable except for amounts that qualify for different treatment, such as previously taxed basis.',
      'The first RMD can have a later deadline than subsequent annual withdrawals. Using that delay can put two required withdrawals into one tax year. Ask your CPA to compare the timing rather than assuming that a later payment always means a better tax result. RMD calculations and account-aggregation rules also differ, so a withdrawal from one account may not satisfy another account’s requirement.',
    ],
    source: {
      label: 'IRS guidance on required minimum distributions',
      href: 'https://www.irs.gov/retirement-plans/retirement-plan-and-ira-required-minimum-distributions-faqs',
    },
  },
  {
    title: 'Beneficiary decisions belong in the withdrawal discussion',
    paragraphs: [
      'A retirement account’s beneficiary form deserves its own review. Do not assume that changing a will also changes the institution’s designation. Confirm the primary and contingent beneficiaries, and ask about any spousal rights or plan-specific requirements before requesting a change.',
      'Inherited retirement accounts can have distribution requirements that differ from the owner’s lifetime rules. Many beneficiaries must empty an inherited account within ten years, while certain eligible beneficiaries have different options. Depending on the facts, annual distributions may also be required during that period. The account type, beneficiary’s relationship to the owner, and timing of the owner’s death matter.',
      'Discuss the recipient’s circumstances as well as the balance. A CPA can model the tax implications of withdrawals, while the attorney considers family protections and the legal effect of beneficiary choices. If naming a trust is under consideration, have both advisers examine the specific trust language and retirement-account rules before submitting the form.',
    ],
    source: {
      label: 'IRS guidance for retirement-account beneficiaries',
      href: 'https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-beneficiary',
    },
  },
  {
    title: 'Prepare for someone to help during illness or incapacity',
    paragraphs: [
      'A retirement plan needs a way to keep working if you cannot manage it. A financial power of attorney can authorize an agent to handle specified financial matters. Whether it remains effective during incapacity, when it takes effect, and which actions it permits depend on the document and applicable state law. Ask your attorney about appropriate authority for retirement-account administration and beneficiary changes.',
      'Health-care decisions require separate attention. An advance directive can record treatment preferences, and a durable power of attorney for health care can name a proxy to decide when you cannot communicate your wishes. Discuss your values with that person and give relevant documents and contact information to your health-care team.',
      'Choose backups and confirm that the people you name are willing to serve. Ask financial institutions how they review powers of attorney, and arrange secure access to essential records. Preparing the paperwork is most useful when the people who may need it also know where to find it.',
    ],
    source: {
      label: 'National Institute on Aging guidance on choosing a health-care proxy',
      href: 'https://www.nia.nih.gov/health/advance-care-planning/choosing-health-care-proxy?form=MG0AV3',
    },
  },
  {
    title: 'Use a trust as part of an asset-management plan',
    paragraphs: [
      'A revocable living trust can provide continuity for assets held in the trust. A person may serve as their own trustee while able, with a successor taking over under the document’s terms. The trust can also set out how property is managed or distributed for beneficiaries after death.',
      'The practical question is which property the trust actually holds or will receive. A successor trustee’s authority over trust property does not automatically extend to every asset you own. Your attorney can explain funding, titles, successor appointments, and distribution provisions. Your CPA can help assess the tax consequences of proposed transfers and administration.',
      'A revocable trust does not automatically eliminate taxes, provide creditor protection, or replace every other planning document. Retirement accounts need particular care. Moving an IRA’s ownership into a living trust and naming a trust as beneficiary are different actions with potentially significant consequences. Obtain account-specific advice before retitling or changing a beneficiary.',
    ],
    source: {
      label: 'CFPB explanation of revocable living trusts',
      href: 'https://www.consumerfinance.gov/ask-cfpb/what-is-a-revocable-living-trust-en-1775/',
    },
  },
  {
    title: 'Build a shared review checklist for your CPA and attorney',
    paragraphs: [
      'First, assemble current account statements, beneficiary confirmations, tax returns, insurance information, and existing estate documents. Include an estimate of annual spending and any planned large expenses or gifts.',
      'Second, ask your CPA for a withdrawal calendar covering required distributions, withholding or estimated taxes, and the tax effects of any proposed Roth conversion or charitable distribution. Ask which assumptions would change if one spouse died or needed substantial care.',
      'Third, ask your attorney to compare that calendar and account inventory with your legal documents. Review your agents, successor trustees, distribution terms, ownership records, and beneficiary designations together. Give permission for your advisers to coordinate through a secure channel.',
      'Fourth, record the follow-up work. Assign responsibility for each form, account-title question, document update, and institution confirmation. A recommendation discussed in a meeting still needs someone to implement and verify it.',
      'Finally, set a recurring review date and revisit the plan after a move, marriage, divorce, death, major account change, or change in health. Alignment is an ongoing process. This article provides general education. A qualified CPA and an attorney licensed in your state can advise on your circumstances and current rules.',
    ],
    source: {
      label: 'CFPB guide to choosing a financial caregiver',
      href: 'https://files.consumerfinance.gov/f/documents/cfpb_considering-a-financial-caregiver-know-your-options_guide_2021-05.pdf',
    },
  },
]

export const retirementEstatePlanningCard = {
  title: 'Why Estate Planning Is Becoming a Retirement Issue',
  description:
    'Connect retirement withdrawals, beneficiary choices, incapacity documents, and trusts with a practical review plan for your CPA and attorney.',
  href: '/insights/estate-planning-retirement',
  category: 'Retirement planning',
  image: '/images/estate-planning/family-legacy.png',
  alt: 'A multigenerational family spending time together outdoors',
}

export const retirementEstatePlanningArticle = {
  slug: 'estate-planning-retirement',
  title: retirementEstatePlanningCard.title,
  excerpt: retirementEstatePlanningCard.description,
  authorName: 'Wills.com',
  publishedAt: '2026-12-27T12:00:00Z',
  articleType: 'Article',
  estimatedReadTime: '7 min read',
  coverImage: {
    asset: {url: retirementEstatePlanningCard.image},
    alt: retirementEstatePlanningCard.alt,
  },
  body: sections.flatMap(({title, paragraphs, source}, index) => [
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
    ...(source
      ? [
          {
            _type: 'block',
            _key: `source-${index}`,
            style: 'normal',
            markDefs: [{_type: 'link', _key: 'source', href: source.href}],
            children: [{_type: 'span', _key: 'text', marks: ['source'], text: source.label}],
          },
        ]
      : []),
  ]),
  display: {
    closingTitle: 'Bring your retirement and estate plans together',
    closingText:
      'Prepare your questions and discuss your documents with a qualified estate-planning attorney and your CPA.',
    closingCta: {href: '/find-an-attorney', label: 'Find an attorney', style: 'primary'},
  },
}
