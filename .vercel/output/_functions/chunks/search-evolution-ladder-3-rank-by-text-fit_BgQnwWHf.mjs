import { F as Fragment, _ as __astro_tag_component__, g as createVNode } from './astro/server_6_o1h4tw.mjs';
import { $ as $$Image } from './_astro_assets_CvBBSDSj.mjs';
import __0_______images_blog_posts_search_evolution_03_bm25_hero_jpg__ from './hero_D3ur0CY5.mjs';
import __1_______images_blog_posts_search_evolution_03_bm25_bm25_signals_jpg__ from './bm25-signals_CUUXV3X5.mjs';
import __2_______images_blog_posts_search_evolution_03_bm25_text_fit_beats_age_jpg__ from './text-fit-beats-age_-eBhsGwh.mjs';
import 'clsx';

const frontmatter = {
  "title": "The Search Evolution Ladder, Part 3: Rank by How Well the Words Fit",
  "pubDate": "2026-11-08",
  "description": "How BM25 ranks listings by word rarity, repetition and length, worked through by hand, and why a better text score is not yet a better understanding of the query.",
  "category": "tech",
  "slug": "search-evolution-ladder-3-rank-by-text-fit",
  "readingTimeInMinutes": 9,
  "appLink": "https://search-evolution-explorer.sebastiansigl.com/",
  "infographicLink": "/infographics/search-evolution-ladder-3-rank-by-text-fit.html",
  "podcastLink": "https://notebook.google.com/notebook/69b605f3-ce6c-46ac-a375-259526d3f12a/artifact/53f74dc5-9913-40b2-8e35-798dc6c014d0",
  "heroImage": "/src/images/blog/posts/search-evolution/03-bm25/hero.jpg"
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "what-makes-one-listing-fit-the-words-better-than-another",
    "text": "What makes one listing fit the words better than another?"
  }, {
    "depth": 2,
    "slug": "lets-calculate-it-by-hand",
    "text": "Let’s calculate it by hand"
  }, {
    "depth": 2,
    "slug": "how-many-days-is-a-better-match-worth",
    "text": "How many days is a better match worth?"
  }, {
    "depth": 2,
    "slug": "use-the-same-analyzer-for-the-statistics",
    "text": "Use the same analyzer for the statistics"
  }, {
    "depth": 2,
    "slug": "does-better-text-fit-mean-better-search",
    "text": "Does better text fit mean better search?"
  }, {
    "depth": 2,
    "slug": "whats-next",
    "text": "What’s next"
  }, {
    "depth": 2,
    "slug": "footnote-label",
    "text": "Footnotes"
  }];
}
const __usesAstroImage = true;
function _createMdxContent(props) {
  const _components = {
    a: "a",
    "astro-image": "astro-image",
    code: "code",
    em: "em",
    h2: "h2",
    hr: "hr",
    li: "li",
    ol: "ol",
    p: "p",
    pre: "pre",
    section: "section",
    span: "span",
    strong: "strong",
    sup: "sup",
    ul: "ul",
    ...props.components
  }, _component0 = _components["astro-image"];
  return createVNode(Fragment, {
    children: [createVNode(_components.p, {
      children: createVNode(_component0, {
        alt: "A brass balance scale on a wooden desk: a miniature blue sofa on tag 1 weighs more than a miniature oak coffee table on tag 2.",
        src: __0_______images_blog_posts_search_evolution_03_bm25_hero_jpg__
      })
    }), "\n", createVNode(_components.p, {
      children: ["In ", createVNode(_components.a, {
        href: "/blog/search-evolution-ladder-2-meet-the-seller-halfway-on-words",
        target: "_blank",
        rel: "noopener noreferrer",
        children: "Part 2"
      }), ", we made matching more forgiving. Spelling variants, stemming and synonyms now bring in listings that strict matching missed."]
    }), "\n", createVNode(_components.p, {
      children: "As in the earlier parts, we use a marketplace like eBay as our example: sellers write their own listings, and good listings are often gone after a few days. Other businesses work differently, so some of the choices in this part depend on yours."
    }), "\n", createVNode(_components.p, {
      children: "But more candidates also means more listings that only mention the query words in passing. And we still sort newest first."
    }), "\n", createVNode(_components.p, {
      children: "A buyer searches for “blue sofa”. Two listings match:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Blue velvet sofa"
        }), ", posted ten days ago: “Blue velvet sofa, three seats. The sofa is barely used, no stains.”"]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Oak coffee table"
        }), ", posted today: a long description about the wood, the size and the drawers, and somewhere in the middle “it looks great in front of a blue sofa”."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "Both contain “blue” and “sofa”, so both are correct matches. Newest first puts the coffee table on top. The buyer sees a table on top of a sofa search, and our search starts to feel broken again."
    }), "\n", createVNode(_components.p, {
      children: "So matching did its job, both listings belong in the result. What we need now is a better order."
    }), "\n", createVNode(_components.p, {
      children: ["In this part, we keep exactly the same candidates as in Part 2 and only change how we order them. We score each listing by how well its text fits the query, with a formula called ", createVNode(_components.strong, {
        children: "BM25"
      }), createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-1",
          id: "user-content-fnref-1",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "1"
        })
      }), "."]
    }), "\n", createVNode(_components.h2, {
      id: "what-makes-one-listing-fit-the-words-better-than-another",
      children: "What makes one listing fit the words better than another?"
    }), "\n", createVNode(_components.p, {
      children: "Look at the two listings with the eyes of a buyer. We feel right away that the first one is about the query, and the second one only mentions the words in passing."
    }), "\n", createVNode(_components.p, {
      children: "BM25 turns that feeling into three kinds of evidence:"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Rare words count more."
        }), " Almost every listing in a home catalog contains some common word. A word that appears in only a small part of the catalog tells us much more about what a listing is. This is the ", createVNode(_components.strong, {
          children: "inverse document frequency"
        }), ", or IDF", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-2",
            id: "user-content-fnref-2",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "2"
          })
        }), "."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "More mentions help, but less each time."
        }), " A listing that says “sofa” twice is probably more about sofas than one that says it once. Ten times shouldn’t be worth ten times as much, though. The parameter ", createVNode(_components.code, {
          children: "k1"
        }), " controls how fast the extra reward flattens out."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Long listings get less credit per mention."
        }), " A long description has more chances to contain a query word by accident. BM25 compares each listing’s length with the average length in the catalog. The parameter ", createVNode(_components.code, {
          children: "b"
        }), " controls how strong that correction is."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "The sofa listing wins on all three. It repeats the rarer word “sofa”, and it is short. The coffee table says each word once, in a long text."
    }), "\n", createVNode(_components.p, {
      children: createVNode(_component0, {
        alt: "What BM25 counts: rare words like \"sofa\" weigh more than common ones like \"blue\", the score rises with more mentions but flattens, and a mention in a short listing scores higher than in a long one. The sum over the query words is the text fit.",
        src: __1_______images_blog_posts_search_evolution_03_bm25_bm25_signals_jpg__
      })
    }), "\n", createVNode(_components.h2, {
      id: "lets-calculate-it-by-hand",
      children: "Let’s calculate it by hand"
    }), "\n", createVNode(_components.p, {
      children: ["Consider a small catalog of 1,000 listings with an average length of 100 words. Suppose “sofa” appears in 50 listings and “blue” in 200. We use ", createVNode(_components.code, {
        children: "k1 = 1.2"
      }), " and ", createVNode(_components.code, {
        children: "b = 0.75"
      }), ", the usual defaults", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-3",
          id: "user-content-fnref-3",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "3"
        })
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: "BM25 calculates two things for each query word. First, how rare the word is in the whole catalog:"
    }), "\n", createVNode(_components.pre, {
      class: "astro-code github-dark",
      style: {
        backgroundColor: "#24292e",
        color: "#e1e4e8",
        overflowX: "auto"
      },
      tabindex: "0",
      "data-language": "text",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "idf = ln(1 + (N - df + 0.5) / (df + 0.5))"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {})
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "N  = number of listings in the catalog"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "df = number of listings that contain the word"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {})
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "\"sofa\":  ln(1 + (1000 - 50 + 0.5) / (50 + 0.5))   = ln(1 + 18.82) = ln(19.82) ≈ 2.99"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "\"blue\":  ln(1 + (1000 - 200 + 0.5) / (200 + 0.5)) = ln(1 + 3.99)  = ln(4.99)  ≈ 1.61"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "“Sofa” is in four times fewer listings, so a match on it counts almost twice as much."
    }), "\n", createVNode(_components.p, {
      children: ["Second, how much one listing says about the word. It scales the IDF by how often the word appears (", createVNode(_components.code, {
        children: "tf"
      }), ") and how long the listing is:"]
    }), "\n", createVNode(_components.pre, {
      class: "astro-code github-dark",
      style: {
        backgroundColor: "#24292e",
        color: "#e1e4e8",
        overflowX: "auto"
      },
      tabindex: "0",
      "data-language": "text",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "score = idf * tf * (k1 + 1) / (tf + k1 * lengthFactor)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {})
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "lengthFactor = 1 - b + b * length / averageLength"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {})
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "with k1 = 1.2 and b = 0.75:  k1 + 1 = 2.2  and  1 - b = 0.25"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["The ", createVNode(_components.code, {
        children: "lengthFactor"
      }), " is 1 for a listing of average length, smaller for a shorter one and larger for a longer one. The listing score is the sum over all query words. Now let’s put in our two listings:"]
    }), "\n", createVNode(_components.pre, {
      class: "astro-code github-dark",
      style: {
        backgroundColor: "#24292e",
        color: "#e1e4e8",
        overflowX: "auto"
      },
      tabindex: "0",
      "data-language": "text",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "Blue velvet sofa: 20 words, \"sofa\" 2x, \"blue\" 1x"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "  lengthFactor = 0.25 + 0.75 * 20 / 100 = 0.40"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "  \"sofa\":  2.99 * 2 * 2.2 / (2 + 1.2 * 0.40) = 13.14 / 2.48 ≈ 5.30"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "  \"blue\":  1.61 * 1 * 2.2 / (1 + 1.2 * 0.40) =  3.54 / 1.48 ≈ 2.39"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "  text fit                                                 ≈ 7.69"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {})
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "Oak coffee table: 80 words, \"sofa\" 1x, \"blue\" 1x"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "  lengthFactor = 0.25 + 0.75 * 80 / 100 = 0.85"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "  \"sofa\":  2.99 * 1 * 2.2 / (1 + 1.2 * 0.85) =  6.57 / 2.02 ≈ 3.25"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "  \"blue\":  1.61 * 1 * 2.2 / (1 + 1.2 * 0.85) =  3.54 / 2.02 ≈ 1.75"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "  text fit                                                 ≈ 5.00"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "Both listings contain the same query words, and still the one that is about a blue sofa scores higher. Most of the gap comes from “sofa”: it’s the rarer word, the sofa listing says it twice, and its text is short."
    }), "\n", createVNode(_components.p, {
      children: ["Now let’s see what keyword stuffing buys a seller. If our 20-word sofa listing said “sofa” ten times instead of twice, the “sofa” part would rise from 5.30 to about ", createVNode(_components.strong, {
        children: "6.27"
      }), ". So with five times the mentions, the seller gets less than 20% more score. BM25 makes keyword stuffing much less attractive, but the seller still gains a little from it."]
    }), "\n", createVNode(_components.h2, {
      id: "how-many-days-is-a-better-match-worth",
      children: "How many days is a better match worth?"
    }), "\n", createVNode(_components.p, {
      children: "We don’t throw away the date. A fresh listing is more likely to still be available, so we want it to count. But how much should a few days of age be worth?"
    }), "\n", createVNode(_components.p, {
      children: "With raw BM25, we can’t answer that, because BM25 has no fixed upper limit: our sofa scores 7.69, but in a large catalog a query with rarer words can score much higher. Any recency bonus we add is worth a lot for one query and almost nothing for another."
    }), "\n", createVNode(_components.p, {
      children: ["So let’s first put text fit on a fixed scale. Every BM25 word part has an upper limit. When a word repeats more and more, ", createVNode(_components.code, {
        children: "tf * (k1 + 1) / (tf + k1 * lengthFactor)"
      }), " gets closer and closer to ", createVNode(_components.code, {
        children: "k1 + 1"
      }), ", whatever the length. So the best score a query can ever give is known up front, and we can divide by it", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-4",
          id: "user-content-fnref-4",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "4"
        })
      }), ":"]
    }), "\n", createVNode(_components.pre, {
      class: "astro-code github-dark",
      style: {
        backgroundColor: "#24292e",
        color: "#e1e4e8",
        overflowX: "auto"
      },
      tabindex: "0",
      "data-language": "text",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "maxScore = sum over the query words of idf * (k1 + 1)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "         = (2.99 + 1.61) * 2.2 ≈ 10.11"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {})
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "textFit  = bm25 / maxScore          → always between 0 and 1"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {})
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "Blue velvet sofa:  7.69 / 10.11 ≈ 0.76"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "Oak coffee table:  5.00 / 10.11 ≈ 0.50"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "Dividing by the same number doesn’t change the order within a query. It only gives every query the same scale, so a bonus means the same everywhere."
    }), "\n", createVNode(_components.p, {
      children: "Now we can write the trade-off down. We give a listing posted today a freshness bonus of 0.1, and let it halve every week:"
    }), "\n", createVNode(_components.pre, {
      class: "astro-code github-dark",
      style: {
        backgroundColor: "#24292e",
        color: "#e1e4e8",
        overflowX: "auto"
      },
      tabindex: "0",
      "data-language": "text",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "score     = textFit + 0.1 * freshness"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "freshness = 0.5 ^ (ageInDays / 7)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {})
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "Blue velvet sofa, 10 days old:  0.76 + 0.1 * 0.37 ≈ 0.80"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "Oak coffee table, posted today: 0.50 + 0.1 * 1.00 = 0.60"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: createVNode(_component0, {
        alt: "For \"blue sofa\", Part 2 ranks the coffee table from today above the blue velvet sofa from ten days ago. With text fit plus freshness, the sofa ranks first and the coffee table second.",
        src: __2_______images_blog_posts_search_evolution_03_bm25_text_fit_beats_age_jpg__
      })
    }), "\n", createVNode(_components.p, {
      children: "The sofa ranks first, even though the coffee table is ten days newer. And now we can say exactly how much being new is worth:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: ["A listing posted today beats one from ", createVNode(_components.strong, {
          children: "a week ago"
        }), " only if its text fit is at most ", createVNode(_components.strong, {
          children: "0.05"
        }), " lower."]
      }), "\n", createVNode(_components.li, {
        children: ["Against one from ", createVNode(_components.strong, {
          children: "two weeks ago"
        }), ", it may be at most ", createVNode(_components.strong, {
          children: "0.075"
        }), " lower."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "No age difference"
        }), " is ever worth more than 0.1 of text fit."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "So freshness only decides between listings that fit the query about equally well."
    }), "\n", createVNode(_components.p, {
      children: "This formula is also the first time we combine signals with weights, and I think it’s an important step in the series. Each signal lies between 0 and 1, and its weight tells us how much it can move a listing at most. Text fit can move a listing by up to 1, freshness by up to 0.1."
    }), "\n", createVNode(_components.p, {
      children: "In the next parts, more signals join the same way: does the listing match the product type the buyer asked for, does the price fit, is the title any good. Each one gets its own weight:"
    }), "\n", createVNode(_components.pre, {
      class: "astro-code github-dark",
      style: {
        backgroundColor: "#24292e",
        color: "#e1e4e8",
        overflowX: "auto"
      },
      tabindex: "0",
      "data-language": "text",
      children: createVNode(_components.code, {
        children: createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "score = 1.0 * textFit + 0.1 * freshness + w3 * signal3 + w4 * signal4 + ..."
          })
        })
      })
    }), "\n", createVNode(_components.p, {
      children: "Because all signals share the same scale, we can compare the weights directly. A boost with a weight of 0.1 counts as much as being posted today. And once we have many signals, picking the weights by hand gets hard, so later in the series we let data choose them."
    }), "\n", createVNode(_components.p, {
      children: "I chose 0.1 and 7 days for this example. For your own product, you pick them yourself. If good listings sell within days, as on our marketplace, you might want a larger weight or a shorter half-life. A shop with fixed stock might not need a freshness bonus at all. The nice part is that you can now talk about it with your product team in their terms: “a new listing may be this much worse and still win against a week-old one”. Then you test your choice with real users."
    }), "\n", createVNode(_components.p, {
      children: "A text fit of 0.76 also doesn’t mean the listing is 76% relevant. The scale is the same for every query, but the same value can mean a better match for one query than for another."
    }), "\n", createVNode(_components.h2, {
      id: "use-the-same-analyzer-for-the-statistics",
      children: "Use the same analyzer for the statistics"
    }), "\n", createVNode(_components.p, {
      children: "BM25 depends on counts: how many listings contain a word, how often a listing repeats it, and how long the listing is. The devil is in the detail here."
    }), "\n", createVNode(_components.p, {
      children: ["The counts must use the same text processing as the query. In Part 2, the query “lighting” becomes the stem ", createVNode(_components.code, {
        children: "light"
      }), ". If the index counted the document frequency of “lighting” instead of ", createVNode(_components.code, {
        children: "light"
      }), ", BM25 would give the word the wrong weight."]
    }), "\n", createVNode(_components.p, {
      children: "The same is true for length. If the index stores both the normalized word and its stem, as we did in Part 2, a listing’s analyzed length can be longer than its word count. That’s fine, as long as the query side and the index side count the same way."
    }), "\n", createVNode(_components.p, {
      children: "And a live catalog changes every minute. A word that suddenly appears in thousands of new listings should lose some of its rarity weight. So you need a plan for when to update these statistics."
    }), "\n", createVNode(_components.h2, {
      id: "does-better-text-fit-mean-better-search",
      children: "Does better text fit mean better search?"
    }), "\n", createVNode(_components.p, {
      children: ["In the ", createVNode(_components.a, {
        href: "https://search-evolution-explorer.sebastiansigl.com/search?level=level-1-lexical",
        target: "_blank",
        rel: "noopener noreferrer",
        children: "companion app"
      }), ", BM25 raises mean ", createVNode(_components.strong, {
        children: "NDCG@10 from 0.421 to 0.536"
      }), " across the 246 judged queries. And we didn’t add a single new candidate. We only changed the order."]
    }), "\n", createVNode(_components.p, {
      children: ["This is why we ", createVNode(_components.a, {
        href: "/blog/search-evolution-ladder-0-measure-before-you-rank",
        target: "_blank",
        rel: "noopener noreferrer",
        children: "measure before we rank"
      }), ". Without the judged queries, we couldn’t tell if a gain came from finding new listings or from moving good ones up."]
    }), "\n", createVNode(_components.p, {
      children: "Still, BM25 only counts words. It doesn’t know what the buyer wants:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "It doesn’t know the product type."
        }), " A search for “lamp” scores a lamp and a lamp shade similarly, because both say “lamp”."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "It doesn’t know which meaning of a word the buyer wants."
        }), " Remember “bathroom lighting” from Part 2: stemming turns it into ", createVNode(_components.code, {
          children: "light"
        }), ", so a light blue bathroom towel matches. If the towel’s description is short, BM25 can rank it above a bathroom ceiling light, because both listings contain the same words."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "It ignores word order and closeness."
        }), " With the same counts and length, “table lamp” and “lamp table” get the same score, and so does a listing where the two words are far apart. Features such as word proximity, or how much of the query the title covers, get us closer to what the buyer means. We come back to them in a later part."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "It can’t rank what isn’t there."
        }), " A typo like “sofq” matches no listing, so BM25 has nothing to score."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "When I look at queries that got worse, I usually find one of these cases. Then I decide which one hurts my users most, and fix that first."
    }), "\n", createVNode(_components.h2, {
      id: "whats-next",
      children: "What’s next"
    }), "\n", createVNode(_components.p, {
      children: "We now order the candidates by how well their text fits the query, and the blue sofa finally beats the coffee table."
    }), "\n", createVNode(_components.p, {
      children: "But BM25 can only score listings that matching lets through. In Part 4, we take on the typo. When a buyer types “sofq”, we want to find the word they meant before matching even starts."
    }), "\n", createVNode(_components.p, {
      children: ["Try the ", createVNode(_components.a, {
        href: "https://search-evolution-explorer.sebastiansigl.com/search?level=level-1-lexical",
        target: "_blank",
        rel: "noopener noreferrer",
        children: "BM25 chapter in the companion app"
      }), ". Search for ", createVNode(_components.a, {
        href: "https://search-evolution-explorer.sebastiansigl.com/search?q=blue+sofa&level=level-1-lexical",
        target: "_blank",
        rel: "noopener noreferrer",
        children: "“blue sofa”"
      }), " or ", createVNode(_components.a, {
        href: "https://search-evolution-explorer.sebastiansigl.com/search?q=bathroom+lighting&level=level-1-lexical",
        target: "_blank",
        rel: "noopener noreferrer",
        children: "“bathroom lighting”"
      }), ", compare the order with the normalization chapter, and look at the ", createVNode(_components.a, {
        href: "https://search-evolution-explorer.sebastiansigl.com/level/level-1-lexical",
        target: "_blank",
        rel: "noopener noreferrer",
        children: "code"
      }), " to see the formula in about 30 lines."]
    }), "\n", createVNode(_components.p, {
      children: "Happy searching :)"
    }), "\n", createVNode(_components.hr, {}), "\n", createVNode(_components.section, {
      "data-footnotes": "",
      class: "footnotes",
      children: [createVNode(_components.h2, {
        class: "sr-only",
        id: "footnote-label",
        children: "Footnotes"
      }), "\n", createVNode(_components.ol, {
        children: ["\n", createVNode(_components.li, {
          id: "user-content-fn-1",
          children: ["\n", createVNode(_components.p, {
            children: ["Stephen Robertson, Hugo Zaragoza. “The Probabilistic Relevance Framework: BM25 and Beyond”. ", createVNode(_components.em, {
              children: "Foundations and Trends in Information Retrieval"
            }), ", 2009. ", createVNode(_components.a, {
              href: "https://doi.org/10.1561/1500000019",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "https://doi.org/10.1561/1500000019"
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-1",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 1",
              class: "data-footnote-backref",
              children: "↩"
            })]
          }), "\n"]
        }), "\n", createVNode(_components.li, {
          id: "user-content-fn-2",
          children: ["\n", createVNode(_components.p, {
            children: ["Karen Spärck Jones. “A statistical interpretation of term specificity and its application in retrieval”. ", createVNode(_components.em, {
              children: "Journal of Documentation"
            }), ", 1972. ", createVNode(_components.a, {
              href: "https://doi.org/10.1108/eb026526",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "https://doi.org/10.1108/eb026526"
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-2",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 2",
              class: "data-footnote-backref",
              children: "↩"
            })]
          }), "\n"]
        }), "\n", createVNode(_components.li, {
          id: "user-content-fn-3",
          children: ["\n", createVNode(_components.p, {
            children: ["Christopher D. Manning, Prabhakar Raghavan, Hinrich Schütze. ", createVNode(_components.em, {
              children: "Introduction to Information Retrieval"
            }), ". Cambridge University Press, 2008. §11.4.3 “Okapi BM25: a non-binary model”. ", createVNode(_components.a, {
              href: "https://doi.org/10.1017/CBO9780511809071",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "https://doi.org/10.1017/CBO9780511809071"
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-3",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 3",
              class: "data-footnote-backref",
              children: "↩"
            })]
          }), "\n"]
        }), "\n", createVNode(_components.li, {
          id: "user-content-fn-4",
          children: ["\n", createVNode(_components.p, {
            children: ["The limit follows from the saturating term-frequency part of BM25, which approaches ", createVNode(_components.code, {
              children: "k1 + 1"
            }), " as ", createVNode(_components.code, {
              children: "tf"
            }), " grows. For other ways to put scores on a 0-to-1 scale, such as min-max normalization per result list: Mark Montague, Javed A. Aslam. “Relevance score normalization for metasearch”. In ", createVNode(_components.em, {
              children: "CIKM 2001"
            }), ". ", createVNode(_components.a, {
              href: "https://doi.org/10.1145/502585.502657",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "https://doi.org/10.1145/502585.502657"
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-4",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 4",
              class: "data-footnote-backref",
              children: "↩"
            })]
          }), "\n"]
        }), "\n"]
      }), "\n"]
    })]
  });
}
function MDXContent(props = {}) {
  const {wrapper: MDXLayout} = props.components || ({});
  return MDXLayout ? createVNode(MDXLayout, {
    ...props,
    children: createVNode(_createMdxContent, {
      ...props
    })
  }) : _createMdxContent(props);
}

const url = "src/content/blog/search-evolution-ladder-3-rank-by-text-fit.mdx";
const file = "/home/user/personal-website/src/content/blog/search-evolution-ladder-3-rank-by-text-fit.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$Image },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/home/user/personal-website/src/content/blog/search-evolution-ladder-3-rank-by-text-fit.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
