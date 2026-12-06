const eventSourcingSimplified = new Proxy({"src":"/_astro/event-sourcing-simplified.DaKUtMRu.png","width":1792,"height":1024,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/home/user/personal-website/src/images/blog/posts/event-sourcing-simplified.png";
							}
							
							return target[name];
						}
					});

export { eventSourcingSimplified as default };
