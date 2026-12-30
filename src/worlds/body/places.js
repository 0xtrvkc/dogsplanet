// The sixteen places of Head to Toe, eight by day and eight at night, seven outside and nine inside. He runs through them in shuffled order.
import { OUTSIDE } from './outside.js';
import { INSIDE } from './inside.js';
const ALL = { ...OUTSIDE, ...INSIDE };
export const PLACES = ['hand', 'heart', 'mouth', 'arm', 'hair', 'stomach', 'lungs', 'bones', 'sock', 'brain', 'nose', 'blood', 'belly', 'gut', 'ear', 'eye'].map(id => ALL[id]).filter(Boolean).map(p => ({ disc: [0xffffff, [0, -.6, -.8], .01], ...p })); // inside there is no sun: it is behind the floor
