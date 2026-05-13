export interface Review {
  name: string;
  source: string;
  stars: number;
  body: string;
}

export const REVIEWS: Review[] = [
  {
    name: 'Hannah K.', source: 'Google', stars: 5,
    body: 'The gam ja tang is everything. Rich, deeply seasoned, and the kind of meal that feels like home. Service is warm and unhurried — exactly what a neighborhood Korean spot should be.',
  },
  {
    name: 'David R.', source: 'Yelp', stars: 5,
    body: 'Been coming here for over a decade. The hot pots are generous, the banchan is always fresh, and they remember regulars. Fort Lee’s most reliable Korean kitchen.',
  },
  {
    name: 'Mira S.', source: 'Google', stars: 4,
    body: 'Sundubu was perfectly spicy without losing the broth. Loved the dol pan bi bim bab — the rice crust at the bottom is the right kind of crunchy.',
  },
  {
    name: 'Ji-ho P.', source: 'Google', stars: 5,
    body: 'My parents visit from Seoul every year and this is the only place they ask to go. That should tell you everything.',
  },
];
