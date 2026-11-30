class Solution {
  static int comboDamage(int[] hits) {
    long total = 0;
    int streak = 0;
    for (int h : hits) {
      if (h == 0) {
        streak = 0;
        continue;
      }
      streak++;
      total += streak % 3 == 0 ? (long) h * 2 : h;
    }
    return (int) total;
  }
}
