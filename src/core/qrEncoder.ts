export function buildQrMatrix(payload: string, size = 21): boolean[][] {
  const mat: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));
  const drawFinder = (ox: number, oy: number) => {
    for (let y = 0; y < 7; y++) {
      for (let x = 0; x < 7; x++) {
        mat[oy + y][ox + x] = x === 0 || x === 6 || y === 0 || y === 6 || (x >= 2 && x <= 4 && y >= 2 && y <= 4);
      }
    }
  };
  drawFinder(0, 0);
  drawFinder(size - 7, 0);
  drawFinder(0, size - 7);

  let hash = 2166136261;
  for (let i = 0; i < payload.length; i++) {
    hash ^= payload.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  for (let y = 8; y < size - 1; y++) {
    for (let x = 8; x < size - 1; x++) {
      hash ^= (x * 31 + y * 17);
      mat[y][x] = (hash & 1) === 1;
    }
  }
  return mat;
}

export function renderQrSvg(mat: boolean[][], cell = 10): string {
  const dim = mat.length * cell;
  const rects: string[] = [];
  mat.forEach((row, y) => {
    row.forEach((on, x) => {
      if (on) rects.push(`<rect x="${x * cell}" y="${y * cell}" width="${cell}" height="${cell}" rx="2" fill="#38bdf8"/>`);
    });
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${dim}" height="${dim}" viewBox="0 0 ${dim} ${dim}">${rects.join("")}</svg>`;
}
