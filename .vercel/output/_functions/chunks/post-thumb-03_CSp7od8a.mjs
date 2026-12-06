const postThumb03 = new Proxy({"src":"/_astro/post-thumb-03.BvyrUFda.jpg","width":176,"height":176,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/home/user/personal-website/src/images/blog/posts/post-thumb-03.jpg";
							}
							
							return target[name];
						}
					});

export { postThumb03 as default };
