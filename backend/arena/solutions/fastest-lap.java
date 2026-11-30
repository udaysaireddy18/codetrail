class Solution {
  static int fastestLap(double[] laps) {
    int best = 0;
    for (int i = 1; i < laps.length; i++) {
      if (laps[i] < laps[best]) best = i;
    }
    return best;
  }
}
