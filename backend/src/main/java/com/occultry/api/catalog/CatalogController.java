package com.occultry.api.catalog;

import java.util.Comparator;
import java.util.List;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/books")
@CrossOrigin(origins = "${app.cors-origin:http://localhost:5173}")
public class CatalogController {
  private final List<BookSummary> previewBooks = List.of(
    new BookSummary("book-picatrix", "Picatrix", "Maslama al-Qurtubi", "Praxis / Magic & Ritual",
      "A foundational grimoire of astral magic and talismanic practice.", 3940, 41, 286, 4.7,
      List.of("grimoire", "astrology", "talisman")),
    new BookSummary("book-kybalion", "The Kybalion", "Three Initiates", "Gnosis / Hermeticism",
      "A modern Hermetic text organized around seven principles.", 6120, 58, 412, 4.4,
      List.of("hermeticism", "principles", "modern"))
  );

  @GetMapping
  public List<BookSummary> listBooks(@RequestParam(defaultValue = "") String query) {
    String lower = query.toLowerCase();
    return previewBooks.stream()
      .filter(book -> lower.isBlank()
        || (book.title() + " " + book.author() + " " + book.description()).toLowerCase().contains(lower))
      .sorted(Comparator.comparingInt(BookSummary::popularityScore).reversed())
      .toList();
  }
}
