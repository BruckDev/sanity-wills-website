import {PlanningGuide} from '@/components/site/PlanningGuide'
import type {Metadata} from 'next'

export const metadata: Metadata = {
  title: 'Understanding wills',
  description:
    'Learn what a will can do, what it does not control, and why an attorney can help tailor it to your state.',
}

export default function WillsPage() {
  return (
    <PlanningGuide
      insertTextAd
      eyebrow="Wills 101"
      title="A will gives your family a map when they need one most."
      intro="A will is a legal document that can state who receives property that passes through your estate, name an executor to administer it, and nominate a guardian for minor children. Its effect and requirements depend on state law."
      heroImage={{
        src: '/images/wills/wills-101.png',
        alt: 'Illustrated will surrounded by family, property, executor, and signing symbols',
      }}
      callout={{
        title: 'A will is important—even if you also use a trust.',
        text: 'Many trust-based plans include a pour-over will. It can name guardians and direct certain probate assets into the trust at death. Whether that approach is appropriate depends on your plan and state law.',
      }}
      sections={[
        {
          title: 'Name an executor and backups',
          text: 'An executor, also called a personal representative in some states, handles the estate administration process. Consider reliability, organization, willingness, conflicts, and whether a professional fiduciary may be appropriate.',
        },
        {
          title: 'Nominate guardians for minor children',
          text: 'A will can record your guardian preference. A court’s final decision is governed by applicable law and the child’s best interests, so speak with an attorney about how to make your nomination effective.',
        },
        {
          title: 'Direct probate property',
          text: 'A will generally controls assets in your individual name that do not pass by beneficiary designation, joint ownership, or a trust. It does not automatically override every account designation or title.',
        },
        {
          title: 'Meet formal signing rules',
          text: 'Witness, signature, capacity, and notarization rules vary. A document that is valid in one setting may create questions in another, particularly after a move or a major life event.',
        },
        {
          title: 'Plan for contingencies',
          text: 'Name alternate beneficiaries and consider what happens if a beneficiary dies before you, is a minor, has special needs, or needs protection from an immediate lump-sum distribution.',
        },
        {
          title: 'Review the whole picture',
          text: 'A will works alongside beneficiary forms, titles, life insurance, retirement accounts, powers of attorney, and health-care documents. Consistency matters.',
        },
      ]}
    />
  )
}
