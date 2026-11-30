class Solution {
  static int finalHealth(int start, int max, int[] events) {
    int hp = start;
    for (int e : events) {
      if (hp == 0) break;
      hp = Math.min(max, Math.max(0, hp + e));
    }
    return hp;
  }
}
