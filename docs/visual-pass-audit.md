# Visual pass audit

Audit date: 2026-12-01. Source tree: `main` at `dc80916` (includes merged PR #63). No code was changed for this audit. Line numbers refer to that tree.

## PR #63

Merged to `main` on 2026-11-15. Merge commit `daa22c31cdc258109fd1bf8ce70636d338063b41`. Title: "feat(commercial): Batch A — 10 commercial landing pages". Head branch was `cursor/batch-a-commercial-pages-597d`. This pass branches from current `main`, not from that PR branch.

## Unverified or placeholder claims

No "as seen in" strip, star-rating widget, or written testimonial copy was found in `src/`. Google review text is rendered only when the Places API returns it (`src/components/pilot/PilotGoogleReviews.tsx`, lines 37–41 and 128–140). The fallback does not invent a rating or a quote. Baseline `4.7` / `82` in `src/data/homepage-authority.ts` lines 35–36 is labeled owner-validation only and is not rendered.

Claims that are not fully backed:

| Claim | Where | Backing |
| --- | --- | --- |
| "9" awards | `src/components/pilot/PilotAuthorityStrip.tsx` lines 57–63 (hardcoded `value={9}` and aria label). Data value `"9"` at `src/data/homepage-authority.ts` lines 20–23. | Owner note says 9. Repository has 8 badge files in `src/data/pilot-home.ts` lines 299–351. `docs/homepage-authority-concept-f-report-2026-09-11.md` lines 104–123 says the ninth award was never identified and must not be invented. |
| "Layout reserved for a ninth award asset pending owner delivery." | `src/components/pilot/PilotLocalProof.tsx` lines 87–89. | Placeholder sentence. No ninth asset in `/public/images/awards/`. |

Kept, because a source is in the repo:

- Eight award badge images and their captions in `pilotAwardBadges` (`src/data/pilot-home.ts` lines 299–351), the homepage rail (`PilotLocalProof.tsx`), the about-page recognition paragraph (`src/app/about/page.tsx` lines 132–137), and `src/data/trust-points.ts` line 8 (Platinum 2021–2024).
- "2,700+" clients and "31+" years, marked owner-approved in `src/data/homepage-authority.ts` lines 6–18 and the 2026-09-11 authority report. Not removed.
- "Founded in July 2019" on the about page and footer. `src/components/AwardsSection.tsx` lines 72–75 repeats "Windsor-Essex since 2019" but that component is not imported by any page.
- RIBO-licensed wording on the about page. Not a placeholder.
- Live Google rating when the API succeeds.

`src/components/AwardsSection.tsx` and `src/components/CarrierStrip.tsx` are not mounted by any route.

## Hero images

Homepage hero is a full-bleed photo, not a split layout.

- Rendered in `src/components/pilot/PilotHomeHero.tsx` lines 128–137.
- File: `/images/photography/special/homepage-hero.webp`.
- Registry: `src/data/photography/placements.ts` lines 32–38. Alt: "Family walking from their car toward their suburban home with groceries".

Product heroes are one registry row per route in `src/data/photography/placements.ts` lines 31–725, rendered by `getPageHeroPhotography()` (`ProductHero.tsx`, `AutoProductHero.tsx`, and the personal/commercial page builders).

## Images used more than once

Byte-identical files (MD5):

| Hash prefix | Copies |
| --- | --- |
| `1a7bd429` | `/images/photography/special/team.webp` and `/images/photography/commercial/professional-offices-insurance.webp` |
| life heroes | `whole-life`, `term-life`, `universal-life`, `disability`, `group-benefits` each exist under both `/images/life-insurance/` and `/images/photography/personal/` |
| interactive masters | same PNG under `/images/` and `/images/life-insurance/` for whole life, term, universal, disability, group benefits |
| carrier logos | each homepage carrier file under `/images/carriers/` matches the same-named file under `/images/partners/` |
| `a8493f27` | `/images/office-1.jpg` and `/images/broker-photo.jpg` |
| contractors state art | two proof PNGs match the contractors state PNGs |

Same photograph, different files (not byte-identical):

- `/images/photography/special/homepage-hero.webp` and `/images/photography/personal/home-insurance.webp` are the same family-and-grey-SUV scene. Homepage hero uses the first. The Home page hero uses the second (`placements.ts` lines 49–54). The personal filmstrip and the Yep rail also load `home-insurance` via `getFilmstripPhoto`.

### Car image (`/images/photography/personal/auto-insurance.webp`)

Grey SUV on a tree-lined street. Registry: `placements.ts` lines 41–46.

Visible uses:

1. Auto page hero — `src/components/pilot/auto/AutoProductHero.tsx` line 43. This is the one place it should stay.
2. Homepage personal filmstrip — `src/data/pilot-home.ts` line 21, rendered by `src/components/pilot/PilotPersonalFilmstrip.tsx` lines 302–333.
3. Homepage Yep rail — `src/data/pilot-home.ts` lines 223, 246, and 271 (`breadthLanePersonal`, `yepLanePersonal`, `yepCarouselItems`). The live rail uses `yepCarouselItems` in `src/components/pilot/PilotBreadthUniverse.tsx` lines 18–38. The other two arrays are not rendered.
4. Related-product cards on other product pages when the card href resolves to auto — `src/components/pilot/product/ProductRelatedProducts.tsx` lines 52–83. Linked from personal product configs (`src/data/pilot-personal-inline.ts`, `src/data/product-pages/personal-specialty.ts`).
5. Quote showcase category art — `src/lib/quote/showcase.ts` line 66. Left unchanged. The quote flow is out of scope.
6. Separate quote file `/images/quote/quote-auto.webp` in `src/lib/quote/concept-d.ts` line 35. Different file. Left unchanged.

Not the same file, but a car graphic on the homepage hero: an SVG silhouette in `PilotHomeHero.tsx` lines 21–44 and 203–210, parked with `ProtectionArc`. `breadthItems` in `pilot-home.ts` line 199 names a car miniature slot. That array is not rendered. `premium-miniature-car.png` is referenced from `src/data/photography/pilot-images.ts` line 58 and is not mounted on the homepage.

## Carrier / partner strip

Homepage strip is `src/components/pilot/PilotCarrierMarquee.tsx`. It maps `homepageCarriers` (`src/data/partners.ts` lines 15–76, 12 names, no repeated name) through `PartnerLogoCard` `size="marquee"`.

Render size is set in `src/components/PartnerLogoCard.tsx` lines 14–18:

- Card: `h-[72px]` below `sm`, `sm:h-[84px]` from 640px up.
- Logo: `max-h-11` (44px) below `sm`, `sm:max-h-[52px]` (52px) from 640px up. Desktop logos are capped at 52px.

The marquee paints the 12-logo sequence four times (`SEQUENCE_COPIES` in `PilotCarrierMarquee.tsx` line 10) so the loop can cover wide screens. Those copies are the animation, not a second brand. Yep thumbnails are a different rail (`PilotBreadthUniverse.tsx` lines 27–38): image box `h-16` (64px), `sm:h-[4.75rem]` (76px). The Yep array is duplicated once in memory (`line 48`) because `PilotInfiniteRail` animates a 2× track. That is the loop, not a second logo set.

`CarrierStrip.tsx` uses the same marquee size and is not mounted.

## Images that look AI-generated or low quality

Flagged in code as temporary AI photography (`placements.ts` lines 697–715, `isTemporary: true`):

- `/images/photography/special/about.webp` — About hero and homepage Windsor panel (`PilotWindsorOracle.tsx` lines 66–73).
- `/images/photography/special/team.webp` — Team hero and homepage "Why Premium" panel (`PilotWhyPremium.tsx` lines 23–30). The professional-offices hero file is byte-identical to this one.

Look like stock or generated photography (perfect lighting, generic subjects). Listed only:

- Homepage hero and the Home page hero (family and grey SUV).
- Auto page hero (grey SUV, suburban street).
- Commercial auto hero (`commercial-auto-insurance.webp`): fleet lot with the CN Tower, which is Toronto rather than Windsor-Essex.
- Several other commercial heroes in `/images/photography/commercial/` share the same polished stock look. They are not byte-duplicates of the car file.

Carrier JPGs are small source files (several under 15 KB) and read as soft thumbnails inside a 52px cap.

## Homepage sections without a visual break

`PilotHomePage.tsx` lines 27–36. No section is a 600-word text block. Approximate order:

1. Hero — full-bleed photo, then three short paragraphs (`PilotHomeHero.tsx` lines 162–185).
2. Authority strip — four numbers, no image.
3. Carrier marquee — logos.
4. Personal filmstrip — photos.
5. Commercial explorer — one large photo plus product links.
6. Why Premium — photo plus four short points.
7. Yep rail — photo thumbnails.
8. Google reviews — the longest text block with no photograph (`PilotGoogleReviews.tsx`).
9. Awards rail — badge images.
10. Windsor / Oracle — photo plus three short cards.
11. Final CTA — one sentence and two buttons.

Personal lines are a photo rail before the commercial explorer. Commercial lines are a tabbed explorer, not a matching card grid.

## Commercial hub

The hub exists at `/commercial-insurance/` (`src/app/commercial-insurance/page.tsx`, config in `src/data/pilot-commercial-inline.ts` lines 54–114, `layout: "commercial-hub"`).

`PilotProductPage.tsx` lines 47–60 renders, in order: icon category cards with no image (`CommercialHubCategorySection.tsx`), the same industry explorer used on the homepage, then a text sector index (`CommercialHubSectorIndex.tsx`). There is no visual grid of industry cards with an image slot, name, one line, and link.

Homepage commercial presentation is that shared explorer. Homepage personal presentation is the filmstrip of 14 product photos, which appears first.
