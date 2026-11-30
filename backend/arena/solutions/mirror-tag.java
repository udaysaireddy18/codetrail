class Solution {
  static boolean isMirrorTag(String tag) {
    String text = tag;
    StringBuilder cleaned = new StringBuilder();
    for (int i = 0; i < text.length(); i++) {
      char c = Character.toLowerCase(text.charAt(i));
      if ((c >= 'a' && c <= 'z') || (c >= '0' && c <= '9')) cleaned.append(c);
    }

    int left = 0;
    int right = cleaned.length() - 1;
    while (left < right) {
      if (cleaned.charAt(left) != cleaned.charAt(right)) return false;
      left++;
      right--;
    }
    return true;
  }
}
