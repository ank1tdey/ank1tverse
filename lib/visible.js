import { about, showEmptySlots, showreel } from './content';

// What actually shows on the page: empty slots only when showEmptySlots is on.
export const visibleShowreel = showEmptySlots ? showreel : showreel.filter(item => item.src);

export const showAboutPhoto = showEmptySlots || Boolean(about.photo.image || about.photo.video);
