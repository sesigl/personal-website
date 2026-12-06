const vibeCoding = new Proxy({"src":"/_astro/vibe-coding.ELljH6Wp.png","width":1408,"height":768,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/home/user/personal-website/src/images/blog/posts/agentic_coding_2/vibe-coding.png";
							}
							
							return target[name];
						}
					});

export { vibeCoding as default };
