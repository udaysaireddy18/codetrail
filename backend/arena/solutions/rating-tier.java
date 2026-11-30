class Solution {
  static String[] ratingTiers(int[] ratings) {
    String[] tiers = new String[ratings.length];
    for (int i = 0; i < ratings.length; i++) {
      int r = ratings[i];
      if (r < 1000) tiers[i] = "Bronze";
      else if (r < 1400) tiers[i] = "Silver";
      else if (r < 1800) tiers[i] = "Gold";
      else if (r < 2200) tiers[i] = "Platinum";
      else tiers[i] = "Diamond";
    }
    return tiers;
  }
}
