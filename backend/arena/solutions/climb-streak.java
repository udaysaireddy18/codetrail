class Solution {
  static int longestClimb(int[] ratings) {
    int[] tails = new int[ratings.length];
    int size = 0;
    for (int x : ratings) {
      int lo = 0;
      int hi = size;
      while (lo < hi) {
        int mid = (lo + hi) >>> 1;
        if (tails[mid] < x) lo = mid + 1;
        else hi = mid;
      }
      tails[lo] = x;
      if (lo == size) size++;
    }
    return size;
  }
}
