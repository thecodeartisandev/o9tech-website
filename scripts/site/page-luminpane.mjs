// Luminpane product page and its privacy policy page. Same layout as the Hue Pour pages.
import { site, luminpane, LUMINPANE_LIVE } from './data.mjs';
import { esc, img, icons, head, nav, footer } from './ui.mjs';
import { storeBadges, policySource, policyMain, webp, gameJsonld } from './page-hue.mjs';

const { appStore, googlePlay } = LUMINPANE_LIVE;
const storeNote = appStore && googlePlay ? 'Free on iPhone and Android.'
  : appStore ? 'Free on iPhone. Coming soon to Google Play.'
  : googlePlay ? 'Free on Android. Coming soon to the App Store.'
  : 'Coming soon to the App Store and Google Play. Free to play.';

export const luminpanePolicySource = () => policySource('luminpane-privacy.html');

export function luminpanePage() {
  return `${head({
    title: 'Luminpane: Stained Glass Flow',
    description: 'Luminpane is a relaxing puzzle game for iPhone and Android. Turn tiles, let melted glass run through them, and light up stained glass windows.',
    path: 'luminpane',
    image: luminpane.feature,
    jsonld: gameJsonld(luminpane, LUMINPANE_LIVE, { name: 'Luminpane: Stained Glass Flow', path: 'luminpane', description: luminpane.line }),
  })}
<body class="page-hue page-luminpane" style="--accent:${luminpane.accent}">
${nav()}
<main id="main">
<section class="page-hero hue-hero luminpane-hero" aria-labelledby="luminpane-title">
  <div class="hero-bg" aria-hidden="true"><div class="hero-glow g1"></div><div class="hero-glow g2"></div></div>
  <div class="container hue-grid">
    <div class="hue-copy">
      <span class="eyebrow">Stained glass puzzle · iPhone and Android</span>
      <div class="hue-title">${img(webp(luminpane.icon), 'Luminpane app icon', { lazy: false, sizes: '92px' })}<h1 id="luminpane-title" class="h-display">Luminpane</h1></div>
      <p class="lead">${esc(luminpane.line)}</p>
      ${storeBadges(luminpane, LUMINPANE_LIVE)}
      <p class="hue-note">${storeNote}</p>
    </div>
    <figure class="hue-art">${img(webp(luminpane.feature), 'Luminpane: a finished sunflower window throws its colors onto a toy table with glass pipes and a pot', { priority: true })}</figure>
  </div>
</section>

<section class="band band-light hue-band" aria-labelledby="luminpane-how">
  <div class="container">
    <h2 id="luminpane-how" class="h-section hue-h2">How Luminpane works</h2>
    <ul class="hue-points">
      ${luminpane.points.map((p) => `<li><span class="hue-point-icon" aria-hidden="true">${icons[p.icon]}</span><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></li>`).join('\n      ')}
    </ul>
    <p class="luminpane-quiet"><span aria-hidden="true">${icons.clock}</span>${esc(luminpane.quietLine)}</p>
  </div>
</section>

<section class="band band-light-2 hue-band" id="support" aria-labelledby="luminpane-help">
  <div class="container hue-help">
    <div>
      <h2 id="luminpane-help" class="h-card">Support and privacy</h2>
      <p class="muted">Something not working, or an idea for the game? Write to support@o9tech.com with your phone model and the app version from Settings, About. A person reads every message. Luminpane is made by o9Tech, a product engineering studio in Lahore, Pakistan. It has no account and no sign-in, so your windows live on your phone.</p>
    </div>
    <ul class="hue-links">
      <li><a href="mailto:support@o9tech.com?subject=Luminpane">${icons.mail}<span>support@o9tech.com</span></a></li>
      <li><a href="/privacy/luminpane">${icons.shield}<span>Privacy policy</span></a></li>
      <li><a href="${site.url}/#contact">${icons.call}<span>Contact o9Tech</span></a></li>
      <li><a href="/hue-pour">${icons.drop}<span>Also from o9Tech: Hue Pour</span></a></li>
    </ul>
  </div>
</section>
</main>
${footer()}`;
}

export function luminpanePrivacyPage() {
  const src = luminpanePolicySource();
  const title = src.match(/<title>([^<]+)<\/title>/)[1];
  return `${head({
    title,
    description: 'How Luminpane handles your data: no account, progress stays on your phone, anonymous game statistics, and the ad and measurement partners we use.',
    path: 'privacy/luminpane',
    image: luminpane.feature,
  })}
<body class="page-policy">
${nav()}
<main id="main">
<section class="band band-light policy-band">
  <div class="container">
    <ol class="crumbs crumbs-light" aria-label="Breadcrumb"><li><a href="index.html">Home</a></li><li><a href="/luminpane">Luminpane</a></li><li aria-current="page">Privacy policy</li></ol>
    <article class="policy">
${policyMain(src)}
    </article>
  </div>
</section>
</main>
${footer()}`;
}
