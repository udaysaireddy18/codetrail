class Solution {
  static int badgeMask(int[] earned) {
    int mask = 0;
    for (int id : earned) mask |= 1 << id;
    return mask;
  }
}
