const about_v3 = new Proxy({"src":"/_astro/about_v3.D4Wew9bI.png","width":1384,"height":780,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/home/user/personal-website/src/images/about_v3.png";
							}
							
							return target[name];
						}
					});

export { about_v3 as default };
