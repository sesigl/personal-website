import { F as Fragment, _ as __astro_tag_component__, g as createVNode } from './astro/server_6_o1h4tw.mjs';
import { $ as $$Image } from './_astro_assets_CvBBSDSj.mjs';
import __0_______images_blog_posts_search_evolution_00_evaluation_hero_png__ from './hero_DYKpDIGy.mjs';
import __1_______images_blog_posts_search_evolution_00_evaluation_ndcg_worked_png__ from './ndcg-worked_BWewPYHu.mjs';
import 'clsx';

const frontmatter = {
  "title": "The Search Evolution Ladder, Part 0: Measure Before You Rank",
  "pubDate": "2026-09-26",
  "heroImage": "/src/images/blog/posts/search-evolution/00-evaluation/hero.png",
  "description": "Before you improve search, you need to know what good results look like. Here's how to define relevance, calculate NDCG and find the queries that get worse even when the average improves.",
  "category": "tech",
  "slug": "search-evolution-ladder-0-measure-before-you-rank",
  "readingTimeInMinutes": 7,
  "appLink": "https://search-evolution-explorer.sebastiansigl.com/",
  "infographicLink": "/infographics/search-evolution-ladder-0-measure-before-you-rank.html",
  "podcastLink": "https://notebook.google.com/notebook/dad3cecf-f060-4fd8-afd7-a843fd0660fb/artifact/84268298-9ab8-4444-8865-e930a8bd78c0"
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "the-very-first-step-write-down-what-a-good-result-means",
    "text": "The very first step: Write down what a good result means"
  }, {
    "depth": 2,
    "slug": "score-the-first-ten-results",
    "text": "Score the first ten results"
  }, {
    "depth": 2,
    "slug": "use-the-mean-but-underperformers-matter",
    "text": "Use the mean, but underperformers matter"
  }, {
    "depth": 2,
    "slug": "the-steps-ahead",
    "text": "The steps ahead"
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
    ...props.components
  }, _component0 = _components["astro-image"];
  return createVNode(Fragment, {
    children: [createVNode(_components.p, {
      children: createVNode(_component0, {
        alt: "Six paper cards on a wooden desk, each with a miniature stool, chair or lamp and a hand-drawn grade mark below it.",
        src: __0_______images_blog_posts_search_evolution_00_evaluation_hero_png__
      })
    }), "\n", createVNode(_components.p, {
      children: ["Since 2025 I have been working on search systems. Such systems are exciting and challenging at the same time: they are broad and require you to have a good UX, a solid data foundation, strong knowledge about different storages and APIs, and an infinite hunger for experiments. That’s the reason why it’s time to write my experiences down. I don’t write books and I also think a blog post series, generated podcasts and an ", createVNode(_components.a, {
        href: "https://search-evolution-explorer.sebastiansigl.com/",
        target: "_blank",
        rel: "noopener noreferrer",
        children: "interactive app to explore search"
      }), " are the better format. I am going to write about 12 essentials and improvements where we use a well-known dataset and we move from a poor man’s recency search to a well-graded sophisticated search that leverages many advanced techniques."]
    }), "\n", createVNode(_components.h2, {
      id: "the-very-first-step-write-down-what-a-good-result-means",
      children: "The very first step: Write down what a good result means"
    }), "\n", createVNode(_components.p, {
      children: "No matter what, always start with the most important groundwork: define a set of queries and manually (or with the help of an LLM) decide what results for a given query are relevant. Additional context is helpful. There is no single truth for ambiguous queries like “Golf”. Hence add some more information describing the user intent and the persona. The more detailed and comprehensive your test dataset is, the better your test results can translate into production. Testing your search system against a curated set of queries and judged results is what search experts call offline evaluation, and it’s especially powerful because it allows your AI agents to refine the search until metrics are promising."
    }), "\n", createVNode(_components.p, {
      children: ["In this blog series I utilize a well-known dataset called ", createVNode(_components.strong, {
        children: "WANDS"
      }), ", Wayfair’s open product-search dataset", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-1",
          id: "user-content-fnref-1",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "1"
        })
      }), ". It contains 42,994 products, 480 queries and 233,448 relevance labels. The example search app evaluates a selected set of 246 queries. Each judged query-product pair has one of three labels: Exact, Partial or Irrelevant."]
    }), "\n", createVNode(_components.p, {
      children: "For the calculation, you can represent Exact as grade 3, Partial as grade 1 and Irrelevant as grade 0."
    }), "\n", createVNode(_components.p, {
      children: "With this mapping, I am choosing to give an Exact result much more weight than a Partial result. For your search system, choose a mapping that reflects how useful these results are to your users."
    }), "\n", createVNode(_components.p, {
      children: "When you build your test dataset, include relevant products that the ranker misses. If you judge only what it returns, a system could look perfect by finding one good result and missing all the others."
    }), "\n", createVNode(_components.h2, {
      id: "score-the-first-ten-results",
      children: "Score the first ten results"
    }), "\n", createVNode(_components.p, {
      children: ["If you listen to any search-related conference talk, you will hear about ", createVNode(_components.strong, {
        children: "NDCG@10"
      }), ", normalized discounted cumulative gain at ten", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-2",
          id: "user-content-fnref-2",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "2"
        })
      }), ". It measures the quality of the first ten results against the best possible top ten from the query’s judgments. If your product benefits from looking at more results or using different weights, adjust the metric to reflect what your users need."]
    }), "\n", createVNode(_components.p, {
      children: ["Let me do the grading “on paper”. Start with the grade. Convert it to a gain using ", createVNode(_components.code, {
        children: "2^grade - 1"
      }), ". Exact becomes 7, Partial becomes 1 and Irrelevant becomes 0", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-3",
          id: "user-content-fnref-3",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "3"
        })
      }), ". This gives us a number to add, but position still matters. An Exact result at rank one should count for more than the same result at rank ten."]
    }), "\n", createVNode(_components.p, {
      children: ["Discount each gain by dividing it by ", createVNode(_components.code, {
        children: "log2(rank + 1)"
      }), ", where ", createVNode(_components.code, {
        children: "log2"
      }), " is the base-two logarithm. Rank one keeps its full gain. Rank two keeps about 0.63 of it, rank three keeps 0.5 and rank four keeps about 0.43. Add the discounted gains in the first ten positions. That is discounted cumulative gain, or DCG@10."]
    }), "\n", createVNode(_components.p, {
      children: ["Next, sort ", createVNode(_components.strong, {
        children: "all judged products for the query"
      }), " by grade and calculate DCG for the best ten. This is the ideal DCG, or IDCG. Divide the actual DCG by IDCG to get NDCG. The app returns 0 when IDCG is zero."]
    }), "\n", createVNode(_components.p, {
      children: "A small example makes the calculation easier to follow. We will use four products instead of ten to keep the arithmetic short: one Exact, two Partial and one Irrelevant. The ranker returns them in this order: Irrelevant, Exact, Partial, Partial."
    }), "\n", createVNode(_components.p, {
      children: "We can lay out the returned ranking and calculate each contribution:"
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
            children: "Rank  Label       Grade  Gain  Discounted gain"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "1     Irrelevant    0      0   0 / log2(2) = 0.00"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "2     Exact         3      7   7 / log2(3) = 4.42"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "3     Partial       1      1   1 / log2(4) = 0.50"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "4     Partial       1      1   1 / log2(5) = 0.43"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "                                           ----"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "                                    DCG =  5.35"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {})
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "Ideal order: Exact, Partial, Partial, Irrelevant"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "IDCG = 7.00 + 0.63 + 0.50 + 0.00 = 8.13"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "NDCG = 5.35 / 8.13               = 0.66"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "The displayed values are rounded. This small Python implementation keeps full precision until we print the result. It takes the returned grades and all known grades separately, so a missing relevant product still counts toward the ideal ranking:"
    }), "\n", createVNode(_components.pre, {
      class: "astro-code github-dark",
      style: {
        backgroundColor: "#24292e",
        color: "#e1e4e8",
        overflowX: "auto"
      },
      tabindex: "0",
      "data-language": "python",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "from"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " math "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "import"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " log2"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line"
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "def"
          }), createVNode(_components.span, {
            style: {
              color: "#B392F0"
            },
            children: " dcg"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "(grades, k):"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "    return"
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: " sum"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "("
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "        ("
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "2"
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "**"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "grade "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "-"
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: " 1"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ") "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "/"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " log2(rank "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "+"
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: " 1"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ")"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "        for"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " rank, grade "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "in"
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: " enumerate"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "(grades[:k], "
          }), createVNode(_components.span, {
            style: {
              color: "#FFAB70"
            },
            children: "start"
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "1"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ")"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "    )"
          })
        }), "\n", createVNode(_components.span, {
          class: "line"
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "def"
          }), createVNode(_components.span, {
            style: {
              color: "#B392F0"
            },
            children: " ndcg"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "(returned_grades, judged_grades, k"
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "10"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "):"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "    ideal_grades "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: " sorted"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "(judged_grades, "
          }), createVNode(_components.span, {
            style: {
              color: "#FFAB70"
            },
            children: "reverse"
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "True"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ")"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "    ideal "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " dcg(ideal_grades, k)"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "    return"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " dcg(returned_grades, k) "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "/"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " ideal "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "if"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " ideal "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "else"
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: " 0.0"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line"
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "judged "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " ["
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "3"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "1"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "1"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "0"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "]"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "print"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "("
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "round"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "(ndcg(["
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "0"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "3"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "1"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "1"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "], judged), "
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "2"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "))  "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D"
            },
            children: "# 0.66"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "print"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "("
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "round"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "(ndcg(["
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "1"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "1"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "0"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "], judged), "
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "2"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "))     "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D"
            },
            children: "# 0.2"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "The second ranking omits the Exact product. Its ideal score still includes that product, so returning fewer products does not make the comparison easier. Both examples have fewer than ten results; missing positions contribute nothing."
    }), "\n", createVNode(_components.p, {
      children: "An NDCG score of 1 means the returned top results are as good as the ideal ranking under these judgments."
    }), "\n", createVNode(_components.p, {
      children: "The app repeats this calculation at ten positions for each of the 246 queries, then takes the mean. In Part 1, newest-first search scores a mean of 0.393. That’s our baseline, which we will try to improve in the following parts."
    }), "\n", createVNode(_components.p, {
      children: createVNode(_component0, {
        alt: "Returned order: Irrelevant, Exact, Partial, Partial. Ideal order: Exact, Partial, Partial, Irrelevant. Their discounted gains are 5.35 and 8.13, giving NDCG 0.66.",
        src: __1_______images_blog_posts_search_evolution_00_evaluation_ndcg_worked_png__
      })
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.em, {
        children: "The same four products produce different gains when their order changes. Moving the Exact result from rank two to rank one increases its contribution from about 4.42 to 7."
      })
    }), "\n", createVNode(_components.p, {
      children: "If you master NDCG and have a great dataset relevant to your domain, you have nearly all you need to experiment with improving your search through a metric-driven approach."
    }), "\n", createVNode(_components.h2, {
      id: "use-the-mean-but-underperformers-matter",
      children: "Use the mean, but underperformers matter"
    }), "\n", createVNode(_components.p, {
      children: "An average makes it easier to compare systems, but it can hide fundamental gaps. An improvement can raise the mean while making 70 of the 246 queries worse. I want to understand which queries improve and which lose relevance. You can often analyze those weaker queries and, with a few more tweaks, reduce the negative impact and get an even better result."
    }), "\n", createVNode(_components.p, {
      children: "Let’s take the example of adding vector search to your search system. Suppose you see a slight increase in mean NDCG, but NDCG is really bad for nearly all queries with more than three keywords. Before trying more sophisticated solutions, you could limit vector search to queries with fewer words and measure the effect."
    }), "\n", createVNode(_components.p, {
      children: ["You can also use ", createVNode(_components.strong, {
        children: "mean reciprocal rank (MRR)"
      }), " to measure how high the first relevant result appears. For each query, take one divided by the rank of its first relevant result, or zero if none appears, then average across queries. A first relevant result at rank two contributes 0.5. ", createVNode(_components.strong, {
        children: "Recall@50"
      }), " measures the fraction of judged-relevant products found in the first fifty. These answer different questions. A change can move the first good result up while pushing other good results out of the top fifty."]
    }), "\n", createVNode(_components.p, {
      children: "We have talked about relevance metrics, but search systems are all about trade-offs. You also need to measure response time, such as the median and p95. Half the requests finish within the median time, and 95% within p95. Your customer won’t like a search that is slow, so even though your relevance metrics look good, your users may not convert due to too long waiting times."
    }), "\n", createVNode(_components.p, {
      children: "At the same time cost matters as well if you run search for millions of users. Every smartness you add usually adds some latency. You can put more work into making it faster, and the goal is to find the sweet spot for your application."
    }), "\n", createVNode(_components.h2, {
      id: "the-steps-ahead",
      children: "The steps ahead"
    }), "\n", createVNode(_components.p, {
      children: "We start by looking up words and sorting matches newest first. Then we handle different word forms, score text matches, correct typos and identify attributes such as brand and product type. We try rules for separating products from accessories, then combine several ranking signals and learn their weights from examples."
    }), "\n", createVNode(_components.p, {
      children: ["The final three steps use models to find products with different wording, read a query and listing together, and learn from the catalog’s relevance judgments. I use this order to explain the techniques step by step. For your search system, investigate the weak queries and use what you find to decide what to improve next", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-4",
          id: "user-content-fnref-4",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "4"
        })
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: ["You can compare the rankings in the ", createVNode(_components.a, {
        href: "https://search-evolution-explorer.sebastiansigl.com/search?level=level-0-evaluation",
        target: "_blank",
        rel: "noopener noreferrer",
        children: "companion app’s evaluation chapter"
      }), ". Start with one query whose results you understand. Check its grades, calculate its score, then use the same process for the changes that follow."]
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
            children: ["Yan Chen et al. “WANDS: Dataset for Product Search Relevance Assessment”. In ", createVNode(_components.em, {
              children: "ECIR 2022"
            }), ". ", createVNode(_components.a, {
              href: "https://doi.org/10.1007/978-3-030-99736-6_9",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "https://doi.org/10.1007/978-3-030-99736-6_9"
            }), " Data (MIT license): ", createVNode(_components.a, {
              href: "https://github.com/wayfair/WANDS",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "https://github.com/wayfair/WANDS"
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
            children: ["Kalervo Järvelin, Jaana Kekäläinen. “Cumulated gain-based evaluation of IR techniques”. ", createVNode(_components.em, {
              children: "ACM Transactions on Information Systems"
            }), ", 2002. ", createVNode(_components.a, {
              href: "https://doi.org/10.1145/582415.582418",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "https://doi.org/10.1145/582415.582418"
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
            children: ["The app uses exponential gains, ", createVNode(_components.code, {
              children: "2^grade - 1"
            }), ". Other grade mappings and gain functions change the relative reward for Exact and Partial results. ", createVNode(_components.a, {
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
            children: ["Further reading: Christopher D. Manning, Prabhakar Raghavan, Hinrich Schütze. ", createVNode(_components.em, {
              children: "Introduction to Information Retrieval"
            }), ". Cambridge University Press, 2008. ", createVNode(_components.a, {
              href: "https://doi.org/10.1017/CBO9780511809071",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "https://doi.org/10.1017/CBO9780511809071"
            }), "; Trey Grainger, Doug Turnbull, Max Irwin. ", createVNode(_components.em, {
              children: "AI-Powered Search"
            }), ". Manning, 2025. ", createVNode(_components.a, {
              href: "https://www.manning.com/books/ai-powered-search",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "https://www.manning.com/books/ai-powered-search"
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

const url = "src/content/blog/search-evolution-ladder-0-measure-before-you-rank.mdx";
const file = "/home/user/personal-website/src/content/blog/search-evolution-ladder-0-measure-before-you-rank.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$Image },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/home/user/personal-website/src/content/blog/search-evolution-ladder-0-measure-before-you-rank.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
