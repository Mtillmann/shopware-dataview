# Development Setup

## Getting HMR (Hot Module Replacement) working

### Problem
`watch-administration.sh` starts Vite inside the DDEV container but the port is not exposed to the host, so the browser can't reach it.

### One-time setup

Add this to `.ddev/config.yaml`:

```yaml
web_environment:
  - HOST=0.0.0.0
web_extra_exposed_ports:
  - name: vite
    container_port: 5173
    http_port: 5174
    https_port: 5175
```

Then run:

```bash
ddev restart
```

### Starting the dev server

```bash
ddev exec bin/watch-administration.sh
```

### Accessing the admin with HMR

Open: **https://shopware.ddev.site:5175/admin**

File changes in `src/Resources/app/administration/src/` will hot-reload in the browser.

### Notes
- Do NOT use `https://shopware.ddev.site/admin` — that serves pre-built static files via nginx, Vite is bypassed entirely.
- The terminal will be mostly silent even when files change — this is normal.
- Port 5173 is used internally by Vite inside the container; port 5175 is the HTTPS port exposed to the host via DDEV router.

## Building static assets

Run inside the DDEV container:

```bash
ddev exec bin/build-administration.sh
```

Then commit the output in `src/Resources/public/` so it ships with the plugin via Composer.

## Git hooks

A pre-commit hook warns if source files changed but compiled assets are not staged.

Run once after cloning to activate:

```bash
git config core.hooksPath .githooks
```
