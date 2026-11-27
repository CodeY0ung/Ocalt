package com.occultry.api.forum;

import java.util.List;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/forum")
@CrossOrigin(origins = "${app.cors-origin:http://localhost:5173}")
public class ForumController {
  @GetMapping("/posts")
  public List<ForumPostSummary> listPosts() {
    return List.of(
      new ForumPostSummary("post-picatrix", "Reviews",
        "Reading Picatrix without treating it as a spell vending machine",
        "A source-first note on how to annotate talisman passages before debating practice.",
        "Picatrix", 912),
      new ForumPostSummary("post-archive", "Knowledge Share",
        "Best way to tag public-domain scans with uncertain editions?",
        "Looking for a convention that separates manuscript, edition, translation, and scan source.",
        null, 388)
    );
  }
}
