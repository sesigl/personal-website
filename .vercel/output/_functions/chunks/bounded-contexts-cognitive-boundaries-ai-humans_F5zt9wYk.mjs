import { F as Fragment, _ as __astro_tag_component__, g as createVNode } from './astro/server_6_o1h4tw.mjs';
import { $ as $$Image } from './_astro_assets_CvBBSDSj.mjs';
import __0_______images_blog_posts_bounded_contexts_cognitive_boundaries_bounded_contexts_ai_cognitive_png__ from './bounded-contexts-ai-cognitive_DvhdBSgU.mjs';
import 'clsx';

const frontmatter = {
  "title": "Bounded Contexts as Cognitive Boundaries for AI and Humans",
  "pubDate": "2026-02-03",
  "heroImage": "/src/images/blog/posts/bounded-contexts-cognitive-boundaries/bounded-contexts-ai-cognitive.png",
  "description": "Explores how bounded contexts from Domain-Driven Design serve as cognitive boundaries that improve signal-to-noise ratio for both humans and LLMs, making AI-assisted coding more reliable and reducing complexity in modern software development.",
  "category": "tech",
  "slug": "bounded-contexts-cognitive-boundaries-ai-humans",
  "readingTimeInMinutes": 12
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "the-problem-ai-amplifies-complexity",
    "text": "The problem: AI amplifies complexity"
  }, {
    "depth": 2,
    "slug": "the-solution-in-one-minute-bounded-contexts",
    "text": "The solution in one minute: bounded contexts"
  }, {
    "depth": 2,
    "slug": "why-ai-needs-boundaries-signal-to-noise-ratio",
    "text": "Why AI needs boundaries: signal-to-noise ratio"
  }, {
    "depth": 3,
    "slug": "attention-is-a-scarce-resource",
    "text": "Attention is a scarce resource"
  }, {
    "depth": 3,
    "slug": "monoliths-destroy-signal",
    "text": "Monoliths destroy signal"
  }, {
    "depth": 3,
    "slug": "bounded-contexts-concentrate-signal",
    "text": "Bounded contexts concentrate signal"
  }, {
    "depth": 3,
    "slug": "parallelism-without-chaos",
    "text": "Parallelism without chaos"
  }, {
    "depth": 3,
    "slug": "the-bounded-context-version",
    "text": "The bounded-context version"
  }, {
    "depth": 2,
    "slug": "the-bounded-context-map-and-the-contract",
    "text": "The bounded-context map and the contract"
  }, {
    "depth": 2,
    "slug": "the-showdown-one-change-that-breaks-weak-architecture",
    "text": "The showdown: one change that breaks weak architecture"
  }, {
    "depth": 3,
    "slug": "what-happens-in-the-monolith",
    "text": "What happens in the monolith"
  }, {
    "depth": 3,
    "slug": "what-happens-with-bounded-contexts",
    "text": "What happens with bounded contexts"
  }, {
    "depth": 2,
    "slug": "conclusion-architecture-is-context-engineering",
    "text": "Conclusion: architecture is context engineering"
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
    h3: "h3",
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
        alt: "Post",
        src: __0_______images_blog_posts_bounded_contexts_cognitive_boundaries_bounded_contexts_ai_cognitive_png__
      })
    }), "\n", createVNode(_components.p, {
      children: "Software engineering has always been a human problem, and honestly, it still is."
    }), "\n", createVNode(_components.p, {
      children: "The hard part was never typing code. The hard part is our limited capacity to hold the right information in our head while solving a task. Once the relevant information becomes too much, things slow down, mistakes happen, and we start creating accidental complexity without really noticing it."
    }), "\n", createVNode(_components.p, {
      children: "Exactly the same thing happens with LLMs."
    }), "\n", createVNode(_components.p, {
      children: ["This is not mainly about hitting a hard context limit. Even far below the maximum context window, model performance already goes down as prompts grow larger and noisier. Research shows that irrelevant or badly structured context hurts reasoning quality, even when the model technically “supports” long inputs", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-2",
          id: "user-content-fnref-2",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "1"
        })
      }), " ", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-3",
          id: "user-content-fnref-3",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "2"
        })
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: "So if you want AI-assisted coding to actually be reliable, the goal is not stuff more context into the prompt.\nThe goal is to design systems so that each task needs less context in the first place."
    }), "\n", createVNode(_components.p, {
      children: "One of the most effective ways to do that is bounded contexts."
    }), "\n", createVNode(_components.p, {
      children: "Bounded contexts are not just some old-school architectural pattern.\nThey are one of the most effective ways to improve the Signal-to-Noise Ratio for both humans and AI agents working on the same codebase."
    }), "\n", createVNode(_components.h2, {
      id: "the-problem-ai-amplifies-complexity",
      children: "The problem: AI amplifies complexity"
    }), "\n", createVNode(_components.p, {
      children: "AI can write code faster than we can reason about it."
    }), "\n", createVNode(_components.p, {
      children: "The bottleneck in modern development is no longer typing speed, it is context management. When multiple AI agents work on the same product, complexity compounds faster than it ever did with humans. And the failure modes show up very quickly:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "hallucinations"
      }), "\n", createVNode(_components.li, {
        children: "unsafe refactorings"
      }), "\n", createVNode(_components.li, {
        children: "fragile changes"
      }), "\n", createVNode(_components.li, {
        children: "accidental coupling"
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "The problem is not that the model is “not smart enough”."
    }), "\n", createVNode(_components.p, {
      children: "The problem is that we give it too much irrelevant context, which creates ambiguity. And ambiguity is where correctness usually dies."
    }), "\n", createVNode(_components.h2, {
      id: "the-solution-in-one-minute-bounded-contexts",
      children: "The solution in one minute: bounded contexts"
    }), "\n", createVNode(_components.p, {
      children: "A bounded context is a clearly defined slice of the system where:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "language is consistent"
      }), "\n", createVNode(_components.li, {
        children: "responsibilities are clear"
      }), "\n", createVNode(_components.li, {
        children: "models do not leak across boundaries"
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "Think about a supermarket. You do not need to know where every item is located. You only need to know which section to search, vegetables, bakery, meat, and so on."
    }), "\n", createVNode(_components.p, {
      children: "Bounded contexts apply the same principle to code. They reduce the search space."
    }), "\n", createVNode(_components.p, {
      children: "These boundaries were originally designed for humans. But they map extremely well to what LLMs need to perform reliably, which is a small, high-signal working set."
    }), "\n", createVNode(_components.h2, {
      id: "why-ai-needs-boundaries-signal-to-noise-ratio",
      children: "Why AI needs boundaries: signal-to-noise ratio"
    }), "\n", createVNode(_components.h3, {
      id: "attention-is-a-scarce-resource",
      children: "Attention is a scarce resource"
    }), "\n", createVNode(_components.p, {
      children: ["Modern LLMs are built on the Transformer architecture, which relies on attention mechanisms to decide which tokens matter during prediction", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-1",
          id: "user-content-fnref-1",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "3"
        })
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: "Attention is capacity, not magic. As more irrelevant tokens enter the context window, attention gets diluted. Bigger context does not automatically mean better results."
    }), "\n", createVNode(_components.p, {
      children: ["This is not just theory. Multiple studies show that even long-context models struggle to reliably use relevant information when the prompt grows, especially when relevant parts are surrounded by distractors or sit somewhere in the middle of a long input", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-2",
          id: "user-content-fnref-2-2",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "1"
        })
      }), " ", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-3",
          id: "user-content-fnref-3-2",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "2"
        })
      }), " ", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-4",
          id: "user-content-fnref-4",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "4"
        })
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: "In short, more tokens can actually make reasoning worse."
    }), "\n", createVNode(_components.h3, {
      id: "monoliths-destroy-signal",
      children: "Monoliths destroy signal"
    }), "\n", createVNode(_components.p, {
      children: "Now translate this into software architecture."
    }), "\n", createVNode(_components.p, {
      children: "A monolith, especially one built around shared models and reusable services, forces an AI agent to ingest a lot of unrelated code. You end up with big classes and types that mix concerns."
    }), "\n", createVNode(_components.p, {
      children: "The classic example is an Order model that slowly absorbs billing, stock, promotions, shipping, seller logic, and whatever comes next."
    }), "\n", createVNode(_components.p, {
      children: "Even if the change you want to make is small, tight coupling forces broad retrieval. Relevant tokens compete with irrelevant ones, and the Signal-to-Noise Ratio drops."
    }), "\n", createVNode(_components.h3, {
      id: "bounded-contexts-concentrate-signal",
      children: "Bounded contexts concentrate signal"
    }), "\n", createVNode(_components.p, {
      children: "Bounded contexts flip this dynamic."
    }), "\n", createVNode(_components.p, {
      children: "By slicing the application into vertical subdomains, each context limits the retrieval and reasoning scope. The tokens in the prompt become higher density and higher relevance."
    }), "\n", createVNode(_components.p, {
      children: "The result is fewer hallucinations, safer refactorings, and clearer intent."
    }), "\n", createVNode(_components.h3, {
      id: "parallelism-without-chaos",
      children: "Parallelism without chaos"
    }), "\n", createVNode(_components.p, {
      children: "There is another important side effect."
    }), "\n", createVNode(_components.p, {
      children: "Independent contexts allow multiple AI agents to work in parallel without stepping on each other’s toes. Not only do you get fewer merge conflicts, you also get fewer conceptual collisions."
    }), "\n", createVNode(_components.p, {
      children: "An “order” in billing is not the same thing as an “order” in warehouse. Bounded contexts keep those meanings separate by design."
    }), "\n", createVNode(_components.p, {
      children: "Bounded contexts are attention boundaries. They protect the model’s focus."
    }), "\n", createVNode(_components.p, {
      children: "xth (what AI generates by default)"
    }), "\n", createVNode(_components.p, {
      children: "Without explicit guidance, an AI usually produces something like this:"
    }), "\n", createVNode(_components.pre, {
      class: "astro-code github-dark",
      style: {
        backgroundColor: "#24292e",
        color: "#e1e4e8",
        overflowX: "auto"
      },
      tabindex: "0",
      "data-language": "plaintext",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "src/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "  api/ (routes, controllers)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "  core/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "    models/ (Product, Inventory, Price, Promotion, Reservation, Money, Order…)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "    services/ (PricingService, WarehouseService, InventoryService…)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "    rules/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "    repositories/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "  shared/"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "This structure is familiar, convenient, and dangerous."
    }), "\n", createVNode(_components.p, {
      children: "Models are shared. Services call each other freely. Rules live in central folders with no clear ownership. Everything works, tests pass, but coupling grows silently."
    }), "\n", createVNode(_components.h3, {
      id: "the-bounded-context-version",
      children: "The bounded-context version"
    }), "\n", createVNode(_components.p, {
      children: "In the bounded-context version, the system is split into two explicit contexts:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "Pricing"
      }), "\n", createVNode(_components.li, {
        children: "Warehouse"
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "The only shared surface is a small, explicit contract."
    }), "\n", createVNode(_components.pre, {
      class: "astro-code github-dark",
      style: {
        backgroundColor: "#24292e",
        color: "#e1e4e8",
        overflowX: "auto"
      },
      tabindex: "0",
      "data-language": "plaintext",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "src/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "  api/                              (routes, controllers)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "  modules/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "    pricing/                        (Pricing Bounded Context)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "      application/                  (PricingService)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "      domain/                       (PriceEntry, Money, SKU, Promotion…)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "      infrastructure/               (InMemoryPriceRepository, WarehouseAdapter…)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "    warehouse/                      (Warehouse Bounded Context)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "      application/                  (WarehouseService)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "      domain/                       (InventoryItem, Quantity, Reservation, SKU…)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "      infrastructure/               (InMemoryInventoryRepository…)"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "  shared/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "    contract/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "      warehouse/"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            children: "        AvailabilitySignal.ts       (Published Language)"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: ["Each bounded context is a vertical slice. It owns its domain, its application logic, and its infrastructure. The only thing that crosses the boundary is the explicit contract: ", createVNode(_components.code, {
        children: "AvailabilitySignal"
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: ["Notice that both contexts have their own ", createVNode(_components.code, {
        children: "SKU"
      }), " value object. This is intentional. An SKU in Pricing is not the same concept as an SKU in Warehouse. They might have the same format today, but their semantics and evolution are independent."]
    }), "\n", createVNode(_components.p, {
      children: "To enforce this, I use dependency-cruiser rules. These rules are not documentation or conventions."
    }), "\n", createVNode(_components.p, {
      children: "This is not a linter warning. It is a build failure."
    }), "\n", createVNode(_components.p, {
      children: "If an AI agent tries to import a Warehouse domain model into Pricing, the build breaks immediately. The dependency rules are the architecture spec."
    }), "\n", createVNode(_components.h2, {
      id: "the-bounded-context-map-and-the-contract",
      children: "The bounded-context map and the contract"
    }), "\n", createVNode(_components.p, {
      children: "This is the structure the system enforces:"
    }), "\n", createVNode(_components.pre, {
      class: "mermaid",
      children: "flowchart LR\n  subgraph Contracts[\"Published Language (Contracts)\"]\n    AvailabilitySignal[AvailabilitySignal]\n  end\n\n  subgraph Pricing[\"Pricing Bounded Context\"]\n    PApp[\"Application\"]\n    PDom[\"Domain (PriceEntry AR, rules, VOs)\"]\n    PInfra[\"Infrastructure\"]\n    PInfra --> PApp --> PDom\n  end\n\n  subgraph Warehouse[\"Warehouse Bounded Context\"]\n    WApp[\"Application\"]\n    WDom[\"Domain (InventoryItem AR)\"]\n    WInfra[\"Infrastructure\"]\n    WInfra --> WApp --> WDom\n  end\n\n  PDom -. \"consumes\" .-> AvailabilitySignal\n  WDom -. \"publishes\" .-> AvailabilitySignal\n  PInfra -->|\"getAvailability(sku)\"| WApp"
    }), "\n", createVNode(_components.p, {
      children: "In DDD terms, this relationship has a precise name:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "Customer–Supplier relationship"
      }), "\n", createVNode(_components.li, {
        children: "Published Language as the integration pattern"
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "Pricing is the customer. Warehouse is the supplier. The shared language is intentionally small and boring."
    }), "\n", createVNode(_components.h2, {
      id: "the-showdown-one-change-that-breaks-weak-architecture",
      children: "The showdown: one change that breaks weak architecture"
    }), "\n", createVNode(_components.p, {
      children: "The change request is deliberately cross-context:"
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.strong, {
        children: "Pricing behavior depends on warehouse state."
      })
    }), "\n", createVNode(_components.p, {
      children: "For example, during Black Friday a discount applies. But if the item is low stock, the discount should be reduced or skipped entirely. Warehouse does not care about Black Friday. Pricing does."
    }), "\n", createVNode(_components.h3, {
      id: "what-happens-in-the-monolith",
      children: "What happens in the monolith"
    }), "\n", createVNode(_components.p, {
      children: "In the monolith, the AI takes the path of least resistance."
    }), "\n", createVNode(_components.p, {
      children: "It already has access to everything, so it reaches straight through the abstraction. Pricing logic imports inventory data directly and checks stock counts inline."
    }), "\n", createVNode(_components.p, {
      children: "In practice, this becomes something like:"
    }), "\n", createVNode(_components.pre, {
      class: "astro-code github-dark",
      style: {
        backgroundColor: "#24292e",
        color: "#e1e4e8",
        overflowX: "auto"
      },
      tabindex: "0",
      "data-language": "typescript",
      children: createVNode(_components.code, {
        children: createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "if"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " (product.inventory.count "
          }), createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "<"
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: " 5"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ") { "
          }), createVNode(_components.span, {
            style: {
              color: "#B392F0"
            },
            children: "reduceDiscount"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "(); }"
          })]
        })
      })
    }), "\n", createVNode(_components.p, {
      children: "It works.\nThe tests pass.\nAnd you have just created one more coupling making your monolith worse."
    }), "\n", createVNode(_components.p, {
      children: "Now the coupling is implicit:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "Pricing logic depends on warehouse internals"
      }), "\n", createVNode(_components.li, {
        children: "Inventory semantics leak into pricing rules"
      }), "\n", createVNode(_components.li, {
        children: "The next change requires even more context to avoid breaking something"
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "Nothing explodes immediately. But the system just became harder to reason about, for humans and for AI agents."
    }), "\n", createVNode(_components.h3, {
      id: "what-happens-with-bounded-contexts",
      children: "What happens with bounded contexts"
    }), "\n", createVNode(_components.p, {
      children: "In the bounded-context design, this shortcut is impossible."
    }), "\n", createVNode(_components.p, {
      children: "Pricing does not have access to inventory internals. It only sees a published contract: AvailabilitySignal."
    }), "\n", createVNode(_components.p, {
      children: "So the AI is forced to stop and think:"
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.em, {
        children: "“I don’t have inventory. I only have availability.”"
      })
    }), "\n", createVNode(_components.p, {
      children: "The code becomes:"
    }), "\n", createVNode(_components.pre, {
      class: "astro-code github-dark",
      style: {
        backgroundColor: "#24292e",
        color: "#e1e4e8",
        overflowX: "auto"
      },
      tabindex: "0",
      "data-language": "typescript",
      children: createVNode(_components.code, {
        children: createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#F97583"
            },
            children: "if"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " (availability.isLow) { "
          }), createVNode(_components.span, {
            style: {
              color: "#B392F0"
            },
            children: "reduceDiscount"
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "(); }"
          })]
        })
      })
    }), "\n", createVNode(_components.p, {
      children: "In one sentence, this is the difference:"
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "In the monolith, the AI reaches through the abstraction"
      }), " (", createVNode(_components.code, {
        children: "product.inventory.count"
      }), ").\n", createVNode(_components.strong, {
        children: "In the bounded context, it is forced to respect the contract"
      }), " (", createVNode(_components.code, {
        children: "availability.isLow"
      }), ")."]
    }), "\n", createVNode(_components.p, {
      children: "That single constraint is doing a lot of architectural work."
    }), "\n", createVNode(_components.h2, {
      id: "conclusion-architecture-is-context-engineering",
      children: "Conclusion: architecture is context engineering"
    }), "\n", createVNode(_components.p, {
      children: "Context engineering is not stuffing more information into the prompt."
    }), "\n", createVNode(_components.p, {
      children: "It is not mainly about skills, commands, or clever prompt tricks."
    }), "\n", createVNode(_components.p, {
      children: "It is a strong foundation, a well-structured application that reduces ambiguity and keeps tasks local:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "separate by bounded context and map to subdomains"
      }), "\n", createVNode(_components.li, {
        children: "keep write consistency inside aggregate roots"
      }), "\n", createVNode(_components.li, {
        children: "make cross-context contracts explicit and boring"
      }), "\n", createVNode(_components.li, {
        children: "enforce boundaries with automation, not tribal knowledge"
      }), "\n", createVNode(_components.li, {
        children: "use tests as executable specifications"
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "This is how you design a system so that each task needs less context."
    }), "\n", createVNode(_components.p, {
      children: "Bounded contexts reduce cognitive load for humans, and they reduce required context for LLMs even more. This reduction unlocks speed, safety, and parallelism in modern development."
    }), "\n", createVNode(_components.p, {
      children: "Good architecture has always been about managing complexity."
    }), "\n", createVNode(_components.p, {
      children: "AI just made the cost of ignoring it impossible to hide."
    }), "\n", createVNode(_components.section, {
      "data-footnotes": "",
      class: "footnotes",
      children: [createVNode(_components.h2, {
        class: "sr-only",
        id: "footnote-label",
        children: "Footnotes"
      }), "\n", createVNode(_components.ol, {
        children: ["\n", createVNode(_components.li, {
          id: "user-content-fn-2",
          children: ["\n", createVNode(_components.p, {
            children: ["Liu, N., et al. (2023). ", createVNode(_components.em, {
              children: "Lost in the Middle: How Language Models Use Long Contexts"
            }), ". arXiv:2307.03172. ", createVNode(_components.a, {
              href: "https://arxiv.org/abs/2307.03172",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "https://arxiv.org/abs/2307.03172"
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-2",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 1",
              class: "data-footnote-backref",
              children: "↩"
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-2-2",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 1-2",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "2"
              })]
            })]
          }), "\n"]
        }), "\n", createVNode(_components.li, {
          id: "user-content-fn-3",
          children: ["\n", createVNode(_components.p, {
            children: ["Shi, F., et al. (2023). ", createVNode(_components.em, {
              children: "Large Language Models Can Be Easily Distracted by Irrelevant Context"
            }), ". arXiv:2302.00093. ", createVNode(_components.a, {
              href: "https://arxiv.org/abs/2302.00093",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "https://arxiv.org/abs/2302.00093"
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-3",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 2",
              class: "data-footnote-backref",
              children: "↩"
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-3-2",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 2-2",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "2"
              })]
            })]
          }), "\n"]
        }), "\n", createVNode(_components.li, {
          id: "user-content-fn-1",
          children: ["\n", createVNode(_components.p, {
            children: ["Vaswani, A., et al. (2017). ", createVNode(_components.em, {
              children: "Attention Is All You Need"
            }), ". arXiv:1706.03762. ", createVNode(_components.a, {
              href: "https://arxiv.org/abs/1706.03762",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "https://arxiv.org/abs/1706.03762"
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-1",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 3",
              class: "data-footnote-backref",
              children: "↩"
            })]
          }), "\n"]
        }), "\n", createVNode(_components.li, {
          id: "user-content-fn-4",
          children: ["\n", createVNode(_components.p, {
            children: ["Hsieh, C., et al. (2024). ", createVNode(_components.em, {
              children: "Found in the Middle: How Language Models Use Positional Information"
            }), ". arXiv:2406.16008. ", createVNode(_components.a, {
              href: "https://arxiv.org/abs/2406.16008",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "https://arxiv.org/abs/2406.16008"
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

const url = "src/content/blog/bounded-contexts-cognitive-boundaries-ai-humans.mdx";
const file = "/home/user/personal-website/src/content/blog/bounded-contexts-cognitive-boundaries-ai-humans.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$Image },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/home/user/personal-website/src/content/blog/bounded-contexts-cognitive-boundaries-ai-humans.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
