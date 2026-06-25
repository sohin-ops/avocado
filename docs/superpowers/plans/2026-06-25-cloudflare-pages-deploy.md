# avocado.green — Cloudflare Pages Publish Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deploy avocado.green as a live Cloudflare Pages site with a custom domain.

**Architecture:** Static HTML/CSS/JS with no build step. Wrangler CLI does a direct upload from the local directory. Custom domain attached via Cloudflare dashboard. The `_headers` and `_redirects` files are already in place and Cloudflare reads them automatically.

**Tech Stack:** Cloudflare Pages, Wrangler CLI (Node.js), optional git for version tracking.

## Global Constraints

- No build step — deploy the directory as-is
- `_headers` and `_redirects` already written; do not touch them
- Target domain: avocado.green (must be in Cloudflare DNS)
- Wrangler project name: `avocado-green` (matches the folder/README convention)

---

### Task 1: Install Wrangler CLI and authenticate

**Files:**
- No files created/modified

**Interfaces:**
- Produces: `wrangler` command available, authenticated Cloudflare session

- [ ] **Step 1: Install Wrangler globally**

```bash
npm install -g wrangler
```

Verify:
```bash
wrangler --version
# Expected: wrangler X.Y.Z
```

- [ ] **Step 2: Log in to Cloudflare**

```bash
wrangler login
```

This opens a browser tab. Authorize the CLI with your Cloudflare account. Return to terminal — you'll see `Successfully logged in.`

- [ ] **Step 3: Confirm the authenticated account**

```bash
wrangler whoami
```

Expected: shows your Cloudflare email/account name.

---

### Task 2: Initialize git repo (version tracking)

**Files:**
- Create: `/home/aerotac/dev/avocado/.gitignore`
- Create: `/home/aerotac/dev/avocado/.git/` (via `git init`)

**Interfaces:**
- Produces: committed git history, enabling future diffs and Wrangler upload metadata

- [ ] **Step 1: Create .gitignore**

```
.DS_Store
*.log
node_modules/
```

Save as `/home/aerotac/dev/avocado/.gitignore`.

- [ ] **Step 2: Initialize and commit**

```bash
cd /home/aerotac/dev/avocado
git init
git add .
git commit -m "feat: initial avocado.green site"
```

Expected: commit hash printed, `main` branch created.

---

### Task 3: Create Cloudflare Pages project and do first deploy

**Files:**
- No files created/modified (Wrangler reads existing files)

**Interfaces:**
- Consumes: authenticated wrangler session (Task 1), site files in `/home/aerotac/dev/avocado/`
- Produces: live Cloudflare Pages URL (e.g. `https://avocado-green.pages.dev`)

- [ ] **Step 1: Create the Pages project (one-time)**

```bash
cd /home/aerotac/dev/avocado
wrangler pages project create avocado-green
```

Expected output: `Successfully created the 'avocado-green' Pages project.`

> Skip this step if the project already exists — go straight to deploy.

- [ ] **Step 2: Deploy the site**

```bash
wrangler pages deploy . --project-name avocado-green
```

Expected output:
```
✨ Uploading... N files
✨ Deployment complete!
https://avocado-green.pages.dev
```

- [ ] **Step 3: Smoke-test the live URL**

Open `https://avocado-green.pages.dev` in a browser. Verify:
- Homepage loads
- `/about` works (clean URL via `_redirects`)
- `/blog` works
- One article URL works, e.g. `/articles/perfect-guacamole`

---

### Task 4: Attach custom domain (avocado.green)

**Files:**
- No files modified

**Interfaces:**
- Consumes: live Pages project (Task 3), avocado.green domain in Cloudflare DNS

**Prerequisites:** avocado.green must be registered and using Cloudflare as its nameserver (or you manage DNS there). If the domain is elsewhere, you'll need to either transfer it or add a CNAME pointing to `avocado-green.pages.dev`.

- [ ] **Step 1: Add custom domain in Cloudflare Dashboard**

1. Go to `dash.cloudflare.com` → Workers & Pages → `avocado-green` → Custom Domains
2. Click **Set up a custom domain**
3. Enter `avocado.green` → confirm
4. If avocado.green is already on Cloudflare DNS: Cloudflare auto-adds the DNS record. Done.
5. If not on Cloudflare DNS: add a CNAME record at your registrar:
   ```
   Name: @   →   CNAME: avocado-green.pages.dev
   ```

- [ ] **Step 2: Wait for TLS provisioning**

Cloudflare provisions a free TLS cert automatically. Usually takes 1–5 minutes. Check the Custom Domains tab until it shows **Active**.

- [ ] **Step 3: Verify live on custom domain**

```bash
curl -I https://avocado.green
```

Expected: `HTTP/2 200` with `cf-ray` header.

Also test clean URLs:
```bash
curl -sI https://avocado.green/blog   # should 200
curl -sI https://avocado.green/about  # should 200
```

---

### Task 5: Confirm Cloudflare-specific features are working

**Files:**
- No files modified

- [ ] **Step 1: Verify security headers**

```bash
curl -sI https://avocado.green | grep -iE "x-frame|x-content-type|referrer"
```

Expected:
```
x-frame-options: DENY
x-content-type-options: nosniff
referrer-policy: strict-origin-when-cross-origin
```

- [ ] **Step 2: Verify cache headers on static assets**

```bash
curl -sI https://avocado.green/styles.css | grep -i cache-control
```

Expected: `cache-control: public, max-age=31536000, immutable`

- [ ] **Step 3: Verify 404 page**

```bash
curl -sI https://avocado.green/nonexistent-page
```

Expected: `HTTP/2 404` and `404.html` body served.

---

## Future deploys

After initial setup, re-deploying is one command:

```bash
cd /home/aerotac/dev/avocado
wrangler pages deploy . --project-name avocado-green
```

Or connect the repo to Cloudflare Pages in the dashboard for automatic deploys on push.

## Next steps after live (from README activation checklist)

1. Write 6+ articles (currently stubs)
2. Set `FORM_ACTION` in `site.js` for email capture
3. Set `AMAZON_TAG` in `site.js` after Amazon Associates approval
4. Apply to AdSense once traffic grows
