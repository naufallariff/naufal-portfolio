# Portfolio update, December 2026

The English and Indonesian pages now show the completed data annotation and data QA roles, the December 2026 Uwais Telur delivery, and two selected projects with actual screenshots. POS screenshots show desktop v2.0.0 with synthetic demo data. The business website image is a capture of the live Uwais Telur landing page.

Contact opens an email directly. Fyuraa Studio remains a secondary link. The resume download is unavailable while an updated public version is prepared; the old PDF is no longer served.

Next.js and eslint-config-next are pinned to 16.4.5, the compatible security patch documented in the [November security release](https://nextjs.org/blog/november-2026-security-release). The social image route follows the language layout metadata. Existing typography, colors, and motion are retained.

Local validation: content and asset tests, ESLint, TypeScript and production build. Production acceptance requires checking both language routes, their screenshot assets, social metadata and the unavailable resume URL after deployment.

## Slideshow and image update

Both project cards now use swipeable screenshot slideshows with pause controls. Autoplay stops outside the viewport, in inactive tabs, during interaction, and when reduced motion is requested. Native scroll snapping replaces card layout/scale animations; moving cards use stable surfaces without backdrop blur. Project destinations and source repositories use labeled website and GitHub icons.

All served photos and screenshots use WebP. Screenshot conversion is lossless; the profile photo uses lossy WebP compression. Source asset size is reduced by 35% across seven used images. The landing slideshow includes actual captures of its product catalog and business section.
