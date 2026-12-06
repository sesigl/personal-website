import { F as Fragment, _ as __astro_tag_component__, g as createVNode } from './astro/server_6_o1h4tw.mjs';
import { $ as $$Image } from './_astro_assets_CvBBSDSj.mjs';
import __0_______images_blog_posts_search_evolution_04_spelling_hero_jpg__ from './hero_DIFdLrHL.mjs';
import __1_______images_blog_posts_search_evolution_04_spelling_edit_distance_jpg__ from './edit-distance_DpPL8v_w.mjs';
import __2_______images_blog_posts_search_evolution_04_spelling_two_close_words_jpg__ from './two-close-words_CNTpbDbx.mjs';
import 'clsx';

const frontmatter = {
  "title": "The Search Evolution Ladder, Part 4: Fix the Typo Before You Look It Up",
  "pubDate": "2026-11-15",
  "description": "How to correct search typos with the words your sellers wrote and edit distance, why two words can be equally close, and why a careful corrector sometimes leaves a typo alone.",
  "category": "tech",
  "slug": "search-evolution-ladder-4-fix-the-typo",
  "readingTimeInMinutes": 10,
  "appLink": "https://search-evolution-explorer.sebastiansigl.com/",
  "infographicLink": "/infographics/search-evolution-ladder-4-fix-the-typo.html",
  "heroImage": "/src/images/blog/posts/search-evolution/04-spelling/hero.jpg"
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "which-words-do-we-know",
    "text": "Which words do we know?"
  }, {
    "depth": 2,
    "slug": "how-far-is-sofq-from-sofa",
    "text": "How far is “sofq” from “sofa”?"
  }, {
    "depth": 2,
    "slug": "what-if-two-words-are-equally-close",
    "text": "What if two words are equally close?"
  }, {
    "depth": 2,
    "slug": "keep-a-short-list-for-the-typos-you-already-know",
    "text": "Keep a short list for the typos you already know"
  }, {
    "depth": 2,
    "slug": "when-the-buyer-forgets-the-space",
    "text": "When the buyer forgets the space"
  }, {
    "depth": 2,
    "slug": "when-the-correction-is-the-mistake",
    "text": "When the correction is the mistake"
  }, {
    "depth": 2,
    "slug": "does-fixing-typos-make-search-better",
    "text": "Does fixing typos make search better?"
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
        alt: "A paper tag on a wooden desk reads sofa, with the last letter freshly written in pencil. Next to it lie a pencil, eraser crumbs and a miniature blue sofa.",
        src: __0_______images_blog_posts_search_evolution_04_spelling_hero_jpg__
      })
    }), "\n", createVNode(_components.p, {
      children: ["In ", createVNode(_components.a, {
        href: "/blog/search-evolution-ladder-3-rank-by-text-fit",
        target: "_blank",
        rel: "noopener noreferrer",
        children: "Part 3"
      }), ", we ordered the candidates by how well their text fits the query. The blue velvet sofa finally ranks above the coffee table."]
    }), "\n", createVNode(_components.p, {
      children: "But ranking can only order what matching lets through. A buyer sits on the train, types “blue sofq” on the phone and hits search. No listing contains the word “sofq”, and we require every query word to appear, so the result page is empty."
    }), "\n", createVNode(_components.p, {
      children: "The buyer doesn’t think “I made a typo”. The buyer thinks “they have no blue sofas”, and our search feels broken, even though the catalog is full of them."
    }), "\n", createVNode(_components.p, {
      children: ["So before we look anything up, we want to repair the query. In this part, we build a small ", createVNode(_components.strong, {
        children: "spelling corrector"
      }), " from the words our sellers wrote, and we find out why it sometimes has to leave a typo alone."]
    }), "\n", createVNode(_components.h2, {
      id: "which-words-do-we-know",
      children: "Which words do we know?"
    }), "\n", createVNode(_components.p, {
      children: "To notice a typo, we first need to know what a correct word looks like. We could load an English dictionary, but usually each application has its own language. On this post, we again put us in the shoes of a marketplace similar to eBay."
    }), "\n", createVNode(_components.p, {
      children: ["A brand name like “Moen” is in no dictionary, and a dictionary word that no seller ever used can’t match a listing anyway. So we take the ", createVNode(_components.strong, {
        children: "vocabulary"
      }), " from the catalog itself: every word that appears in our listings. Consider having millions of listings. Whatever a buyer can find is in there."]
    }), "\n", createVNode(_components.p, {
      children: "A search build for a correction use case requires a mental shift. A query word that is in our catalog is not what matters. Only an unknown word like “sofq” gets corrected, and only into a word from the our catalog, so every correction can find something."
    }), "\n", createVNode(_components.p, {
      children: "The devil is in the detail here. Sellers make typos too. If one seller writes “coffe table”, then “coffe” is a word in our catalog. A buyer who makes the same typo is not corrected and sees that one listing, and none of the thousands of coffee tables. While there a many much more complicated solutions to that problem, a simple protection is a minimum count: a word only enters the vocabulary if it appears in at least a few listings. It removes the one-off typos, but a typo that several sellers make stays in. Other solutions deserve a dedicate blogpost, so lets move to how we can calculate a distance to familar words in our catalog."
    }), "\n", createVNode(_components.h2, {
      id: "how-far-is-sofq-from-sofa",
      children: "How far is “sofq” from “sofa”?"
    }), "\n", createVNode(_components.p, {
      children: ["We need a way to say that “sofq” is close to “sofa” and far from “table”. The classic answer is the ", createVNode(_components.strong, {
        children: "edit distance"
      }), ", also called Levenshtein distance: the smallest number of single-letter edits that turn one word into the other", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-1",
          id: "user-content-fnref-1",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "1"
        })
      }), ". There are three kinds of edits:"]
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "replace"
        }), " a letter: “sofq” → “sofa”"]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "insert"
        }), " a letter: “sfa” → “sofa”"]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "delete"
        }), " a letter: “sofaa” → “sofa”"]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "“Sofq” needs one replacement to become “sofa”, so the distance is 1. To get from “sofq” to “table”, we’d have to change almost every letter."
    }), "\n", createVNode(_components.p, {
      children: createVNode(_component0, {
        alt: "The typo sofq becomes sofa with one replaced letter, so the edit distance is 1. The typo sfoa needs two replaced letters, or one swap of two neighbouring letters.",
        src: __1_______images_blog_posts_search_evolution_04_spelling_edit_distance_jpg__
      })
    }), "\n", createVNode(_components.p, {
      children: ["But how does a program find the ", createVNode(_components.em, {
        children: "smallest"
      }), " number of edits? Trying every possible sequence of edits would take forever. The trick is to solve small versions of the problem first and reuse their answers."]
    }), "\n", createVNode(_components.p, {
      children: "We fill a table. Each cell answers one small question: how many edits turn the first letters of the typo into the first letters of the word? Here is the table for “sofq” and “sofa”:"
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
            children: "          \"\"   s   o   f   a"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "    \"\"     0   1   2   3   4"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "    s      1   0   1   2   3"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "    o      2   1   0   1   2"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "    f      3   2   1   0   1"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "    q      4   3   2   1   1   ← the answer is in the last cell"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "The first row and the first column are easy. To turn nothing into “sof”, we insert three letters. To turn “sof” into nothing, we delete three."
    }), "\n", createVNode(_components.p, {
      children: "Every other cell looks at three neighbours that are already filled and takes the cheapest way to get there:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: ["from the cell ", createVNode(_components.strong, {
          children: "above"
        }), ", plus 1: delete a letter of the typo"]
      }), "\n", createVNode(_components.li, {
        children: ["from the cell to the ", createVNode(_components.strong, {
          children: "left"
        }), ", plus 1: insert a letter of the word"]
      }), "\n", createVNode(_components.li, {
        children: ["from the cell ", createVNode(_components.strong, {
          children: "diagonally above"
        }), ": plus 0 if the two letters are the same, plus 1 to replace one with the other"]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "Follow the diagonal: “s”, “o” and “f” are the same in both words, so the cost stays at 0. In the last cell, “q” and “a” differ, so we pay 1 for the replacement. That last cell is the edit distance."
    }), "\n", createVNode(_components.p, {
      children: "In Python, the whole algorithm is a few lines:"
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
            children: "def"
          }), createVNode(_components.span, {
            style: {
              color: "#B392F0"
            },
            children: " edit_distance"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "(typo, word):"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A737D"
            },
            children: "    # table[i][j] = edits to turn the first i letters of typo"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#6A737D"
            },
            children: "    #               into the first j letters of word"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "    table "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " [["
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "0"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "] "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "*"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " ("
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "len"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "(word) "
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
            children: ") "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "for"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " _ "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "in"
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: " range"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "("
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "len"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "(typo) "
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
            children: ")]"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "    for"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " i "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "in"
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: " range"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "("
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "len"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "(typo) "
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
            children: "):"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "        table[i]["
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "0"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "] "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " i  "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D"
            },
            children: "# delete all i letters"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "    for"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " j "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "in"
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: " range"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "("
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "len"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "(word) "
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
            children: "):"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "        table["
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "0"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "][j] "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " j  "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D"
            },
            children: "# insert all j letters"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line"
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "    for"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " i "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "in"
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: " range"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "("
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
            children: "len"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "(typo) "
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
            children: "):"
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
            children: " j "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "in"
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: " range"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "("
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
            children: "len"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "(word) "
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
            children: "):"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "            same "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " typo[i "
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
            children: "] "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "=="
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " word[j "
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
            children: "]"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "            table[i][j] "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: " min"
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
            children: "                table[i "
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
            children: "][j] "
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
            children: ",                      "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D"
            },
            children: "# delete a letter"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "                table[i][j "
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
            children: "] "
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
            children: ",                      "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D"
            },
            children: "# insert a letter"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "                table[i "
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
            children: "][j "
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
            children: "] "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "+"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " ("
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "0"
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: " if"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " same "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "else"
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: " 1"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ")  "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D"
            },
            children: "# keep or replace"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "            )"
          })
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
            children: " table["
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "-"
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "1"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "]["
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "-"
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "1"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "]"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line"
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
            children: "(edit_distance("
          }), createVNode(_components.span, {
            style: {
              color: "#9ECBFF"
            },
            children: "\"sofq\""
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#9ECBFF"
            },
            children: "\"sofa\""
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "))   "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D"
            },
            children: "# 1"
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
            children: "(edit_distance("
          }), createVNode(_components.span, {
            style: {
              color: "#9ECBFF"
            },
            children: "\"sofq\""
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#9ECBFF"
            },
            children: "\"table\""
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "))  "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D"
            },
            children: "# 5"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "For two words of four and five letters, that is a table of 30 cells, so one comparison is cheap."
    }), "\n", createVNode(_components.p, {
      children: ["Now we can search the vocabulary for words that are close to the typo. How close is close enough? Most typos are one slip of the finger. In an early study, more than 80% of the spelling errors were a single wrong, missing, extra or swapped letter", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-2",
          id: "user-content-fnref-2",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "2"
        })
      }), ". So a small budget is enough:"]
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
            children: "words up to 4 letters:  at most 1 edit"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "longer words:           at most 2 edits"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "Short words get a smaller budget because they have so many neighbours. With two edits, “sofq” could also become “sold”, “soap” or “safe”, and the buyer meant none of them."
    }), "\n", createVNode(_components.p, {
      children: ["There is one typo this distance handles badly. When the buyer types “sfoa”, two letters are swapped. For us that is one mistake, but the classic edit distance counts two replacements, and that is over the budget for a four-letter word. A common extension adds the ", createVNode(_components.strong, {
        children: "swap of two neighbouring letters"
      }), " as a fourth edit that costs 1", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-2",
          id: "user-content-fnref-2-2",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "2"
        })
      }), ". If your users type on phones, I’d add it."]
    }), "\n", createVNode(_components.h2, {
      id: "what-if-two-words-are-equally-close",
      children: "What if two words are equally close?"
    }), "\n", createVNode(_components.p, {
      children: "Let’s correct “sofq”. We look for vocabulary words within one edit and find “sofa”. Sadly, we also find “soft”: replace the “q” with a “t”, and it is a correct word too."
    }), "\n", createVNode(_components.p, {
      children: "Both are real words from our catalog, and both are exactly one edit away. Edit distance compares letters and has no idea what the buyer wants, so for the corrector the two are equally good."
    }), "\n", createVNode(_components.p, {
      children: createVNode(_component0, {
        alt: "The typo sofq sits between two catalog words. Both sofa and soft are exactly one edit away, so edit distance alone can't choose.",
        src: __2_______images_blog_posts_search_evolution_04_spelling_two_close_words_jpg__
      })
    }), "\n", createVNode(_components.p, {
      children: ["The careful rule is to ", createVNode(_components.strong, {
        children: "correct only when the closest word is unique"
      }), ". With this rule, “sofq” stays as it is, and the buyer still gets an empty page. That hurts, but showing soft blankets to someone who wants a sofa is the worse mistake, because we changed the query and the buyer has to figure out why."]
    }), "\n", createVNode(_components.p, {
      children: "With the distance function from above, the whole corrector fits in a few lines. We measure the distance to every vocabulary word, keep the closest ones, and correct only when exactly one is left:"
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
            children: "def"
          }), createVNode(_components.span, {
            style: {
              color: "#B392F0"
            },
            children: " correct"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "(word, vocabulary):"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "    if"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " word "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "in"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " vocabulary:"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "        return"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " word  "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D"
            },
            children: "# known words stay as they are"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line"
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "    budget "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: " 1"
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: " if"
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: " len"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "(word) "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "<="
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: " 4"
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: " else"
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: " 2"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "    distances "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " {known: edit_distance(word, known) "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "for"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " known "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "in"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " vocabulary}"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "    best "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: " min"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "(distances.values())"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "    if"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " best "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: ">"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " budget:"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "        return"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " word  "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D"
            },
            children: "# nothing is close enough"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line"
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "    closest "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " [known "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "for"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " known, distance "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "in"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " distances.items() "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "if"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " distance "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "=="
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " best]"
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
            children: " closest["
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "0"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "] "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "if"
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: " len"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "(closest) "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "=="
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: " 1"
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: " else"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " word  "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D"
            },
            children: "# a tie stays as typed"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line"
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "vocabulary "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "="
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " {"
          }), createVNode(_components.span, {
            style: {
              color: "#9ECBFF"
            },
            children: "\"blue\""
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#9ECBFF"
            },
            children: "\"sofa\""
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#9ECBFF"
            },
            children: "\"soft\""
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#9ECBFF"
            },
            children: "\"velvet\""
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#9ECBFF"
            },
            children: "\"coffee\""
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#9ECBFF"
            },
            children: "\"table\""
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "}"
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
            children: "(correct("
          }), createVNode(_components.span, {
            style: {
              color: "#9ECBFF"
            },
            children: "\"cofee\""
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ", vocabulary))  "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D"
            },
            children: "# coffee"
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
            children: "(correct("
          }), createVNode(_components.span, {
            style: {
              color: "#9ECBFF"
            },
            children: "\"sofq\""
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ", vocabulary))   "
          }), createVNode(_components.span, {
            style: {
              color: "#6A737D"
            },
            children: "# sofq, because sofa and soft tie"
          })]
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "To decide such a tie, we need more than letters:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "How common is each word?"
        }), " The more common word is the more likely one. Be careful where you count, though. In a home catalog, “soft” can easily appear in more listings than “sofa”, because of all the soft blankets, soft pillows and soft-close drawers. What buyers search for is the better guide: in your query logs, far more people type “sofa” than “soft”."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "How likely is the slip?"
        }), " On a keyboard, “q” sits right next to “a”, and far away from “t”. A corrector can weigh each candidate word by how likely the word is and how likely this exact typo is. This idea is known as the noisy channel model", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-3",
            id: "user-content-fnref-3",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "3"
          })
        }), "."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "What else is in the query?"
        }), " Buyers search “blue sofa” much more often than “blue soft”. The neighbouring words often settle what a single word can’t", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-4",
            id: "user-content-fnref-4",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "4"
          })
        }), "."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["One tie is easy to decide without any of this. “Sofah” is one edit away from “sofa” and from “sofas”. Both are forms of the same word, and in ", createVNode(_components.a, {
        href: "/blog/search-evolution-ladder-2-meet-the-seller-halfway-on-words",
        target: "_blank",
        rel: "noopener noreferrer",
        children: "Part 2"
      }), " stemming made them match the same listings. So we pick the base form “sofa”, and the buyer gets their sofas."]
    }), "\n", createVNode(_components.p, {
      children: "And we don’t have to decide everything ourselves. When we are sure, we correct and say so above the results: “Showing results for blue sofa”. When we are not sure, we can offer both: “Did you mean blue sofa or blue soft?” Either way, the buyer sees what we did and can undo it."
    }), "\n", createVNode(_components.h2, {
      id: "keep-a-short-list-for-the-typos-you-already-know",
      children: "Keep a short list for the typos you already know"
    }), "\n", createVNode(_components.p, {
      children: "Some typos come back every day. Take “ligth bulb”. The right word is “light”, with two letters swapped. Without the swap edit, “light” is two edits away. But one edit away, there is “ligh”, a typo that several sellers made in their own listings. It is the unique closest word, so our corrector turns one typo into another, and the buyer gets a handful of listings with broken titles."
    }), "\n", createVNode(_components.p, {
      children: ["For such cases, I like a small list of ", createVNode(_components.strong, {
        children: "fixed rewrites"
      }), " that we check before anything else:"]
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
            children: "ligth  →  light"
          })
        })
      })
    }), "\n", createVNode(_components.p, {
      children: "Your query logs tell you which typos belong on it. Look at the most frequent searches with no results. It’s an afternoon of work, and it fixes the typos most of your buyers actually make."
    }), "\n", createVNode(_components.h2, {
      id: "when-the-buyer-forgets-the-space",
      children: "When the buyer forgets the space"
    }), "\n", createVNode(_components.p, {
      children: "On a phone, the space bar is easy to miss, and “blue sofa” becomes “bluesofa”. No vocabulary word is within two edits of it."
    }), "\n", createVNode(_components.p, {
      children: ["So when no correction works, we try to ", createVNode(_components.strong, {
        children: "split the word in two"
      }), ". We test every position and keep the split when both halves are known words: “blue” and “sofa” are in the vocabulary, so “bluesofa” becomes “blue sofa”."]
    }), "\n", createVNode(_components.h2, {
      id: "when-the-correction-is-the-mistake",
      children: "When the correction is the mistake"
    }), "\n", createVNode(_components.p, {
      children: "A corrector can also break a query that was fine. Consider a buyer who searches for a bed by its product name: “Geralyn upholstered storage platform bed”."
    }), "\n", createVNode(_components.p, {
      children: "Only one listing in the catalog contains “Geralyn”. Remember our minimum count: a word needs two listings to enter the vocabulary. So “geralyn” is unknown to the corrector, although the buyer spelled it perfectly. The closest known word is “merlyn”, two edits away and unique. We search for a “Merlyn” bed, and the listing the buyer asked for by name is gone."
    }), "\n", createVNode(_components.p, {
      children: "This is the price of the minimum count. The rule that keeps one-off seller typos out also keeps rare product names out. I see three ways to limit the damage:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Search as typed first."
        }), " If the original query finds listings, there is little reason to rewrite it. Correct when the result page is empty or almost empty."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Protect what must be exact."
        }), " Product names, brands and model numbers can come from their own list, so a single listing is enough to make them known words. And a word should never be corrected into a model number, or “table” might become “tab1e”."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Show the correction."
        }), " The buyer who reads “Showing results for merlyn” can at least click back to what they typed."]
      }), "\n"]
    }), "\n", createVNode(_components.h2, {
      id: "does-fixing-typos-make-search-better",
      children: "Does fixing typos make search better?"
    }), "\n", createVNode(_components.p, {
      children: ["In the ", createVNode(_components.a, {
        href: "https://search-evolution-explorer.sebastiansigl.com/search?level=level-1-spelling",
        target: "_blank",
        rel: "noopener noreferrer",
        children: "companion app"
      }), ", spelling correction raises mean ", createVNode(_components.strong, {
        children: "NDCG@10 from 0.536 to 0.539"
      }), " across the 246 judged queries."]
    }), "\n", createVNode(_components.p, {
      children: "That looks like almost nothing, so let’s look inside. Only three of the 246 queries change at all. “Ligth bulb” goes from 0, an empty page, to 1.0, thanks to the fixed rewrite. The Geralyn bed drops from 0.40 to 0. The third one barely moves."
    }), "\n", createVNode(_components.p, {
      children: "The mean is small because the judged queries are almost all spelled correctly. Your real buyers aren’t that careful. To know what a corrector is worth for you, take the typos from your own query logs and build a small test set from them:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "typos that must be fixed"
      }), "\n", createVNode(_components.li, {
        children: "rare names that must stay as they are"
      }), "\n", createVNode(_components.li, {
        children: "ambiguous cases like “sofq”, where you decide what should happen"
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "Then you see the wins and the damage separately, and a mean can’t hide one behind the other."
    }), "\n", createVNode(_components.p, {
      children: ["One more thing for a large catalog. We compare the typo with every word in the vocabulary. That works for a few tens of thousands of words. With millions of words, you prepare the lookup at index time. One smart approach is to store, for every vocabulary word, the versions with one or two letters deleted, so that a typo finds its candidates with a few lookups", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-5",
          id: "user-content-fnref-5",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "5"
        })
      }), "."]
    }), "\n", createVNode(_components.h2, {
      id: "whats-next",
      children: "What’s next"
    }), "\n", createVNode(_components.p, {
      children: "We now repair a query before matching starts: a unique close word replaces the typo, a missing space is put back, and a short list catches the typos we already know. And when two words are equally close, we’d rather ask than guess."
    }), "\n", createVNode(_components.p, {
      children: "All of this still works on letters. In Part 5, we teach our search what the words mean. “Blue” is a colour and “sofa” is a product type, and a listing should match what the buyer asked for, and not only the words they used."
    }), "\n", createVNode(_components.p, {
      children: ["Try the ", createVNode(_components.a, {
        href: "https://search-evolution-explorer.sebastiansigl.com/search?level=level-1-spelling",
        target: "_blank",
        rel: "noopener noreferrer",
        children: "spelling chapter in the companion app"
      }), ". Search for ", createVNode(_components.a, {
        href: "https://search-evolution-explorer.sebastiansigl.com/search?q=blue+sofah&level=level-1-spelling",
        target: "_blank",
        rel: "noopener noreferrer",
        children: "“blue sofah”"
      }), ", ", createVNode(_components.a, {
        href: "https://search-evolution-explorer.sebastiansigl.com/search?q=bluesofa&level=level-1-spelling",
        target: "_blank",
        rel: "noopener noreferrer",
        children: "“bluesofa”"
      }), " and ", createVNode(_components.a, {
        href: "https://search-evolution-explorer.sebastiansigl.com/search?q=blue+sofq&level=level-1-spelling",
        target: "_blank",
        rel: "noopener noreferrer",
        children: "“blue sofq”"
      }), ", see which ones get corrected, and look at the ", createVNode(_components.a, {
        href: "https://search-evolution-explorer.sebastiansigl.com/level/level-1-spelling",
        target: "_blank",
        rel: "noopener noreferrer",
        children: "code"
      }), " to see how the corrector works."]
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
            }), ". Cambridge University Press, 2008. §3.3.3 “Edit distance”. ", createVNode(_components.a, {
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
            children: ["Fred J. Damerau. “A technique for computer detection and correction of spelling errors”. ", createVNode(_components.em, {
              children: "Communications of the ACM"
            }), ", 1964. ", createVNode(_components.a, {
              href: "https://doi.org/10.1145/363958.363994",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "https://doi.org/10.1145/363958.363994"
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
            children: ["Mark D. Kernighan, Kenneth W. Church, William A. Gale. “A spelling correction program based on a noisy channel model”. In ", createVNode(_components.em, {
              children: "COLING 1990"
            }), ". ", createVNode(_components.a, {
              href: "https://doi.org/10.3115/997939.997975",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "https://doi.org/10.3115/997939.997975"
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
            children: ["Manning et al. 2008, §3.3.5 “Context sensitive spelling correction”. ", createVNode(_components.a, {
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
        }), "\n", createVNode(_components.li, {
          id: "user-content-fn-5",
          children: ["\n", createVNode(_components.p, {
            children: ["Wolf Garbe. ", createVNode(_components.em, {
              children: "SymSpell"
            }), ", a spelling correction library based on precomputed deletes. ", createVNode(_components.a, {
              href: "https://github.com/wolfgarbe/SymSpell",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "https://github.com/wolfgarbe/SymSpell"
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

const url = "src/content/blog/search-evolution-ladder-4-fix-the-typo.mdx";
const file = "/home/user/personal-website/src/content/blog/search-evolution-ladder-4-fix-the-typo.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$Image },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/home/user/personal-website/src/content/blog/search-evolution-ladder-4-fix-the-typo.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
