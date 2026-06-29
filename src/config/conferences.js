export const conferences = [
  {
    slug: 'chi26',
    label: 'CHI 2026',
    title: 'Swiss Contributions at CHI 2026',
    subtitle: 'Barcelona, April 13 - 17, 2026',
    dataSourceLabel: 'CHI 2026 Program',
    sheetCsvUrl:
      'https://docs.google.com/spreadsheets/d/e/2PACX-1vSnb_tSBK7JTyvJ6Z_uINUjdPuPW2JCi_IxOJm3_BkMdxbwUM0Ql_YpG7UK0hkVwD0UkGSAbo5phKrk/pub?gid=469446089&single=true&output=csv',
    status: 'live',
    description: 'CHI 2026 Swiss papers and posters.',
    theme: 'chi',
    pipelineDir: 'pipelines/chi26',
  },
  {
    slug: 'fol26',
    label: 'FOL 2026',
    title: 'Swiss Contributions at Festival of Learning 2026',
    subtitle: 'Festival of Learning 2026',
    dataSourceLabel: 'FOL 2026 Program',
    sheetCsvUrl:
      'https://docs.google.com/spreadsheets/d/e/2PACX-1vTZajEomIr5i3CRPS3FCQJbp5pTPCG4__cYaKZegmOUrfBxzqD7goc93Ypvb0E6DVYbdEmJ-s2R7dmf/pub?output=csv',
    status: 'live',
    description: 'FOL 2026 Swiss contributions.',
    eventDate: 'Main conference: June 29 - July 3, 2026',
    eventLocation: 'Seoul, Korea',
    colocated: ['L@S', 'AIED', 'EDM'],
    officialUrl: 'https://festival-of-learning-2026.info/',
    theme: 'fol',
    pipelineDir: 'pipelines/fol26',
  },
  {
    slug: 'dis26',
    label: 'DIS 2026',
    title: 'Swiss Contributions at DIS 2026',
    subtitle: 'Coming soon',
    dataSourceLabel: 'DIS 2026 Program',
    sheetCsvUrl: '',
    status: 'planned',
    description: 'Data pipeline scaffolded, awaiting source export.',
    pipelineDir: 'pipelines/dis26',
  },
]

export const conferenceBySlug = conferences.reduce((acc, conference) => {
  acc[conference.slug] = conference
  return acc
}, {})
