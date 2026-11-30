class Solution {
  static int unpairedPlayer(int[] ids) {
    int lone = 0;
    for (int id : ids) {
      lone ^= id;
    }
    return lone;
  }
}
