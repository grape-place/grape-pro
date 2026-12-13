export const logo = '/images/logos/small-g-grape-logo.png'

// Show the event rows and session buttons when booking is ready.
export const showSessionRows = true

export const navigation = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Upcoming sessions', href: '#sessions' },
  { label: 'Your Hosts', href: '#hosts' },
]

// Published listings from https://luma.com/grape.events, checked 13 December 2026.
export const sessions = [
  {
    theme: 'Grape: Online Networking / January 2027',
    icon: 'people',
    date: '27 Jan 2027',
    startAt: '2027-01-27T19:30:00+11:00',
    time: '7:30–8:30 pm AEDT',
    registrationUrl: 'https://luma.com/7xs0jez1',
  },
  {
    theme: 'Grape: Online Networking / February 2027',
    icon: 'people',
    date: '24 Feb 2027',
    startAt: '2027-02-24T19:30:00+11:00',
    time: '7:30–8:30 pm AEDT',
    registrationUrl: 'https://luma.com/9uu8ubu8',
  },
  {
    theme: 'Grape: Online Networking / March 2027',
    icon: 'people',
    date: '31 Mar 2027',
    startAt: '2027-03-31T19:30:00+11:00',
    time: '7:30–8:30 pm AEDT',
    registrationUrl: 'https://luma.com/vpvm9kt7',
  },
] as const

export const hosts = [
  {
    name: 'Beth Croft',
    role: 'Founder - Endorsr',
    image: '/images/hosts/beth-professional.jpg',
    linkedin: 'https://www.linkedin.com/in/beth-croft-b57baa113/',
  },
  {
    name: 'Manoj Vadavat',
    role: 'Process Improvement Specialist - Star Variance',
    image: '/images/hosts/manoj-professional.jpg',
    linkedin: 'https://www.linkedin.com/in/manojvadavat/',
  },
]
