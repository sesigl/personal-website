const postThumb02 = new Proxy({"src":"/_astro/post-thumb-02.CN88n0eU.jpg","width":176,"height":176,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/home/user/personal-website/src/images/blog/posts/post-thumb-02.jpg";
							}
							
							return target[name];
						}
					});

export { postThumb02 as default };
