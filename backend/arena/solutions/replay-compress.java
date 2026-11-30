class Solution {
  static String compressReplay(String moves) {
    String text = moves;
    StringBuilder out = new StringBuilder();
    int i = 0;
    while (i < text.length()) {
      int j = i + 1;
      while (j < text.length() && text.charAt(j) == text.charAt(i)) j++;
      out.append(text.charAt(i)).append(j - i);
      i = j;
    }
    return out.toString();
  }
}
