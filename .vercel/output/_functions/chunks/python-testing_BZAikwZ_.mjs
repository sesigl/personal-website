const pythonTestingHero = new Proxy({"src":"/_astro/python-testing.DDQe9vG4.png","width":1536,"height":1024,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/home/user/personal-website/src/images/blog/posts/python-testing/python-testing.png";
							}
							
							return target[name];
						}
					});

export { pythonTestingHero as default };
