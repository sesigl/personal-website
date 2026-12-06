import { F as Fragment, _ as __astro_tag_component__, g as createVNode } from './astro/server_6_o1h4tw.mjs';
import { $ as $$Image } from './_astro_assets_CvBBSDSj.mjs';
import __0_______images_blog_posts_mcp_servers_context_cost_hero_png__ from './hero_h4z6OGvT.mjs';
import 'clsx';

const frontmatter = {
  "title": "MCP Servers Have a Context Cost. Make Sure They Earn It.",
  "description": "Some tools require MCP. Most don't. Here's how to tell the difference, scope servers per project, and avoid the context tax that degrades your agent's reasoning.",
  "pubDate": "2026-03-20",
  "heroImage": "/src/images/blog/posts/mcp-servers-context-cost/hero.png",
  "slug": "mcp-servers-context-cost",
  "category": "tech",
  "readingTimeInMinutes": 7,
  "infographicLink": "/infographics/mcp-servers-context-cost.html"
};
function getHeadings() {
  return [{
    "depth": 2,
    "slug": "where-mcp-is-the-only-option",
    "text": "Where MCP Is the Only Option"
  }, {
    "depth": 2,
    "slug": "where-cli-can-be-enough",
    "text": "Where CLI Can Be Enough"
  }, {
    "depth": 2,
    "slug": "skills-the-layer-that-makes-both-better",
    "text": "Skills: The Layer That Makes Both Better"
  }, {
    "depth": 2,
    "slug": "the-context-tax-is-real",
    "text": "The Context Tax Is Real"
  }, {
    "depth": 2,
    "slug": "scope-it-per-project-not-globally",
    "text": "Scope It Per Project, Not Globally"
  }, {
    "depth": 2,
    "slug": "mcp-servers-have-the-keys-to-your-machine",
    "text": "MCP Servers Have the Keys to Your Machine"
  }, {
    "depth": 2,
    "slug": "so-what-now",
    "text": "So, What Now?"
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
        alt: "An abstract visualization of a weight scale where one side holds a dense cluster of glowing tool nodes and the other holds clear empty space, symbolizing the tradeoff between capability and context cost.",
        src: __0_______images_blog_posts_mcp_servers_context_cost_hero_png__
      })
    }), "\n", createVNode(_components.p, {
      children: "I counted the tool definitions loaded into my agent’s context last week. 67,000 tokens. Before I typed a single prompt."
    }), "\n", createVNode(_components.p, {
      children: "Four MCP servers, 50+ tool definitions, most of which my agent never called. I removed three of them. Same workflow, same results. The difference was that my agent stopped losing track of the codebase context halfway through conversations. It could hold the full picture of what I was working on because it was not spending a third of its memory on tools it would never use."
    }), "\n", createVNode(_components.p, {
      children: "The problem is not MCP. The problem is using it where you do not need to. And the gap between “where MCP is essential” and “where MCP is just overhead” is wider than most setup guides suggest."
    }), "\n", createVNode(_components.h2, {
      id: "where-mcp-is-the-only-option",
      children: "Where MCP Is the Only Option"
    }), "\n", createVNode(_components.p, {
      children: "There is a category of tools where MCP is not a preference. It is the only viable architecture. Browser control is the clearest example."
    }), "\n", createVNode(_components.p, {
      children: ["When your agent needs to navigate a webpage, click a button, fill a form, or read a dynamic page rendered by JavaScript, there is no CLI for that. You cannot ", createVNode(_components.code, {
        children: "gh browse"
      }), " your way into a browser session. Chrome DevTools MCP, Playwright MCP — these give your agent a capability that simply does not exist otherwise. It can control an actual browser, interact with live interfaces, and automate workflows that were previously manual. This is MCP doing exactly what it was designed for: connecting an agent to a system it cannot access through text commands."]
    }), "\n", createVNode(_components.p, {
      children: "Research tools are similar. When you need your agent to fetch live web content, browse search results, or read a page that requires a real HTTP session, MCP is the right layer. A Brave Search MCP or a Fetch MCP gives the agent structured web access. The agent cannot replicate this with bash alone."
    }), "\n", createVNode(_components.p, {
      children: "The same applies to persistent database connections that need a live session, or internal tooling with no public documentation. Anything where the agent needs to interact with a stateful, external system that was never designed to be driven from a command line."
    }), "\n", createVNode(_components.p, {
      children: "In all these cases, not using MCP would be the wrong call. The capability genuinely requires the protocol."
    }), "\n", createVNode(_components.h2, {
      id: "where-cli-can-be-enough",
      children: "Where CLI Can Be Enough"
    }), "\n", createVNode(_components.p, {
      children: "Now consider the other category. Your agent wants to check open pull requests. List recent commits. Apply a Kubernetes deployment. Query your cloud provider’s API."
    }), "\n", createVNode(_components.p, {
      children: "Every tutorial tells you to install MCP servers for these. GitHub MCP, kubectl MCP, AWS MCP. Each one advertises all its tools to your agent upfront. The GitHub MCP server alone exposes 40+ tool definitions. Your agent loads every single one into its context window before you have asked anything."
    }), "\n", createVNode(_components.p, {
      children: ["But your agent already knows how to use ", createVNode(_components.code, {
        children: "gh pr list"
      }), ". It knows ", createVNode(_components.code, {
        children: "kubectl get pods"
      }), ". It has been trained on millions of Stack Overflow answers, documentation pages, and code examples for these tools. It can run them through a bash tool with zero extra tool definitions loaded."]
    }), "\n", createVNode(_components.p, {
      children: "That said, MCP servers have real advantages. They expose a structured interface, with typed tool definitions, descriptions, and parameters. They are usually packaged as npm modules or Docker containers that update automatically. You do not need to maintain scripts, write wrappers, or keep documentation in sync. For many teams, that convenience is worth it."
    }), "\n", createVNode(_components.p, {
      children: "The tradeoff is context cost. A CLI call costs zero tokens in tool definitions. An MCP server for the same operation costs thousands, loaded at startup, whether the agent calls it or not. So the question becomes: is the convenience of this particular server worth the context space it takes from your actual work?"
    }), "\n", createVNode(_components.p, {
      children: "For well-known CLIs where the agent already has deep training data, the answer is often no. For internal tools, proprietary APIs, or systems with complex authentication flows, the structured interface of an MCP server can save more time than it costs."
    }), "\n", createVNode(_components.h2, {
      id: "skills-the-layer-that-makes-both-better",
      children: "Skills: The Layer That Makes Both Better"
    }), "\n", createVNode(_components.p, {
      children: "There is another piece to this puzzle that most setup guides miss entirely. In Claude Code (and similar tools like OpenCode, Cursor, Windsurf), you can write skills. A skill is a markdown file that describes how to operate a tool. What parameters matter. What common mistakes to avoid. Where the API docs or OpenAPI spec live."
    }), "\n", createVNode(_components.p, {
      children: "Skills are not a replacement for MCP. They are a complement to everything. A skill can describe how to use an MCP server more effectively, which of its 40 tools actually matter for your project, and what the gotchas are. A skill can describe how to use a CLI with project-specific flags and guardrails. A skill can point to an OpenAPI spec and explain which endpoints to avoid in production."
    }), "\n", createVNode(_components.p, {
      children: "The Chrome DevTools skill I use for browser automation, for example, is a detailed reference that the agent loads on demand. It describes how to interact with the MCP server, what to watch out for, what sequences of actions work best. The MCP server provides the capability. The skill provides the context about how to use it well."
    }), "\n", createVNode(_components.p, {
      children: "You can also go further. A skill can include a script that wraps a CLI with safety checks, rate limits, or project-specific defaults. That is more work than installing an MCP server, but it gives you guardrails that no server provides out of the box."
    }), "\n", createVNode(_components.p, {
      children: "This is the question worth asking for each server in your config: does the convenience of this MCP server justify its context cost, or would a CLI call (maybe paired with a skill for context) get you the same result for less?"
    }), "\n", createVNode(_components.h2, {
      id: "the-context-tax-is-real",
      children: "The Context Tax Is Real"
    }), "\n", createVNode(_components.p, {
      children: "Every MCP server loads all its tool definitions at startup. This is not a minor cost."
    }), "\n", createVNode(_components.p, {
      children: ["Four servers with 50+ tools consumed 67,000 tokens in my setup. Cloudflare’s own MCP best practices warn against treating an MCP server as a wrapper around your full API schema, specifically because agents with limited context windows cannot handle it", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-1",
          id: "user-content-fnref-1",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "1"
        })
      }), ". Their “Code Mode” research found that presenting tools as a TypeScript API instead of raw tool definitions produced dramatically better results, precisely because the tool definition overhead was hurting agent performance", createVNode(_components.sup, {
        children: createVNode(_components.a, {
          href: "#user-content-fn-2",
          id: "user-content-fnref-2",
          "data-footnote-ref": "",
          "aria-describedby": "footnote-label",
          children: "2"
        })
      }), "."]
    }), "\n", createVNode(_components.p, {
      children: ["This matters because context windows are finite, and ", createVNode(_components.strong, {
        children: "reasoning quality degrades as they fill up"
      }), ". I have seen this directly: an agent that correctly refactored a 200-line file with 3 MCP servers loaded missed a critical import statement when the same task ran with 8 servers loaded. The tool definitions that nobody called pushed the code context further back in the window. The agent lost track of earlier file contents."]
    }), "\n", createVNode(_components.p, {
      children: "Anthropic knows this is a problem. Claude Code has a built-in feature called Tool Search that automatically defers MCP tool definitions when they exceed 10% of the context window. They engineered around the problem because it was hurting their users in practice."
    }), "\n", createVNode(_components.p, {
      children: "In practice, tool usage follows a power law. Track which tools your agent calls over a week. Two or three do the heavy lifting. The other 47 definitions sit there, eating context, contributing nothing."
    }), "\n", createVNode(_components.h2, {
      id: "scope-it-per-project-not-globally",
      children: "Scope It Per Project, Not Globally"
    }), "\n", createVNode(_components.p, {
      children: "The default setup for most developers is global MCP configuration. Every project gets every server. Your coding project loads the research server. Your automation project loads the database server. This is the equivalent of importing every package in your language’s ecosystem into every project."
    }), "\n", createVNode(_components.p, {
      children: ["Claude Code has the most mature scoping model right now, with three levels. Local scope is private to you, stored in ", createVNode(_components.code, {
        children: "~/.claude.json"
      }), ". Project scope lives in ", createVNode(_components.code, {
        children: ".mcp.json"
      }), " at the project root, checked into git, shared with your team. User scope is global. The other coding agents mentioned above have similar concepts, though the config formats differ."]
    }), "\n", createVNode(_components.p, {
      children: ["The project-scoped ", createVNode(_components.code, {
        children: ".mcp.json"
      }), " is the one that matters most:"]
    }), "\n", createVNode(_components.pre, {
      class: "astro-code github-dark",
      style: {
        backgroundColor: "#24292e",
        color: "#e1e4e8",
        overflowX: "auto"
      },
      tabindex: "0",
      "data-language": "json",
      children: createVNode(_components.code, {
        children: [createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "{"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "  \"mcpServers\""
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ": {"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "    \"chrome-devtools\""
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ": {"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "      \"command\""
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ": "
          }), createVNode(_components.span, {
            style: {
              color: "#9ECBFF"
            },
            children: "\"npx\""
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ","
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "      \"args\""
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ": ["
          }), createVNode(_components.span, {
            style: {
              color: "#9ECBFF"
            },
            children: "\"-y\""
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ", "
          }), createVNode(_components.span, {
            style: {
              color: "#9ECBFF"
            },
            children: "\"@modelcontextprotocol/server-chrome-devtools\""
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "],"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: [createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "      \"env\""
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ": { "
          }), createVNode(_components.span, {
            style: {
              color: "#79B8FF"
            },
            children: "\"CHROME_PORT\""
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: ": "
          }), createVNode(_components.span, {
            style: {
              color: "#9ECBFF"
            },
            children: "\"9333\""
          }), createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: " }"
          })]
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "    }"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "  }"
          })
        }), "\n", createVNode(_components.span, {
          class: "line",
          children: createVNode(_components.span, {
            style: {
              color: "#E1E4E8"
            },
            children: "}"
          })
        })]
      })
    }), "\n", createVNode(_components.p, {
      children: "Environment variables keep secrets out of version control. The server only loads when you are in this project. Other projects are not affected."
    }), "\n", createVNode(_components.p, {
      children: ["Claude Code also lets you disable globally defined servers at the project level, and scope tools per agent so specific MCP tools only activate for agents that need them. One thing it does not offer is a simple on/off default per server in config. OpenCode does: each MCP entry has an ", createVNode(_components.code, {
        children: "\"enabled\": true/false"
      }), " field, so you can define a server once and keep it disabled until a specific project or agent needs it. A small difference, but it matters when you have a dozen servers defined globally and only want two active."]
    }), "\n", createVNode(_components.p, {
      children: [createVNode(_components.strong, {
        children: "The heuristic"
      }), ": for each server, ask yourself whether the convenience justifies the context cost. Browser control, live research, stateful sessions - those typically do. Well-known CLIs like git, kubectl, and docker - those typically do not. When in doubt, start with CLI and add the MCP server if you find yourself writing the same complex commands repeatedly."]
    }), "\n", createVNode(_components.p, {
      children: ["For teams, treat ", createVNode(_components.code, {
        children: ".mcp.json"
      }), " like ", createVNode(_components.code, {
        children: "package.json"
      }), ". Review MCP additions in pull requests. When someone adds a server for a tool that has a well-known CLI, that is a conversation, the same way adding an unnecessary dependency is a conversation. Onboard new developers with the project’s ", createVNode(_components.code, {
        children: ".mcp.json"
      }), ", not a global dump of every server someone tried once."]
    }), "\n", createVNode(_components.h2, {
      id: "mcp-servers-have-the-keys-to-your-machine",
      children: "MCP Servers Have the Keys to Your Machine"
    }), "\n", createVNode(_components.p, {
      children: "One more thing that is not discussed enough. MCP servers running via stdio are local subprocesses. They have the same access to your filesystem, environment variables, network, and running processes as any program you run. If you install a server without reading it, it has full access to everything on your machine."
    }), "\n", createVNode(_components.p, {
      children: "The permission model is binary. The server either has access or it does not. There is no per-tool authorization, no sandboxing by default, no way to say “this server can read files but not write them.”"
    }), "\n", createVNode(_components.p, {
      children: ["Read the source before installing. Use project scoping to limit which servers load where, so a compromised server in one project cannot reach another project’s environment. For teams, Claude Code offers ", createVNode(_components.code, {
        children: "managed-mcp.json"
      }), ", a system-level config that restricts which servers developers can install via allowlists. If you would not ", createVNode(_components.code, {
        children: "npm install"
      }), " a package without checking its README, the same standard applies here."]
    }), "\n", createVNode(_components.h2, {
      id: "so-what-now",
      children: "So, What Now?"
    }), "\n", createVNode(_components.p, {
      children: "If you are not sure where a tool falls, this decision tree can help:"
    }), "\n", createVNode(_components.pre, {
      class: "mermaid",
      children: "graph TD\n    A[\"Does your agent need<br/>this tool?\"] -->|Yes| B[\"Can the agent already<br/>use it via CLI?\"]\n    A -->|No| Z[\"Remove it\"]\n    B -->|\"No (browser, live DB,<br/>proprietary system)\"| C[\"Keep the MCP server\"]\n    B -->|\"Yes (git, kubectl,<br/>docker, gh, aws)\"| D[\"Is the CLI usage<br/>complex or repetitive?\"]\n    D -->|Yes| E[\"Consider MCP for<br/>convenience, but monitor<br/>context cost\"]\n    D -->|No| F[\"Use CLI directly\"]\n    C --> G[\"Add a skill to describe<br/>which tools matter and<br/>how to use them well\"]\n    F --> H[\"Add a skill if the agent<br/>needs project-specific<br/>flags or guardrails\"]\n    E --> G"
    }), "\n", createVNode(_components.p, {
      children: "MCP servers are convenient and well-structured, but they come with a context cost. For capabilities your agent cannot get any other way, like browser control or live research, that cost is easy to justify. For well-known CLIs where the agent already has deep training data, the math is different. A skill with guardrails might give you the same result for less."
    }), "\n", createVNode(_components.p, {
      children: "Open your MCP config. For each server, ask: is the convenience worth the context space it takes? Keep the ones where the answer is clearly yes. For the rest, try CLI first, maybe with a skill for project-specific context. Move what stays into project-scoped config so each server only loads where it is actually needed."
    }), "\n", createVNode(_components.p, {
      children: "The question is not whether to use MCP. The question is whether each server you have loaded is earning its context cost."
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
            children: ["Cloudflare. (2025). ", createVNode(_components.em, {
              children: "Model Context Protocol (MCP) — Best Practices"
            }), ". Cloudflare Developers. ", createVNode(_components.a, {
              href: "https://developers.cloudflare.com/agents/model-context-protocol/",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "https://developers.cloudflare.com/agents/model-context-protocol/"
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
            children: ["Varda, K. & Pai, S. (2025). ", createVNode(_components.em, {
              children: "Code Mode: the better way to use MCP"
            }), ". Cloudflare Blog. ", createVNode(_components.a, {
              href: "https://blog.cloudflare.com/code-mode/",
              target: "_blank",
              rel: "noopener noreferrer",
              children: "https://blog.cloudflare.com/code-mode/"
            }), " ", createVNode(_components.a, {
              href: "#user-content-fnref-2",
              "data-footnote-backref": "",
              "aria-label": "Back to reference 2",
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

const url = "src/content/blog/mcp-servers-context-cost.mdx";
const file = "/home/user/personal-website/src/content/blog/mcp-servers-context-cost.mdx";
const Content = (props = {}) => MDXContent({
  ...props,
  components: { Fragment: Fragment, ...props.components, "astro-image":  props.components?.img ?? $$Image },
});
Content[Symbol.for('mdx-component')] = true;
Content[Symbol.for('astro.needsHeadRendering')] = !Boolean(frontmatter.layout);
Content.moduleId = "/home/user/personal-website/src/content/blog/mcp-servers-context-cost.mdx";
__astro_tag_component__(Content, 'astro:jsx');

export { Content, __usesAstroImage, Content as default, file, frontmatter, getHeadings, url };
