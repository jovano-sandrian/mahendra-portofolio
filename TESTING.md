# Manual Test Plan — 12 cases

Use a current desktop browser and a mobile device. Record date, browser/device, expected and actual result, and pass/fail after running each test. These are test cases, not a claim that every manual test has already been completed.

| # | Test | Expected result |
|---|---|---|
| 1 | Load `index.html` on desktop | Page loads; hero, image, sections, and styles appear |
| 2 | Open site at mobile width | Navigation collapses to menu; content has no horizontal overflow |
| 3 | Open and close mobile menu | Menu opens, links navigate, Escape closes it |
| 4 | Scroll through sections | Active nav state follows the visible section |
| 5 | Toggle dark/light | Theme changes; selected theme persists on reload where storage is available |
| 6 | Change accent color | Accent color updates across interface and persists where storage is available |
| 7 | Enable high contrast | Text/borders become more distinguishable; toggle can be reversed |
| 8 | Filter projects | All/Hardware/Practice show matching cards and updated count |
| 9 | Quick search | `/` opens; matching results navigate; Escape closes; no-result message appears |
| 10 | Open all project and certificate links | Each local detail page and credential verification URL opens correctly |
| 11 | Submit invalid/valid contact form | Browser validation blocks invalid data; valid data prepares `mailto:` without claiming server send |
| 12 | Keyboard and reduced-motion check | Focus is visible; skip link works; reduced-motion preference suppresses reveal/type animation |

## Lighthouse recording

Run Lighthouse against the published URL (or a local server for development) and record actual Performance, Accessibility, Best Practices, and SEO values here. No scores are prefilled because they must come from the test run.

## User trial record

Have at least three people independently find a project, verify a certificate, switch appearance, and locate the contact method. Record anonymous feedback and any issues. Do not mark these complete until the sessions happen.
