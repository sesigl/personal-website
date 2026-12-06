const postThumb05 = new Proxy({"src":"/_astro/post-thumb-05.CKxgW4Wy.jpg","width":176,"height":176,"format":"jpg"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "/home/user/personal-website/src/images/blog/posts/post-thumb-05.jpg";
							}
							
							return target[name];
						}
					});

export { postThumb05 as default };
