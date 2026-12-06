const postThumb08 = new Proxy({"src":"/_astro/post-thumb-08.Jo66aylc.jpg","width":176,"height":176,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/home/user/personal-website/src/images/blog/posts/post-thumb-08.jpg";
							}
							
							return target[name];
						}
					});

export { postThumb08 as default };
