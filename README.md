# Mahendra Jovano Sandrian — Portfolio (Cosmic layout)

Personal portfolio website built with HTML, CSS, and vanilla JavaScript. The visual direction is inspired by the reference portfolio shared by the owner: a compact sticky navigation, space/cosmic atmosphere, quick-search panel, appearance controls, project filters, and a credential-focused section. The content, identity, projects, certificates, CV, and contact details remain Mahendra's.

## Run locally

1. Extract the ZIP.
2. Open `mahendra-portofolio-main` in VS Code.
3. Use Live Server, or run `python -m http.server 8000` from this folder.
4. Visit `http://localhost:8000`.

## Pages

- `index.html`: Home, About, Skills, Services, Projects, Certificates, Contact.
- `certificates.html`: certificate archive with verification links.
- `project-tanaman.html`: Budidaya Kangkung project detail.
- `project-komputer.html`: Perakitan Komputer project detail.
- `project-servis-hardware.html`: Servis Perangkat Keras project detail.

## Features

- Responsive sticky navigation and mobile dropdown.
- Dark/light theme, high contrast, and accent color selector. Preferences are stored locally when browser storage is available.
- Atmosphere/background styling with subtle star and nebula layers.
- Hover and tap feedback on content cards, including a soft lift, accent glow, and pressed state.
- Animated desktop cursor with a glowing dot and trailing ring; automatically disabled on touch devices, Eco mode, and reduced-motion settings.
- Two-option Performance / Eco mode selector. Performance enables the full visual effects; Eco reduces background animation and cursor effects. The choice is stored locally.
- Keyboard-accessible quick search (`/` shortcut, `Escape` closes).
- Project category filter (All, Hardware, Practice).
- Scroll reveal and rotating role text, disabled for `prefers-reduced-motion`.
- Contact validation followed by a `mailto:` link. This static website does not send/store messages on a server.
- Download CV link points to the included public-use PDF.
- Certificate image cards and SoloLearn verification links.

## Content and assets

Profile and project images, certificate images, and CV were provided by the owner. Certificate credential links:

- HTML: https://www.sololearn.com/certificates/CC-SRAD0X7G
- CSS: https://www.sololearn.com/certificates/CC-WAPROLB1
- Machine Learning for Beginners: https://www.sololearn.com/certificates/CC-PBTVDOPR

Social links on the website are carried over from the previous portfolio. The owner said they will handle LinkedIn profile/certificate additions themselves; the site link itself remains from the supplied portfolio.

## Edit files

- Content, project cards, search-index sections: `index.html`
- Appearance, responsive layout, and components: `style.css`
- Menu, theme, accent, contrast, filter, search, reveal, form, cursor, card feedback, and performance/eco mode behavior: `script.js`
- Project and certificate detail pages: their respective `.html` files
- Media and downloadable CV: `assets/`

## Release checklist

Before submitting/publishing, the owner should:

- Publish the site on GitHub Pages or another public host and verify the public URL.
- Commit genuine development changes to the GitHub repository (do not fabricate commit history).
- Add the site URL and certificates to LinkedIn manually, as requested.
- Run Lighthouse in the target browser and record actual scores.
- Complete the 12-case checklist in `TESTING.md`, including three real user trials and checking links from another account/device.

The project package has been checked for JavaScript syntax, HTML local file references, and ZIP integrity. Browser interaction and Lighthouse scores are not represented as passed because those need a full browser/hosting test.


## Bahasa
Gunakan tombol **EN / ID** di header untuk beralih antara Bahasa Indonesia dan English. Pilihan bahasa tersimpan di browser selama local storage tersedia.


## New interactive additions
- Animated cosmic background and continuously hue-shifting RGB accent treatment in Performance mode.
- Enhanced portrait float/sway motion (disabled by reduced-motion and Eco settings).
- Full name, Mahendra Jovano Sandrian, shown across the portfolio and the CV download uses the matching full-name filename.
- Certificate image lightbox: click a certificate image to see a larger view, description, and official verification link.

## Skill proficiency
- IT Support: Mahir (90%).
- Hardware Technician: Mahir (90%).
- Software Troubleshooting: Menengah ke atas (80%).
- AI Creative Developer: Menengah (60%).

The first-visit defaults are dark theme, blue accent, and performance mode. User preferences may be retained locally after they change a setting.
