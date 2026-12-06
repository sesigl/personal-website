import { c as createAstro, a as createComponent, r as renderTemplate, m as maybeRenderHead, e as addAttribute, d as renderSlot } from './astro/server_6_o1h4tw.mjs';
import 'kleur/colors';
import 'clsx';
import { g as getCollection } from './_astro_content_DrqjmiF1.mjs';
import Fuse from 'fuse.js';

const $$Astro = createAstro("https://www.sebastiansigl.com");
const $$Tag = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Tag;
  const { href, variant = "solid", class: className } = Astro2.props;
  const cls = [
    "ss-tag",
    variant === "outline" && "ss-tag--outline",
    variant === "muted" && "ss-tag--muted",
    className
  ].filter(Boolean).join(" ");
  return renderTemplate`${href ? renderTemplate`${maybeRenderHead()}<a${addAttribute(cls, "class")}${addAttribute(href, "href")}>${renderSlot($$result, $$slots["default"])}</a>` : renderTemplate`<span${addAttribute(cls, "class")}>${renderSlot($$result, $$slots["default"])}</span>`}`;
}, "/home/user/personal-website/src/components/Tag.astro", undefined);

let postId = 0;
const externalPosts = [
  {
    id: String(postId++),
    collection: "blog",
    data: {
      title: "Java Random Number Generator",
      slug: "/post",
      category: "tech",
      description: "In many applications, you need random numbers...",
      pubDate: /* @__PURE__ */ new Date("2022-07-19"),
      heroImage: "/src/images/blog/posts/post-thumb-02.jpg",
      link: "https://www.freecodecamp.org/news/java-random-number-generator-how-to-generate-with-math-random-and-convert-to-integer/"
    }
  },
  {
    id: String(postId++),
    collection: "blog",
    data: {
      title: "How to Install Java in Ubuntu – JDK Linux Tutorial",
      slug: "/post",
      category: "tech",
      description: "Java is one of the most popular programming languages...",
      pubDate: /* @__PURE__ */ new Date("2022-06-28"),
      heroImage: "/src/images/blog/posts/post-thumb-03.jpg",
      link: "https://www.freecodecamp.org/news/how-to-install-java-in-ubuntu-jdk-linux-tutorial/"
    }
  },
  {
    id: String(postId++),
    collection: "blog",
    data: {
      title: "What Does K8s Mean?",
      slug: "/post",
      category: "tech",
      description: "You might've seen the term k8s in different sources, and wondered what it means. Well, it means Kubernetes.",
      pubDate: /* @__PURE__ */ new Date("2022-06-06"),
      heroImage: "/src/images/blog/posts/post-thumb-04.jpg",
      link: "https://www.freecodecamp.org/news/what-does-k8s-mean-kubernetes-setup-guide/"
    }
  },
  {
    id: String(postId++),
    collection: "blog",
    data: {
      title: "What is Docker?",
      slug: "/post",
      category: "tech",
      description: "Containers are an essential tool for software development today. Running applications in any environment becomes easy when you leverage containers.",
      pubDate: /* @__PURE__ */ new Date("2022-04-19"),
      heroImage: "/src/images/blog/posts/post-thumb-05.jpg",
      link: "https://www.freecodecamp.org/news/what-is-docker-learn-how-to-use-containers-with-examples/"
    }
  },
  {
    id: String(postId++),
    collection: "blog",
    data: {
      title: "Docker Mount Volume – How To Mount a Local Directory",
      slug: "/post",
      category: "tech",
      description: "Containers make software engineering easier and more efficient, and Docker containers are popular and easy to use.",
      pubDate: /* @__PURE__ */ new Date("2022-04-04"),
      heroImage: "/src/images/blog/posts/post-thumb-06.jpg",
      link: "https://www.freecodecamp.org/news/docker-mount-volume-guide-how-to-mount-a-local-directory/"
    }
  },
  {
    id: String(postId++),
    collection: "blog",
    data: {
      title: "How to Do a Clean Docker Image Rebuild and Clear Docker's Cache",
      slug: "/post",
      category: "tech",
      description: "Containers enable you to package your application in a portable way that can run in many environments. The most popular container platform is Docker.",
      pubDate: /* @__PURE__ */ new Date("2022-03-28"),
      heroImage: "/src/images/blog/posts/post-thumb-07.jpg",
      link: "https://www.freecodecamp.org/news/docker-cache-tutorial/"
    }
  },
  {
    id: String(postId++),
    collection: "blog",
    data: {
      title: "How to Remove All Docker Images – A Docker Cleanup Guide",
      slug: "/post",
      category: "tech",
      description: "Containers are everywhere in today’s tech world. The most popular technology for container management is Docker. It makes using containers easy and helps you easily get applications up and running.",
      pubDate: /* @__PURE__ */ new Date("2022-03-14"),
      heroImage: "/src/images/blog/posts/post-thumb-08.jpg",
      link: "https://www.freecodecamp.org/news/how-to-remove-all-docker-images-a-docker-cleanup-guide/"
    }
  },
  {
    id: String(postId++),
    collection: "blog",
    data: {
      title: "The Apache Cassandra Beginner Tutorial",
      slug: "/post",
      category: "tech",
      description: "There are lots of data-storage options available today. You have to choose between managed or unmanaged, relational or NoSQL, write- or read-optimized, proprietary or open-source — and it doesn't end there.",
      pubDate: /* @__PURE__ */ new Date("2021-07-15"),
      heroImage: "/src/images/blog/posts/post-thumb-01.jpg",
      link: "https://www.freecodecamp.org/news/the-apache-cassandra-beginner-tutorial/"
    }
  },
  {
    id: String(postId++),
    collection: "blog",
    data: {
      title: "Helm Charts Tutorial: The Kubernetes Package Manager Explained",
      slug: "/post",
      category: "tech",
      description: "There are different ways of running production services at a high scale. One popular solution for running containers in production is Kubernetes. But interacting with Kubernetes directly comes with some caveats.",
      pubDate: /* @__PURE__ */ new Date("2020-12-31"),
      heroImage: "/src/images/blog/posts/post-thumb-01.jpg",
      link: "https://www.freecodecamp.org/news/helm-charts-tutorial-the-kubernetes-package-manager-explained/"
    }
  },
  {
    id: String(postId++),
    collection: "blog",
    data: {
      title: "Kubernetes VS Docker: What's the Difference?",
      slug: "/post",
      category: "tech",
      description: "Nowadays, two of the essential tools in a developer's toolbox are Docker and Kubernetes. Both let developers to package applications into containers to run them in different environments.",
      pubDate: /* @__PURE__ */ new Date("2020-12-10"),
      heroImage: "/src/images/blog/posts/post-thumb-02.jpg",
      link: "https://www.freecodecamp.org/news/kubernetes-vs-docker-whats-the-difference-explained-with-examples/"
    }
  },
  {
    id: String(postId++),
    collection: "blog",
    data: {
      title: "Where are Docker Images Stored? Docker Container Paths Explained",
      slug: "/post",
      category: "tech",
      description: "Docker has been widely adopted and is used to run and scale applications in production. Additionally, it can be used to start applications quickly by executing a single Docker command.",
      pubDate: /* @__PURE__ */ new Date("2020-02-06"),
      heroImage: "/src/images/blog/posts/post-thumb-03.jpg",
      link: "https://www.freecodecamp.org/news/where-are-docker-images-stored-docker-container-paths-explained/"
    }
  },
  {
    id: String(postId++),
    collection: "blog",
    data: {
      title: "Docker Image Guide: Handle Docker Images, Containers, and Volumes",
      slug: "/post",
      category: "tech",
      description: "Docker has been widely adopted and is a great vehicle to deploy an application to the cloud (or some other Docker-ready infrastructure). It is also useful for local development. You can start complex applications quickly, develop in isolation, and still have a very good performance.",
      pubDate: /* @__PURE__ */ new Date("2020-01-30"),
      heroImage: "/src/images/blog/posts/post-thumb-04.jpg",
      link: "https://www.freecodecamp.org/news/docker-image-guide-how-to-remove-and-delete-docker-images-stop-containers-and-remove-all-volumes/"
    }
  },
  {
    id: String(postId++),
    collection: "blog",
    data: {
      title: "Text Classification Demystified: An Introduction to Word Embeddings",
      slug: "/post",
      category: "tech",
      description: "Word embeddings are used to create neural networks in a more flexible way. They can be built using neural networks that have a certain task, such as prediction of a target word for a given context word.",
      pubDate: /* @__PURE__ */ new Date("2022-01-20"),
      heroImage: "/src/images/blog/posts/post-thumb-05.jpg",
      link: "https://www.freecodecamp.org/news/demystify-state-of-the-art-text-classification-word-embeddings/"
    }
  },
  {
    id: String(postId++),
    collection: "blog",
    data: {
      title: "How to speed up shared file access in Docker for Mac",
      slug: "/post",
      category: "tech",
      description: "For small projects the bad performance is not a critical issue. For huge application rsync is our hero. Good old tools, and still reliable and important.",
      pubDate: /* @__PURE__ */ new Date("2017-03-17"),
      heroImage: "/src/images/blog/posts/post-thumb-06.jpg",
      link: "https://www.freecodecamp.org/news/speed-up-file-access-in-docker-for-mac-fbeee65d0ee7/"
    }
  }
];
class PostRepository {
  findExternalPosts() {
    return externalPosts;
  }
  async findPosts() {
    const generatedBlogPosts = await getCollection("blog");
    return Array.from(generatedBlogPosts).concat(externalPosts).sort((a, b) => {
      return a.data.pubDate > b.data.pubDate ? -1 : 1;
    });
  }
  async findPostByQuery(query, isCategoryOnly = false) {
    const posts = await this.findPosts();
    const options = {
      includeScore: true,
      // Loose enough for typos, strict enough that fuzzy noise does not
      // outrank the real matches the design system's search reference finds.
      threshold: 0.3,
      ignoreLocation: true,
      // Category-only search is used by the topic links; the full-text search
      // covers the same fields the design system's search reference does
      // (title, description, category) plus the slug so keyword URLs match.
      keys: isCategoryOnly ? ["data.category"] : ["data.title", "data.description", "data.category", "id", "data.slug"]
    };
    const fuse = new Fuse(posts, options);
    return fuse.search(query).map((result) => result.item);
  }
}

export { $$Tag as $, PostRepository as P };
