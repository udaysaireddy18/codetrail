class Solution {
  static int minTeamGap(int[] ratings) {
    long total = 0;
    for (int rating : ratings) {
      total += rating;
    }
    int half = (int) (total / 2);
    boolean[] reachable = new boolean[half + 1];
    reachable[0] = true;
    for (int rating : ratings) {
      for (int sum = half; sum >= rating; sum--) {
        if (reachable[sum - rating]) {
          reachable[sum] = true;
        }
      }
    }
    for (int sum = half; sum >= 0; sum--) {
      if (reachable[sum]) {
        return (int) (total - 2L * sum);
      }
    }
    return (int) total;
  }
}
