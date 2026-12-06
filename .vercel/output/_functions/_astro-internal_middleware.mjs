import { d as defineMiddleware, s as sequence } from './chunks/index_CGpmy1U0.mjs';
import { A as ADMIN_PASSWORD } from './chunks/server_BKS9XN8k.mjs';
import { i as isAdminPath, h as hasAdminCredentials } from './chunks/adminAccess_BJDpL6YD.mjs';
import 'es-module-lexer';
import './chunks/astro-designed-error-pages_BmQw7qSD.mjs';
import 'kleur/colors';
import './chunks/astro/server_6_o1h4tw.mjs';
import 'clsx';
import 'cookie';

const onRequest$1 = defineMiddleware((context, next) => {
  if (!isAdminPath(context.url.pathname)) {
    return next();
  }
  if (hasAdminCredentials(context.request.headers.get("authorization"), ADMIN_PASSWORD)) {
    return next();
  }
  return new Response("Auth required", {
    status: 401,
    headers: {
      "WWW-authenticate": 'Basic realm="Secure Area"'
    }
  });
});

const onRequest = sequence(
	
	onRequest$1
	
);

export { onRequest };
