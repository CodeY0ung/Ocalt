package com.occultry.api.forum;

public record ForumPostSummary(
  String id,
  String board,
  String title,
  String excerpt,
  String linkedBookTitle,
  int viewCount
) {}
