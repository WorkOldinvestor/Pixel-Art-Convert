
import { type Palette } from './types';

export const COLOR_PALETTES: Record<string, Palette> = {
  pico8: {
    name: 'PICO-8',
    colors: [
      '#000000', '#1D2B53', '#7E2553', '#008751', '#AB5236', '#5F574F',
      '#C2C3C7', '#FFF1E8', '#FF004D', '#FFA300', '#FFEC27', '#00E436',
      '#29ADFF', '#83769C', '#FF77A8', '#FFCCAA',
    ],
  },
  gameboy: {
    name: 'Game Boy',
    colors: ['#0f380f', '#306230', '#8bac0f', '#9bbc0f'],
  },
  grayscale: {
    name: 'Grayscale',
    colors: [
      '#000000', '#222222', '#444444', '#666666', '#888888', '#AAAAAA',
      '#CCCCCC', '#EEEEEE', '#FFFFFF',
    ],
  },
  windows16: {
    name: 'Windows 16',
    colors: [
      '#000000', '#800000', '#008000', '#808000', '#000080', '#800080',
      '#008080', '#c0c0c0', '#808080', '#ff0000', '#00ff00', '#ffff00',
      '#0000ff', '#ff00ff', '#00ffff', '#ffffff',
    ],
  },
  appleii: {
    name: 'Apple II',
    colors: [
      '#000000', '#D03070', '#4070F0', '#F040F0', '#00A050', '#808080',
      '#40B0F0', '#C0C0C0', '#D08010', '#F07000', '#808080', '#F0A080',
      '#00D000', '#D0D000', '#80F080', '#FFFFFF',
    ],
  },
};
