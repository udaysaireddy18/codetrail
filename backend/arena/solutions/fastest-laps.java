import java.util.Arrays;

class Solution {
  static int[] fastestLaps(int[][] laps, int k) {
    int total = 0;
    for (int[] lane : laps) total += lane.length;
    int[] all = new int[total];
    int at = 0;
    for (int[] lane : laps) {
      for (int time : lane) all[at++] = time;
    }
    Arrays.sort(all);
    int take = Math.min(Math.max(k, 0), total);
    return Arrays.copyOf(all, take);
  }
}
