import { F as Fragment, _ as __astro_tag_component__, g as createVNode } from './astro/server_6_o1h4tw.mjs';
import { $ as $$Image } from './_astro_assets_CvBBSDSj.mjs';
import __0_______images_blog_posts_search_evolution_02_normalization_hero_jpg__ from './hero_MMdIQ0rO.mjs';
import __1_______images_blog_posts_search_evolution_02_normalization_group_lookup_jpg__ from './group-lookup_Bn4dJXnZ.mjs';
import __2_______images_blog_posts_search_evolution_02_normalization_recall_vs_recency_jpg__ from './recall-vs-recency_D7CWY2W6.mjs';
import 'clsx';

const frontmatter = {
  "title": "The Search Evolution Ladder, Part 2: Meet the Seller Halfway on Words",
  "pubDate": "2026-11-01",
  "description": "How spelling variants, stemming and synonyms connect what buyers type with what sellers write, and why finding more listings can also bring in the wrong ones.",
  "category": "tech",
  "slug": "search-evolution-ladder-2-meet-the-seller-halfway-on-words",
  "readingTimeInMinutes": 6,
  "appLink": "https://search-evolution-explorer.sebastiansigl.com/",
  "infographicLink": "/infographics/search-evolution-ladder-2-meet-the-seller-halfway-on-words.html",
  "podcastLink": "https://notebook.google.com/notebook/16706560-55b4-4876-9f87-752228013e8e/artifact/6fcd6b84-e93e-4298-8aad-3dbc29204b6c",
  "heroImage": "/src/images/blog/posts/search-evolution/02-normalization/hero.jpg"
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "three-ways-the-same-thing-gets-written-differently",
    "text": "Three ways the same thing gets written differently"
  }, {
    "depth": 2,
    "slug": "turn-each-query-word-into-a-group-of-alternatives",
    "text": "Turn each query word into a group of alternatives"
  }, {
    "depth": 2,
    "slug": "what-happens-at-index-time-vs-query-time",
    "text": "What happens at index time vs. query time?"
  }, {
    "depth": 2,
    "slug": "a-synonym-rule-is-a-product-decision",
    "text": "A synonym rule is a product decision"
  }, {
    "depth": 2,
    "slug": "more-matches-but-not-every-query-gets-better",
    "text": "More matches, but not every query gets better"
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
    section: "section",
    strong: "strong",
    sup: "sup",
    ul: "ul",
    ...props.components
  }, _component0 = _components["astro-image"];
  return createVNode(Fragment, {
    children: [createVNode(_components.p, {
      children: createVNode(_component0, {
        alt: "Three index cards on a wooden desk: sofa and couch clipped together with twine, and mid-century = midcentury next to them, connected to miniature sofas on numbered paper tags.",
        src: __0_______images_blog_posts_search_evolution_02_normalization_hero_jpg__
      })
    }), "\n", createVNode(_components.p, {
      children: ["In ", createVNode(_components.a, {
        href: "/blog/search-evolution-ladder-1-find-the-words-sort-by-date",
        target: "_blank",
        rel: "noopener noreferrer",
        children: "Part 1"
      }), ", we built our first search: look up the query words in an inverted index, require all of them to appear, and sort the matches newest first."]
    }), "\n", createVNode(_components.p, {
      children: "We also saw where that strict matching struggles. A buyer searches for “blue sofa”, and a listing titled “Blue couch” posted this morning never even becomes a candidate. Neither does a search for “blue sofas” if the seller only wrote “Blue sofa”."
    }), "\n", createVNode(_components.p, {
      children: "So far, we’ve left that problem to the buyer. When the results look thin, they have to guess which words the seller might have used and search again."
    }), "\n", createVNode(_components.p, {
      children: ["We can do that work for them. In this part, we’ll relax exact-word matching with three rules: ", createVNode(_components.strong, {
        children: "spelling variants"
      }), ", ", createVNode(_components.strong, {
        children: "stemming"
      }), " and ", createVNode(_components.strong, {
        children: "synonyms"
      }), ". We’ll keep the newest-first ordering untouched so we can see what changing the matching rule does on its own."]
    }), "\n", createVNode(_components.h2, {
      id: "three-ways-the-same-thing-gets-written-differently",
      children: "Three ways the same thing gets written differently"
    }), "\n", createVNode(_components.p, {
      children: "When buyers and sellers miss each other on words, it usually happens in one of three ways."
    }), "\n", createVNode(_components.p, {
      children: ["First, ", createVNode(_components.strong, {
        children: "spelling and spacing variants"
      }), ". One person writes “mid-century”, another writes “mid century”, and a third writes “midcentury”. After basic tokenization removes punctuation, “mid-century” and “mid century” both become two tokens (", createVNode(_components.code, {
        children: "mid"
      }), " and ", createVNode(_components.code, {
        children: "century"
      }), "), while “midcentury” is one token (", createVNode(_components.code, {
        children: "midcentury"
      }), "). Without a rule that normalizes them to the same form, they won’t match each other", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-1",
          id: "user-content-fnref-1",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "1"
        })
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: ["Second, ", createVNode(_components.strong, {
        children: "word endings"
      }), ". A buyer searches for “blue sofas” or “bathroom lighting”, while the seller wrote “Blue sofa” or “Bathroom ceiling light”. In English, plurals and suffixes like ", createVNode(_components.code, {
        children: "-s"
      }), ", ", createVNode(_components.code, {
        children: "-es"
      }), " and ", createVNode(_components.code, {
        children: "-ing"
      }), " change the surface word without changing the core meaning. ", createVNode(_components.strong, {
        children: "Stemming"
      }), " strips common endings with a rule-based algorithm so related forms meet on the same stem: “sofas” becomes “sofa”, and “lighting” becomes “light”", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-2",
          id: "user-content-fnref-2",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "2"
        })
      }), ". A stem doesn’t even have to be a real dictionary word: “midcentury” becomes ", createVNode(_components.code, {
        children: "midcenturi"
      }), ", and that’s fine as long as both sides produce the same token."]
    }), "\n", createVNode(_components.p, {
      children: ["Third, ", createVNode(_components.strong, {
        children: "synonyms"
      }), ". “Couch” and “sofa” share no letters, so no spelling or suffix rule can connect them. Neither do “carpet” and “rug”. For these, we need an explicit list of equivalent words."]
    }), "\n", createVNode(_components.p, {
      children: ["Before running these rules, we also drop common ", createVNode(_components.strong, {
        children: "stop words"
      }), " such as “the”, “a”, “of” and “in”", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-3",
          id: "user-content-fnref-3",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "3"
        })
      }), ". In a search that requires every query word, leaving stop words in would reject good listings just because the seller didn’t write “in” or “the”. Dropping them works well for product queries, though it has a cost when phrases like “the who” or “to be or not to be” matter."]
    }), "\n", createVNode(_components.h2, {
      id: "turn-each-query-word-into-a-group-of-alternatives",
      children: "Turn each query word into a group of alternatives"
    }), "\n", createVNode(_components.p, {
      children: "Once a single query word can match more than one token, we need to be clear about how multi-word queries work."
    }), "\n", createVNode(_components.p, {
      children: ["Suppose someone searches for “blue couch”, and we expand “couch” to include “sofa”. We don’t want listings that contain ", createVNode(_components.em, {
        children: "any"
      }), " of ", createVNode(_components.code, {
        children: "blue"
      }), ", ", createVNode(_components.code, {
        children: "couch"
      }), " or ", createVNode(_components.code, {
        children: "sofa"
      }), ". That would return red sofas and blue lamps. We still want every part of the buyer’s query to be satisfied."]
    }), "\n", createVNode(_components.p, {
      children: ["So each query word becomes a ", createVNode(_components.strong, {
        children: "group of alternatives"
      }), ":"]
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: ["Group 1: ", createVNode(_components.code, {
          children: "[\"blue\"]"
        })]
      }), "\n", createVNode(_components.li, {
        children: ["Group 2: ", createVNode(_components.code, {
          children: "[\"couch\", \"sofa\"]"
        })]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["A listing must match ", createVNode(_components.strong, {
        children: "at least one word in every group"
      }), ". That means we combine postings lists with ", createVNode(_components.strong, {
        children: "OR (union)"
      }), " inside each group, and combine the groups with ", createVNode(_components.strong, {
        children: "AND (intersection)"
      }), ". Expanding “couch” does not make “blue” optional."]
    }), "\n", createVNode(_components.p, {
      children: "Suppose our catalog has four listings: a barely used blue sofa, a blue couch, a red sofa whose description mentions buying a blue one, and a blue lamp."
    }), "\n", createVNode(_components.p, {
      children: createVNode(_component0, {
        alt: "For the query \"blue couch\", Group 1 looks up blue (12, 35, 88, 91) and Group 2 unions couch (88) and sofa (12, 91) into 12, 88, 91. Intersecting both groups keeps the blue sofa, the blue couch and the red sofa, and excludes the blue lamp.",
        src: __1_______images_blog_posts_search_evolution_02_normalization_group_lookup_jpg__
      })
    }), "\n", createVNode(_components.p, {
      children: "In Part 1, a search for “blue couch” matched only the blue couch. With “couch” expanded to include “sofa”, the seating group finds the blue couch, the blue sofa and the red sofa. Intersecting that group with “blue” keeps all three, while still excluding the blue lamp."
    }), "\n", createVNode(_components.h2, {
      id: "what-happens-at-index-time-vs-query-time",
      children: "What happens at index time vs. query time?"
    }), "\n", createVNode(_components.p, {
      children: "For the query and the listing to meet, both sides have to speak the same normalized language."
    }), "\n", createVNode(_components.p, {
      children: ["When we build the index (", createVNode(_components.strong, {
        children: "index time"
      }), "), we normalize spelling variants and store both the original word and its stem for every listing. A listing that says “sofas” is indexed under both ", createVNode(_components.code, {
        children: "sofas"
      }), " and ", createVNode(_components.code, {
        children: "sofa"
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: ["Why store both? Because it lets us decide at ", createVNode(_components.strong, {
        children: "query time"
      }), " whether stemming is switched on. If stemming is off, a query for “sofa” still matches listings that literally wrote “sofa”. If stemming is on, it also reaches listings that wrote “sofas”."]
    }), "\n", createVNode(_components.p, {
      children: ["Synonyms, on the other hand, are expanded ", createVNode(_components.strong, {
        children: "only at query time"
      }), createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-4",
          id: "user-content-fnref-4",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "4"
        })
      }), ". When the seller writes “Blue sofa”, we index ", createVNode(_components.code, {
        children: "blue"
      }), " and ", createVNode(_components.code, {
        children: "sofa"
      }), ". We don’t write ", createVNode(_components.code, {
        children: "couch"
      }), " into the index. Instead, when the buyer searches for “couch”, the query expands to look up both ", createVNode(_components.code, {
        children: "couch"
      }), " and ", createVNode(_components.code, {
        children: "sofa"
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: "That’s a practical engineering trade-off:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: ["Expanding synonyms at ", createVNode(_components.strong, {
          children: "query time"
        }), " keeps the index smaller and lets us add, fix or remove a bad synonym rule immediately, without reindexing millions of listings."]
      }), "\n", createVNode(_components.li, {
        children: "The price is that query time does slightly more work: it looks up and unions more postings lists. And for multi-word synonyms, query-time expansion can get tricky when scoring relies on how rare a word is across the catalog."
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "a-synonym-rule-is-a-product-decision",
      children: "A synonym rule is a product decision"
    }), "\n", createVNode(_components.p, {
      children: ["A small synonym table like ", createVNode(_components.code, {
        children: "sofa ↔ couch"
      }), " and ", createVNode(_components.code, {
        children: "rug ↔ carpet"
      }), " looks harmless. Building one for a whole marketplace is much harder, because two words are rarely interchangeable in every context."]
    }), "\n", createVNode(_components.p, {
      children: "Even in furniture, a buyer searching for “sofa” might be happy with a couch, while a buyer searching for “couch cover” wants an accessory, not a piece of furniture. And what about “sofa” and “sectional”, or “sofa” and “daybed”? Some buyers treat them as alternatives; others will feel the search doesn’t understand what they asked for."
    }), "\n", createVNode(_components.p, {
      children: "How do teams discover which words to connect? User behavior is a great starting point:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: ["If many users search for one word, don’t click anything, and immediately rephrase to another word, that pair is a candidate", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-5",
            id: "user-content-fnref-5",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "5"
          })
        }), "."]
      }), "\n", createVNode(_components.li, {
        children: "If two different queries consistently lead to clicks on the same listings, they may express the same intent."
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "But behavior is a hint, not proof. A buyer who searches for “sofa” and then “coffee table” didn’t just invent a synonym. They moved on to the next item in their living room. And a listing that gets clicked for two queries might simply be cheap or sitting at rank one."
    }), "\n", createVNode(_components.p, {
      children: ["Use logs and language models to ", createVNode(_components.em, {
        children: "propose"
      }), " synonym candidates, then have a human review them before they go live. Keep a clear owner for the table, and record example queries where a rule helps alongside queries where it shouldn’t fire."]
    }), "\n", createVNode(_components.h2, {
      id: "more-matches-but-not-every-query-gets-better",
      children: "More matches, but not every query gets better"
    }), "\n", createVNode(_components.p, {
      children: ["When we turn on spelling variants, stemming and synonyms in the ", createVNode(_components.a, {
        href: "https://search-evolution-explorer.sebastiansigl.com/",
        target: "_blank",
        rel: "noopener noreferrer",
        children: "companion app"
      }), ", mean ", createVNode(_components.strong, {
        children: "NDCG@10 rises from 0.393 to 0.421"
      }), " across the 246 judged queries."]
    }), "\n", createVNode(_components.p, {
      children: "On average, meeting the seller halfway helps. Queries like “mid century modern”, which found nothing when the query and index treated the hyphen differently, now find matching listings."
    }), "\n", createVNode(_components.p, {
      children: "Still, some queries get worse. Why would finding more words hurt a search? Two reasons show up right away:"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Stemming and synonyms can merge different meanings."
        }), " Suppose someone searches for “bathroom lighting”. Stemming turns “lighting” into ", createVNode(_components.code, {
          children: "light"
        }), ". That matches a bathroom ceiling light, which we want, but it also matches a light blue bathroom towel. Outside this example, an English stemmer will also merge “universe” and “universal” into ", createVNode(_components.code, {
          children: "univers"
        }), createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-2",
            id: "user-content-fnref-2-2",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "2"
          })
        }), "."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Our ordering is still newest first."
        }), " Whenever we broaden matching, we admit more candidates into the pool. Some are the exact products we missed in Part 1. Others are weak matches that only share a stem or a loose synonym. Because we still sort purely by date, a weak new match posted today jumps straight above a relevant listing posted ten days ago."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: createVNode(_component0, {
        alt: "For the query \"bathroom lighting\", stemming turns \"lighting\" into \"light\". Both the bathroom ceiling light from ten days ago and the light blue bathroom towel posted today match. Sorted newest first, the towel comes first and the ceiling light second.",
        src: __2_______images_blog_posts_search_evolution_02_normalization_recall_vs_recency_jpg__
      })
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.strong, {
        children: "Broadening matching increases recall, but without a relevance score it can push good results down."
      })
    }), "\n", createVNode(_components.h2, {
      id: "whats-next",
      children: "What’s next"
    }), "\n", createVNode(_components.p, {
      children: "We’ve made our matching much more forgiving. Buyers no longer have to guess whether a seller wrote “sofa”, “sofas” or “couch”, or whether “mid-century” has a hyphen."
    }), "\n", createVNode(_components.p, {
      children: "Now our candidate set is larger, and our newest-first sorting is showing its limits. When hundreds of listings match, we need a way to tell which ones are actually about the buyer’s query, and which ones only mention the words in passing."
    }), "\n", createVNode(_components.p, {
      children: ["In Part 3, we keep this exact same candidate set and replace pure recency ordering with ", createVNode(_components.strong, {
        children: "BM25"
      }), ", a text-ranking formula that weighs how rare a query word is, how often a listing repeats it, and how long the listing is."]
    }), "\n", createVNode(_components.p, {
      children: ["Try the ", createVNode(_components.a, {
        href: "https://search-evolution-explorer.sebastiansigl.com/search?level=level-1-normalization",
        target: "_blank",
        rel: "noopener noreferrer",
        children: "normalization chapter in the companion app"
      }), ". Search for ", createVNode(_components.a, {
        href: "https://search-evolution-explorer.sebastiansigl.com/search?q=carpet&level=level-1-normalization",
        target: "_blank",
        rel: "noopener noreferrer",
        children: "“carpet”"
      }), " or ", createVNode(_components.a, {
        href: "https://search-evolution-explorer.sebastiansigl.com/search?q=mid+century+modern&level=level-1-normalization",
        target: "_blank",
        rel: "noopener noreferrer",
        children: "“mid century modern”"
      }), ", and toggle the three levers—variants, stemming and synonyms—on and off to see which listings enter the candidate set and which ones take the top spots."]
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
            children: ["Christopher D. Manning, Prabhakar Raghavan, Hinrich Schütze. ", createVNode(_components.em, {
              children: "Introduction to Information Retrieval"
            }), ". Cambridge University Press, 2008. §2.2.3 “Normalization (equivalence classing of terms)”. ", createVNode(_components.a, {
              href: "https://doi.org/10.1017/CBO9780511809071",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "https://doi.org/10.1017/CBO9780511809071"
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
            children: ["Manning et al. 2008, §2.2.4 “Stemming and lemmatization”. ", createVNode(_components.a, {
              href: "https://doi.org/10.1017/CBO9780511809071",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "https://doi.org/10.1017/CBO9780511809071"
            }), "; Martin F. Porter. “An algorithm for suffix stripping”. ", createVNode(_components.em, {
              children: "Program"
            }), ", 1980. ", createVNode(_components.a, {
              href: "https://doi.org/10.1108/eb046814",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "https://doi.org/10.1108/eb046814"
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-2",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 2",
              class: "data-footnote-backref",
              children: "↩"
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-2-2",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 2-2",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "2"
              })]
            })]
          }), "\n"]
        }), "\n", createVNode(_components.li, {
          id: "user-content-fn-3",
          children: ["\n", createVNode(_components.p, {
            children: ["Manning et al. 2008, §2.2.2 “Dropping common terms: stop words”. ", createVNode(_components.a, {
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
            children: ["Claudio Carpineto, Giovanni Romano. “A Survey of Automatic Query Expansion in Information Retrieval”. ", createVNode(_components.em, {
              children: "ACM Computing Surveys"
            }), ", 2012. ", createVNode(_components.a, {
              href: "https://doi.org/10.1145/2071389.2071390",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "https://doi.org/10.1145/2071389.2071390"
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-4",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 4",
              class: "data-footnote-backref",
              children: "↩"
            })]
          }), "\n"]
        }), "\n", createVNode(_components.li, {
          id: "user-content-fn-5",
          children: ["\n", createVNode(_components.p, {
            children: ["Rosie Jones et al. “Generating query substitutions”. In ", createVNode(_components.em, {
              children: "WWW 2006"
            }), ". ", createVNode(_components.a, {
              href: "https://doi.org/10.1145/1135777.1135835",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "https://doi.org/10.1145/1135777.1135835"
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-5",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 5",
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

const url = "src/content/blog/search-evolution-ladder-2-meet-the-seller-halfway-on-words.mdx";
const file = "/home/user/personal-website/src/content/blog/search-evolution-ladder-2-meet-the-seller-halfway-on-words.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$Image },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/home/user/personal-website/src/content/blog/search-evolution-ladder-2-meet-the-seller-halfway-on-words.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
