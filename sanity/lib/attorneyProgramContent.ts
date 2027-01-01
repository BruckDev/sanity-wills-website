import {sampleAdditionalArticles} from './sampleAdditionalArticles'

export const attorneyProgramContent = {
  contactHeroIntroduction:
    'Wills.com is building a trusted resource for consumers seeking clear estate-planning information and local legal guidance.',
  sampleAdditionalArticles,
  headerLabel: 'For Attorneys',
  eyebrow: 'For attorneys / Advertise',
  contactPromoTitle: 'Founding Attorney Program',
  contactPromoCopy:
    'Join our founding program from $29.99/month for clearly labeled profiles and local placement. Fixed monthly fees, with no promised number of leads.',
  contactPromoLabel: 'View founding plans →',
  title: 'Build your local presence. Be here from the beginning.',
  intro:
    'Introduce your estate-planning firm to people exploring wills, trusts, and their next steps. Join the Wills.com Founding Attorney Program with a clearly labeled paid profile and a fixed monthly fee.',
  badge: 'Founding Attorney Program · First 100 firms',
  applyLabel: 'Apply for a founding profile',
  sampleProfileLabel: 'View sample attorney profile',
  sampleArticles: {
    sourcesLabel: 'Further reading',
    eyebrow: 'Illustrative attorney articles',
    heading: 'Articles by Christopher Freidman',
    allArticlesLabel: 'View all articles',
    authorName: 'Christopher Freidman',
    previousLabel: 'Previous article',
    nextLabel: 'Next article',
    selectLabel: 'Show article',
    disclaimer:
      'Article titles and copy are illustrative marketing content for this fictional sample profile.',
  },
  sampleSocials: {
    unavailableLabel: 'Link not added yet',
    links: [
      {platform: 'linkedin', label: 'LinkedIn', profileUrl: ''},
      {platform: 'facebook', label: 'Facebook', profileUrl: ''},
      {platform: 'x', label: 'X', profileUrl: ''},
      {platform: 'instagram', label: 'Instagram', profileUrl: ''},
      {platform: 'website', label: 'Website', profileUrl: ''},
    ],
  },
  sampleExpertise: {
    heading: 'Areas of expertise',
    phrases: [
      'Wills',
      'Trusts',
      'Probate',
      'High Net Worth Families',
      'Guardianship',
      'Special Needs Planning',
      'Elder law',
      "Alzheimer's Disease Planning",
      'Planning with Confidence.',
    ],
  },
  stripePayLabel: 'Pay $29.99/month with Stripe',
  callLabel: 'Schedule a call',
  callFallbackLabel: 'Request a call by email',
  callUrl: '',
  callEmail: 'mailto:partnerships@wills.com?subject=Founding%20Attorney%20Program%20call',
  termsLine: 'Month-to-month. No promised number of leads. No percentage of legal fees.',
  plansTitle: 'A clear offer. A predictable monthly cost.',
  profileOverview: {
    title: 'A founding profile for your firm.',
    intro:
      'Introduce your firm through a clearly labeled profile, local visibility, and helpful educational content. Apply so we can confirm your credentials, coverage, and deliverables.',
    subscriptionTerms:
      'Subscriptions are month-to-month. Coverage, deliverables, subscription terms, and publication timing are confirmed before billing. Cancel through the billing provider or contact us before the next renewal to stop future charges; placement ends at the end of the paid period. No lead volume, clients, outcomes, or exclusive territory are guaranteed.',
  },
  plansIntro:
    'The $29.99 founding profile rate is reserved for the first 100 accepted firms and stays locked while your subscription remains continuously active. One subscription covers one firm profile; coverage is agreed before billing.',
  monthlyLabel: '/ month',
  payLabel: 'View our plans',
  payFallbackLabel: 'Apply to arrange payment',
  plans: [
    {
      name: 'Founding profile',
      price: '$29.99',
      description: 'Your firm, your communities, and useful education in one place.',
      checkoutUrl: 'https://buy.stripe.com/28E9AScECg1RaNz52s57W00',
      features: [
        'Firm profile with practice areas and attorney information',
        'Agreed service areas, ZIP codes, or ZIP radius',
        'Office details, phone, email, and website links',
        'Up to 5 firm-authored educational articles per month, subject to editorial review',
        'Clearly labeled featured placement on relevant local pages',
      ],
    },
    {
      name: 'Founding profile + content',
      price: '$99',
      description:
        'Everything in the founding profile, with an additional way to introduce your firm.',
      checkoutUrl: '',
      features: [
        'All founding profile deliverables',
        'A short firm-supplied video OR featured educational content',
        'Content placement and format agreed during onboarding',
        'Sponsored labeling on paid content and placement',
      ],
    },
  ],
  paymentNote:
    'Apply first so we can confirm your credentials, coverage, and deliverables. If online checkout is not available, we will arrange payment after acceptance. No payment is collected by this application.',
  coverageTitle: 'Local visibility, with coverage agreed up front.',
  coverageCopy:
    'Tell us your licensed jurisdictions, office locations, and the communities or ZIP radius you serve. Initial local pages cover Chicago, New York City, Los Angeles, and Austin. Other markets can be requested; availability and publication timing must be confirmed before billing. Placement is nonexclusive and does not guarantee a position or search ranking.',
  launchNote:
    'Initial public-source listings are unpaid and do not imply participation in this program. Example profiles demonstrate the paid format only. There is no established traffic or lead volume promised with this launch.',
  directory: {
    title: 'Initial firm listings',
    intro:
      'Public information from firm websites. These are unpaid listings, not recommendations or participating sponsors. Bar status has not been verified. Contact each office to confirm current details and availability.',
    publicLabel: 'Unpaid · Public-source listing',
    profileLabel: 'View firm details',
    websiteLabel: 'Visit firm website',
    phoneLabel: 'Call office',
    sourceLabel: 'Office source',
    practiceSourceLabel: 'Practice-area source',
    checkedLabel: 'Source checked',
    correctionLabel: 'Request a correction or removal',
    searchNote:
      'ZIP search currently matches the office ZIP exactly. It does not calculate distance, infer service areas, or select an attorney for you.',
    resultsTitle: 'Offices in this ZIP code',
    emptyTitle: 'No offices are listed in this ZIP code yet.',
    loadingLabel: 'Searching directory…',
    errorLabel: 'The directory could not be loaded. Please try again.',
  },
  reportEyebrow: 'Illustrative monthly report · Not actual results',
  reportTitle: 'See what your presence is doing.',
  reportIntro:
    'A monthly sponsor report separates exposure from actions. These example numbers show the format only; your report will use available measured activity and identify tracking gaps.',
  reportMetrics: [
    {
      label: 'Local page views',
      value: '1,240',
      detail: 'Views of pages carrying your placement; not ad impressions',
    },
    {label: 'Profile views', value: '86', detail: 'Views of your firm profile'},
    {label: 'Website clicks', value: '18', detail: 'Clicks to your firm website'},
    {label: 'Phone-link clicks', value: '7', detail: 'Taps on a phone link; not completed calls'},
    {
      label: 'Inquiries',
      value: '3',
      detail: 'Successfully delivered forms attributed to your profile',
    },
    {
      label: 'ZIP searches',
      value: '42',
      detail: 'Directory searches; market attribution where available',
    },
  ],
  reportNote:
    'Counts are events, not unique people or retained clients. Attribution depends on consent and available tracking. Search Console reports search visibility separately; it does not measure firm inquiries.',
  processTitle: 'From application to publication.',
  steps: [
    {
      title: 'Apply with your firm details',
      copy: 'Include your website, named attorneys, bar jurisdictions and numbers, office address, desired service areas, and preferred plan.',
    },
    {
      title: 'Confirm your listing',
      copy: 'We review credentials and advertising requirements, agree your coverage and content, and confirm the monthly subscription before collecting payment.',
    },
    {
      title: 'Publish, then measure',
      copy: 'Approve your profile and educational content. Paid placement is labeled Sponsored. Review activity in your monthly report.',
    },
  ],
  policiesTitle: 'Clear expectations for firms and readers.',
  policies: [
    {
      title: 'How listings work',
      copy: 'Firms pay a fixed monthly advertising fee for profiles and placement in agreed locations. Sponsored placement is labeled Sponsored. Payment does not buy a recommendation, endorsement, matching decision, or editorial ranking. Visitors choose whom to contact directly; Wills.com does not analyze a legal problem to select a lawyer.',
    },
    {
      title: 'Credential review process',
      copy: 'Before a paid profile goes live, the review process requires checking each named attorney’s license and eligibility in the official jurisdictional bar directory, confirming office and contact details against firm sources, and recording the source URLs, review date, and reviewer. The operating schedule calls for a recheck every 90 days and after a reported change; disputed or ineligible profiles are withheld or paused. This is the launch procedure, not a claim that existing sample profiles have been verified. Readers should independently confirm current bar status.',
    },
    {
      title: 'Editorial policy',
      copy: 'Educational submissions must identify the author, relevant jurisdiction, and publication or review date, cite authoritative sources where appropriate, and provide general education rather than individualized legal advice. Content is reviewed for clarity and unsupported claims before publication. Paid educational content is labeled Sponsored. Payment does not guarantee publication or favorable editorial treatment. Send corrections through Contact.',
    },
    {
      title: 'Subscription terms',
      copy: 'Subscriptions are month-to-month at the selected fixed monthly rate. The $29.99 base profile rate remains locked for the first 100 accepted firms while continuously subscribed. The $99 plan includes one agreed video or featured educational content addition. Cancel through the billing provider or contact us before the next renewal to stop future charges; placement ends at the end of the paid period. Deliverables and publication timing are confirmed before billing. No lead volume, clients, outcomes, or exclusive territory are guaranteed.',
    },
    {
      title: 'Advertising requirements',
      copy: 'Participating firms are responsible for reviewing their jurisdiction’s advertising obligations and approving their materials. State-specific requirements may affect availability, disclosures, or publication timing. Florida participation requires review of applicable qualifying-provider and directory requirements before activation. Wills.com does not represent that participation is approved by any bar association.',
    },
  ],
  applicationTitle: 'Tell us about your founding firm.',
  form: {
    firmName: 'Firm name',
    contactName: 'Your name',
    email: 'Email',
    phone: 'Phone',
    message: 'Tell us about your firm or inquiry',
    submit: 'Submit application',
    sending: 'Sending application…',
    success: 'Thank you—your application has been sent. We will be in touch soon.',
    firmNameError: 'Enter your firm name.',
    contactNameError: 'Enter your name.',
    emailError: 'Enter a valid email address.',
    phoneError: 'Enter a phone number.',
    messageError: 'Tell us a little about your firm or inquiry.',
    fallback: 'Direct delivery is temporarily unavailable.',
    emailFallback: 'Email your application to gbruck@bruckcpa.com instead.',
  },
  applicationCopy:
    'In your message, include your preferred plan ($29.99 or $99), website, bar jurisdictions and numbers, office address, and service areas or ZIP radius. We will confirm availability and next steps. Please do not send client information or confidential legal matters.',
  privacyLabel: 'Privacy Policy',
  contactLabel: 'Questions or corrections? Contact us',
  disclaimer:
    'Wills.com is an informational publisher, not a law firm. Advertising does not create an attorney-client relationship or endorse a firm’s abilities.',
  trustPages: {
    termsTitle: 'Terms of Use',
    editorialTitle: 'Editorial policy',
    listingsTitle: 'How listings work',
    updated: 'Effective October 17, 2026',
    termsSections: [
      {
        title: 'Using Wills.com',
        copy: 'Wills.com publishes general educational information and an attorney directory. Content is not legal, tax, or financial advice and is not a substitute for advice from a professional licensed in your jurisdiction. Laws and individual circumstances vary. Using this site or contacting us does not establish an attorney-client relationship.',
      },
      {
        title: 'Directory and external services',
        copy: 'You choose whether to contact a listed firm. Listings do not guarantee availability, qualifications, outcomes, or fit. Confirm current license status, fees, and engagement terms with the attorney. External websites and payment providers have their own terms and privacy practices; Wills.com does not control them.',
      },
      {
        title: 'Acceptable use',
        copy: 'Do not use the site to submit unlawful, misleading, infringing, or confidential client information, disrupt service, or impersonate another person. Educational materials may be used for personal information; contact us before republishing site content.',
      },
      {
        title: 'Availability and corrections',
        copy: 'We aim for accurate information but do not guarantee that all content is complete, current, or suitable for a particular situation. Features and content may change. To report an error or request correction or removal of a listing, use Contact. Nothing in these terms limits rights that applicable law does not allow us to limit.',
      },
    ],
  },
}

export type AttorneyProgramContent = typeof attorneyProgramContent
