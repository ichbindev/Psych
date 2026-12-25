// Midnights are in the player's own time zone. Month 0 is January.
const NEW_YEAR_STARTS = new Date(2027, 0, 1);
const NEW_YEAR_ENDS = new Date(2027, 0, 7);

const PREVIEWS = { christmas: 'christmas', newyear: 'newyear', none: null };

// which styling the game wears: 'christmas', 'newyear' or null for the normal look
export function getHoliday(now = new Date()) {
  if (now < NEW_YEAR_STARTS) return 'christmas';
  if (now < NEW_YEAR_ENDS) return 'newyear';
  return null;
}

// ?holiday=christmas, ?holiday=newyear or ?holiday=none shows a look on any date;
// undefined means the address doesn't ask for one
export function getPreview(search = window.location.search) {
  return PREVIEWS[new URLSearchParams(search).get('holiday')];
}
