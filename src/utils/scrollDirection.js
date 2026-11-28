/**
 * Computes a directional reveal ("left", "up", or "right") for grid cards
 * based on card index and column count so grids enter symmetrically from sides.
 */
export function getGridDirection(index, cols = 3) {
  if (cols === 2) {
    return index % 2 === 0 ? "left" : "right";
  }
  if (cols === 4) {
    const pos = index % 4;
    if (pos === 0) return "left";
    if (pos === 3) return "right";
    return "up";
  }
  const pos = index % 3;
  if (pos === 0) return "left";
  if (pos === 2) return "right";
  return "up";
}
