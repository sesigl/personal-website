const twoFuturesHero = new Proxy({"src":"/_astro/agentic_coding_2.wKGptwrA.png","width":1408,"height":768,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/home/user/personal-website/src/images/blog/posts/agentic_coding_2/agentic_coding_2.png";
							}
							
							return target[name];
						}
					});

export { twoFuturesHero as default };
