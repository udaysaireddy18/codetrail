class Solution {
  static int longestEcho(String log) {
    String text = log;
    int n = text.length();
    int best = 0;
    int[] prev = new int[n + 1];
    for (int i = n - 1; i >= 0; i--) {
      int[] cur = new int[n + 1];
      char ci = text.charAt(i);
      for (int j = n - 1; j > i; j--) {
        if (ci == text.charAt(j)) {
          int length = prev[j + 1] + 1;
          cur[j] = length;
          if (length > best) best = length;
        }
      }
      prev = cur;
    }
    return best;
  }
}
