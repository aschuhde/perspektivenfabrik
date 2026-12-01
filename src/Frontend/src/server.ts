import {
    AngularNodeAppEngine,
    createNodeRequestHandler,
    isMainModule,
    writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const serverDistFolder = dirname(fileURLToPath(import.meta.url));
const browserDistFolder = resolve(serverDistFolder, '../browser');

/**
 * Hosts accepted in the "Host" / "X-Forwarded-Host" headers (SSRF protection of Angular SSR).
 * Internally the request is proxied via nginx, which sets the "Host" header to ANGULAR_NAME
 * (e.g. the k8s service name) and "X-Forwarded-Host" to the host it received (e.g. NGINX_HOST).
 * Additional hosts can be provided via the comma separated NG_ALLOWED_HOSTS environment variable.
 */
const allowedHosts = [
    'localhost',
    'perspektivenfabrik.it',
    '*.perspektivenfabrik.it',
    process.env['ANGULAR_NAME'],
    process.env['NGINX_HOST'],
    ...(process.env['NG_ALLOWED_HOSTS'] ?? '').split(','),
]
    .map((host) => host?.trim())
    .filter((host): host is string => !!host);

const app = express();
const angularApp = new AngularNodeAppEngine({
  allowedHosts,
  // TODO: This is a security-sensitive option. Remove if not needed. For more information, see https://angular.dev/best-practices/security#configuring-trusted-proxy-headers
  trustProxyHeaders: ['x-forwarded-host', 'x-forwarded-proto'],
});

/**
 * Serve static files from /browser
 */
app.use(
    express.static(browserDistFolder, {
        maxAge: '1y',
        index: false,
        redirect: false,
    }),
);



app.use('/{*all}', (req, res, next) => {
    angularApp
        .handle(req)
        .then((response) =>
            response ? writeResponseToNodeResponse(response, res) : next(),
        )
        .catch(next);
});

/**
 * Start the server if this module is the main entry point.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
 */
if (isMainModule(import.meta.url)) {
    const port = process.env['ANGULAR_PORT'] || 4000;
    app.listen(port, () => {
        console.log(`Node Express server listening on http://${process.env['ANGULAR_NAME'] || "localhost"}:${port}`);
    });
}

/**
 * Request handler used by the Angular CLI (for dev-server and during build) or Firebase Cloud Functions.
 */
export const reqHandler = createNodeRequestHandler(app);