import { EPlanet } from './interfaces/planets.enum';

// Последовательность планет (Vimshottari order)
const VIM_ORDER = [EPlanet.KETU, EPlanet.VENUS, EPlanet.SUN, EPlanet.MOON, EPlanet.MARS, EPlanet.RAHU, EPlanet.JUPITER, EPlanet.SATURN, EPlanet.MERCURY];

const nakshatraNames = [
  'Ashwini','Bharani','Krittika','Rohini','Mrigashira','Ardra','Punarvasu','Pushya','Ashlesha',
  'Magha','Purva Phalguni','Uttara Phalguni','Hasta','Chitra','Swati','Vishakha','Anuradha','Jyeshtha',
  'Mula','Purva Ashadha','Uttara Ashadha','Shravana','Dhanishta','Shatabhisha','Purva Bhadrapada','Uttara Bhadrapada','Revati'
];

export { VIM_ORDER };
