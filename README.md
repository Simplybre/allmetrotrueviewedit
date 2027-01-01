# All Metro TrueView website

This is the code for [allmetroservices.net](https://allmetroservices.net).
It runs in Cloudflare as a Worker named `newallmetrotrueview`.

## What is in here

| File | What it does |
| --- | --- |
| `src/worker.js` | The whole website: home page, privacy page and quote form |
| `wrangler.jsonc` | The settings Cloudflare uses to run the site |
| `test/site.test.js` | Checks the pages and the quote form with a fake email service |

## The one rule

**Change the code here first, then publish it.** If you edit in Cloudflare instead, this copy goes out of date, and the next publish from here erases that edit.

## Change something

1. Open `src/worker.js` on GitHub and click the pencil.
2. Press Ctrl+F (Cmd+F on a Mac) to find the words you want to change.
3. Edit, then click **Commit changes**.

Handy spots in `src/worker.js`:

- `LOGO_URL`: the logo picture.
- `PHOTOS` and `BEFORE_AFTER`: real job photos. Empty means the section stays hidden.
- `REVIEWS`: real customer reviews, word for word. Empty means the section stays hidden.
- `LEAD_TO`: the inbox that gets quote requests.

## Publish it

**Saving or merging here does not change the live site.** This repo is not connected to Cloudflare. Pick one way to publish:

**Copy and paste (nothing to install)**

1. Open `src/worker.js` here and copy all of it.
2. In Cloudflare, go to **Workers & Pages**, open `newallmetrotrueview`, and click **Edit code**.
3. Replace everything with what you copied, then click **Deploy**.

**From a computer with [Node.js](https://nodejs.org) 22 or newer**

```bash
npm install
npm test
npm run deploy
```

The first deploy asks you to log in to Cloudflare.

**Automatic (optional)**

In Cloudflare, open the Worker, then **Settings**, **Builds**, **Connect**, and pick this repo. After that, every merge to `main` publishes the site.

## See it on your computer first

```bash
npm install
npm run dev
```

Open the address it prints, usually `http://localhost:8787`. The quote form sends no email there unless you add a key yourself.

## Turn on quote emails

The form needs a secret named `RESEND_API_KEY`. Without it, visitors still see a thank-you message, but **no email is sent**. The request only shows in the Worker's logs in Cloudflare, which are kept for 7 days at most.

1. Make a free account at [resend.com](https://resend.com) using the `LEAD_TO` address. The test sender in the code (`onboarding@resend.dev`) can only send to the Resend account's own address.
2. Create an API key there.
3. In Cloudflare, open the Worker, then **Settings**, **Variables and Secrets**, **Add**. Choose **Secret**, name it `RESEND_API_KEY`, paste the key, and deploy.
4. Send yourself a test quote from the live site.

Never put the key in this repo.
