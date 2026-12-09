export const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.rasagyavatsal.homeoremedica'

export const CONTACT_EMAIL = 'rasagyavatsal16@gmail.com'

export interface BookGroup {
  author: string
  works: string
}

export const INCLUDED_BOOKS: BookGroup[] = [
  {
    author: 'Kent',
    works: 'Repertory of the Homoeopathic Materia Medica · Lectures on Homoeopathic Materia Medica',
  },
  {
    author: 'Boericke',
    works: 'Clinical Repertory · Homoeopathic Materia Medica',
  },
  {
    author: 'Clarke',
    works: 'A Dictionary of Practical Materia Medica',
  },
  {
    author: 'Allen',
    works: 'Keynotes and Characteristics · The Materia Medica of the Nosodes',
  },
  {
    author: 'Hahnemann',
    works: 'Materia Medica Pura · Organon of Medicine',
  },
]
