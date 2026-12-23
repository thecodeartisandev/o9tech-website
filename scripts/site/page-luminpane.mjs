// Luminpane privacy policy page (2026-12-23). The game page itself comes in the
// game's Stage 10 and joins this file. Same layout as the Hue Pour policy page.
import { head, nav, footer } from './ui.mjs';
import { policySource, policyMain } from './page-hue.mjs';

export const luminpanePolicySource = () => policySource('luminpane-privacy.html');

export function luminpanePrivacyPage() {
  const src = luminpanePolicySource();
  const title = src.match(/<title>([^<]+)<\/title>/)[1];
  return `${head({
    title,
    description: 'How Luminpane handles your data: no account, progress stays on your phone, anonymous game statistics, and the ad and measurement partners we use.',
    path: 'privacy/luminpane',
  })}
<body class="page-policy">
${nav()}
<main id="main">
<section class="band band-light policy-band">
  <div class="container">
    <ol class="crumbs crumbs-light" aria-label="Breadcrumb"><li><a href="index.html">Home</a></li><li aria-current="page">Luminpane privacy policy</li></ol>
    <article class="policy">
${policyMain(src)}
    </article>
  </div>
</section>
</main>
${footer()}`;
}
