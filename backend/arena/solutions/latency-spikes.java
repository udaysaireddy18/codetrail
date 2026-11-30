class Solution {
  static int countSpikes(int[] pings) {
    int spikes = 0;
    for (int i = 1; i + 1 < pings.length; i++) {
      if (pings[i] > pings[i - 1] && pings[i] > pings[i + 1]) spikes++;
    }
    return spikes;
  }
}
