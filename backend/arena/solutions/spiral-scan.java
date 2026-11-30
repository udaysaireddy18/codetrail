import java.util.ArrayList;
import java.util.List;

class Solution {
  static int[] spiralScan(int[][] grid) {
    List<Integer> out = new ArrayList<>();
    if (grid.length == 0 || grid[0].length == 0) {
      return new int[0];
    }
    int top = 0;
    int bottom = grid.length - 1;
    int left = 0;
    int right = grid[0].length - 1;
    while (top <= bottom && left <= right) {
      for (int c = left; c <= right; c++) {
        out.add(grid[top][c]);
      }
      for (int r = top + 1; r <= bottom; r++) {
        out.add(grid[r][right]);
      }
      if (top < bottom) {
        for (int c = right - 1; c >= left; c--) {
          out.add(grid[bottom][c]);
        }
      }
      if (left < right) {
        for (int r = bottom - 1; r > top; r--) {
          out.add(grid[r][left]);
        }
      }
      top++;
      bottom--;
      left++;
      right--;
    }
    int[] result = new int[out.size()];
    for (int i = 0; i < result.length; i++) {
      result[i] = out.get(i);
    }
    return result;
  }
}
