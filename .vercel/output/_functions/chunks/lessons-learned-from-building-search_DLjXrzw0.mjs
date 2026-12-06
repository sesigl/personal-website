import { F as Fragment, _ as __astro_tag_component__, g as createVNode } from './astro/server_6_o1h4tw.mjs';
import { $ as $$Image } from './_astro_assets_CvBBSDSj.mjs';
import __0_______images_blog_posts_rebuilding_search_lessons_learned_search_lesson_learned_png__ from './search_lesson_learned_CyRqPHJH.mjs';
import __1_______images_blog_posts_rebuilding_search_lessons_learned_bellcurve_search_meme_png__ from './bellcurve_search_meme_B6eMoHF1.mjs';
import 'clsx';

const frontmatter = {
  "title": "After a Year Rebuilding Search, I Had to Rethink Everything",
  "pubDate": "2025-10-11",
  "heroImage": "/src/images/blog/posts/rebuilding-search-lessons-learned/search_lesson_learned.png",
  "description": "A seasoned engineer's lessons from a year rebuilding a search system from the ground up, shifting from engineering-first to product-first thinking.",
  "category": "tech",
  "slug": "rebuilding-search-lessons-learned",
  "readingTimeInMinutes": 7,
  "infographicLink": "/infographics/search-5-lessons-learned.html",
  "youtubeLink": "https://youtu.be/uPLnbPoHBtY",
  "spotifyLink": "https://open.spotify.com/episode/2HuiAEXbAQsl0NsLWBz3GK?si=CNAo94xoT1GDsnKUfDuc6w"
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "assumption-1-search-is-an-algorithm-and-infrastructure-problem",
    "text": "Assumption 1: Search is an Algorithm and Infrastructure Problem"
  }, {
    "depth": 2,
    "slug": "assumption-2-we-must-engineer-for-correctness-from-day-one",
    "text": "Assumption 2: We must engineer for correctness from day one"
  }, {
    "depth": 2,
    "slug": "assumption-3-offline-metrics-are-our-north-star",
    "text": "Assumption 3: Offline metrics are our north star"
  }, {
    "depth": 2,
    "slug": "assumption-4-functional-roles-define-the-work",
    "text": "Assumption 4: Functional roles define the work"
  }, {
    "depth": 2,
    "slug": "assumption-5-technical-excellence-guarantees-a-great-product",
    "text": "Assumption 5: Technical excellence guarantees a great product"
  }, {
    "depth": 2,
    "slug": "conclusion-lessons-from-the-core",
    "text": "Conclusion: Lessons from the core"
  }];
}
const __usesAstroImage = true;
function _createMdxContent(props) {
  const _components = {
    "astro-image": "astro-image",
    em: "em",
    h2: "h2",
    li: "li",
    ol: "ol",
    p: "p",
    strong: "strong",
    ul: "ul",
    ...props.components
  }, _component0 = _components["astro-image"];
  return createVNode(Fragment, {
    children: [createVNode(_components.p, {
      children: createVNode(_component0, {
        alt: "An abstract visualization of a complex network of nodes and data streams being reconfigured, symbolizing the act of rethinking and rebuilding a core system.",
        src: __0_______images_blog_posts_rebuilding_search_lessons_learned_search_lesson_learned_png__
      })
    }), "\n", createVNode(_components.p, {
      children: "Before we start, a quick disclaimer: this is not a universal blueprint for how to build a search system. There are many ways to succeed, but even more to fail. What follows is our story, the lessons from a year spent rebuilding search from the inside out."
    }), "\n", createVNode(_components.p, {
      children: "I have been building large scale software systems since 2014, always drawn to end-to-end architecture, connecting frontend, backend, data, and ML pipelines into coherent, scalable systems. For years, I built parts of search infrastructure. A year ago, I stepped into rebuilding search itself, the core that defines relevance. It was not my first search system, but it was the first time I faced its full complexity head on. That experience broke several assumptions I had carried for years."
    }), "\n", createVNode(_components.p, {
      children: "The journey from pure architecture to user centered system design can be summarized in a meme every engineer knows well."
    }), "\n", createVNode(_components.p, {
      children: createVNode(_component0, {
        alt: "The IQ Bell Curve meme, showing a simpleton on the left labeled \"Look at user signals\", a crying midwit in the middle labeled \"Only AI can solve our problems\", and an enlightened figure on the right labeled \"Look at user signals\"",
        src: __1_______images_blog_posts_rebuilding_search_lessons_learned_bellcurve_search_meme_png__
      })
    }), "\n", createVNode(_components.p, {
      children: "Funny as it is, that meme captures something true. We started with sound principles, drifted into unnecessary sophistication, and returned, wiser, to simplicity. What follows are the five assumptions I had to unlearn, and the truths that replaced them. If you are a Software Engineer, or have a leadership role in systems that shape user experience, these lessons may help you avoid the same detours."
    }), "\n", createVNode(_components.h2, {
      id: "assumption-1-search-is-an-algorithm-and-infrastructure-problem",
      children: "Assumption 1: Search is an Algorithm and Infrastructure Problem"
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.strong, {
        children: "The Truth: Search is a Data and Product Problem first."
      })
    }), "\n", createVNode(_components.p, {
      children: "My instinct was to treat search as a systems design challenge. Build a solid architecture, make it fast, resilient, and technically pure. I missed the essence. Great search is shaped by user behavior, not architecture diagrams."
    }), "\n", createVNode(_components.p, {
      children: "Search quality lives or dies on how well your system captures and learns from real world signals. The most powerful architecture is not the one that serves the model fastest, it is the one that learns fastest."
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Data quality beats model complexity:"
        }), " Simple ranking models trained on high quality, near real time user data often beat complex ones trained on stale offline sets."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Embrace the mess:"
        }), " Real user data is noisy and incomplete. Build validation, monitoring, and guardrails that preserve useful signal instead of scrubbing it away."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Tight feedback loops are the leverage point:"
        }), " Minimize the time between user action, logging, retraining, and deployment. That loop defines your true performance ceiling."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "We stopped designing for theoretical relevance and started engineering for live feedback. That changed everything."
    }), "\n", createVNode(_components.h2, {
      id: "assumption-2-we-must-engineer-for-correctness-from-day-one",
      children: "Assumption 2: We must engineer for correctness from day one"
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.strong, {
        children: "The Truth: Velocity unlocks correctness."
      })
    }), "\n", createVNode(_components.p, {
      children: "In interdependent systems, one broken piece can corrupt the end-to-end flow. The safe feeling is to perfect every component before shipping. That instinct kills learning. It slows you down before you know what matters."
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Scrappy end-to-end tests teach fastest:"
        }), " A rough but working pipeline in production will surface truths you will not see in a lab."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "A-B testing is your compass:"
        }), " Offline metrics are approximations. Reality is user response."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Refactor after validation:"
        }), " Clean code that solves the wrong problem is worse than messy code that proves value. Once an idea shows impact, then harden it."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "In complex systems, correctness is a byproduct of fast, validated learning."
    }), "\n", createVNode(_components.h2, {
      id: "assumption-3-offline-metrics-are-our-north-star",
      children: "Assumption 3: Offline metrics are our north star"
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.strong, {
        children: "The Truth: Business impact is the north star."
      })
    }), "\n", createVNode(_components.p, {
      children: "We obsessed over nDCG, precision, recall, and MAE. Dashboards looked great. First A-B tests told a different story. Offline metrics can mislead you. They are useful for debugging, but they are not the goal."
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Avoid the metrics rabbit hole:"
        }), " You can overfit to synthetic judgments and still fail to improve engagement or conversion."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Tie performance to economics:"
        }), " Latency and model complexity have costs. Measure tradeoffs against revenue, clicks, retention, or satisfaction."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Ship only what moves the needle:"
        }), " If an experiment does not move a business KPI, it is not a success, no matter how elegant the solution."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "Align every decision with measurable business outcomes. The roadmap gets clearer, and arguments get shorter."
    }), "\n", createVNode(_components.h2, {
      id: "assumption-4-functional-roles-define-the-work",
      children: "Assumption 4: Functional roles define the work"
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.strong, {
        children: "The Truth: Blurring the lines unlocks synergy."
      })
    }), "\n", createVNode(_components.p, {
      children: "We began with clean separation, data science owns models, backend owns APIs, platform owns infrastructure. Collaboration existed, curiosity did not cross boundaries. We optimized locally, not globally."
    }), "\n", createVNode(_components.p, {
      children: "Acceleration started when we turned specializations into a shared toolkit."
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Enable data scientists:"
        }), " Let them run A-B tests and iterate on features without ticket ping pong."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Upskill backend engineers:"
        }), " Give them data exploration and observability tools so they can see behavior, not just code."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Keep platform pragmatic:"
        }), " Avoid premature abstractions. If the backend can host inference now, do it. Replatform when scale demands it."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "This did not create chaos. It created alignment, faster learning, and shared ownership."
    }), "\n", createVNode(_components.h2, {
      id: "assumption-5-technical-excellence-guarantees-a-great-product",
      children: "Assumption 5: Technical excellence guarantees a great product"
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.strong, {
        children: "The Truth: Product mindset is the true compass."
      })
    }), "\n", createVNode(_components.p, {
      children: "We often equate excellence with elegance, performance, or purity. The market rewards a different thing. It rewards solving the right problem for the right user, at the right cost."
    }), "\n", createVNode(_components.p, {
      children: "A product mindset means you keep asking:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: createVNode(_components.strong, {
          children: "Who is the user, what are they trying to do, and what is hard for them today"
        })
      }), "\n", createVNode(_components.li, {
        children: createVNode(_components.strong, {
          children: "Which business outcome do we enable or improve, and how will we know"
        })
      }), "\n", createVNode(_components.li, {
        children: createVNode(_components.strong, {
          children: "What constraints define success, for example cost, latency, trust, safety, and compliance"
        })
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "When these answers are clear, technical tradeoffs become obvious. You build the most effective system, not the most sophisticated one."
    }), "\n", createVNode(_components.h2, {
      id: "conclusion-lessons-from-the-core",
      children: "Conclusion: Lessons from the core"
    }), "\n", createVNode(_components.p, {
      children: "A year of rebuilding search taught me humility. Architecture is not a fortress of correctness, it is a living system shaped by feedback and purpose."
    }), "\n", createVNode(_components.p, {
      children: "Here is the checklist I will keep using:"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Focus on signals:"
        }), " Build the shortest path from user action to system learning."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Optimize for learning speed:"
        }), " Let velocity drive correctness, not the other way around."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Tie everything to business KPIs:"
        }), " Technical success without impact is not success."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Organize for synergy:"
        }), " Break functional barriers, enable shared ownership."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Adopt a product mindset:"
        }), " Serve the user and the business, measure it, and adjust."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["The most valuable insights rarely come from textbooks or architecture diagrams. They emerge from building, breaking, and rebuilding real systems in the messy reality of production. As Einstein wisely noted: ", createVNode(_components.em, {
        children: "“The only source of knowledge is experience.”"
      }), " This year of rebuilding search proved that truth over and over."]
    }), "\n", createVNode(_components.p, {
      children: "If you are leading or building similar systems, I hope these hard won lessons help you navigate the complexity with more clarity and less detour than we had."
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

const url = "src/content/blog/lessons-learned-from-building-search.mdx";
const file = "/home/user/personal-website/src/content/blog/lessons-learned-from-building-search.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$Image },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/home/user/personal-website/src/content/blog/lessons-learned-from-building-search.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
