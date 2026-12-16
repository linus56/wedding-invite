import type { Wedding } from './types'

// All content lives here. Everything below is a placeholder until step 10.
export const wedding: Wedding = {
  groom: { name: 'Arjun', parents: "Son of Smt. & Sri [Parents' names]" },
  bride: { name: 'Lakshmi', parents: "Daughter of Smt. & Sri [Parents' names]" },
  city: 'Hyderabad',
  muhurtham: '2027-02-14T09:22:00+05:30',
  events: [
    { name: 'Haldi', startsAt: '2027-02-12T09:00:00+05:30', place: 'The family home' },
    { name: 'Sangeet', startsAt: '2027-02-13T18:30:00+05:30', place: '[Function hall name]' },
    { name: 'Muhurtham', startsAt: '2027-02-14T09:22:00+05:30', place: '[Function hall name]' },
    { name: 'Reception', startsAt: '2027-02-16T19:00:00+05:30', place: '[Function hall name]' },
  ],
  venue: { name: '[Function hall name]', address: '[Street, area], Hyderabad' },
  opening: true,
  // Put a track you may use in public/ and remove the two slashes.
  // music: '/music.mp3',
  sections: [
    { type: 'hero' },
    {
      type: 'welcome',
      message: [
        'With joy in our hearts, we invite you and your family to join us as Arjun and Lakshmi begin their life together.',
        'Your presence and blessings will make our day complete.',
      ],
    },
    { type: 'countdown' },
    {
      type: 'story',
      items: [
        {
          title: 'Pelli choopulu',
          text: 'Two families meet over coffee and agree before the cups are cold.',
        },
        { title: 'Nischitartham', text: 'Rings exchanged and the muhurtham fixed.' },
        { title: 'Seven steps', text: 'And now we invite you to bless us.' },
      ],
    },
    { type: 'events' },
    { type: 'saveTheDate', tagline: 'Where two hearts become one', hashtag: '#ArjunWedsLakshmi' },
    { type: 'venue' },
  ],
}
