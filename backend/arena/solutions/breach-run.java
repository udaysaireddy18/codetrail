class Solution {
  static int breachRun(String[] grid, int charges) {
    int rows = grid.length;
    String[] cells = new String[rows];
    for (int i = 0; i < rows; i++) cells[i] = grid[i];
    int cols = cells[0].length();
    boolean[][][] seen = new boolean[rows][cols][charges + 1];
    int[][] queue = new int[rows * cols * (charges + 1)][4];
    int head = 0;
    int tail = 0;
    queue[tail++] = new int[] {0, 0, charges, 0};
    seen[0][0][charges] = true;
    int[] dr = {1, -1, 0, 0};
    int[] dc = {0, 0, 1, -1};
    while (head < tail) {
      int[] cur = queue[head++];
      int r = cur[0];
      int c = cur[1];
      int left = cur[2];
      int steps = cur[3];
      if (r == rows - 1 && c == cols - 1) return steps;
      for (int d = 0; d < 4; d++) {
        int nr = r + dr[d];
        int nc = c + dc[d];
        if (nr < 0 || nc < 0 || nr >= rows || nc >= cols) continue;
        int nextLeft = left - (cells[nr].charAt(nc) == '#' ? 1 : 0);
        if (nextLeft < 0 || seen[nr][nc][nextLeft]) continue;
        seen[nr][nc][nextLeft] = true;
        queue[tail++] = new int[] {nr, nc, nextLeft, steps + 1};
      }
    }
    return -1;
  }
}
