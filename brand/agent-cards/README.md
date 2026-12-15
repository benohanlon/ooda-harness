# Sovereign Harness agent cards

December 2026 edition. Pick a functional profile for the work you want to do. Each card shows its role, two operating principles and what it gives and gets. The character makes the profile relatable; the linked role defines how it works. These are presentation fronts, not measured capability scores or installed agents.

[Card brand guide](BRAND-GUIDE.md) · [Complete brand kit](https://github.com/benohanlon/ooda-harness/raw/refs/heads/main/brand/agent-cards/card-brand-kit-december.zip) · [Browse the packs](https://sovereignharness.io/#profile-packs) · [Six-front PDF](six-agent-cards.pdf) · [Editable fronts](https://github.com/benohanlon/ooda-harness/raw/refs/heads/main/brand/agent-cards/editable-fronts.zip) · [Set up a role](https://github.com/benohanlon/ooda-harness/blob/main/docs/getting-started.md)

![Six role cards](six-agent-cards.png)

| Card | Role guidance | Front | Editable source |
| --- | --- | --- | --- |
| HARRY | [RECRUITER](https://github.com/benohanlon/ooda-harness/blob/main/roles/client-side-search-consultant.md) | [PNG](harry-front.png) | [SVG](harry-front.svg) |
| BALDWIN | [CHIEF OF STAFF](https://github.com/benohanlon/ooda-harness/blob/main/roles/chief-of-staff.md) | [PNG](baldwin-front.png) | [SVG](baldwin-front.svg) |
| BATESON | [RESEARCH LEAD](https://github.com/benohanlon/ooda-harness/blob/main/roles/research-lead.md) | [PNG](bateson-front.png) | [SVG](bateson-front.svg) |
| BLAKE | [BUSINESS DEVELOPMENT](https://github.com/benohanlon/ooda-harness/blob/main/roles/head-of-business-development.md) | [PNG](blake-front.png) | [SVG](blake-front.svg) |
| ODYSSEUS | [HARNESS ENGINEERING](https://github.com/benohanlon/ooda-harness/blob/main/roles/head-of-harness-engineering.md) | [PNG](odysseus-front.png) | [SVG](odysseus-front.svg) |
| FACELESS MAN | [CLIENT ACCOUNT LEAD](https://github.com/benohanlon/ooda-harness/blob/main/roles/client-account-lead.md) | [PNG](faceless-man-front.png) | [SVG](faceless-man-front.svg) |

The SVGs embed the artwork and retain live text. Georgia and Arial are referenced, not bundled. Font substitution may change layout. The PNGs and PDF preserve the reviewed rendering. [cards.json](cards.json) records the exact functional copy and role routes. Earlier landscape artwork and its renderer remain historical sources in the wider brand kit; they do not regenerate this portrait edition.

Each front has a removable transparent sleeve behind the frame. To export a plain card, hide the protective-sleeve group and restore the viewBox to 0 0 750 1050. The [carousel copy](carousel.json) follows the dial order in the [motion manifest](motion-manifest.json).

## Credits and permission

Credit Ben O’Hanlon and link to [OODA Harness](https://github.com/benohanlon/ooda-harness) when sharing. The repository’s [artwork permission](https://github.com/benohanlon/ooda-harness/blob/main/LICENSE) applies; it is separate from the MIT grant for reusable harness text. Character inspirations and existing source credits are retained below. The current illustrations are AI-assisted painted reinterpretations of the established archetypes; historical source credits are retained for provenance; no endorsement by character owners, Wizards of the Coast, Nous Research or Hermes is claimed.

- BALDWIN: Archetype: King Baldwin IV / Kingdom of Heaven (2005)   |   Source: user-supplied film image
- BLAKE: Archetype: Blake / Glengarry Glen Ross (1992)   |   Photo: Andy Schwartz / © 1992 New Line Cinema Corp.
- HARRY: Archetype: Harry Da Souza / MobLand (2025)   |   Source: user-supplied character image
- BATESON: Archetype: Gregory Bateson / ecology and patterns of connection   |   OODA diagram adapted from John Boyd
- ODYSSEUS: Archetype: Odysseus / ship, Ithaca and hearth smoke   |   Adapted OODA woodcut; role line, not a quotation
- FACELESS MAN: Archetype: The Faceless Men / Game of Thrones

## Reuse the card system

[BRAND-GUIDE.md](BRAND-GUIDE.md) consolidates the accepted role hierarchy, two principles, concrete GIVES/GETS, colour families, source identity, type and geometry. [tokens.json](tokens.json), [families.json](families.json), [colour-basis.json](colour-basis.json) and [layout contracts](layout-contracts) supply the implementation basis. These are design aids, not a new role or capability-rating system.

The [newsletter cover](newsletter-cover.png) introduces the pack. The [camera dial](https://github.com/benohanlon/ooda-harness/blob/main/assets/roles/profile-packs.gif) turns through the six functions. Each role stays in focus for 3.5 seconds.

To rebuild the GIF from the PNG fronts, install Node.js and run `npm install --no-save sharp@0.35.5 @napi-rs/canvas@0.1.100` followed by `node render-motion.cjs` in this directory. The renderer writes the GIF, manifest and proofs to `motion-render/`. The renderer uses [Anton](Anton-OFL.txt) for the outcome and [IBM Plex Mono](IBMPlexMono-OFL.txt) for the 01–06 dial. Both are licensed under the SIL Open Font License.

The complete ZIP contains fronts, PDF, guide, palettes, layout contracts, cover, GIF, motion source and permission. It does not bundle proprietary fonts. Existing card credits above still apply. Colour and frame references are an adaptation; no affiliation with Wizards of the Coast, Hermes or Nous Research is implied.

## Painted artwork update · 10 December 2026

All six fronts retain their painted illustrations and frames. The 15 December edition adds fitted sleeves and shorter headings and exchanges. The [verification record](artwork-verification.json) includes the source and export hashes.

## Client Account Lead · 15 December 2026

**Valar Dohaeris** is the Faceless Man’s motto. The [role guide](https://github.com/benohanlon/ooda-harness/blob/main/roles/client-account-lead.md) explains how to assign one lead per client.

The complete download also contains `profile-packs.gif` at its root for local playback. Role, setup, permission and full-download links open the maintained GitHub repository.

## Star Command wrapper · 15 December 2026

The [current wrapper](star-command-pack-cover.png) combines the approved retro space-age composition and red-orange title with the painted artwork family. The [compatibility banner](star-command-build-your-ai-team.png) and [newsletter cover](newsletter-cover.png) retain their existing card faces, sleeves and copy. Native SVG composites and the wrapper are included in the complete download. The six v17 cards, their PDF and the numbered gallery are unchanged. See [cover verification](pack-cover-verification.json).

## Pack colour integration · 15 December 2026

The current wrapper is revision 09. Stronger violet shadows, cyan scanning light and selective coral paint connect its existing fleet composition to the approved card and eye artwork. Red-orange title, gold seals, fleet and compact crew remain. The website compatibility banner uses exact page navy (#0b1029); the newsletter and profile compositions keep their existing grounds. Card masters, sleeves, wording and compatibility marks are unchanged.
