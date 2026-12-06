const postThumb06 = new Proxy({"src":"/_astro/post-thumb-06.BU2UH9Vj.jpg","width":176,"height":176,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/home/user/personal-website/src/images/blog/posts/post-thumb-06.jpg";
							}
							
							return target[name];
						}
					});

export { postThumb06 as default };
