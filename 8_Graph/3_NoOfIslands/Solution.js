function noOfIslands(grid = []) {
  if (!grid.length || !grid[0].length) return 0;

  const rows = grid.length;
  const cols = grid[0].length;
  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
  let totalIslands = 0;

  // Use 4 directions for standard problems, or add diagonals if required
  const directions = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
    [-1, -1],
    [-1, 1],
    [1, -1],
    [1, 1],
  ];

  function dfs(r, c) {
    if (
      r < 0 ||
      c < 0 ||
      r >= rows ||
      c >= cols ||
      visited[r][c] ||
      grid[r][c] == 0 // '==' handles both 0 and '0'
    ) {
      return;
    }

    visited[r][c] = true;

    for (const [dr, dc] of directions) {
      dfs(r + dr, c + dc);
    }
  }

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      // Only start a DFS if it's unvisited LAND
      if (!visited[i][j] && grid[i][j] == 1) {
        totalIslands++;
        dfs(i, j);
      }
    }
  }

  return totalIslands;
}
