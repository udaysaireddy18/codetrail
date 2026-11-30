import java.util.Arrays;

class Solution {
  static int maxFairPairs(int[] ratings, int k) {
    int[] r = Arrays.copyOf(ratings, ratings.length);
    Arrays.sort(r);
    int pairs = 0;
    int i = 0;
    while (i + 1 < r.length) {
      if ((long) r[i + 1] - r[i] <= k) {
        pairs++;
        i += 2;
      } else {
        i++;
      }
    }
    return pairs;
  }
}
