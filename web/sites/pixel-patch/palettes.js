// Six curated 20-colour palettes. Every palette shares the exact same 20 semantic slots
// so every trace pattern works cleanly with every palette.
export const PALETTE_KEYS = ['k', 'w', 'g', 'n', 't', 's', 'r', 'o', 'y', 'l', 'L', 'G', 'c', 'b', 'B', 'v', 'm', 'p', 'P', 'd'];

export const PALETTES = [
  {
    id: 'classic',
    name: 'Classic',
    label: 'Classic Brights',
    colors: ['#1d2350', '#ffffff', '#9aa3b8', '#6b4a2e', '#c98a4b', '#ffd7b0', '#dc3f38', '#ff7f5c', '#f3ae22', '#ffe45c', '#8bd450', '#2f9e5a', '#3fd0c9', '#3f9fdc', '#2b4fc4', '#7a4ad0', '#c77dff', '#f28bb2', '#ff4f9a', '#5a1f3d'],
  },
  {
    id: 'pastel',
    name: 'Pastel',
    label: 'Pastel Candy',
    colors: ['#4a4168', '#fffdf7', '#c5cadb', '#8d6e63', '#d9a77e', '#ffe6cc', '#ff8593', '#ffa885', '#ffc978', '#fff08a', '#b5e890', '#7bc99a', '#85e0d9', '#8bc9f5', '#7d9be8', '#a88de8', '#d9b5ff', '#ffc2da', '#ff8dc4', '#8f5278'],
  },
  {
    id: 'arcade',
    name: 'Arcade',
    label: 'Retro Arcade',
    colors: ['#141020', '#f8f8f0', '#8b93a8', '#663926', '#bf7938', '#f5c79d', '#e52521', '#ff6b1a', '#f7b500', '#ffee32', '#70e000', '#00a844', '#00d2d3', '#1e90ff', '#1b3cc4', '#7b2cbf', '#c56cf0', '#ff85b3', '#ff1e8e', '#590d3a'],
  },
  {
    id: 'woodland',
    name: 'Woodland',
    label: 'Woodland Walk',
    colors: ['#252b22', '#faf5e8', '#9aa396', '#543622', '#a87042', '#e8c59e', '#b83b32', '#d96b38', '#d99b29', '#ebd165', '#95b84b', '#3a7a47', '#4a998a', '#5b93b0', '#33597d', '#6e528c', '#a88cb8', '#de9aa6', '#c45674', '#522638'],
  },
  {
    id: 'cosmic',
    name: 'Cosmic',
    label: 'Ocean & Space',
    colors: ['#101836', '#f2f7ff', '#8ea2c4', '#4f3a4d', '#9e7469', '#f5ccb8', '#e84855', '#ff7b61', '#f7b249', '#fff07c', '#69e08a', '#1fa67a', '#24d4e0', '#38a3f1', '#2148b8', '#683fd9', '#b278ff', '#f598d2', '#ff47b6', '#3d1952'],
  },
  {
    id: 'neon',
    name: 'Neon',
    label: 'Neon Night',
    colors: ['#180d2e', '#f7fbff', '#9ea9c9', '#5c344f', '#b56e57', '#ffcca8', '#ff2a55', '#ff6e26', '#ffbe0b', '#f4ff3b', '#80ff00', '#00e676', '#00f5d4', '#00bbff', '#3a5bff', '#8c3dff', '#d66bff', '#ff85e1', '#ff0099', '#610c54'],
  },
];

const CLASSIC_SLOT = new Map(PALETTES[0].colors.map((c, i) => [c, i]));

export function remapPx(px, palette) {
  if (!px || !palette || palette.id === PALETTES[0].id) return px;
  return px.map((v) => {
    if (!v) return '';
    const idx = CLASSIC_SLOT.get(v);
    return idx === undefined ? v : palette.colors[idx];
  });
}
