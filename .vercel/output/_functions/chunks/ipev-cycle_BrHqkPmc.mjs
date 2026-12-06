const ipevCycle = new Proxy({"src":"/_astro/ipev-cycle.CKF8Hf5j.png","width":1492,"height":1098,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/home/user/personal-website/src/images/blog/posts/agentic_coding_1/ipev-cycle.png";
							}
							
							return target[name];
						}
					});

export { ipevCycle as default };
