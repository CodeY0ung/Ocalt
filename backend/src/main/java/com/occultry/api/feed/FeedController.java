package com.occultry.api.feed;

import java.util.List;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/feed")
@CrossOrigin(origins = "${app.cors-origin:http://localhost:5173}")
public class FeedController {
  @GetMapping
  public List<FeedItemSummary> myFeed() {
    return List.of(
      new FeedItemSummary("note", "Private note: edition confidence scale", "Private"),
      new FeedItemSummary("reading", "Reading: The Kybalion", "Private"),
      new FeedItemSummary("scrap", "Scrapped forum thread", "Private")
    );
  }
}
