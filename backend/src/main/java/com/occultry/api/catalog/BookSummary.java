package com.occultry.api.catalog;

import java.util.List;

public record BookSummary(
  String id,
  String title,
  String author,
  String category,
  String description,
  int viewCount,
  int reviewCount,
  int wishlistCount,
  double rating,
  List<String> tags
) {
  public int popularityScore() {
    return viewCount + reviewCount * 3 + wishlistCount * 2;
  }
}
