const LOGO_URL = 'https://pub-804a778fbe264d95a08701d0386b2dc5.r2.dev/logo.png';

// ---------------------------------------------------------------------------
// REAL PHOTOS AND REVIEWS (optional)
// Leave these empty and the sections simply do not appear on the site.
// Fill them in with your own real photos and real customer words only.
// Photo links must start with https:// (upload to R2 and copy the public URL).
// ---------------------------------------------------------------------------

// Up to 8 photos of jobs you actually did. Example of one entry:
// { src: 'https://pub-xxxx.r2.dev/windows-1.jpg', alt: 'Cleaned second-story windows on a two-story home', caption: 'Second-story windows and sills' },
const PHOTOS = [
];

// One before/after pair of the SAME window or surface, shot from the SAME spot.
// Example: { before: 'https://pub-xxxx.r2.dev/before.jpg', after: 'https://pub-xxxx.r2.dev/after.jpg', caption: 'Same window, same angle' }
// Leave as null to hide it.
const BEFORE_AFTER = null;

// Real customer reviews, word for word. Example of one entry:
// { name: 'Jane, Isanti', text: 'Exact words from the customer.', source: 'Google' },
const REVIEWS = [
];

function safeUrl(u) {
  return typeof u === 'string' && u.indexOf('https://') === 0 ? u : '';
}

const WORK_PHOTOS = PHOTOS.filter((p) => safeUrl(p.src)).slice(0, 8);
const WORK_BA = BEFORE_AFTER && safeUrl(BEFORE_AFTER.before) && safeUrl(BEFORE_AFTER.after) ? BEFORE_AFTER : null;
const WORK_REVIEWS = REVIEWS.filter((r) => r.name && r.text).slice(0, 6);
const HAS_WORK = WORK_PHOTOS.length > 0 || !!WORK_BA;

function workSection() {
  if (!HAS_WORK) return '';
  let out = '<section class="work" id="work"><div class="wrap">' +
    '<div class="section-head"><span class="eyebrow">Our work</span>' +
    '<h2>Real jobs, real homes.</h2></div>';
  if (WORK_BA) {
    out += '<figure class="ba-wrap"><div class="ba" style="--pos:50%">' +
      '<img class="ba-img" src="' + escapeHtml(safeUrl(WORK_BA.before)) + '" alt="Before cleaning" loading="lazy">' +
      '<img class="ba-img ba-after" src="' + escapeHtml(safeUrl(WORK_BA.after)) + '" alt="After cleaning" loading="lazy">' +
      '<span class="ba-tag ba-tag-b">Before</span><span class="ba-tag ba-tag-a">After</span>' +
      '<span class="ba-line" aria-hidden="true"></span>' +
      '<input class="ba-range" type="range" min="0" max="100" value="50" aria-label="Drag to compare before and after">' +
      '</div>' +
      (WORK_BA.caption ? '<figcaption>' + escapeHtml(WORK_BA.caption) + '</figcaption>' : '') +
      '</figure>';
  }
  if (WORK_PHOTOS.length) {
    out += '<div class="work-grid">';
    WORK_PHOTOS.forEach((p) => {
      out += '<figure><img src="' + escapeHtml(safeUrl(p.src)) + '" alt="' + escapeHtml(p.alt || 'Completed exterior cleaning job') + '" loading="lazy">' +
        (p.caption ? '<figcaption>' + escapeHtml(p.caption) + '</figcaption>' : '') + '</figure>';
    });
    out += '</div>';
  }
  return out + '</div></section>';
}

function reviewsSection() {
  if (!WORK_REVIEWS.length) return '';
  let out = '<section class="reviews" id="reviews"><div class="wrap">' +
    '<div class="section-head"><span class="eyebrow">Customer reviews</span>' +
    '<h2>What homeowners say.</h2></div><div class="review-grid">';
  WORK_REVIEWS.forEach((r) => {
    out += '<blockquote><p>' + escapeHtml(r.text) + '</p><footer>' + escapeHtml(r.name) +
      (r.source ? ' &middot; ' + escapeHtml(r.source) : '') + '</footer></blockquote>';
  });
  return out + '</div></div></section>';
}

const HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="google-site-verification" content="9NsJr5tlK3g1okmXgc5CZLc4kokOQBGNrLrbIFQr1-U" />
<title>All Metro TrueView | Window Cleaning — Isanti &amp; Anoka County, MN</title>
<meta name="description" content="Professional exterior window cleaning, gutter cleaning, pressure washing and roof soft washing serving Isanti and Anoka County, Minnesota.">
<link rel="canonical" href="https://allmetroservices.net/">
<meta name="theme-color" content="#0d2b4a">

<!-- Link preview (Facebook, Messenger, iMessage, Nextdoor) -->
<meta property="og:type" content="website">
<meta property="og:site_name" content="All Metro TrueView">
<meta property="og:url" content="https://allmetroservices.net/">
<meta property="og:title" content="Window &amp; Exterior Cleaning in Isanti and Anoka County, MN">
<meta property="og:description" content="Window cleaning, gutter cleaning, pressure washing and roof soft washing. Free quotes, straight pricing, same-week scheduling.">
<meta property="og:image" content="${LOGO_URL}">
<meta property="og:image:alt" content="All Metro TrueView exterior cleaning">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Window &amp; Exterior Cleaning in Isanti and Anoka County, MN">
<meta name="twitter:description" content="Window cleaning, gutter cleaning, pressure washing and roof soft washing. Free quotes, straight pricing, same-week scheduling.">
<meta name="twitter:image" content="${LOGO_URL}">

<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%230070bc'/%3E%3Cpath d='M6 6h20v20H6z' fill='none' stroke='%23fff' stroke-width='2'/%3E%3Cpath d='M16 6v20M6 16h20' stroke='%23fff' stroke-width='2'/%3E%3C/svg%3E">

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,500..900&family=Instrument+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
  :root {
    --ink: #0d2b4a;
    --ink-2: #1a426e;
    --blue: #0070bc;
    --blue-deep: #005691;
    --hi: #ff8c00;
    --glass: #e4eff4;
    --glass-2: #cfe0e8;
    --paper: #f6f9fa;
    --white: #ffffff;
    --text: #1f2d3a;
    --muted: #475a6b;
    --line: rgba(13,43,74,0.2);
    --field: #7a8b99;
    --error: #b42318;
    --success: #067647;
    --display: 'Archivo', system-ui, sans-serif;
    --body: 'Instrument Sans', system-ui, sans-serif;
    --maxw: 1180px;
  }
  *{box-sizing:border-box;}
  html{scroll-behavior:smooth;}
  body{margin:0;font-family:var(--body);font-size:17px;line-height:1.6;color:var(--text);background:var(--paper);-webkit-font-smoothing:antialiased;overflow-x:hidden;}
  img{max-width:100%;display:block;}
  a{color:inherit;}
  [id]{scroll-margin-top:84px;}
  .wrap{max-width:var(--maxw);margin:0 auto;padding:0 28px;}
  h1,h2,h3{font-family:var(--display);font-weight:800;font-stretch:106%;color:var(--ink);margin:0;letter-spacing:-0.015em;}
  h2{font-size:clamp(28px,3.4vw,42px);line-height:1.1;}
  h3{font-size:21px;line-height:1.2;}
  :focus-visible{outline:3px solid var(--blue);outline-offset:3px;}
  .eyebrow{display:block;font-family:var(--body);font-size:13px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:var(--blue-deep);margin-bottom:14px;}

  /* ---------- Buttons ---------- */
  .btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:48px;padding:0 24px;border-radius:4px;font:700 16px/1 var(--body);text-decoration:none;cursor:pointer;border:2px solid transparent;transition:transform .15s ease, box-shadow .15s ease, background .15s ease, color .15s ease;}
  .btn svg{width:18px;height:18px;flex-shrink:0;}
  .btn-call{background:var(--hi);color:var(--ink);box-shadow:0 4px 0 #b25d00;}
  .btn-call:hover{transform:translateY(-2px);box-shadow:0 6px 0 #b25d00;}
  .btn-call:active{transform:translateY(2px);box-shadow:0 2px 0 #b25d00;}
  .btn-line{background:transparent;color:var(--ink);border-color:var(--ink);}
  .btn-line:hover{background:var(--ink);color:var(--white);}
  .btn-line.on-dark{color:var(--white);border-color:rgba(255,255,255,0.7);}
  .btn-line.on-dark:hover{background:var(--white);color:var(--ink);}

  /* ---------- Header ---------- */
  header{position:sticky;top:0;z-index:50;background:rgba(255,255,255,0.96);backdrop-filter:blur(10px);border-bottom:2px solid var(--ink);}
  .nav{display:flex;align-items:center;gap:28px;padding:10px 28px;max-width:var(--maxw);margin:0 auto;position:relative;}
  .brand{display:flex;align-items:center;gap:10px;margin-right:auto;text-decoration:none;color:var(--ink);font-family:var(--display);font-weight:800;font-stretch:108%;font-size:19px;letter-spacing:-0.01em;}
  .brand img{height:38px;width:auto;max-width:120px;object-fit:contain;}
  .nav-links{display:flex;gap:26px;list-style:none;margin:0;padding:0;font-size:15px;font-weight:600;}
  .nav-links a{text-decoration:none;color:var(--ink-2);padding:6px 0;border-bottom:2px solid transparent;transition:border-color .15s ease;}
  .nav-links a:hover{border-color:var(--hi);}
  .nav .btn{min-height:44px;padding:0 18px;font-size:15px;}
  .menu-toggle{display:none;align-items:center;gap:9px;min-height:44px;background:var(--ink);color:#fff;border:0;border-radius:4px;padding:0 18px;font:600 15px/1 var(--body);cursor:pointer;}
  .menu-toggle svg{width:19px;height:19px;}
  .menu-panel{display:none;position:absolute;top:calc(100% + 2px);right:16px;z-index:70;background:#fff;border:2px solid var(--ink);border-radius:4px;box-shadow:8px 8px 0 rgba(13,43,74,0.15);padding:8px;min-width:250px;flex-direction:column;}
  .menu-panel.open{display:flex;}
  .menu-panel a{padding:12px 14px;border-radius:3px;text-decoration:none;color:var(--ink-2);font-weight:600;font-size:16px;}
  .menu-panel a:hover{background:var(--glass);}
  .menu-panel .divider{height:1px;background:var(--line);margin:6px 8px;}
  .menu-panel a.call{background:var(--hi);color:var(--ink);text-align:center;font-weight:700;margin-top:4px;}

  /* ---------- Hero ---------- */
  .hero{position:relative;overflow:hidden;padding:76px 0 92px;background:radial-gradient(900px 420px at 12% 0%, #ffffff 0%, rgba(255,255,255,0) 70%), linear-gradient(180deg, #d3e5ee 0%, #e6f0f4 55%, var(--paper) 100%);}
  .hero::before{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(112deg, transparent 0 47%, rgba(255,255,255,0.55) 47% 53%, transparent 53% 57%, rgba(255,255,255,0.35) 57% 59%, transparent 59% 100%);}
  .hero::after{content:"";position:absolute;left:0;right:0;bottom:0;height:12px;background:linear-gradient(180deg,#ffffff,#bfd3de);}
  .hero-grid{position:relative;z-index:2;display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,0.8fr);gap:0;align-items:stretch;}
  .hero-copy{display:flex;flex-direction:column;justify-content:center;padding-right:56px;border-right:2px solid var(--ink);}
  .hero-form{padding-left:56px;display:flex;align-items:center;}
  .hero h1{font-size:clamp(34px,3.9vw,50px);line-height:1.05;margin:0 0 22px;}
  .hero h1 span{display:block;}
  .hero .lede{font-size:18px;line-height:1.6;color:var(--muted);max-width:540px;margin:0 0 30px;}
  .hero-actions{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:34px;}
  .hero-trust{list-style:none;margin:0;padding:0;display:flex;gap:10px 26px;flex-wrap:wrap;}
  .hero-trust li{display:flex;align-items:center;gap:8px;font-size:14.5px;font-weight:600;color:var(--ink);}
  .hero-trust svg{width:18px;height:18px;color:var(--blue-deep);flex-shrink:0;}

  /* The one big moment: a squeegee pulls across the glass on page load */
  .film,.blade{display:none;}
  @media (prefers-reduced-motion: no-preference){
    .film{display:block;position:absolute;inset:0;z-index:5;pointer-events:none;
      background:radial-gradient(60% 50% at 30% 40%, rgba(110,135,148,0.30), transparent 70%), radial-gradient(40% 40% at 80% 72%, rgba(110,135,148,0.24), transparent 70%), rgba(205,218,224,0.6);
      -webkit-backdrop-filter:blur(7px);backdrop-filter:blur(7px);
      animation:wipe 1.5s cubic-bezier(.6,.05,.3,1) .25s both;}
    .blade{display:block;position:absolute;top:0;bottom:0;left:0;width:8px;z-index:6;pointer-events:none;
      background:linear-gradient(90deg, rgba(13,43,74,0), rgba(13,43,74,0.92) 35%, rgba(13,43,74,0.92) 65%, rgba(13,43,74,0));
      box-shadow:-12px 0 26px rgba(255,255,255,0.85);
      animation:pull 1.5s cubic-bezier(.6,.05,.3,1) .25s both;}
  }
  @keyframes wipe{0%{clip-path:inset(0 0 0 0);visibility:visible;}99%{clip-path:inset(0 0 0 100%);visibility:visible;}100%{clip-path:inset(0 0 0 100%);visibility:hidden;}}
  @keyframes pull{0%{left:0;visibility:visible;}99%{left:calc(100% - 8px);visibility:visible;}100%{left:calc(100% - 8px);visibility:hidden;}}

  /* ---------- Quote form ---------- */
  .contact-container{width:100%;background:var(--white);border:2px solid var(--ink);border-radius:4px;padding:28px 26px;box-shadow:10px 10px 0 rgba(13,43,74,0.14);}
  .contact-container h3{font-size:24px;margin-bottom:6px;}
  .form-intro{font-size:14.5px;line-height:1.55;color:var(--muted);margin:0 0 18px;}
  .qf-field{margin-bottom:12px;}
  .qf-row{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
  .qf-field label,.qf-field legend{display:block;font-size:12.5px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:var(--ink-2);margin-bottom:5px;padding:0;}
  .qf-req{color:#a84f00;}
  .qf-field input[type="text"],.qf-field input[type="tel"],.qf-field input[type="email"],.qf-field textarea{width:100%;font-family:var(--body);font-size:16px;color:var(--text);background:var(--paper);border:1.5px solid var(--field);border-radius:4px;padding:11px 12px;transition:border-color .15s ease, box-shadow .15s ease, background .15s ease;}
  .qf-field textarea{resize:vertical;min-height:70px;line-height:1.5;}
  .qf-field input::placeholder,.qf-field textarea::placeholder{color:#6d7e8c;}
  .qf-field input:focus,.qf-field textarea:focus{outline:none;background:var(--white);border-color:var(--blue);box-shadow:0 0 0 3px rgba(0,112,188,0.18);}
  .qf-field input.qf-invalid,.qf-field textarea.qf-invalid{border-color:var(--error);box-shadow:0 0 0 3px rgba(180,35,24,0.14);}
  .qf-fieldset{border:0;padding:0;margin:0 0 12px;}
  .qf-checks{display:grid;grid-template-columns:1fr 1fr;gap:8px;}
  .qf-field .qf-check{text-transform:none;letter-spacing:0;font-weight:500;margin-bottom:0;display:flex;align-items:center;gap:9px;min-height:44px;font-size:14.5px;line-height:1.3;color:var(--text);background:var(--paper);border:1.5px solid var(--field);border-radius:4px;padding:8px 11px;cursor:pointer;transition:border-color .15s ease, background .15s ease;}
  .qf-check:hover{border-color:var(--blue);}
  .qf-check input{margin:0;accent-color:var(--blue);flex-shrink:0;width:17px;height:17px;cursor:pointer;}
  .qf-check:has(input:checked){background:rgba(0,112,188,0.09);border-color:var(--blue);}
  .qf-hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0;}
  .qf-submit{width:100%;min-height:52px;font-family:var(--body);font-weight:700;font-size:17px;color:var(--ink);background:var(--hi);border:0;border-radius:4px;cursor:pointer;box-shadow:0 4px 0 #b25d00;transition:transform .15s ease, box-shadow .15s ease;}
  .qf-submit:hover:not(:disabled){transform:translateY(-2px);box-shadow:0 6px 0 #b25d00;}
  .qf-submit:disabled{background:#b9c2cb;box-shadow:none;cursor:not-allowed;}
  .qf-note{font-size:13px;color:var(--muted);text-align:center;margin:12px 0 0;line-height:1.45;}
  .qf-status{margin:12px 0 0;font-size:14.5px;line-height:1.5;}
  .qf-status.is-error{color:var(--error);font-weight:600;}
  .qf-done{text-align:center;padding:10px 0 4px;}
  .qf-done h4{font-family:var(--display);font-weight:800;font-size:22px;color:var(--ink);margin:0 0 10px;}
  .qf-done p{font-size:15.5px;color:var(--muted);line-height:1.55;margin:0 0 18px;}
  .qf-done .check{width:48px;height:48px;border-radius:50%;background:rgba(6,118,71,0.12);color:var(--success);display:flex;align-items:center;justify-content:center;margin:0 auto 14px;}
  .qf-done .check svg{width:24px;height:24px;}

  /* ---------- Trust band ---------- */
  .trustbar{background:var(--ink);color:var(--white);padding:20px 0;}
  .trustbar .wrap{display:grid;grid-template-columns:repeat(4,1fr);gap:14px 24px;}
  .trustbar-item{display:flex;align-items:center;gap:10px;font-size:15px;font-weight:600;line-height:1.3;}
  .trustbar-item svg{width:22px;height:22px;color:var(--hi);flex-shrink:0;}

  /* ---------- Sections ---------- */
  section{padding:88px 0;}
  .section-head{max-width:680px;margin-bottom:44px;}
  .section-head h2{margin-top:2px;}
  .section-head p{color:var(--muted);font-size:17px;margin:14px 0 0;}

  /* Services: a six-pane window */
  .panes{display:grid;grid-template-columns:repeat(3,1fr);border-top:2px solid var(--ink);border-left:2px solid var(--ink);background:var(--white);}
  .pane{padding:30px 28px 34px;border-right:2px solid var(--ink);border-bottom:2px solid var(--ink);transition:background .2s ease;}
  .pane:hover{background:var(--glass);}
  .pane svg{width:36px;height:36px;color:var(--blue-deep);margin-bottom:18px;}
  .pane h3{margin-bottom:10px;}
  .pane p{margin:0;font-size:16px;color:var(--muted);line-height:1.55;}

  /* Our work (only shown when real photos exist) */
  .work{background:var(--glass);}
  .ba-wrap{margin:0 0 28px;max-width:780px;}
  .ba{position:relative;aspect-ratio:4/3;overflow:hidden;border:2px solid var(--ink);border-radius:4px;background:var(--glass-2);}
  .ba-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}
  .ba-after{clip-path:inset(0 0 0 var(--pos));}
  .ba-line{position:absolute;top:0;bottom:0;left:var(--pos);width:3px;margin-left:-1.5px;background:#fff;box-shadow:0 0 0 1px var(--ink);}
  .ba-tag{position:absolute;top:12px;padding:5px 10px;font-size:12.5px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;background:var(--ink);color:#fff;border-radius:3px;}
  .ba-tag-b{left:12px;}
  .ba-tag-a{right:12px;}
  .ba-range{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize;}
  .ba:focus-within{outline:3px solid var(--blue);outline-offset:3px;}
  .work-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px;}
  .work figure{margin:0;}
  .work figure img{width:100%;aspect-ratio:4/3;object-fit:cover;border:2px solid var(--ink);border-radius:4px;background:var(--glass-2);}
  .work figcaption{font-size:14.5px;color:var(--muted);margin-top:8px;}

  /* How it works */
  .process{background:var(--ink);color:var(--white);background-image:linear-gradient(115deg, rgba(255,255,255,0.05) 0 38%, transparent 38% 100%);}
  .process h2,.process .eyebrow{color:var(--white);}
  .process .eyebrow{color:#9fd0ee;}
  .steps{display:grid;grid-template-columns:repeat(3,1fr);gap:0;border-top:2px solid rgba(255,255,255,0.35);}
  .step{padding:30px 32px 6px 0;}
  .step + .step{padding-left:32px;border-left:2px solid rgba(255,255,255,0.35);}
  .step .n{font-family:var(--display);font-weight:900;font-stretch:112%;font-size:64px;line-height:1;color:rgba(255,255,255,0.28);margin-bottom:12px;}
  .step h3{color:var(--white);margin-bottom:10px;}
  .step p{margin:0;color:rgba(255,255,255,0.82);font-size:16px;line-height:1.6;}

  /* About */
  .about-layout{display:grid;grid-template-columns:1.1fr 0.9fr;gap:56px;align-items:center;}
  .about-body p{font-size:17px;color:var(--muted);margin:0 0 16px;}
  .about-body p strong{color:var(--ink);}
  .guarantee{background:var(--white);border:2px solid var(--ink);border-radius:4px;padding:34px 32px;box-shadow:10px 10px 0 rgba(13,43,74,0.14);}
  .guarantee svg{width:40px;height:40px;color:var(--blue-deep);margin-bottom:14px;}
  .guarantee h3{font-size:26px;margin-bottom:10px;}
  .guarantee p{margin:0;font-size:17px;color:var(--muted);}

  /* Reviews (only shown when real reviews exist) */
  .reviews{background:var(--glass);}
  .review-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:20px;}
  .review-grid blockquote{margin:0;background:var(--white);border:2px solid var(--ink);border-radius:4px;padding:26px;}
  .review-grid blockquote p{margin:0 0 14px;font-size:17px;}
  .review-grid blockquote footer{font-size:14.5px;font-weight:700;color:var(--ink-2);}

  /* Service area */
  .area{background:var(--glass);}
  .area-layout{display:grid;grid-template-columns:1.05fr 0.95fr;gap:48px;align-items:start;}
  .chip-cloud{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:26px;padding:0;list-style:none;}
  .chip{font-size:15px;font-weight:600;background:var(--white);border:1.5px solid var(--ink);color:var(--ink);padding:7px 14px;border-radius:3px;}
  .chip.home{background:var(--ink);color:var(--white);}
  .map-container{border:2px solid var(--ink);border-radius:4px;overflow:hidden;line-height:0;background:var(--glass-2);}
  .map-container iframe{width:100%;height:360px;border:0;display:block;}
  .cta-card{background:var(--ink);color:var(--white);border-radius:4px;padding:36px 32px;box-shadow:10px 10px 0 rgba(13,43,74,0.18);}
  .cta-card h3{color:var(--white);font-size:28px;margin-bottom:10px;}
  .cta-card p{color:rgba(255,255,255,0.85);margin:0 0 24px;font-size:16.5px;}
  .cta-actions{display:flex;flex-direction:column;gap:12px;}

  /* FAQ */
  .faq-list{max-width:840px;border-top:2px solid var(--ink);}
  .faq-item{border-bottom:2px solid var(--ink);}
  .faq-item summary{list-style:none;cursor:pointer;padding:22px 48px 22px 0;position:relative;font-family:var(--display);font-weight:700;font-stretch:104%;font-size:19px;line-height:1.3;color:var(--ink);}
  .faq-item summary::-webkit-details-marker{display:none;}
  .faq-item summary:hover{color:var(--blue-deep);}
  .faq-item summary::before,.faq-item summary::after{content:"";position:absolute;right:6px;top:50%;width:18px;height:2px;background:var(--ink);transition:transform .2s ease;}
  .faq-item summary::after{transform:rotate(90deg);}
  .faq-item[open] summary::after{transform:rotate(0deg);}
  .faq-item p{margin:0 0 24px;font-size:17px;line-height:1.65;color:var(--muted);max-width:70ch;}

  /* Footer */
  footer.site{background:var(--ink);color:rgba(255,255,255,0.78);padding:44px 0 36px;}
  .footer-top{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:18px;margin-bottom:22px;}
  footer.site .brand{color:var(--white);margin-right:0;}
  .footer-links{display:flex;flex-wrap:wrap;gap:8px 24px;list-style:none;padding:0;margin:0;font-size:15px;}
  .footer-links a{text-decoration:none;color:rgba(255,255,255,0.82);}
  .footer-links a:hover{color:var(--hi);}
  .footer-copy{font-size:14px;border-top:1px solid rgba(255,255,255,0.2);padding-top:20px;}

  .sticky-call{display:none;position:fixed;bottom:0;left:0;right:0;z-index:60;background:var(--ink);padding:10px 12px;gap:10px;border-top:2px solid var(--hi);}
  .sticky-call a{flex:1;min-height:48px;color:var(--white);text-decoration:none;font-weight:700;font-size:15px;display:flex;align-items:center;justify-content:center;gap:8px;border-radius:4px;background:rgba(255,255,255,0.1);}
  .sticky-call a:first-child{background:var(--hi);color:var(--ink);}

  @media (max-width: 1000px){
    .nav-links{display:none;}
    .nav .btn{display:none;}
    .menu-toggle{display:inline-flex;}
    .hero-grid{grid-template-columns:1fr;}
    .hero-copy{padding-right:0;border-right:0;margin-bottom:44px;}
    .hero-form{padding-left:0;}
    .about-layout,.area-layout{grid-template-columns:1fr;gap:40px;}
    .trustbar .wrap{grid-template-columns:1fr 1fr;}
    .panes{grid-template-columns:1fr 1fr;}
    .sticky-call{display:flex;}
    body{padding-bottom:70px;}
  }
  @media (max-width: 700px){
    section{padding:62px 0;}
    .hero{padding:44px 0 64px;}
    .steps{grid-template-columns:1fr;}
    .step,.step + .step{padding:26px 0 8px;border-left:0;}
    .step + .step{border-top:2px solid rgba(255,255,255,0.35);}
    .panes{grid-template-columns:1fr;}
    .qf-row,.qf-checks{grid-template-columns:1fr;}
    .contact-container{padding:24px 18px;}
    .hero-actions .btn{width:100%;}
    .trustbar .wrap{grid-template-columns:1fr;}
    .wrap{padding:0 20px;}
  }
  @media (prefers-reduced-motion: reduce){
    *{animation:none !important;transition:none !important;}
    html{scroll-behavior:auto;}
  }
</style>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": "https://allmetroservices.net/#business",
  "name": "All Metro TrueView",
  "description": "Exterior window cleaning, gutter cleaning, pressure washing and roof soft washing serving Isanti County and Anoka County, Minnesota.",
  "url": "https://allmetroservices.net/",
  "telephone": "+1-763-302-9712",
  "email": "allmetrotrueview@outlook.com",
  "priceRange": "$$",
  "sameAs": [
    "https://www.facebook.com/profile.php?id=61592294254353"
  ],
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Isanti",
    "addressRegion": "MN",
    "addressCountry": "US"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": 45.4902, "longitude": -93.2477 },
  "areaServed": [
    { "@type": "AdministrativeArea", "name": "Isanti County, Minnesota" },
    { "@type": "AdministrativeArea", "name": "Anoka County, Minnesota" },
    { "@type": "City", "name": "Isanti, MN" },
    { "@type": "City", "name": "Cambridge, MN" },
    { "@type": "City", "name": "Braham, MN" },
    { "@type": "City", "name": "Princeton, MN" },
    { "@type": "City", "name": "Zimmerman, MN" },
    { "@type": "City", "name": "Elk River, MN" },
    { "@type": "City", "name": "St. Francis, MN" },
    { "@type": "City", "name": "Oak Grove, MN" },
    { "@type": "City", "name": "East Bethel, MN" },
    { "@type": "City", "name": "Ham Lake, MN" },
    { "@type": "City", "name": "Andover, MN" },
    { "@type": "City", "name": "Ramsey, MN" },
    { "@type": "City", "name": "Anoka, MN" },
    { "@type": "City", "name": "Coon Rapids, MN" },
    { "@type": "City", "name": "Blaine, MN" }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Exterior cleaning services",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Exterior window cleaning" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Gutter cleaning" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Pressure washing" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Roof soft washing" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Screen, track and sill cleaning" } }
    ]
  }
}
</script>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How do you price a job?",
      "acceptedAnswer": { "@type": "Answer", "text": "Price depends on the size of the home, how many stories, and how long it has been since the last service. We quote the whole job up front rather than charging by the hour, so the number you hear is the number you pay." }
    },
    {
      "@type": "Question",
      "name": "Do you clean interior windows too?",
      "acceptedAnswer": { "@type": "Answer", "text": "Our core service is exterior, which is where the weather damage and buildup happen. Interiors can be added on request." }
    },
    {
      "@type": "Question",
      "name": "Is soft washing safe for my roof?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes. High pressure strips granules off asphalt shingles and shortens the life of the roof. Soft washing uses low pressure and a cleaning solution that kills algae and moss at the root, leaving the shingles intact." }
    },
    {
      "@type": "Question",
      "name": "How often should gutters be cleaned in Minnesota?",
      "acceptedAnswer": { "@type": "Answer", "text": "Twice a year for most homes: late spring after seeds and blossoms drop, and late fall after the leaves are down. Clogged gutters going into winter are what cause ice dams and water backing up under shingles." }
    },
    {
      "@type": "Question",
      "name": "Do I need to be home while you work?",
      "acceptedAnswer": { "@type": "Answer", "text": "No. Everything we do is outside, so as long as we have access to the property and the water spigot, you can be at work." }
    },
    {
      "@type": "Question",
      "name": "What happens if it rains on my scheduled day?",
      "acceptedAnswer": { "@type": "Answer", "text": "We reschedule at no charge. We watch the forecast and call ahead rather than leaving you waiting." }
    }
  ]
}
</script>
</head>
<body>
<header>
  <div class="nav">
    <a href="#top" class="brand">
      <img src="${LOGO_URL}" alt="" onerror="this.style.display='none'">
      All Metro TrueView
    </a>
    <ul class="nav-links">
      <li><a href="#services">Services</a></li>
      ${HAS_WORK ? '<li><a href="#work">Our work</a></li>' : ''}
      <li><a href="#how">How it works</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#area">Service area</a></li>
      <li><a href="#faq">FAQ</a></li>
    </ul>
    <a href="tel:+17633029712" class="btn btn-call">Call (763) 302-9712</a>
    <button class="menu-toggle" id="menuToggle" aria-label="Open menu" aria-expanded="false" aria-controls="menuPanel">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
      Menu
    </button>
    <nav class="menu-panel" id="menuPanel" aria-label="Main menu">
      <a href="#services">Services</a>
      ${HAS_WORK ? '<a href="#work">Our work</a>' : ''}
      <a href="#how">How it works</a>
      <a href="#about">About</a>
      <a href="#area">Service area</a>
      <a href="#faq">FAQ</a>
      <a href="https://www.facebook.com/profile.php?id=61592294254353" target="_blank" rel="noopener noreferrer">Facebook</a>
      <div class="divider"></div>
      <a href="#quote">Get a free quote</a>
      <a href="tel:+17633029712" class="call">Call (763) 302-9712</a>
    </nav>
  </div>
</header>
<main id="top">
  <section class="hero">
    <div class="film" aria-hidden="true"></div>
    <div class="blade" aria-hidden="true"></div>
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <span class="eyebrow">Isanti &amp; Anoka County, MN</span>
        <h1><span>Clean glass.</span> <span>Clear gutters.</span> <span>A roof without moss.</span></h1>
        <p class="lede">All Metro TrueView handles the exterior work homeowners put off: streaked windows, clogged gutters, grimy siding and mossy roofs. Window cleaning, gutter cleaning, pressure washing and roof soft washing across Isanti and Anoka County, MN.</p>
        <div class="hero-actions">
          <a href="tel:+17633029712" class="btn btn-call">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.63a2 2 0 0 1 2-2.18h3.15a2 2 0 0 1 2 1.36 12.04 12.04 0 0 0 .66 2.73 2 2 0 0 1-.54 2.94l-2.41 1.9a16 16 0 0 0 6 6l1.9-2.41a2 2 0 0 1 2.94-.54 12.04 12.04 0 0 0 2.73.66 2 2 0 0 1 1.36 2z"/></svg>
            Call (763) 302-9712
          </a>
          <a href="#quote" class="btn btn-line">Get a free quote</a>
        </div>
        <ul class="hero-trust">
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg> Licensed &amp; insured</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg> Locally owned</li>
          <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg> Free, no-pressure estimates</li>
        </ul>
      </div>
      <div class="hero-form">
        <div class="contact-container" id="quote">
          <h3>Get a free quote</h3>
          <p class="form-intro">Tell us what you need and we'll get back to you with a straight price, usually the same day.</p>

          <form id="qf" novalidate>
            <div class="qf-field">
              <label for="qf-name">Name <span class="qf-req">*</span></label>
              <input type="text" id="qf-name" name="name" autocomplete="name" placeholder="Jane Anderson" maxlength="80">
            </div>

            <div class="qf-row">
              <div class="qf-field">
                <label for="qf-phone">Phone <span class="qf-req">*</span></label>
                <input type="tel" id="qf-phone" name="phone" autocomplete="tel" placeholder="(763) 555-0142" maxlength="25">
              </div>
              <div class="qf-field">
                <label for="qf-email">Email</label>
                <input type="email" id="qf-email" name="email" autocomplete="email" placeholder="jane@email.com" maxlength="120">
              </div>
            </div>

            <div class="qf-field">
              <label for="qf-address">Property address or city <span class="qf-req">*</span></label>
              <input type="text" id="qf-address" name="address" autocomplete="street-address" placeholder="Isanti, MN" maxlength="140">
            </div>

            <fieldset class="qf-fieldset qf-field">
              <legend>What do you need? <span class="qf-req">*</span></legend>
              <div class="qf-checks">
                <label class="qf-check"><input type="checkbox" name="services" value="Exterior window cleaning"> Window cleaning</label>
                <label class="qf-check"><input type="checkbox" name="services" value="Gutter cleaning"> Gutter cleaning</label>
                <label class="qf-check"><input type="checkbox" name="services" value="Pressure washing"> Pressure washing</label>
                <label class="qf-check"><input type="checkbox" name="services" value="Roof soft washing"> Roof soft washing</label>
                <label class="qf-check"><input type="checkbox" name="services" value="Screens, tracks &amp; sills"> Screens &amp; tracks</label>
                <label class="qf-check"><input type="checkbox" name="services" value="Not sure / custom package"> Not sure yet</label>
              </div>
            </fieldset>

            <div class="qf-field">
              <label for="qf-notes">Tell us about the problem areas</label>
              <textarea id="qf-notes" name="notes" placeholder="Two-story colonial, gutters haven't been done in three years, north side of the roof has moss." maxlength="1500"></textarea>
            </div>

            <input type="text" name="company" id="qf-company" class="qf-hp" tabindex="-1" autocomplete="off" aria-hidden="true">

            <button type="submit" class="qf-submit" id="qf-submit">Request my free quote</button>
            <p class="qf-note">We only use this to send your quote. No mailing list, no sales calls.</p>
            <div id="qf-status" class="qf-status" role="status" aria-live="polite"></div>
          </form>

          <div id="qf-done" class="qf-done" hidden>
            <div class="check"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg></div>
            <h4>Request received.</h4>
            <p>We'll follow up shortly with your free quote. If you'd rather talk it through right now, give us a call.</p>
            <a href="tel:+17633029712" class="btn btn-call">Call (763) 302-9712</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <div class="trustbar">
    <div class="wrap">
      <div class="trustbar-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><path d="M7 7h.01"/></svg> Up-front pricing, no surprises</div>
      <div class="trustbar-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg> Same-week scheduling</div>
      <div class="trustbar-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg> Satisfaction guaranteed</div>
      <div class="trustbar-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21l3-9 9-9 3 3-9 9-9 3z"/></svg> Fully equipped &amp; insured crew</div>
    </div>
  </div>

  <section id="services">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">What we do</span>
        <h2>One crew for everything on the outside of your house.</h2>
        <p>Pick one service or bundle the whole exterior. Every job is quoted up front. Tell us what you need and we'll come back with a straight price.</p>
      </div>
      <div class="panes">
        <div class="pane">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="1"/><path d="M12 3v18M3 12h18"/></svg>
          <h3>Exterior window cleaning</h3>
          <p>Streak-free glass, frames and sills. The difference shows the moment the sun hits them. Interiors can be added on request.</p>
        </div>
        <div class="pane">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h18v3a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z"/><path d="M8 17v2M12 17v3M16 17v2"/></svg>
          <h3>Gutter cleaning</h3>
          <p>Debris out, downspouts clear. The fastest way to head off water damage before a Minnesota winter. Most homes need it twice a year.</p>
        </div>
        <div class="pane">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h8l3-3v10l-3-3H3z"/><path d="M17 8l3-2M17 12h4M17 16l3 2"/></svg>
          <h3>Pressure washing</h3>
          <p>Driveways, patios, siding and walkways. Years of grime lifted in an afternoon.</p>
        </div>
        <div class="pane">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12l9-8 9 8"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/></svg>
          <h3>Roof soft washing</h3>
          <p>Low pressure and a cleaning solution that kills moss and algae at the root, so the shingles stay intact and the roof stays clean longer.</p>
        </div>
        <div class="pane">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14"/><path d="M8 5v14M13 5v14M18 5v14M3 10h18M3 15h18"/></svg>
          <h3>Screens, tracks &amp; sills</h3>
          <p>The small details that get skipped elsewhere, cleaned and reset every visit.</p>
        </div>
        <div class="pane">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v6M12 15v6M3 12h6M15 12h6"/></svg>
          <h3>Add-ons</h3>
          <p>Extra touches you can bundle onto any visit: light fixtures, exterior doors, garage doors, algae spot-treatment, degreaser treatment and patio furniture wash-downs.</p>
        </div>
      </div>
    </div>
  </section>

  ${workSection()}

  <section class="process" id="how">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">How it works</span>
        <h2>From first call to finished glass.</h2>
      </div>
      <div class="steps">
        <div class="step">
          <div class="n" aria-hidden="true">1</div>
          <h3>Tell us what needs cleaning</h3>
          <p>Call or send the quote form. Windows, gutters, siding, roof, or all of it.</p>
        </div>
        <div class="step">
          <div class="n" aria-hidden="true">2</div>
          <h3>Get one price, up front</h3>
          <p>Most quotes take a few minutes over the phone. Larger or unusual properties we come look at first.</p>
        </div>
        <div class="step">
          <div class="n" aria-hidden="true">3</div>
          <h3>We do the work outside</h3>
          <p>You don't need to be home. If you are, we'll walk you through the result when we're done.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="about" id="about">
    <div class="wrap">
      <div class="about-layout">
        <div>
          <span class="eyebrow">About us</span>
          <h2 style="margin-bottom:22px;">A local, family-run crew out of Isanti.</h2>
          <div class="about-body">
            <p>All Metro TrueView is a local, family-run exterior cleaning crew serving Isanti and Anoka County. We're licensed, fully insured, and we clean up after ourselves on every job.</p>
            <p>We show up on time, quote the work up front, and don't leave until it's done right. We know what "done right" looks like, and we don't cut corners to get there.</p>
            <p>All Metro TrueView is a sister company to All Metro Framers, a framing company.</p>
          </div>
        </div>
        <div class="guarantee">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>
          <h3>Our guarantee</h3>
          <p>If something was missed or doesn't look right, tell us within a week and we come back and fix it. No argument, no additional charge.</p>
        </div>
      </div>
    </div>
  </section>

  ${reviewsSection()}

  <section class="area" id="area">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">Where we work</span>
        <h2>Based in Isanti, serving Isanti County, Anoka County, and surrounding areas.</h2>
        <p>We cover Isanti and Cambridge north to Braham and Princeton, and south through Ham Lake, Andover, Anoka, Coon Rapids and Blaine. If your town is on the list below, we can usually schedule same-week service.</p>
      </div>
      <div class="area-layout">
        <div>
          <ul class="chip-cloud" aria-label="Cities we serve">
            <li class="chip home">Isanti (home base)</li>
            <li class="chip">Cambridge</li>
            <li class="chip">Braham</li>
            <li class="chip">Princeton</li>
            <li class="chip">Zimmerman</li>
            <li class="chip">Elk River</li>
            <li class="chip">St. Francis</li>
            <li class="chip">Oak Grove</li>
            <li class="chip">East Bethel</li>
            <li class="chip">Ham Lake</li>
            <li class="chip">Andover</li>
            <li class="chip">Ramsey</li>
            <li class="chip">Anoka</li>
            <li class="chip">Coon Rapids</li>
            <li class="chip">Blaine</li>
          </ul>
          <div class="map-container">
            <iframe title="All Metro TrueView service area map" src="https://www.google.com/maps?q=Isanti%2C+MN&amp;z=9&amp;output=embed" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
          </div>
        </div>
        <div class="cta-card">
          <h3>Schedule your service</h3>
          <p>Call either line and talk to us directly, or send the quote form and we'll come back to you with a price.</p>
          <div class="cta-actions">
            <a href="tel:+17633029712" class="btn btn-call">Call (763) 302-9712</a>
            <a href="tel:+16125633774" class="btn btn-line on-dark">Call (612) 563-3774</a>
            <a href="#quote" class="btn btn-line on-dark">Fill out the quote form</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="faq" id="faq">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">Common questions</span>
        <h2>The things homeowners ask before they call.</h2>
      </div>
      <div class="faq-list">
        <details class="faq-item">
          <summary>How do you price a job?</summary>
          <p>Price depends on the size of the home, how many stories, and how long it has been since the last service. We quote the whole job up front rather than charging by the hour, so the number you hear is the number you pay. Most quotes take a few minutes over the phone; larger or unusual properties we come look at first.</p>
        </details>
        <details class="faq-item">
          <summary>Do you clean interior windows too?</summary>
          <p>Our core service is exterior, which is where the weather damage and buildup happen. Interiors can be added on request. Mention it when you ask for a quote and we will price it in.</p>
        </details>
        <details class="faq-item">
          <summary>Is soft washing actually safe for my roof?</summary>
          <p>Yes, and it is the reason we use it instead of a pressure washer. High pressure strips granules off asphalt shingles and shortens the life of the roof. Soft washing uses low pressure and a cleaning solution that kills the algae and moss at the root, so it stays gone longer and the shingles are left intact.</p>
        </details>
        <details class="faq-item">
          <summary>How often should gutters be cleaned in Minnesota?</summary>
          <p>Twice a year for most homes: once in late spring after the seeds and blossoms drop, and once in late fall after the leaves are down. If your house sits under mature trees, the fall cleaning matters most. Clogged gutters going into winter are what cause ice dams and water backing up under the shingles.</p>
        </details>
        <details class="faq-item">
          <summary>Do I need to be home while you work?</summary>
          <p>No. Everything we do is outside, so as long as we have access to the property and the water spigot, you can be at work. We will let you know when we are finished and walk you through the result if you are there.</p>
        </details>
        <details class="faq-item">
          <summary>What happens if it rains on my scheduled day?</summary>
          <p>We reschedule at no charge. Cleaning windows in the rain is a waste of your money, and roof work in wet conditions is not safe for our crew. We watch the forecast and call you ahead of time rather than leaving you waiting.</p>
        </details>
        <details class="faq-item">
          <summary>What does the satisfaction guarantee cover?</summary>
          <p>If something was missed or does not look right, tell us within a week and we come back and fix it. No argument, no additional charge.</p>
        </details>
      </div>
    </div>
  </section>
</main>
<footer class="site">
  <div class="wrap">
    <div class="footer-top">
      <span class="brand">
        <img src="${LOGO_URL}" alt="" onerror="this.style.display='none'">
        All Metro TrueView
      </span>
      <ul class="footer-links">
        <li><a href="#services">Services</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#faq">FAQ</a></li>
        <li><a href="#area">Service area</a></li>
        <li><a href="https://www.facebook.com/profile.php?id=61592294254353" target="_blank" rel="noopener noreferrer">Facebook</a></li>
        <li><a href="mailto:allmetrotrueview@outlook.com">Email Us</a></li>
        <li><a href="/privacy">Privacy</a></li>
        <li><a href="tel:+17633029712">(763) 302-9712</a></li>
        <li><a href="tel:+16125633774">(612) 563-3774</a></li>
      </ul>
    </div>
    <div class="footer-copy">&copy; 2026 All Metro TrueView. Isanti &amp; Anoka County, MN.</div>
  </div>
</footer>
<div class="sticky-call">
  <a href="tel:+17633029712">
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.63a2 2 0 0 1 2-2.18h3.15a2 2 0 0 1 2 1.36 12.04 12.04 0 0 0 .66 2.73 2 2 0 0 1-.54 2.94l-2.41 1.9a16 16 0 0 0 6 6l1.9-2.41a2 2 0 0 1 2.94-.54 12.04 12.04 0 0 0 2.73.66 2 2 0 0 1 1.36 2z"/></svg>
    (763) 302-9712
  </a>
  <a href="tel:+16125633774">
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.63a2 2 0 0 1 2-2.18h3.15a2 2 0 0 1 2 1.36 12.04 12.04 0 0 0 .66 2.73 2 2 0 0 1-.54 2.94l-2.41 1.9a16 16 0 0 0 6 6l1.9-2.41a2 2 0 0 1 2.94-.54 12.04 12.04 0 0 0 2.73.66 2 2 0 0 1 1.36 2z"/></svg>
    (612) 563-3774
  </a>
</div>

<script>
(function () {
  // Mobile menu
  var toggle = document.getElementById('menuToggle');
  var menu = document.getElementById('menuPanel');
  if (toggle && menu) {
    var closeMenu = function () {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
    };
    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
    document.addEventListener('click', function (e) {
      if (menu.classList.contains('open') && !menu.contains(e.target) && e.target !== toggle) {
        closeMenu();
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeMenu(); }
    });
  }
})();
(function () {
  // Before/after slider (only exists when a real pair is set)
  document.querySelectorAll('.ba').forEach(function (box) {
    var range = box.querySelector('.ba-range');
    if (!range) return;
    range.addEventListener('input', function () {
      box.style.setProperty('--pos', range.value + '%');
    });
  });
})();
(function () {
  var form = document.getElementById('qf');
  if (!form) return;

  var statusEl = document.getElementById('qf-status');
  var submitBtn = document.getElementById('qf-submit');
  var doneEl = document.getElementById('qf-done');

  function val(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : '';
  }

  function markInvalid(id, bad) {
    var el = document.getElementById(id);
    if (!el) return;
    if (bad) { el.classList.add('qf-invalid'); }
    else { el.classList.remove('qf-invalid'); }
  }

  function showError(msg) {
    statusEl.className = 'qf-status is-error';
    statusEl.textContent = msg;
  }

  function clearStatus() {
    statusEl.className = 'qf-status';
    statusEl.textContent = '';
  }

  // Clear the invalid state as soon as someone starts fixing the field.
  ['qf-name', 'qf-phone', 'qf-address', 'qf-email'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', function () { markInvalid(id, false); });
    }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearStatus();

    var name = val('qf-name');
    var phone = val('qf-phone');
    var email = val('qf-email');
    var address = val('qf-address');
    var notes = val('qf-notes');
    var honeypot = val('qf-company');

    var services = [];
    var boxes = form.querySelectorAll('input[name="services"]:checked');
    for (var i = 0; i < boxes.length; i++) { services.push(boxes[i].value); }

    // Validate
    var digits = phone.replace(/[^0-9]/g, '');
    var problem = null;
    var focusId = null;

    if (!name) { problem = 'Add your name so we know who to reach.'; focusId = 'qf-name'; }
    else if (digits.length < 10) { problem = 'Add a phone number with at least 10 digits.'; focusId = 'qf-phone'; }
    else if (!address) { problem = 'Add the property address or city so we can price the job.'; focusId = 'qf-address'; }
    else if (services.length === 0) { problem = 'Pick at least one service. Choose "Not sure yet" if you want us to recommend.'; focusId = null; }
    else if (email && email.indexOf('@') < 1) { problem = 'That email address looks incomplete.'; focusId = 'qf-email'; }

    markInvalid('qf-name', focusId === 'qf-name');
    markInvalid('qf-phone', focusId === 'qf-phone');
    markInvalid('qf-address', focusId === 'qf-address');
    markInvalid('qf-email', focusId === 'qf-email');

    if (problem) {
      showError(problem);
      if (focusId) { document.getElementById(focusId).focus(); }
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    fetch('/api/quote', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: name,
        phone: phone,
        email: email,
        address: address,
        services: services,
        notes: notes,
        company: honeypot
      })
    })
      .then(function (res) {
        return res.json().then(function (data) { return { ok: res.ok, data: data }; });
      })
      .then(function (result) {
        if (!result.ok) {
          throw new Error(result.data && result.data.error ? result.data.error : 'Request failed');
        }
        form.hidden = true;
        doneEl.hidden = false;
        doneEl.scrollIntoView({ block: 'nearest' });
      })
      .catch(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Request my free quote';
        showError('That did not go through. Please try again, or call (763) 302-9712 and we will take it over the phone.');
      });
  });
})();
</script>
</body>
</html>`;

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------

const PRIVACY_HTML = `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex">
<title>Privacy Policy | All Metro TrueView</title>
<style>
  body{margin:0;font-family:'Public Sans',system-ui,sans-serif;color:#333;background:#f8f9fa;line-height:1.65;}
  .wrap{max-width:760px;margin:0 auto;padding:48px 24px 80px;}
  a{color:#005691;}
  h1{font-family:Georgia,serif;color:#0d2b4a;font-size:30px;margin:0 0 6px;}
  .updated{color:#666;font-size:14px;margin:0 0 32px;}
  h2{font-family:Georgia,serif;color:#0d2b4a;font-size:20px;margin:32px 0 10px;}
  p{margin:0 0 14px;}
  .back{display:inline-block;margin-top:36px;font-weight:600;text-decoration:none;color:#0070bc;}
</style></head><body>
<div class="wrap">
  <h1>Privacy Policy</h1>
  <p class="updated">All Metro TrueView &middot; Last updated 2026</p>

  <p>This policy explains what information All Metro TrueView collects when you use our website and how we use it. We keep this simple because our data practices are simple.</p>

  <h2>What we collect</h2>
  <p>When you fill out our quote form, we collect the details you enter: your name, phone number, email address if you provide one, your property address or city, the services you're interested in, and any notes you add. We only collect what you choose to send us.</p>

  <h2>How we use it</h2>
  <p>We use your information for one purpose: to respond to your request and provide a quote for the services you asked about. We may contact you by phone or email to follow up. We do not add you to a mailing list and we do not make unsolicited sales calls.</p>

  <h2>Who we share it with</h2>
  <p>We do not sell, rent, or trade your information. Your quote request is delivered to us by email through our email provider so that we can read and respond to it. We do not share your details with any other third party for marketing.</p>

  <h2>Cookies and tracking</h2>
  <p>This website does not use advertising cookies or third-party tracking. The service-area map is embedded from Google Maps, which may set its own cookies when it loads; that is governed by Google's own privacy policy.</p>

  <h2>Your choices</h2>
  <p>You can ask us to delete the information you submitted at any time. Email us at <a href="mailto:allmetrotrueview@outlook.com">allmetrotrueview@outlook.com</a> and we'll remove it.</p>

  <h2>Contact</h2>
  <p>Questions about this policy? Call (763) 302-9712 or email <a href="mailto:allmetrotrueview@outlook.com">allmetrotrueview@outlook.com</a>.</p>

  <a class="back" href="/">&larr; Back to All Metro TrueView</a>
</div>
</body></html>`;

const LEAD_TO = 'allmetrotrueview@outlook.com';

// Until you verify your own domain with Resend, this shared sender works.
// After verifying (e.g. allmetrotrueview.com), change to 'quotes@allmetrotrueview.com'.
const LEAD_FROM = 'All Metro TrueView <onboarding@resend.dev>';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json;charset=UTF-8' },
  });
}

function clean(value, maxLength) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildEmail(lead) {
  const row = (label, value) =>
    `<tr>
       <td style="padding:8px 14px 8px 0;font:600 13px/1.4 -apple-system,Segoe UI,sans-serif;color:#555;white-space:nowrap;vertical-align:top;">${escapeHtml(label)}</td>
       <td style="padding:8px 0;font:400 15px/1.5 -apple-system,Segoe UI,sans-serif;color:#111;">${escapeHtml(value)}</td>
     </tr>`;

  return `<div style="max-width:600px;margin:0 auto;padding:24px;">
    <h2 style="font:600 20px/1.3 Georgia,serif;color:#0d2b4a;margin:0 0 4px;">New quote request</h2>
    <p style="font:400 13px/1.4 -apple-system,Segoe UI,sans-serif;color:#666;margin:0 0 20px;">From the All Metro TrueView website</p>
    <table style="border-collapse:collapse;width:100%;border-top:1px solid #e5e7eb;">
      ${row('Name', lead.name)}
      ${row('Phone', lead.phone)}
      ${row('Email', lead.email || '—')}
      ${row('Address', lead.address)}
      ${row('Services', lead.services.join(', '))}
      ${row('Notes', lead.notes || '—')}
      ${row('Submitted', lead.submittedAt)}
    </table>
    <p style="margin:22px 0 0;">
      <a href="tel:${escapeHtml(lead.phone.replace(/[^\d+]/g, ''))}"
         style="display:inline-block;background:#ff8c00;color:#fff;text-decoration:none;font:700 14px/1 -apple-system,Segoe UI,sans-serif;padding:13px 22px;border-radius:8px;">
        Call ${escapeHtml(lead.name)}
      </a>
    </p>
  </div>`;
}

async function handleQuote(request, env) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return json({ error: 'Invalid request.' }, 400);
  }

  // Honeypot: real people never fill a field they cannot see.
  // Return 200 so bots do not learn they were caught.
  if (clean(payload.company, 80)) {
    return json({ ok: true });
  }

  const lead = {
    name: clean(payload.name, 80),
    phone: clean(payload.phone, 25),
    email: clean(payload.email, 120),
    address: clean(payload.address, 140),
    notes: clean(payload.notes, 1500),
    services: Array.isArray(payload.services)
      ? payload.services.map((s) => clean(s, 60)).filter(Boolean).slice(0, 10)
      : [],
    submittedAt: new Date().toLocaleString('en-US', {
      timeZone: 'America/Chicago',
      dateStyle: 'medium',
      timeStyle: 'short',
    }),
  };

  const digits = lead.phone.replace(/\D/g, '');
  if (!lead.name || digits.length < 10 || !lead.address || lead.services.length === 0) {
    return json({ error: 'Please fill in the required fields.' }, 400);
  }
  if (lead.email && !lead.email.includes('@')) {
    return json({ error: 'That email address looks incomplete.' }, 400);
  }

  // Always log the lead. Visible via `wrangler tail` and in the Workers dashboard,
  // so nothing is lost even if email delivery fails.
  console.log('QUOTE REQUEST', JSON.stringify(lead));

  if (!env.RESEND_API_KEY) {
    // No email configured yet — the lead is still captured in the log above.
    return json({ ok: true, delivered: false });
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: LEAD_FROM,
        to: [LEAD_TO],
        reply_to: lead.email || undefined,
        subject: `Quote request — ${lead.name} (${lead.address})`,
        html: buildEmail(lead),
      }),
    });

    if (!res.ok) {
      console.error('Resend failed', res.status, await res.text());
      // The lead is logged, so still report success to the visitor.
      return json({ ok: true, delivered: false });
    }
  } catch (err) {
    console.error('Resend threw', err);
    return json({ ok: true, delivered: false });
  }

  return json({ ok: true, delivered: true });
}

// ---------------------------------------------------------------------------
// Worker
// ---------------------------------------------------------------------------

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === '/privacy') {
      return new Response(PRIVACY_HTML, { headers: { 'content-type': 'text/html;charset=UTF-8' } });
    }

    if (url.pathname === '/api/quote') {
      if (request.method !== 'POST') {
        return json({ error: 'Method not allowed.' }, 405);
      }
      return handleQuote(request, env);
    }

    return new Response(HTML, {
      headers: {
        'content-type': 'text/html;charset=UTF-8',
      },
    });
  },
};