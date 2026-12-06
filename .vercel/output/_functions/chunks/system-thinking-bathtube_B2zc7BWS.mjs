import { F as Fragment, _ as __astro_tag_component__, g as createVNode } from './astro/server_6_o1h4tw.mjs';
import { $ as $$Image } from './_astro_assets_CvBBSDSj.mjs';
import __0_______images_blog_posts_systems_thinking_in_software_engineering_systems_thinking_in_software_engineering_png__ from './systems-thinking-in-software-engineering_BdyswEeg.mjs';
import __1_______images_blog_posts_systems_thinking_in_software_engineering_system_thinking_diagram_png__ from './system-thinking-diagram_wpIGjDMt.mjs';
import __2_______images_blog_posts_systems_thinking_in_software_engineering_reignforcing_loops_png__ from './reignforcing-loops_BtenlLCn.mjs';
import __3_______images_blog_posts_systems_thinking_in_software_engineering_balancing_loop_png__ from './balancing-loop_ClYVvNMJ.mjs';
import __4_______images_blog_posts_systems_thinking_in_software_engineering_think_beyond_events_png__ from './think-beyond-events_B7EFMMn8.mjs';
import __5_______images_blog_posts_systems_thinking_in_software_engineering_death_spiral_png__ from './death-spiral_nNww6Hhs.mjs';
import 'clsx';

const frontmatter = {
  "title": "Systems Thinking in Software Engineering: From Overflowing Bathtubs to Sustainable Systems",
  "pubDate": "2025-04-13",
  "heroImage": "/src/images/blog/posts/systems-thinking-in-software-engineering/systems-thinking-in-software-engineering.png",
  "description": "Stop firefighting software issues and start understanding the underlying system dynamics through Systems Thinking. This post introduces models like the \"technical debt bathtub\" and key leverage points to improve flow, stability, and team performance. Build better software, faster and more reliably, by focusing on systemic health.",
  "category": "leadership",
  "slug": "systems-thinking-in-software-engineering",
  "readingTimeInMinutes": 13,
  "spotifyLink": "https://open.spotify.com/episode/3TShOFawiwY48rc2nL2LOu?si=bDqCur03THa585JSG37jxQ"
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "the-bathtub-modelstocks-flows-and-feedback-loops",
    "text": "The Bathtub Model—Stocks, Flows, and Feedback Loops"
  }, {
    "depth": 3,
    "slug": "the-basics-of-system-dynamics",
    "text": "The Basics of System Dynamics"
  }, {
    "depth": 3,
    "slug": "feedback-loops-the-hidden-forces-driving-your-team",
    "text": "Feedback Loops: The Hidden Forces Driving Your Team"
  }, {
    "depth": 2,
    "slug": "model-thinkingseeing-beyond-events-to-systems",
    "text": "Model Thinking—Seeing Beyond Events to Systems"
  }, {
    "depth": 3,
    "slug": "the-four-levels-of-understanding-systems",
    "text": "The Four Levels of Understanding Systems"
  }, {
    "depth": 3,
    "slug": "why-all-models-are-wrong-but-some-are-useful",
    "text": "Why All Models Are Wrong (But Some Are Useful)"
  }, {
    "depth": 2,
    "slug": "leverage-pointswhere-to-intervene-for-maximum-impact",
    "text": "Leverage Points—Where to Intervene for Maximum Impact"
  }, {
    "depth": 2,
    "slug": "evidence-from-the-field-how-systemic-changes-drive-performance",
    "text": "Evidence from the Field: How Systemic Changes Drive Performance"
  }, {
    "depth": 2,
    "slug": "tools-to-start-today",
    "text": "Tools to Start Today"
  }, {
    "depth": 3,
    "slug": "1-the-5-whys",
    "text": "1. The 5 Whys"
  }, {
    "depth": 3,
    "slug": "2-causal-loop-diagrams-clds",
    "text": "2. Causal Loop Diagrams (CLDs)"
  }, {
    "depth": 3,
    "slug": "3-the-widen-the-drain-rule-eg-20-rule",
    "text": "3. The “Widen the Drain” Rule (e.g., 20% Rule)"
  }, {
    "depth": 3,
    "slug": "4-tracking-system-behavior-measurement",
    "text": "4. Tracking System Behavior (Measurement)"
  }, {
    "depth": 2,
    "slug": "conclusion-from-chaos-to-clarity",
    "text": "Conclusion: From Chaos to Clarity"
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
    em: "em",
    h2: "h2",
    h3: "h3",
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
        alt: "Overflowing-Technical-Debt-Bathtub",
        src: __0_______images_blog_posts_systems_thinking_in_software_engineering_systems_thinking_in_software_engineering_png__
      })
    }), "\n", createVNode(_components.p, {
      children: "Imagine your codebase or software system is a bathtub. The water level represents accumulated issues like technical debt, bugs, performance bottlenecks. The faucet constantly pours in new features, necessary changes, and sometimes, rushed code (inflow). The drain represents the crucial work of refactoring, fixing bugs, improving tests, and paying down that debt (outflow)."
    }), "\n", createVNode(_components.p, {
      children: "What happens if the inflow consistently outpaces the outflow? The tub inevitably overflows. In software, this overflow manifests as unexpected delays, critical outages, user complaints, unpredictable delivery timelines, and team burnout."
    }), "\n", createVNode(_components.p, {
      children: "Many teams react by frantically bailing water – pulling all-nighters, cutting corners elsewhere, pushing harder (often leading to more inflow problems). Systems thinking offers a different approach: instead of just bailing, let’s examine the system itself. Can we adjust the faucet (improve code quality, better planning)? Can we widen the drain (automate testing, dedicate time for refactoring)?"
    }), "\n", createVNode(_components.p, {
      children: "This post will guide you through applying systems thinking to software development. You’ll learn how to:"
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "See the whole system:"
        }), " Understand how different parts (code, people, processes) interact, moving beyond isolated bugs or features."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Diagnose root causes:"
        }), " Use mental models to find why problems keep recurring."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Find high-impact solutions:"
        }), " Apply changes at key “leverage points” for lasting improvement."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Measure what matters:"
        }), " Focus on systemic health and sustainable pace, supported by real-world evidence and effective measurement practices."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "Whether you’re writing your first lines of code, leading a team, or defining the product roadmap, understanding these dynamics is key to building better software, faster and more reliably."
    }), "\n", createVNode(_components.p, {
      children: "To effectively manage this “bathtub“, we first need to grasp the fundamental building blocks of any system."
    }), "\n", createVNode(_components.h2, {
      id: "the-bathtub-modelstocks-flows-and-feedback-loops",
      children: "The Bathtub Model—Stocks, Flows, and Feedback Loops"
    }), "\n", createVNode(_components.h3, {
      id: "the-basics-of-system-dynamics",
      children: "The Basics of System Dynamics"
    }), "\n", createVNode(_components.p, {
      children: "At its core, any system, including software development, involves:"
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Stocks:"
        }), " Accumulations of things over time. Think of these as levels you can measure at a point in time (e.g., amount of technical debt, number of open critical bugs, psychological safety, economic value)", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-1",
            id: "user-content-fnref-1",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "1"
          })
        }), "."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Flows:"
        }), " The rates at which stocks change. These are actions happening over time (e.g., rate of new features added per sprint, rate of bugs fixed per week, rate of tests added)", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-1",
            id: "user-content-fnref-1-2",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "1"
          })
        }), "."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Feedback Loops:"
        }), " The interactions where a change in a stock or flow influences other parts of the system, potentially looping back to affect the original element. These loops drive the system’s behavior", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-2",
            id: "user-content-fnref-2",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "2"
          })
        }), "."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["Donella H. Meadows, author of the book ", createVNode(_components.em, {
        children: "Thinking in Systems"
      }), ", describes a system like so:"]
    }), "\n", createVNode(_components.p, {
      children: ["“A system is a set of things—people, cells, molecules, or whatever—interconnected in such a way that they produce their own pattern of behavior over time. … ", createVNode(_components.strong, {
        children: "A system is more than the sum of its parts"
      }), ". It may exhibit adaptive, dynamic, goal-seeking, self-preserving, and sometimes evolutionary behavior.”", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-3",
          id: "user-content-fnref-3",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "3"
        })
      })]
    }), "\n", createVNode(_components.p, {
      children: ["Understanding system behavior often starts with measuring these stocks and flows over time", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-4",
          id: "user-content-fnref-4",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "4"
        })
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: ["A system diagram visualizes the system having a specific problem driven angle. The “Bathtub Model” is a common analogy used in systems thinking to illustrate the basic dynamics of accumulation, where a stock is influenced by inflows and outflows", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-5",
          id: "user-content-fnref-5",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "5"
        })
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: createVNode(_component0, {
        alt: "System Thinking Diagram",
        src: __1_______images_blog_posts_systems_thinking_in_software_engineering_system_thinking_diagram_png__
      })
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.em, {
        children: "Diagram: The Technical Debt Bathtub. Inflow increases the stock (debt), outflow decreases it. Pressure often increases inflow, while investment in quality increases outflow. Clouds are used to express boundaries (simplification)."
      })
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.strong, {
        children: "Example:"
      })
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "If your team merges new code faster than it refactors or fixes underlying issues (inflow > outflow), the stock of technical debt rises."
      }), "\n", createVNode(_components.li, {
        children: "If you invest time in automating tests or improving deployment processes (increase outflow capacity), you can stabilize or reduce the debt level, even with ongoing feature development."
      }), "\n"]
    }), "\n", createVNode(_components.h3, {
      id: "feedback-loops-the-hidden-forces-driving-your-team",
      children: "Feedback Loops: The Hidden Forces Driving Your Team"
    }), "\n", createVNode(_components.p, {
      children: ["Feedback loops are critical because they often explain ", createVNode(_components.em, {
        children: "why"
      }), " systems behave counterintuitively."]
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: ["\n", createVNode(_components.p, {
          children: [createVNode(_components.strong, {
            children: "Reinforcing Loops:"
          }), " These amplify change. A small push can lead to accelerating growth or decline", createVNode(_components.sup, {
            children: createVNode(_components.a, {
              href: "#user-content-fn-2",
              id: "user-content-fnref-2-2",
              "data-footnote-ref": "",
              "aria-describedby": "footnote-label",
              children: "2"
            })
          }), "."]
        }), "\n", createVNode(_components.p, {
          children: createVNode(_component0, {
            alt: "Reinforcing Loops",
            src: __2_______images_blog_posts_systems_thinking_in_software_engineering_reignforcing_loops_png__
          })
        }), "\n", createVNode(_components.p, {
          children: createVNode(_components.em, {
            children: "Result: A death spiral where pressure leads to poor quality, causing delays, which increases pressure."
          })
        }), "\n"]
      }), "\n", createVNode(_components.li, {
        children: ["\n", createVNode(_components.p, {
          children: [createVNode(_components.strong, {
            children: "Balancing Loops (Stabilizers):"
          }), " These seek equilibrium or a goal. They resist change and try to keep things stable", createVNode(_components.sup, {
            children: createVNode(_components.a, {
              href: "#user-content-fn-2",
              id: "user-content-fnref-2-3",
              "data-footnote-ref": "",
              "aria-describedby": "footnote-label",
              children: "2"
            })
          }), "."]
        }), "\n", createVNode(_components.p, {
          children: createVNode(_component0, {
            alt: "Balancing Loops",
            src: __3_______images_blog_posts_systems_thinking_in_software_engineering_balancing_loop_png__
          })
        }), "\n", createVNode(_components.p, {
          children: createVNode(_components.em, {
            children: "Result: A sustainable pace where quality investments free up time, allowing for continued investment."
          })
        }), "\n"]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["To fix systemic problems, you often need to adjust the feedback loops at play", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-2",
          id: "user-content-fnref-2-4",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "2"
        })
      }), ". This might involve strengthening balancing loops (like adding automated testing or dedicated refactoring time) to stabilize the system. When it comes to reinforcing loops, the strategy depends: we aim to weaken or break negative ones (like changing incentives that reward rushing over quality), but we should actively look for opportunities to initiate or strengthen positive reinforcing loops – think of how celebrating small wins can build morale that fuels bigger successes, or how investing in learning creates a cycle of improving skills and results."]
    }), "\n", createVNode(_components.p, {
      children: ["It’s important to note that while the bathtub provides a clear, fundamental example of a single-stock system, it’s just one lens through which to view software development challenges. Many real-world systems involve multiple interacting stocks (think feature velocity, bug counts, ", createVNode(_components.em, {
        children: "and"
      }), " team energy levels all influencing each other) and exhibit more complex dynamic patterns beyond simple accumulation", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-2",
          id: "user-content-fnref-2-5",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "2"
        })
      }), ". However, the core principles you’ve learned here – identifying stocks, managing flows, and understanding feedback loops – are the essential building blocks for analyzing ", createVNode(_components.em, {
        children: "any"
      }), " system, regardless of its specific structure", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-1",
          id: "user-content-fnref-1-3",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "1"
        })
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: "Understanding these fundamental mechanics is the first step, but truly effective problem-solving also requires us to shift how we perceive issues – moving beyond immediate events to see the underlying patterns and structures. This is where ‘Model Thinking’ comes in."
    }), "\n", createVNode(_components.h2, {
      id: "model-thinkingseeing-beyond-events-to-systems",
      children: "Model Thinking—Seeing Beyond Events to Systems"
    }), "\n", createVNode(_components.h3, {
      id: "the-four-levels-of-understanding-systems",
      children: "The Four Levels of Understanding Systems"
    }), "\n", createVNode(_components.p, {
      children: ["Reacting to problems often keeps us stuck. Systems thinking encourages digging deeper by recognizing different levels of understanding, often associated with the work of Peter Senge", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-7",
          id: "user-content-fnref-7",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "6"
        })
      }), ":"]
    }), "\n", createVNode(_components.p, {
      children: createVNode(_component0, {
        alt: "",
        src: __4_______images_blog_posts_systems_thinking_in_software_engineering_think_beyond_events_png__
      })
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Events:"
        }), " Reacting to isolated incidents (“Server crashed!”). Fixes are often temporary bandaids."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Patterns:"
        }), " Observing trends over time (“Server crashed on Tuesday during peak load”). Allows for anticipation and better diagnosis."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "System Structures:"
        }), " Understanding ", createVNode(_components.em, {
          children: "how"
        }), " the parts relate – the processes, code architecture, team communication pathways (“The load balancer config and tight coupling prevent scaling”). This is where robust solutions lie."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Mental Models:"
        }), " The deeply held beliefs and assumptions that shape the system (“Our team believes shipping fast is more important than stability”). Challenging these is often the deepest and most powerful way to create change", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-7",
            id: "user-content-fnref-7-2",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "6"
          })
        }), "."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["The goal is to move beyond reacting to Events and start understanding the Patterns, Structures, and Mental Models driving them", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-7",
          id: "user-content-fnref-7-3",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "6"
        })
      }), ". This shift is crucial for everyone, from junior dev spotting a recurring bug pattern to a project manager wondering why deliveries are unreliable."]
    }), "\n", createVNode(_components.h3, {
      id: "why-all-models-are-wrong-but-some-are-useful",
      children: "Why All Models Are Wrong (But Some Are Useful)"
    }), "\n", createVNode(_components.p, {
      children: ["The bathtub, feedback loops, and levels are models – simplifications of complex reality. They help us focus but inevitably leave things out (like team morale, market changes, specific legacy constraints). As statistician George Box famously stated, “Essentially, all models are wrong, but some models are useful.”", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-8",
          id: "user-content-fnref-8",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "7"
        })
      })]
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.strong, {
        children: "When Models Fail:"
      })
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: ["They oversimplify reality (e.g., assuming adding more developers automatically speeds up a delayed project – a violation of Brooks’s Law", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-9",
            id: "user-content-fnref-9",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "8"
          })
        }), ")."]
      }), "\n", createVNode(_components.li, {
        children: "They ignore crucial feedback (e.g., not updating delivery forecasts based on actual progress and encountered issues)."
      }), "\n", createVNode(_components.li, {
        children: ["We forget they are models and treat them as absolute truth", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-3",
            id: "user-content-fnref-3-2",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "3"
          })
        }), "."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.strong, {
        children: "How to Use Models Effectively:"
      })
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Be Explicit:"
        }), " State the assumptions in your model."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Test Predictions:"
        }), " Does the model help you anticipate behavior? (“If we add tests here, will bug rates decrease?”)"]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Iterate:"
        }), " When reality differs from the model, refine the model rather than blaming reality", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-3",
            id: "user-content-fnref-3-3",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "3"
          })
        }), ". This also applies to the bathtub model itself – it highlights tech debt accumulation well, but different problems might require models emphasizing interacting growth limits, resource competition, or significant delays in feedback. Part of developing systems thinking skill is recognizing which model structure best fits the problem at hand", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-2",
            id: "user-content-fnref-2-6",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "2"
          })
        }), "."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "Once we have a better model for understanding our system, the next critical question is: where should we intervene for maximum impact? Not all changes are created equal, which leads us to the concept of leverage points."
    }), "\n", createVNode(_components.h2, {
      id: "leverage-pointswhere-to-intervene-for-maximum-impact",
      children: "Leverage Points—Where to Intervene for Maximum Impact"
    }), "\n", createVNode(_components.p, {
      children: ["The systems thinker Donella Meadows identified various “leverage points” – places in a complex system where a small shift can cause significant change", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-10",
          id: "user-content-fnref-10",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "9"
        })
      }), ". Focusing effort here is more effective than pushing on points with less influence. Inspired by her work", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-10",
          id: "user-content-fnref-10-2",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "9"
        })
      }), ", here are some high-impact leverage points particularly relevant for software teams (adapted from Meadows’ original 12 points):"]
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: ["\n", createVNode(_components.p, {
          children: [createVNode(_components.strong, {
            children: "The Power to Transcend Paradigms (Mental Models):"
          }), " (Highest Leverage)"]
        }), "\n", createVNode(_components.ul, {
          children: ["\n", createVNode(_components.li, {
            children: ["This means changing the deepest beliefs about the system’s purpose and how it works (Meadows’ Leverage Point #1)", createVNode(_components.sup, {
              children: createVNode(_components.a, {
                href: "#user-content-fn-10",
                id: "user-content-fnref-10-3",
                "data-footnote-ref": "",
                "aria-describedby": "footnote-label",
                children: "9"
              })
            }), "."]
          }), "\n", createVNode(_components.li, {
            children: [createVNode(_components.em, {
              children: "Shift Example:"
            }), " From “Move fast and break things” to “Stability ", createVNode(_components.em, {
              children: "enables"
            }), " sustainable speed.” Or from “Quality is QA’s job” to “Quality is everyone’s responsibility.”"]
          }), "\n", createVNode(_components.li, {
            children: [createVNode(_components.em, {
              children: "Business Impact:"
            }), " This shift, while difficult, fundamentally changes priorities and leads to more resilient, predictable product development."]
          }), "\n"]
        }), "\n"]
      }), "\n", createVNode(_components.li, {
        children: ["\n", createVNode(_components.p, {
          children: createVNode(_components.strong, {
            children: "The Goals of the System:"
          })
        }), "\n", createVNode(_components.ul, {
          children: ["\n", createVNode(_components.li, {
            children: ["Aligning team goals with overall system health (Meadows’ Leverage Point #3)", createVNode(_components.sup, {
              children: createVNode(_components.a, {
                href: "#user-content-fn-10",
                id: "user-content-fnref-10-4",
                "data-footnote-ref": "",
                "aria-describedby": "footnote-label",
                children: "9"
              })
            }), "."]
          }), "\n", createVNode(_components.li, {
            children: [createVNode(_components.em, {
              children: "Shift Example:"
            }), " Rewarding teams for improving deployment frequency, reliability and reducing incident recovery time, not just shipping features by a deadline. Crucially, this involves defining how progress towards these goals will be measured."]
          }), "\n", createVNode(_components.li, {
            children: [createVNode(_components.em, {
              children: "Business Impact:"
            }), " Directly focuses effort on outcomes that improve user experience, delivery speed, and predictability."]
          }), "\n"]
        }), "\n"]
      }), "\n", createVNode(_components.li, {
        children: ["\n", createVNode(_components.p, {
          children: createVNode(_components.strong, {
            children: "The Structure of Information Flows (Feedback Loops):"
          })
        }), "\n", createVNode(_components.ul, {
          children: ["\n", createVNode(_components.li, {
            children: ["Who knows what, when? Faster, clearer feedback improves adaptation and learning (Meadows’ Leverage Point #6)", createVNode(_components.sup, {
              children: createVNode(_components.a, {
                href: "#user-content-fn-10",
                id: "user-content-fnref-10-5",
                "data-footnote-ref": "",
                "aria-describedby": "footnote-label",
                children: "9"
              })
            }), "."]
          }), "\n", createVNode(_components.li, {
            children: [createVNode(_components.em, {
              children: "Shift Example:"
            }), " Implementing robust CI/CD pipelines for immediate code feedback. Making system performance and deployment metrics visible to everyone (including Product). Establishing quick communication channels between development and operations."]
          }), "\n", createVNode(_components.li, {
            children: [createVNode(_components.em, {
              children: "Business Impact:"
            }), " Catches issues earlier when they are cheaper to fix, reduces integration surprises, enables faster learning, and improves transparency."]
          }), "\n"]
        }), "\n"]
      }), "\n", createVNode(_components.li, {
        children: ["\n", createVNode(_components.p, {
          children: createVNode(_components.strong, {
            children: "System Structure (Rules, Incentives, Physical Structure):"
          })
        }), "\n", createVNode(_components.ul, {
          children: ["\n", createVNode(_components.li, {
            children: ["Changing rules, incentives, or how components are organized (architecture, team structure) (Related to Meadows’ Leverage Points #5, #8, #7, #10, #11)", createVNode(_components.sup, {
              children: createVNode(_components.a, {
                href: "#user-content-fn-10",
                id: "user-content-fnref-10-6",
                "data-footnote-ref": "",
                "aria-describedby": "footnote-label",
                children: "9"
              })
            }), "."]
          }), "\n", createVNode(_components.li, {
            children: [createVNode(_components.em, {
              children: "Shift Example:"
            }), " Enforcing code reviews, adopting loosely coupled architectural patterns (like microservices or well-defined modules) to allow independent changes, organizing teams around business capabilities."]
          }), "\n", createVNode(_components.li, {
            children: [createVNode(_components.em, {
              children: "Business Impact:"
            }), " Can improve scalability, maintainability, reduce coordination overhead, and enable faster, safer changes to specific parts of the system."]
          }), "\n"]
        }), "\n"]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Other Impact Leverage Points"
      }), " (Still potentially useful, but less transformative on their own):"]
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: ["Adjusting parameters (e.g., tweaking sprint lengths, changing minor configurations) (Meadows’ Leverage Point #12)", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-10",
            id: "user-content-fnref-10-7",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "9"
          })
        }), "."]
      }), "\n", createVNode(_components.li, {
        children: ["Adding more resources without changing the underlying system dynamics (e.g., hiring more people into a high-friction process often just increases cost and communication overhead, aligning with Brooks’s Law", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-9",
            id: "user-content-fnref-9-2",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "8"
          })
        }), ")."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["By focusing your energy on higher leverage points like changing mental models, system goals, feedback loops, or fundamental structures yields far more durable results than fiddling with minor parameters", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-10",
          id: "user-content-fnref-10-8",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "9"
        })
      }), ". Even junior developers can contribute by highlighting pattern breaks, suggesting improvements to local feedback loops (e.g., better unit testing), and participating in constructive code reviews."]
    }), "\n", createVNode(_components.p, {
      children: "Identifying these leverage points is powerful, but does focusing on them truly yield results in practice? Fortunately, extensive research in the software development field provides compelling evidence that it does."
    }), "\n", createVNode(_components.h2, {
      id: "evidence-from-the-field-how-systemic-changes-drive-performance",
      children: "Evidence from the Field: How Systemic Changes Drive Performance"
    }), "\n", createVNode(_components.p, {
      children: ["Instead of relying only on analogies or illustrative examples, let’s look at broad evidence from real-world software development. The DevOps Research and Assessment (DORA) program, now part of Google Cloud", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-11",
          id: "user-content-fnref-11",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "10"
        })
      }), ", has conducted years of rigorous research across thousands of organizations globally", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-12",
          id: "user-content-fnref-12",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "11"
        })
      }), ". Their findings, widely popularized by the book ", createVNode(_components.strong, {
        children: "“Accelerate”"
      }), createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-13",
          id: "user-content-fnref-13",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "12"
        })
      }), ", provide strong evidence that applying principles aligned with systems thinking directly leads to higher performance."]
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.strong, {
        children: "Connecting DORA Capabilities to Systems Thinking"
      })
    }), "\n", createVNode(_components.p, {
      children: ["DORA identifies key technical, process, and cultural capabilities that distinguish high-performing organizations", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-14",
          id: "user-content-fnref-14",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "13"
        })
      }), ". These capabilities map directly to the systems thinking concepts we’ve discussed:"]
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Continuous Delivery Practices (CD):"
        }), " Extensive use of version control, automated testing, automated deployments, and CI pipelines directly improves feedback loops (Leverage Point #3), providing rapid information about code quality and deployability", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-14",
            id: "user-content-fnref-14-2",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "13"
          })
        }), ". This is like widening the bathtub drain and installing sensors."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Architecture:"
        }), " Loosely coupled architectures allow teams to test and deploy their services independently, representing a structural change (Leverage Point #4) that reduces bottlenecks and improves flow", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-14",
            id: "user-content-fnref-14-3",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "13"
          })
        }), "."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Monitoring and Observability:"
        }), " Implementing tools and practices to understand system health in production enhances information flows (Leverage Point #3), enabling faster detection and recovery from problems (improving outflow effectiveness)", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-14",
            id: "user-content-fnref-14-4",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "13"
          })
        }), "."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Product and Process:"
        }), " Lean management practices (e.g., limiting work-in-progress) manage system flows. Customer feedback integration improves feedback loops", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-14",
            id: "user-content-fnref-14-5",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "13"
          })
        }), "."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Culture:"
        }), " A culture that supports psychological safety, learning from failure, and collaboration represents a paradigm shift (Leverage Point #1) and influences system goals (Leverage Point #2)", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-14",
            id: "user-content-fnref-14-6",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "13"
          })
        }), ". High trust and emphasis on quality are hallmarks."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.strong, {
        children: "The Measurable Results"
      })
    }), "\n", createVNode(_components.p, {
      children: ["The DORA research consistently finds that organizations excelling in these capabilities achieve significantly better outcomes. These metrics are key because they reflect the system’s overall flow efficiency (throughput) and its resilience (stability)", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-15",
          id: "user-content-fnref-15",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "14"
        })
      }), ":"]
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Faster Throughput:"
        }), " High performers deploy code significantly more frequently (sometimes multiple times per day) and have much shorter lead times for changes (from commit to production)", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-15",
            id: "user-content-fnref-15-2",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "14"
          })
        }), ". This indicates efficient system flow and effective feedback loops."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Improved Stability & Resilience:"
        }), " High performers experience lower change failure rates (fewer deployments causing incidents) and can restore service much faster when incidents do occur (Mean Time To Restore - MTTR)", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-15",
            id: "user-content-fnref-15-3",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "14"
          })
        }), ". This shows the effectiveness of quality practices (outflow) and robust system structure."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Organizational Performance:"
        }), " These technical improvements are also strongly correlated with better overall organizational performance, including profitability, market share, and productivity", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-13",
            id: "user-content-fnref-13-2",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "12"
          })
        }), "."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.strong, {
        children: "The Systems Thinking Link"
      })
    }), "\n", createVNode(_components.p, {
      children: ["The DORA findings aren’t magic; they are the result of organizations systematically addressing the dynamics of their software development systems. By investing in faster feedback, modular structures, aligned goals, and a quality-focused culture (hitting high-leverage points), they create virtuous cycles that lead to both speed ", createVNode(_components.em, {
        children: "and"
      }), " stability", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-13",
          id: "user-content-fnref-13-3",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "12"
        })
      }), ". This real-world evidence strongly supports the idea that taking a systems thinking approach – redesigning the “bathtub’s plumbing” – is far more effective than simply asking people to “bail water faster.”"]
    }), "\n", createVNode(_components.p, {
      children: "Seeing this evidence is motivating, but how can you start applying these ideas yourself or within your team? Thankfully, you can begin with some simple, yet powerful, tools available today."
    }), "\n", createVNode(_components.h2, {
      id: "tools-to-start-today",
      children: "Tools to Start Today"
    }), "\n", createVNode(_components.p, {
      children: "You don’t need complex software to start applying systems thinking. Here are a few practical tools:"
    }), "\n", createVNode(_components.h3, {
      id: "1-the-5-whys",
      children: "1. The 5 Whys"
    }), "\n", createVNode(_components.p, {
      children: ["A simple technique to move from an event/symptom towards root causes. Ask “Why?” repeatedly. This technique was developed by Sakichi Toyoda and popularized within the Toyota Production System by Taiichi Ohno", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-16",
          id: "user-content-fnref-16",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "15"
        })
      }), "."]
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Problem:"
        }), " “The deployment to production failed.”\n", createVNode(_components.ol, {
          children: ["\n", createVNode(_components.li, {
            children: [createVNode(_components.em, {
              children: "Why?"
            }), " A critical dependency was missing on the server."]
          }), "\n", createVNode(_components.li, {
            children: [createVNode(_components.em, {
              children: "Why?"
            }), " It wasn’t included in the automated deployment script."]
          }), "\n", createVNode(_components.li, {
            children: [createVNode(_components.em, {
              children: "Why?"
            }), " There were no integration tests covering this dependency interaction."]
          }), "\n", createVNode(_components.li, {
            children: [createVNode(_components.em, {
              children: "Why?"
            }), " The team felt they didn’t have time to write those tests."]
          }), "\n", createVNode(_components.li, {
            children: [createVNode(_components.em, {
              children: "Why?"
            }), " Team/Company culture prioritizes shipping new features above ensuring robustness through testing. (Often points towards Mental Models or System Goals)"]
          }), "\n"]
        }), "\n"]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.em, {
        children: "Use this:"
      }), " Next time you fix a non-trivial bug, try it! Share the findings."]
    }), "\n", createVNode(_components.h3, {
      id: "2-causal-loop-diagrams-clds",
      children: "2. Causal Loop Diagrams (CLDs)"
    }), "\n", createVNode(_components.p, {
      children: ["Simple diagrams to visualize feedback loops. Helps teams discuss system dynamics", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-17",
          id: "user-content-fnref-17",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "16"
        })
      }), ". Use pen & paper, a whiteboard, or tools like PlantUML."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.em, {
        children: "Purpose:"
      }), " To map out the cause-and-effect relationships you believe are driving behavior."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_component0, {
        alt: "",
        src: __5_______images_blog_posts_systems_thinking_in_software_engineering_death_spiral_png__
      }), "\n", createVNode(_components.em, {
        children: "Example CLD showing how pressure can spiral into more debt and slowness."
      })]
    }), "\n", createVNode(_components.h3, {
      id: "3-the-widen-the-drain-rule-eg-20-rule",
      children: "3. The “Widen the Drain” Rule (e.g., 20% Rule)"
    }), "\n", createVNode(_components.p, {
      children: ["A structural rule to ensure outflow capacity. Dedicate a consistent portion of your team’s time (e.g., 1 day per week, 20% of sprint capacity) specifically to ", createVNode(_components.em, {
        children: "outflow"
      }), " activities:"]
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: "Refactoring code"
      }), "\n", createVNode(_components.li, {
        children: "Improving test coverage and automation"
      }), "\n", createVNode(_components.li, {
        children: "Paying down technical debt"
      }), "\n", createVNode(_components.li, {
        children: "Improving documentation"
      }), "\n", createVNode(_components.li, {
        children: "Enhancing CI/CD pipelines"
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Why this helps Product:"
        }), " This isn’t “lost” feature time. It’s an investment in ", createVNode(_components.em, {
          children: "future speed and predictability"
        }), ". It prevents the system from clogging up, reducing emergencies and enabling smoother, faster feature delivery in the long run, as supported by research like DORA’s findings on technical practices", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-13",
            id: "user-content-fnref-13-4",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "12"
          })
        }), createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-18",
            id: "user-content-fnref-18",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "17"
          })
        }), ". Discuss and agree on this as a team, potentially starting smaller and demonstrating the benefits."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "How to prioritize:"
        }), " Focus this time on the debt or improvements that cause the most pain, block future work, carry the highest risk, or align with broader improvements suggested by DORA capabilities (like improving test automation)", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-14",
            id: "user-content-fnref-14-7",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "13"
          })
        }), "."]
      }), "\n"]
    }), "\n", createVNode(_components.h3, {
      id: "4-tracking-system-behavior-measurement",
      children: "4. Tracking System Behavior (Measurement)"
    }), "\n", createVNode(_components.p, {
      children: ["Systems thinking isn’t just about diagrams; it’s about understanding dynamics through observation and measurement", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-4",
          id: "user-content-fnref-4-2",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "4"
        })
      }), ". Effective measurement goes beyond simple output tracking:"]
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Measure Stocks & Flows Over Time:"
        }), " Don’t just look at snapshots. Track key stocks (like the size of the bug backlog, estimated story points of tech debt) and flows (like feature completion rate, bug fix rate, deployment frequency) consistently over weeks or months", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-4",
            id: "user-content-fnref-4-3",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "4"
          })
        }), ". This reveals patterns (Level 2 thinking) – is the bathtub filling or draining?"]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Look for Leading Indicators:"
        }), " While lagging indicators (like number of production outages, customer satisfaction scores) tell you about past performance, leading indicators might predict future outcomes. Examples could include trends in automated test coverage, code complexity scores in critical modules, or lead time for changes. Identifying good leading indicators helps you anticipate and prevent problems", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-19",
            id: "user-content-fnref-19",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "18"
          })
        }), "."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Connect Metrics to Goals:"
        }), " Ensure your measurements align with the system goals you care about (Leverage Point #2)", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-10",
            id: "user-content-fnref-10-9",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "9"
          })
        }), ". If the goal is stability, measure stability metrics (like MTTR, Change Fail Rate). If it’s faster learning, measure lead time or deployment frequency", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-15",
            id: "user-content-fnref-15-4",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "14"
          })
        }), "."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Avoid Vanity Metrics:"
        }), " Be wary of metrics that look good but don’t reflect actual system health or progress towards goals (e.g., lines of code written, number of meetings held). Focus on metrics that drive meaningful insights and actions", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-19",
            id: "user-content-fnref-19-2",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "18"
          })
        }), "."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: "Starting with simple tracking of key stocks and flows over time is a powerful first step for any team member to contribute to understanding the system better."
    }), "\n", createVNode(_components.p, {
      children: "Armed with an understanding of system dynamics, leverage points, real-world evidence, and practical tools including measurement, let’s revisit the core message and chart a path forward."
    }), "\n", createVNode(_components.h2, {
      id: "conclusion-from-chaos-to-clarity",
      children: "Conclusion: From Chaos to Clarity"
    }), "\n", createVNode(_components.p, {
      children: ["Software systems are like bathtubs… or sometimes like interconnected ponds, or ecosystems with competing species. The specific model might change, but the underlying truth remains: you can spend all your energy reacting to surface events, or you can step back, understand the dynamics, measure the behavior, and make targeted adjustments to the structure and flows", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-2",
          id: "user-content-fnref-2-7",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "2"
        })
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: "Systems thinking provides the tools and mindset to move from reactive firefighting to proactive system design. It helps everyone – developers, leads, product managers – understand the forces at play and work together more effectively."
    }), "\n", createVNode(_components.p, {
      children: ["Real-world research confirms that organizations that embrace practices rooted in systems thinking principles achieve significantly better speed, stability, and overall performance", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-13",
          id: "user-content-fnref-13-5",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "12"
        })
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.strong, {
        children: "Your Next Steps:"
      })
    }), "\n", createVNode(_components.ol, {
      children: ["\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Identify a “Bathtub” (or other System):"
        }), " Pick an area that feels like a struggle (e.g., bug backlog, flaky tests, slow deployments, long feature lead times). Ask: Is the bathtub the right starting model here, or is something else interacting?"]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Sketch the System:"
        }), " Draw the main stocks, inflows, and outflows you see. What feedback loops might be involved? Use the 5 Whys on a recent issue in that area. Think about how you could measure the key stocks and flows."]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Find Leverage:"
        }), " Where could a small change make a big difference? Is it improving a feedback loop (like test automation)? Changing structure (like team organization or code modularity)? Shifting a goal or mental model? How will you measure the impact of the change?"]
      }), "\n", createVNode(_components.li, {
        children: [createVNode(_components.strong, {
          children: "Start Small & Communicate:"
        }), " Propose a small experiment based on your analysis. Use the models and language here, potentially referencing DORA findings, to explain the ", createVNode(_components.em, {
          children: "why"
        }), " to your team, lead, or product manager, focusing on the expected systemic benefits and how you’ll track progress."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.em, {
        children: "“The programmer’s task is, in fact, to design a system that does not merely fight complexity but actively absorbs it.”"
      }), " — Adapted from Fred Brooks", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-20",
          id: "user-content-fnref-20",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "19"
        })
      })]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "Call to Action:"
      }), " What’s your team’s biggest “overflowing bathtub”? How might insights from systems thinking or research like DORA help address it?"]
    }), "\n", createVNode(_components.p, {
      children: ["Remember, the bathtub was our entry point; the broader field of system dynamics offers many more models and archetypes to explore as you encounter increasingly complex challenges", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-2",
          id: "user-content-fnref-2-8",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "2"
        })
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: createVNode(_components.strong, {
        children: "Key Takeaways:"
      })
    }), "\n", createVNode(_components.ul, {
      children: ["\n", createVNode(_components.li, {
        children: ["See systems, not just events: Look for patterns, structures, and mental models", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-7",
            id: "user-content-fnref-7-4",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "6"
          })
        }), "."]
      }), "\n", createVNode(_components.li, {
        children: ["Use models (like the bathtub) wisely: They simplify reality; test and refine them, and know when other models are needed", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-3",
            id: "user-content-fnref-3-4",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "3"
          })
        }), createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-8",
            id: "user-content-fnref-8-2",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "7"
          })
        }), "."]
      }), "\n", createVNode(_components.li, {
        children: ["Intervene at high-leverage points: Focus on goals, paradigms, feedback, and structure for maximum impact", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-10",
            id: "user-content-fnref-10-10",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "9"
          })
        }), "."]
      }), "\n", createVNode(_components.li, {
        children: ["Invest in outflow & feedback: Dedicate time to reduce debt and improve quality; enhance information flow. Real-world data confirms this boosts performance", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-13",
            id: "user-content-fnref-13-6",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "12"
          })
        }), "."]
      }), "\n", createVNode(_components.li, {
        children: ["Measure systemic outcomes: Track stocks, flows, and leading indicators over time to understand system health and progress", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-4",
            id: "user-content-fnref-4-4",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "4"
          })
        }), createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-19",
            id: "user-content-fnref-19-3",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "18"
          })
        }), "."]
      }), "\n", createVNode(_components.li, {
        children: ["Measure what matters: Align metrics with goals and avoid vanity metrics", createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-10",
            id: "user-content-fnref-10-11",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "9"
          })
        }), createVNode(_components.sup, {
          children: createVNode(_components.a, {
            href: "#user-content-fn-19",
            id: "user-content-fnref-19-4",
            "data-footnote-ref": "",
            "aria-describedby": "footnote-label",
            children: "18"
          })
        }), "."]
      }), "\n"]
    }), "\n", createVNode(_components.p, {
      children: ["This post blends theory, diagrams, and real-world evidence to make systems thinking actionable. By understanding and applying these principles, we can build healthier codebases, foster more effective teams, and deliver value more reliably and sustainably. Now – go improve the ", createVNode(_components.em, {
        children: "system"
      }), "!"]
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
            children: ["Meadows, D. H. (2008). ", createVNode(_components.em, {
              children: "Thinking in Systems: A Primer"
            }), " (D. Wright, Ed.). Chelsea Green Publishing. Stocks are described as accumulations or foundations of a system, measurable at a point in time. Flows are the rates that change stocks over time. ", createVNode(_components.a, {
              href: "#user-content-fnref-1",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 1",
              class: "data-footnote-backref",
              children: "↩"
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-1-2",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 1-2",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "2"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-1-3",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 1-3",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "3"
              })]
            })]
          }), "\n"]
        }), "\n", createVNode(_components.li, {
          id: "user-content-fn-2",
          children: ["\n", createVNode(_components.p, {
            children: ["Meadows, D. H. (2008). ", createVNode(_components.em, {
              children: "Thinking in Systems: A Primer"
            }), " (D. Wright, Ed.). Chelsea Green Publishing. Feedback loops (reinforcing and balancing) are described as the mechanisms driving system behavior, often leading to complex or counterintuitive outcomes. ", createVNode(_components.a, {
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
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-2-3",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 2-3",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "3"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-2-4",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 2-4",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "4"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-2-5",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 2-5",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "5"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-2-6",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 2-6",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "6"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-2-7",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 2-7",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "7"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-2-8",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 2-8",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "8"
              })]
            })]
          }), "\n"]
        }), "\n", createVNode(_components.li, {
          id: "user-content-fn-3",
          children: ["\n", createVNode(_components.p, {
            children: ["Meadows, D. H. (2008). ", createVNode(_components.em, {
              children: "Thinking in Systems: A Primer"
            }), " (D. Wright, Ed.). Chelsea Green Publishing. p. 188 (Definition as cited in the blog post). Also see p. 11 for a similar definition: “A system is an interconnected set of elements that is coherently organized in a way that achieves something.” ", createVNode(_components.a, {
              href: "#user-content-fnref-3",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 3",
              class: "data-footnote-backref",
              children: "↩"
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-3-2",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 3-2",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "2"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-3-3",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 3-3",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "3"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-3-4",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 3-4",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "4"
              })]
            })]
          }), "\n"]
        }), "\n", createVNode(_components.li, {
          id: "user-content-fn-4",
          children: ["\n", createVNode(_components.p, {
            children: ["Meadows, D. H. (2008). ", createVNode(_components.em, {
              children: "Thinking in Systems: A Primer"
            }), " (D. Wright, Ed.). Chelsea Green Publishing. Understanding system behavior involves observing its history and tracking data over time, particularly stocks and flows. ", createVNode(_components.a, {
              href: "#user-content-fnref-4",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 4",
              class: "data-footnote-backref",
              children: "↩"
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-4-2",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 4-2",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "2"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-4-3",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 4-3",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "3"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-4-4",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 4-4",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "4"
              })]
            })]
          }), "\n"]
        }), "\n", createVNode(_components.li, {
          id: "user-content-fn-5",
          children: ["\n", createVNode(_components.p, {
            children: ["The Bathtub analogy is a widely used illustration in systems thinking to explain basic stock and flow dynamics. See Meadows, D. H. (2008). ", createVNode(_components.em, {
              children: "Thinking in Systems: A Primer"
            }), " (D. Wright, Ed.). Chelsea Green Publishing. pp. 19-21. ", createVNode(_components.a, {
              href: "#user-content-fnref-5",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 5",
              class: "data-footnote-backref",
              children: "↩"
            })]
          }), "\n"]
        }), "\n", createVNode(_components.li, {
          id: "user-content-fn-7",
          children: ["\n", createVNode(_components.p, {
            children: ["The concept of levels of understanding (Events, Patterns, Structures, Mental Models) is central to Peter Senge’s work on learning organizations and systems thinking. See Senge, P. M. (1990, 2006). ", createVNode(_components.em, {
              children: "The Fifth Discipline: The Art & Practice of The Learning Organization"
            }), ". Doubleday/Currency. While the exact four-level diagram may vary, the book emphasizes moving beyond event-level reactions to understand underlying structures and mental models. ", createVNode(_components.a, {
              href: "#user-content-fnref-7",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 6",
              class: "data-footnote-backref",
              children: "↩"
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-7-2",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 6-2",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "2"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-7-3",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 6-3",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "3"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-7-4",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 6-4",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "4"
              })]
            })]
          }), "\n"]
        }), "\n", createVNode(_components.li, {
          id: "user-content-fn-8",
          children: ["\n", createVNode(_components.p, {
            children: ["Box, G. E. P. (1976). Science and statistics. ", createVNode(_components.em, {
              children: "Journal of the American Statistical Association"
            }), ", 71(356), 791–799. The quote is often expanded to “All models are wrong, but some are useful.” ", createVNode(_components.a, {
              href: "#user-content-fnref-8",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 7",
              class: "data-footnote-backref",
              children: "↩"
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-8-2",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 7-2",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "2"
              })]
            })]
          }), "\n"]
        }), "\n", createVNode(_components.li, {
          id: "user-content-fn-9",
          children: ["\n", createVNode(_components.p, {
            children: ["Brooks, F. P., Jr. (1975, 1995). ", createVNode(_components.em, {
              children: "The Mythical Man-Month: Essays on Software Engineering"
            }), ". Addison-Wesley Professional. Brooks’s Law states: “Adding manpower to a late software project makes it later.” ", createVNode(_components.a, {
              href: "#user-content-fnref-9",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 8",
              class: "data-footnote-backref",
              children: "↩"
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-9-2",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 8-2",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "2"
              })]
            })]
          }), "\n"]
        }), "\n", createVNode(_components.li, {
          id: "user-content-fn-10",
          children: ["\n", createVNode(_components.p, {
            children: ["Meadows, D. (1999). ", createVNode(_components.em, {
              children: "Leverage Points: Places to Intervene in a System"
            }), ". The Sustainability Institute. This paper outlines 12 leverage points in increasing order of effectiveness, from parameters up to the power to transcend paradigms. The list in the blog post adapts and groups these for a software context. ", createVNode(_components.a, {
              href: "#user-content-fnref-10",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 9",
              class: "data-footnote-backref",
              children: "↩"
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-10-2",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 9-2",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "2"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-10-3",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 9-3",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "3"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-10-4",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 9-4",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "4"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-10-5",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 9-5",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "5"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-10-6",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 9-6",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "6"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-10-7",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 9-7",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "7"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-10-8",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 9-8",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "8"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-10-9",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 9-9",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "9"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-10-10",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 9-10",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "10"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-10-11",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 9-11",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "11"
              })]
            })]
          }), "\n"]
        }), "\n", createVNode(_components.li, {
          id: "user-content-fn-11",
          children: ["\n", createVNode(_components.p, {
            children: ["DevOps Research and Assessment (DORA) is a research program, now part of Google Cloud, focused on understanding and driving high performance in technology organizations. See Google Cloud. (n.d.). ", createVNode(_components.em, {
              children: "DevOps"
            }), ". Retrieved April 18, 2025, from ", createVNode(_components.a, {
              href: "https://cloud.google.com/devops",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "https://cloud.google.com/devops"
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-11",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 10",
              class: "data-footnote-backref",
              children: "↩"
            })]
          }), "\n"]
        }), "\n", createVNode(_components.li, {
          id: "user-content-fn-12",
          children: ["\n", createVNode(_components.p, {
            children: ["DORA publishes annual State of DevOps reports based on years of research involving tens of thousands of professionals globally. See DORA. (n.d.). ", createVNode(_components.em, {
              children: "Publications by DORA"
            }), ". Retrieved April 18, 2025, from ", createVNode(_components.a, {
              href: "https://dora.dev/publications/",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "https://dora.dev/publications/"
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-12",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 11",
              class: "data-footnote-backref",
              children: "↩"
            })]
          }), "\n"]
        }), "\n", createVNode(_components.li, {
          id: "user-content-fn-13",
          children: ["\n", createVNode(_components.p, {
            children: ["Forsgren, N., Humble, J., & Kim, G. (2018). ", createVNode(_components.em, {
              children: "Accelerate: The Science of Lean Software and DevOps: Building and Scaling High Performing Technology Organizations"
            }), ". IT Revolution Press. This book details the research findings connecting specific capabilities to software delivery performance and organizational outcomes. ", createVNode(_components.a, {
              href: "#user-content-fnref-13",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 12",
              class: "data-footnote-backref",
              children: "↩"
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-13-2",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 12-2",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "2"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-13-3",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 12-3",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "3"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-13-4",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 12-4",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "4"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-13-5",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 12-5",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "5"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-13-6",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 12-6",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "6"
              })]
            })]
          }), "\n"]
        }), "\n", createVNode(_components.li, {
          id: "user-content-fn-14",
          children: ["\n", createVNode(_components.p, {
            children: ["Forsgren, N., Humble, J., & Kim, G. (2018). ", createVNode(_components.em, {
              children: "Accelerate: The Science of Lean Software and DevOps: Building and Scaling High Performing Technology Organizations"
            }), ". IT Revolution Press. The book identifies 24 key capabilities across technical, process, measurement, and cultural domains that drive performance. See also the summary on Wikipedia: ", createVNode(_components.em, {
              children: "DevOps Research and Assessment"
            }), ". (2025, February 10). In Wikipedia. ", createVNode(_components.a, {
              href: "https://en.wikipedia.org/wiki/DevOps_Research_and_Assessment#24_Key_Capabilities",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "https://en.wikipedia.org/wiki/DevOps_Research_and_Assessment#24_Key_Capabilities"
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-14",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 13",
              class: "data-footnote-backref",
              children: "↩"
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-14-2",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 13-2",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "2"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-14-3",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 13-3",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "3"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-14-4",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 13-4",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "4"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-14-5",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 13-5",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "5"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-14-6",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 13-6",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "6"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-14-7",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 13-7",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "7"
              })]
            })]
          }), "\n"]
        }), "\n", createVNode(_components.li, {
          id: "user-content-fn-15",
          children: ["\n", createVNode(_components.p, {
            children: ["The four key metrics used by DORA to measure software delivery performance are Deployment Frequency, Lead Time for Changes, Mean Time to Restore (MTTR), and Change Failure Rate. See Forsgren, N., Humble, J., & Kim, G. (2018). ", createVNode(_components.em, {
              children: "Accelerate: The Science of Lean Software and DevOps: Building and Scaling High Performing Technology Organizations"
            }), ". IT Revolution Press. Also described in GitLab Docs. (n.d.). ", createVNode(_components.em, {
              children: "DORA metrics"
            }), ". Retrieved April 18, 2025, from ", createVNode(_components.a, {
              href: "https://docs.gitlab.com/ee/user/analytics/dora_metrics.html",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "https://docs.gitlab.com/ee/user/analytics/dora_metrics.html"
            }), " (Note: Updated link retrieval date and common GitLab EE path) ", createVNode(_components.a, {
              href: "#user-content-fnref-15",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 14",
              class: "data-footnote-backref",
              children: "↩"
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-15-2",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 14-2",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "2"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-15-3",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 14-3",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "3"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-15-4",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 14-4",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "4"
              })]
            })]
          }), "\n"]
        }), "\n", createVNode(_components.li, {
          id: "user-content-fn-16",
          children: ["\n", createVNode(_components.p, {
            children: ["The 5 Whys technique originated with Sakichi Toyoda and was integral to the development of the Toyota Production System, popularized by Taiichi Ohno. See Wikipedia contributors. (2025, April 7). ", createVNode(_components.em, {
              children: "Five whys"
            }), ". In Wikipedia, The Free Encyclopedia. Retrieved April 18, 2025, from ", createVNode(_components.a, {
              href: "https://en.wikipedia.org/wiki/Five_whys",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "https://en.wikipedia.org/wiki/Five_whys"
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-16",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 15",
              class: "data-footnote-backref",
              children: "↩"
            })]
          }), "\n"]
        }), "\n", createVNode(_components.li, {
          id: "user-content-fn-17",
          children: ["\n", createVNode(_components.p, {
            children: ["Causal Loop Diagrams (CLDs) are a standard tool in system dynamics for visualizing feedback structures within a system. See Meadows, D. H. (2008). ", createVNode(_components.em, {
              children: "Thinking in Systems: A Primer"
            }), " (D. Wright, Ed.). Chelsea Green Publishing. Chapter 2 discusses loops. ", createVNode(_components.a, {
              href: "#user-content-fnref-17",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 16",
              class: "data-footnote-backref",
              children: "↩"
            })]
          }), "\n"]
        }), "\n", createVNode(_components.li, {
          id: "user-content-fn-18",
          children: ["\n", createVNode(_components.p, {
            children: ["The principle of dedicating capacity to improvement work (like refactoring, automation, debt reduction) aligns with DORA’s findings that technical practices (e.g., test automation, CI/CD, loosely coupled architecture) drive performance. See Forsgren, N., Humble, J., & Kim, G. (2018). ", createVNode(_components.em, {
              children: "Accelerate: The Science of Lean Software and DevOps: Building and Scaling High Performing Technology Organizations"
            }), ". IT Revolution Press. ", createVNode(_components.a, {
              href: "#user-content-fnref-18",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 17",
              class: "data-footnote-backref",
              children: "↩"
            })]
          }), "\n"]
        }), "\n", createVNode(_components.li, {
          id: "user-content-fn-19",
          children: ["\n", createVNode(_components.p, {
            children: ["Effective measurement in systems involves tracking behavior over time, understanding stocks and flows, linking metrics to system goals, and focusing on meaningful indicators rather than superficial “vanity” metrics. These principles are consistent with systems thinking practices and DORA’s approach. See Meadows, D. H. (2008). ", createVNode(_components.em, {
              children: "Thinking in Systems: A Primer"
            }), " (D. Wright, Ed.). Chelsea Green Publishing. See also Meadows, D. (1999). ", createVNode(_components.em, {
              children: "Leverage Points: Places to Intervene in a System"
            }), ". ", createVNode(_components.a, {
              href: "#user-content-fnref-19",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 18",
              class: "data-footnote-backref",
              children: "↩"
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-19-2",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 18-2",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "2"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-19-3",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 18-3",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "3"
              })]
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-19-4",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 18-4",
              class: "data-footnote-backref",
              children: ["↩", createVNode(_components.sup, {
                children: "4"
              })]
            })]
          }), "\n"]
        }), "\n", createVNode(_components.li, {
          id: "user-content-fn-20",
          children: ["\n", createVNode(_components.p, {
            children: ["This quote captures the essence of Fred Brooks’s discussions on tackling the inherent or “essential” complexity of software design, as distinct from “accidental” complexity. While this exact phrasing is not found in the primary sources reviewed, the concept is central to his work. See Brooks, F. P., Jr. (1987). No Silver Bullet: Essence and Accidents of Software Engineering. ", createVNode(_components.em, {
              children: "Computer"
            }), ", 20(4), 10–19. Also see Brooks, F. P., Jr. (1975, 1995). ", createVNode(_components.em, {
              children: "The Mythical Man-Month: Essays on Software Engineering"
            }), ". Addison-Wesley Professional. ", createVNode(_components.a, {
              href: "#user-content-fnref-20",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 19",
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

const url = "src/content/blog/system-thinking-bathtube.mdx";
const file = "/home/user/personal-website/src/content/blog/system-thinking-bathtube.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$Image },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/home/user/personal-website/src/content/blog/system-thinking-bathtube.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
