class Solution {
  static int countIslands(String[] map) {
    String[] grid = map;
    int rowCount = grid.length;
    int colCount = rowCount == 0 ? 0 : grid[0].length();
    boolean[][] seen = new boolean[rowCount][colCount];
    int[] stack = new int[rowCount * colCount];
    int[] dr = { 1, -1, 0, 0 };
    int[] dc = { 0, 0, 1, -1 };
    int islands = 0;

    for (int r = 0; r < rowCount; r++) {
      for (int c = 0; c < colCount; c++) {
        if (grid[r].charAt(c) != '#' || seen[r][c]) continue;
        islands++;
        int top = 0;
        stack[top++] = r * colCount + c;
        seen[r][c] = true;
        while (top > 0) {
          int cell = stack[--top];
          int y = cell / colCount;
          int x = cell % colCount;
          for (int d = 0; d < 4; d++) {
            int ny = y + dr[d];
            int nx = x + dc[d];
            if (ny < 0 || nx < 0 || ny >= rowCount || nx >= colCount) continue;
            if (seen[ny][nx] || grid[ny].charAt(nx) != '#') continue;
            seen[ny][nx] = true;
            stack[top++] = ny * colCount + nx;
          }
        }
      }
    }
    return islands;
  }
}
