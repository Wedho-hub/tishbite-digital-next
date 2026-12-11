// Fallback testimonials shown on Home while /api/testimonials loads (or if
// it returns nothing) — real reviews copied verbatim from Tishbite
// Digital's Google Business Profile. Never edit the quote wording; these
// are direct customer reviews.
//
// TODO(Wedho): Benson Mutiramanja's review ("Thank you for doing best
// bro.") reads as unusually short/informal next to the others — worth
// deciding whether to keep it in the fallback rotation or swap it for a
// different Google review once you have more to choose from.
export const FALLBACK_TESTIMONIALS = [
  {
    _id: "google-sam",
    name: "Anthon Sam",
    rating: 5,
    quote:
      "Tishbite Digital did an amazing job with my website. As a small business owner, I really appreciated their professionalism and support. Highly recommend!",
    source: "Google Review",
  },
  {
    _id: "google-gambinga",
    name: "Mavis Gambinga",
    rating: 5,
    quote: "We hired Tishbite to build our company website from scratch.",
    source: "Google Review",
  },
  {
    _id: "google-muchati",
    name: "Philemon Muchati",
    rating: 5,
    quote: "We have been with Tishbite Digital so well, very reliable and highly recommended.",
    source: "Google Review",
  },
  {
    _id: "google-chishiri",
    name: "Tendai Chishiri",
    rating: 5,
    quote: "Tishbite Digital delivered beyond expectations.",
    source: "Google Review",
  },
  {
    _id: "google-mutiramanja",
    name: "Benson Mutiramanja",
    rating: 5,
    quote: "Thank you for doing best bro.",
    source: "Google Review",
  },
];

// TODO(Wedho): confirm this is still the right link to your Google Business
// Profile's "write a review" shortcut before relying on it long-term.
export const GOOGLE_REVIEW_URL = "https://g.page/r/CcbaVAYMBDDAEBM/review";
