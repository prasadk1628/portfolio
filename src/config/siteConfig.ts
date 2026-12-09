/**
 * Site configuration.
 * Optional URLs: leave a value as '' and the matching link is hidden everywhere.
 * Only add URLs you have verified yourself.
 */
export const siteConfig = {
  name: 'Kavali Vara Prasad',
  email: 'kavalivaraprasad16@gmail.com',
  github: 'https://github.com/prasadk1628',
  linkedin: 'https://www.linkedin.com/in/vara-prasad-kavali/',
  // BASE_URL keeps this working at a domain root or a sub-path.
  resumeHref: `${import.meta.env.BASE_URL}Prasad-Resume.pdf`,
  resumeFilename: 'Kavali-Vara-Prasad-Resume.pdf',
  projects: {
    doomscrollDemo: '',
    doomscrollRepo: 'https://github.com/prasadk1628/doomscroll-analytics-engine',
    cityComplaintDemo: '',
    cityComplaintRepo: 'https://github.com/prasadk1628/CivicLens',
    infravizDemo: '',
    infravizRepo: 'https://github.com/prasadk1628/InfraViz',
    placementDemo: '',
    placementRepo: 'https://github.com/prasadk1628/Placement-Intelligence-System',
  },
}
