import {advertisingPrivacy} from '@/sanity/lib/advertisingPrivacy'
import {DocumentIcon} from '@sanity/icons'
import {defineArrayMember, defineField, defineType} from 'sanity'

export default defineType({
  name: 'privacyPage',
  title: 'Privacy Page',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    defineField({
      name: 'advertising',
      title: 'Advertising disclosures',
      type: 'object',
      initialValue: advertisingPrivacy,
      fields: [
        defineField({name: 'title', type: 'string'}),
        defineField({name: 'updatedLabel', type: 'string'}),
        defineField({name: 'updatedAt', type: 'date'}),
        defineField({name: 'paragraphs', type: 'array', of: [{type: 'text'}]}),
        defineField({
          name: 'links',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                defineField({name: 'label', type: 'string'}),
                defineField({name: 'href', type: 'url'}),
              ],
            },
          ],
        }),
        defineField({name: 'choicesLabel', type: 'string'}),
      ],
    }),
    defineField({name: 'eyebrow', title: 'Hero eyebrow', type: 'string', initialValue: 'Privacy'}),
    defineField({
      name: 'title',
      title: 'Hero title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'overview',
      title: 'Hero overview',
      type: 'array',
      of: [defineArrayMember({type: 'block'})],
    }),
    defineField({
      name: 'body',
      title: 'Page body',
      type: 'array',
      of: [defineArrayMember({type: 'block'})],
    }),
    defineField({name: 'seo', title: 'SEO', type: 'seo'}),
  ],
  preview: {prepare: () => ({title: 'Privacy Page'})},
})
