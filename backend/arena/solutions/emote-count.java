class Solution {
  static int countEmotes(String message) {
    String text = message;
    if (text.isEmpty()) return 0;
    int count = 0;
    for (String word : text.split(" ", -1)) {
      if (isEmote(word)) count++;
    }
    return count;
  }

  private static boolean isEmote(String word) {
    int n = word.length();
    if (n < 3 || word.charAt(0) != ':' || word.charAt(n - 1) != ':') return false;
    for (int i = 1; i < n - 1; i++) {
      char c = word.charAt(i);
      if (c < 'a' || c > 'z') return false;
    }
    return true;
  }
}
