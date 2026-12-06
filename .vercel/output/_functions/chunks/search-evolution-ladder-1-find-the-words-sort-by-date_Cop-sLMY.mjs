import { F as Fragment, _ as __astro_tag_component__, g as createVNode } from './astro/server_6_o1h4tw.mjs';
import { $ as $$Image } from './_astro_assets_CvBBSDSj.mjs';
import __0_______images_blog_posts_search_evolution_01_recency_hero_jpg__ from './hero_BHO_qyVp.mjs';
import __1_______images_blog_posts_search_evolution_01_recency_inverted_index_jpg__ from './inverted-index_CfsGpiWQ.mjs';
import __2_______images_blog_posts_search_evolution_01_recency_matching_then_ordering_jpg__ from './matching-then-ordering_BOr9KSiB.mjs';
import 'clsx';

const frontmatter = {
  "title": "The Search Evolution Ladder, Part 1: Find the Words, Then Sort by Date",
  "pubDate": "2026-10-24",
  "description": "How an inverted index finds matching listings, why newest first can be a useful starting point, and what this simple search misses.",
  "category": "tech",
  "slug": "search-evolution-ladder-1-find-the-words-sort-by-date",
  "readingTimeInMinutes": 6,
  "appLink": "https://search-evolution-explorer.sebastiansigl.com/",
  "infographicLink": "/infographics/search-evolution-ladder-1-find-the-words-sort-by-date.html",
  "podcastLink": "https://notebook.google.com/notebook/012abd41-828d-41e8-a3d6-55dc21969403/artifact/811b98a8-f912-43a8-82e3-1d3b61780550",
  "heroImage": "/src/images/blog/posts/search-evolution/01-recency/hero.jpg"
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "find-the-words-without-reading-everything",
    "text": "Find the words without reading everything"
  }, {
    "depth": 2,
    "slug": "what-does-contains-the-words-actually-mean",
    "text": "What does “contains the words” actually mean?"
  }, {
    "depth": 2,
    "slug": "the-results-we-never-get-to-rank",
    "text": "The results we never get to rank"
  }, {
    "depth": 2,
    "slug": "put-the-newest-match-first",
    "text": "Put the newest match first"
  }, {
    "depth": 2,
    "slug": "when-newest-first-is-useful",
    "text": "When newest first is useful"
  }, {
    "depth": 2,
    "slug": "keep-a-baseline-you-can-learn-from",
    "text": "Keep a baseline you can learn from"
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
    table: "table",
    tbody: "tbody",
    td: "td",
    th: "th",
    thead: "thead",
    tr: "tr",
    ...props.components
  }, _component0 = _components["astro-image"];
  return createVNode(Fragment, {
    children: [createVNode(_components.p, {
      children: createVNode(_component0, {
        alt: "Three index cards on a wooden desk labelled sofa, couch and lamp. Strings run from each card to numbered paper tags with miniature sofas and lamps.",
        src: __0_______images_blog_posts_search_evolution_01_recency_hero_jpg__
      })
    }), "\n", createVNode(_components.p, {
      children: ["In ", createVNode(_components.a, {
        href: "/blog/search-evolution-ladder-0-measure-before-you-rank",
        target: "_blank",
        rel: "noopener noreferrer",
        children: "Part 0"
      }), ", we wrote down what a good result means and learned how to measure a ranking with NDCG. Now let’s build our first search."]
    }), "\n", createVNode(_components.p, {
      children: "We’ll start with something simple: find listings that contain the query words, then put the newest ones first. The poor man’s recency search."
    }), "\n", createVNode(_components.p, {
      children: "That might sound too simple. But imagine checking a marketplace every morning for a used bike. You already looked through yesterday’s listings. What you want to know is what arrived overnight. Newest first makes sense."
    }), "\n", createVNode(_components.p, {
      children: "Now imagine you need a particular replacement part. A listing from three months ago might be exactly right. Something posted five minutes ago might be useless."
    }), "\n", createVNode(_components.p, {
      children: "Both are reasonable ways to use search. They just ask different things of the result order."
    }), "\n", createVNode(_components.p, {
      children: ["Before we make search smarter, we need to understand two jobs: ", createVNode(_components.strong, {
        children: "which listings get into the results"
      }), ", and ", createVNode(_components.strong, {
        children: "which ones appear at the top"
      }), "."]
    }), "\n", createVNode(_components.h2, {
      id: "find-the-words-without-reading-everything",
      children: "Find the words without reading everything"
    }), "\n", createVNode(_components.p, {
      children: "Suppose we have millions of listings and someone searches for “blue sofa”."
    }), "\n", createVNode(_components.p, {
      children: "We could read every title and description, check whether both words appear, and keep the matches. It would work. But when the next person searches for “wooden table”, we’d read all of them again."
    }), "\n", createVNode(_components.p, {
      children: "Most of that work is unnecessary. We already had the text when the seller published the listing. We just need to store it in a structure that answers “which listings contain this word?” directly."
    }), "\n", createVNode(_components.p, {
      children: ["That’s the idea behind an ", createVNode(_components.strong, {
        children: "inverted index"
      }), createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-1",
          id: "user-content-fnref-1",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "1"
        })
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: "Normally, we think of a listing as pointing to its words. A listing “blue sofa comfortable” contains “blue”, “sofa” and “comfortable”. An inverted index turns that relationship around: each word points to the listings that contain it."
    }), "\n", createVNode(_components.p, {
      children: ["Each collection of listing IDs is called a ", createVNode(_components.strong, {
        children: "postings list"
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: "For “blue sofa”, we look up “blue” and “sofa”. So we operate on sets and can use set operations. For example, if we require both words, we keep the IDs that appear in both lists, which is called an intersection."
    }), "\n", createVNode(_components.p, {
      children: "Postings lists are sorted by listing ID, so we can walk both lists side by side in a single pass. The work grows with the length of the two lists, not with the size of the catalog."
    }), "\n", createVNode(_components.p, {
      children: createVNode(_component0, {
        alt: "Four listings: #12 Blue sofa, #35 Blue lamp, #88 Blue corner sofa and #91 Red sofa. The word \"blue\" points to 12, 35 and 88, and \"sofa\" points to 12, 88 and 91. For the query \"blue sofa\", only 12 and 88 appear in both lists.",
        src: __1_______images_blog_posts_search_evolution_01_recency_inverted_index_jpg__
      })
    }), "\n", createVNode(_components.p, {
      children: ["We haven’t decided whether one listing is better than another. We only know that both passed our matching rule. They are now ", createVNode(_components.strong, {
        children: "candidates"
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: ["This splits the work into two phases. At ", createVNode(_components.strong, {
        children: "index time"
      }), ", we process the text when a listing is published or updated. At ", createVNode(_components.strong, {
        children: "query time"
      }), ", we only look up words and combine their postings lists."]
    }), "\n", createVNode(_components.p, {
      children: ["Common words can still produce enormous lists. Production engines compress them and store skip pointers to jump over IDs that can’t match. When several words are required, one smart optimization is starting with the rarest one to reduce work: it gives us fewer candidates to check against the others", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-2",
          id: "user-content-fnref-2",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "2"
        })
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: "For now, the main idea is enough. We no longer read every listing’s text at query time."
    }), "\n", createVNode(_components.h2, {
      id: "what-does-contains-the-words-actually-mean",
      children: "What does “contains the words” actually mean?"
    }), "\n", createVNode(_components.p, {
      children: "Let’s stay with “blue sofa”."
    }), "\n", createVNode(_components.p, {
      children: ["Before looking anything up, a search engine breaks text into searchable units called ", createVNode(_components.strong, {
        children: "tokens"
      }), ". In a simple setup, those are roughly words and numbers. We usually normalize them too, for example by turning “Blue” into “blue”, so capitalization doesn’t prevent a match."]
    }), "\n", createVNode(_components.p, {
      children: ["The devil is in the detail. Is “second-hand” one token or two? What happens to an apostrophe? Different languages need different decisions. German writes “Ecksofa” as one word where English writes “corner sofa”, so a search for “sofa” misses it unless we split compounds", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-3",
          id: "user-content-fnref-3",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "3"
        })
      }), ". The query and the listing text need compatible processing, or we can miss matches and our search starts to feel broken."]
    }), "\n", createVNode(_components.p, {
      children: "For this first step, we’ll keep the rule simple: every query token must appear in the listing."
    }), "\n", createVNode(_components.p, {
      children: "That sounds sensible, but notice what it does and doesn’t promise."
    }), "\n", createVNode(_components.p, {
      children: "A listing titled “Blue sofa, barely used” matches, and for the right reason. A listing titled “Red sofa” with the description “Selling this because we bought a blue one.” matches too, because a search that indexes titles and descriptions finds both “blue” and “sofa”. But only one is a blue sofa."
    }), "\n", createVNode(_components.p, {
      children: ["Finding words doesn’t tell us how those words relate to each other. Requiring them to appear next to each other would be a phrase query, which needs information about their positions. An inverted index can store positions, but a basic word-to-ID lookup doesn’t", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-4",
          id: "user-content-fnref-4",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "4"
        })
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: "Even phrase matching is not a solution that makes all searches work. A listing titled “Blue sofa cover” contains the exact phrase “blue sofa”, which is a very different search intent."
    }), "\n", createVNode(_components.p, {
      children: ["This is an early lesson in search: ", createVNode(_components.strong, {
        children: "a text match is evidence of relevance, not proof of it."
      })]
    }), "\n", createVNode(_components.h2, {
      id: "the-results-we-never-get-to-rank",
      children: "The results we never get to rank"
    }), "\n", createVNode(_components.p, {
      children: "Exact-token matching has another weakness. Buyers and sellers don’t always use the same words."
    }), "\n", createVNode(_components.p, {
      children: "A buyer searches for “couch”. The seller wrote “sofa”. Both mean the same thing in this situation, but our index has separate entries for the two words. Without a rule connecting them, that listing never becomes a candidate."
    }), "\n", createVNode(_components.p, {
      children: "Word endings cause similar problems. A search for “blue sofas” won’t match a listing containing only “blue sofa” if we treat “sofas” and “sofa” as different tokens."
    }), "\n", createVNode(_components.p, {
      children: "We can have a catalog full of useful products and still return very little."
    }), "\n", createVNode(_components.p, {
      children: "Requiring every word makes this more noticeable as queries get longer. Suppose someone searches for “comfortable blue sofa”. A seller might describe the color, dimensions and condition without ever using “comfortable”. Our rule excludes the listing anyway. In the extreme, one query word that no listing contains leaves us with no results at all."
    }), "\n", createVNode(_components.p, {
      children: "We could accept listings containing only some of the words. But which words are safe to lose?"
    }), "\n", createVNode(_components.p, {
      children: "Dropping “comfortable” might be fine. Dropping “sofa” could fill the results with blue cushions, chairs and curtains."
    }), "\n", createVNode(_components.p, {
      children: "We’ll return to these decisions later in the series. For now, remember this:"
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.strong, {
        children: "No ranking formula can promote a listing that matching has already excluded."
      })
    }), "\n", createVNode(_components.p, {
      children: "When search results are disappointing, it’s tempting to adjust the ranking. First check whether the products you wanted were candidates at all."
    }), "\n", createVNode(_components.h2, {
      id: "put-the-newest-match-first",
      children: "Put the newest match first"
    }), "\n", createVNode(_components.p, {
      children: "Once we have our candidates, we need an order."
    }), "\n", createVNode(_components.p, {
      children: "For newest first, we can sort directly by posting date. That’s all we need."
    }), "\n", createVNode(_components.p, {
      children: "We can also express freshness as a score. One simple formula is:"
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.code, {
        children: "recency = 1 / (1 + ageInDays)"
      })
    }), "\n", createVNode(_components.p, {
      children: "It gives us:"
    }), "\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n", createVNode(_components.table, {
      children: [createVNode(_components.thead, {
        children: createVNode(_components.tr, {
          children: [createVNode(_components.th, {
            children: "Listing age"
          }), createVNode(_components.th, {
            children: "Recency score"
          })]
        })
      }), createVNode(_components.tbody, {
        children: [createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "Posted today, age 0 days"
          }), createVNode(_components.td, {
            children: "1.00"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "1 day"
          }), createVNode(_components.td, {
            children: "0.50"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "10 days"
          }), createVNode(_components.td, {
            children: "0.09"
          })]
        }), createVNode(_components.tr, {
          children: [createVNode(_components.td, {
            children: "100 days"
          }), createVNode(_components.td, {
            children: "0.01"
          })]
        })]
      })]
    }), "\n", createVNode(_components.p, {
      children: "The score falls as age grows, so sorting by it gives the same order as sorting by date. Any strictly decreasing function of age does."
    }), "\n", createVNode(_components.p, {
      children: "Why introduce a score at all? Later, we may want to combine freshness with other signals. Then the shape of the curve matters: it determines how quickly the freshness contribution fades."
    }), "\n", createVNode(_components.p, {
      children: "Let’s return to our sofas, now with posting dates. The barely used blue sofa was posted ten days ago. The red sofa whose description mentions a blue replacement was posted this morning. So was a listing titled “Blue couch”."
    }), "\n", createVNode(_components.p, {
      children: "The blue couch never becomes a candidate, because it doesn’t contain “sofa”. The other two pass matching, and the red one comes first."
    }), "\n", createVNode(_components.p, {
      children: createVNode(_component0, {
        alt: "For the query \"blue sofa\", the blue couch posted today is excluded because it misses \"sofa\". The blue sofa from ten days ago and the red sofa posted today, whose description mentions a blue one, both match. Ordered newest first, the red sofa comes first and the blue sofa second.",
        src: __2_______images_blog_posts_search_evolution_01_recency_matching_then_ordering_jpg__
      })
    }), "\n", createVNode(_components.p, {
      children: "The blue couch is lost during matching. The older blue sofa loses its position during ordering."
    }), "\n", createVNode(_components.p, {
      children: "Our search is doing exactly what we asked. It found the words and sorted by date. We simply haven’t given it any way to prefer the listing that better answers the query."
    }), "\n", createVNode(_components.h2, {
      id: "when-newest-first-is-useful",
      children: "When newest first is useful"
    }), "\n", createVNode(_components.p, {
      children: "Freshness can be valuable in a marketplace. A buyer watching a busy category may want to discover new listings before someone else buys them. For that person, repeatedly showing an older, highly relevant listing can be frustrating. They’ve already seen it."
    }), "\n", createVNode(_components.p, {
      children: "But freshness is still an assumption about what matters to the buyer."
    }), "\n", createVNode(_components.p, {
      children: "An older listing isn’t necessarily worse. A newly posted listing isn’t necessarily available. And neither date tells us whether the item is the right model, the right size or even the right kind of product."
    }), "\n", createVNode(_components.p, {
      children: "This is why newest first can be a useful sorting option without being the best default for every search."
    }), "\n", createVNode(_components.p, {
      children: "There’s also a product decision hiding inside the word “newest”: which date do we mean?"
    }), "\n", createVNode(_components.p, {
      children: "The original posting time? The last edit? The last paid bump?"
    }), "\n", createVNode(_components.p, {
      children: "If every edit resets the date, fixing a typo can move a listing above everything posted since it first appeared. That might be intentional, but it should be a deliberate policy. A scoring formula can’t make that decision for us."
    }), "\n", createVNode(_components.h2, {
      id: "keep-a-baseline-you-can-learn-from",
      children: "Keep a baseline you can learn from"
    }), "\n", createVNode(_components.p, {
      children: "A simple search is useful because its behavior is easy to explain."
    }), "\n", createVNode(_components.p, {
      children: "If a relevant listing is missing, we can inspect the matching rule. If it appears too far down, we know the date determined its position. As we add features, we can ask whether they found more useful candidates, improved their order, or did both."
    }), "\n", createVNode(_components.p, {
      children: ["In the ", createVNode(_components.a, {
        href: "https://search-evolution-explorer.sebastiansigl.com/",
        target: "_blank",
        rel: "noopener noreferrer",
        children: "companion app"
      }), ", this baseline reaches ", createVNode(_components.strong, {
        children: "NDCG@10 of 0.393"
      }), " across 246 judged queries. The WANDS dataset has no dates, so the app derives one per listing from a hash of its ID: an age between 0 and 179 days, the same on every run. That makes the score reproducible. It also means the dates say nothing about relevance. Among the candidates, the order is effectively arbitrary, so 0.393 mostly tells us how good our matching is."]
    }), "\n", createVNode(_components.p, {
      children: "The purpose of a baseline is to give the next change something concrete to beat."
    }), "\n", createVNode(_components.h2, {
      id: "whats-next",
      children: "What’s next"
    }), "\n", createVNode(_components.p, {
      children: "We now have a search that can find words efficiently and put the newest matches first. We also know where it struggles: different words for the same thing, different word endings and query words that a good listing doesn’t contain."
    }), "\n", createVNode(_components.p, {
      children: "In Part 2, we improve matching. Stemming and synonym expansion help connect what buyers type with what sellers write. We’ll keep the order newest first so we can see what the matching change achieves on its own."
    }), "\n", createVNode(_components.p, {
      children: ["If you’d like to explore this baseline, read the ", createVNode(_components.a, {
        href: "https://search-evolution-explorer.sebastiansigl.com/search?level=level-1-recency",
        target: "_blank",
        rel: "noopener noreferrer",
        children: "companion app’s recency chapter"
      }), ", then search for ", createVNode(_components.a, {
        href: "https://search-evolution-explorer.sebastiansigl.com/search?q=couch&level=level-1-recency",
        target: "_blank",
        rel: "noopener noreferrer",
        children: "“couch”"
      }), " and ", createVNode(_components.a, {
        href: "https://search-evolution-explorer.sebastiansigl.com/search?q=sofa&level=level-1-recency",
        target: "_blank",
        rel: "noopener noreferrer",
        children: "“sofa”"
      }), ". Think about how much overlap you would expect between those searches."]
    }), "\n", createVNode(_components.p, {
      children: "That gap between the words people use and the things they mean is our next problem to solve."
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
            }), ". Cambridge University Press, 2008. §1.2 “A first take at building an inverted index”, §1.3 “Processing Boolean queries”. ", createVNode(_components.a, {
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
            children: ["Manning et al. 2008, §1.3 “Processing Boolean queries”, §2.3 “Faster postings list intersection via skip pointers”, ch. 5 “Index compression”. ", createVNode(_components.a, {
              href: "https://doi.org/10.1017/CBO9780511809071",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "https://doi.org/10.1017/CBO9780511809071"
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
            children: ["Manning et al. 2008, §2.2.1 “Tokenization”. ", createVNode(_components.a, {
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
            children: ["Manning et al. 2008, §2.4.2 “Positional indexes”. ", createVNode(_components.a, {
              href: "https://doi.org/10.1017/CBO9780511809071",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "https://doi.org/10.1017/CBO9780511809071"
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

const url = "src/content/blog/search-evolution-ladder-1-find-the-words-sort-by-date.mdx";
const file = "/home/user/personal-website/src/content/blog/search-evolution-ladder-1-find-the-words-sort-by-date.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$Image },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/home/user/personal-website/src/content/blog/search-evolution-ladder-1-find-the-words-sort-by-date.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
