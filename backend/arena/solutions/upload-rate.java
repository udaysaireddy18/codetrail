class Solution {
  static int minUploadRate(int[] sizes, int hours) {
    long lo = 1;
    long hi = 1;
    for (int size : sizes) {
      hi = Math.max(hi, (long) size);
    }
    while (lo < hi) {
      long mid = (lo + hi) / 2;
      if (fits(sizes, mid, hours)) {
        hi = mid;
      } else {
        lo = mid + 1;
      }
    }
    return (int) lo;
  }

  private static boolean fits(int[] sizes, long rate, int hours) {
    long used = 0;
    for (int size : sizes) {
      used += ((long) size + rate - 1) / rate;
      if (used > hours) {
        return false;
      }
    }
    return true;
  }
}
