import type { StructureResolver } from 'sanity/structure'

const SINGLETONS: [string, string][] = [
  ['siteSettings', 'Site settings'],
  ['homePage', 'Home'],
  ['aboutPage', 'About'],
  ['whatWeDoPage', 'What we do'],
  ['propertyPage', 'Property management'],
  ['experiencesPage', 'Experiences'],
  ['workPage', 'Work'],
  ['journalPage', 'Journal'],
  ['contactPage', 'Contact'],
]

export const structure: StructureResolver = (S) =>
  S.list()
    .title('House of Aikyaa')
    .items([
      S.listItem()
        .title('Pages')
        .child(
          S.list()
            .title('Pages')
            .items(SINGLETONS.map(([id, title]) => S.listItem().title(title).id(id).child(S.document().schemaType(id).documentId(id).title(title)))),
        ),
      S.divider(),
      S.documentTypeListItem('article').title('Journal articles'),
      S.documentTypeListItem('author').title('Authors'),
      S.divider(),
      S.documentTypeListItem('service').title('Services'),
      S.documentTypeListItem('project').title('Work & case studies'),
      S.documentTypeListItem('managedProperty').title('Managed properties'),
      S.documentTypeListItem('experienceEvent').title('Upcoming experiences'),
      S.divider(),
      S.documentTypeListItem('testimonial').title('Testimonials'),
      S.documentTypeListItem('clientLogo').title('Client logos'),
      S.documentTypeListItem('teamMember').title('Team'),
      S.divider(),
      S.documentTypeListItem('legalPage').title('Legal pages'),
    ])
