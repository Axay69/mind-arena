import { ColorLinkMap } from './types';

export const COLOR_LINK_MAPS: ColorLinkMap[] = [
  {
    id: 'open-xy',
    name: 'Open Grid + X & Y',
    walls: [],
    presetPieces: [
      { r: 1, c: 2, letter: 'X' },
      { r: 6, c: 6, letter: 'X' },
      { r: 2, c: 6, letter: 'Y' },
      { r: 5, c: 1, letter: 'Y' },
    ],
  },
  {
    id: 'center-gap',
    name: 'Center-Gap Wall',
    walls: [
      { r: 4, c: 1 }, { r: 4, c: 2 }, { r: 4, c: 3 },
      { r: 4, c: 5 }, { r: 4, c: 6 }, { r: 4, c: 7 },
    ],
    presetPieces: [
      { r: 1, c: 2, letter: 'X' },
      { r: 7, c: 6, letter: 'X' },
      { r: 2, c: 6, letter: 'Y' },
      { r: 6, c: 1, letter: 'Y' },
    ],
  },
  {
    id: 'split-corridors',
    name: 'Split Corridors',
    walls: [
      { r: 2, c: 0 }, { r: 2, c: 1 }, { r: 2, c: 2 }, { r: 2, c: 3 },
      { r: 6, c: 5 }, { r: 6, c: 6 }, { r: 6, c: 7 }, { r: 6, c: 8 },
    ],
    presetPieces: [
      { r: 1, c: 1, letter: 'Y' },
      { r: 7, c: 7, letter: 'Y' },
    ],
  },
  {
    id: 'concentric-maze',
    name: 'Concentric Box',
    walls: [
      { r: 2, c: 2 }, { r: 2, c: 3 }, { r: 2, c: 5 }, { r: 2, c: 6 },
      { r: 6, c: 2 }, { r: 6, c: 3 }, { r: 6, c: 5 }, { r: 6, c: 6 },
      { r: 3, c: 2 }, { r: 5, c: 2 }, { r: 3, c: 6 }, { r: 5, c: 6 },
      { r: 4, c: 4 },
    ],
    presetPieces: [],
  },
  {
    id: 'stepped-divider',
    name: 'Stepped Divider',
    walls: [
      { r: 1, c: 6 }, { r: 2, c: 5 }, { r: 3, c: 4 },
      { r: 4, c: 4 }, { r: 5, c: 3 }, { r: 6, c: 2 },
    ],
    presetPieces: [
      { r: 1, c: 1, letter: 'X' },
      { r: 7, c: 7, letter: 'X' },
    ],
  },
  {
    id: 'clean-open',
    name: 'Clean Open 9×9',
    walls: [],
    presetPieces: [],
  },
];
