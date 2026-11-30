class Solution {
  static int longestWinStreak(String results) {
    int best = 0;
    int run = 0;
    for (int i = 0; i < results.length(); i++) {
      run = results.charAt(i) == 'W' ? run + 1 : 0;
      best = Math.max(best, run);
    }
    return best;
  }
}
