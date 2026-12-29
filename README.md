# Nehal Azzam — Digital Business Card & Portfolio Hub

![Nehal Azzam — Digital Business Card and Portfolio Hub project cover](docs/images/project-cover.png)

A personal branding website that brings Nehal Mohamed Azzam’s professional profile, selected marketing projects, and contact options into one shareable page.

**[View the live card](https://nehalmohamedazzam-ctrl.github.io/nehal-digital-card/)** · **[Explore the source](https://github.com/nehalmohamedazzam-ctrl/nehal-digital-card)**

## Full marketing portfolio

**[Explore Nehal’s Digital & Performance Marketing portfolio](https://nehalmohamedazzam-ctrl.github.io/nehal-digital-card/portfolio/)** — personal background, skills, five case studies, ZAFEER film, selected training, and contact links. See [portfolio documentation](portfolio/README.md).

## Overview

The card presents Nehal’s current focus in **Digital & Performance Marketing, Marketing Strategy, Media Planning, and E-commerce**. It connects visitors to selected work and provides direct ways to make contact or download a contact file.

This is a personal branding and digital experience project. It demonstrates how professional positioning, visual identity, content hierarchy, and practical interactions can come together in a compact website.

## Interface preview

<table>
  <tr>
    <th>Profile & contact</th>
    <th>Selected marketing projects</th>
  </tr>
  <tr>
    <td valign="top"><img src="docs/images/profile-contact.jpg" alt="Nehal Azzam profile, professional introduction, and contact actions" width="360"></td>
    <td valign="top"><img src="docs/images/selected-projects.jpg" alt="ZAFEER, AdPilot AI, and AI and Media Buying project links" width="360"></td>
  </tr>
</table>

The cover is a presentation mockup based on the interface. The two previews above are cropped screenshots of the published site, captured on 28 December 2026 in desktop Chrome. They document the existing card layout; they do not constitute mobile-device testing.

## The problem

A professional introduction can become fragmented across social profiles, project presentations, messaging apps, and contact details. The design brief for this project is to bring those destinations into one place that is easy to share with recruiters, collaborators, and potential clients.

## The approach

- Introduce the person and professional focus before presenting contact actions.
- Use a consistent navy, ivory, and gold identity across the interface.
- Keep the page in a narrow card format, including on desktop.
- Group selected projects with clear labels for their type and scope.
- Support contact saving and browser sharing without an application account.

## Current features

| Feature | Implementation |
| --- | --- |
| Professional introduction | Portrait, name, headline, and short biography |
| Selected work | Links to ZAFEER, AdPilot AI, and AI & Media Buying |
| Save Contact | Generates a downloadable `.vcf` file using vCard 3.0 |
| Share Card | Uses the Web Share API when available; otherwise attempts clipboard copying in a secure context |
| Contact destinations | WhatsApp, LinkedIn, email, and a Google Maps search for New Cairo |
| Portfolio navigation | Header link to the full Digital & Performance Marketing portfolio |
| Link previews | Open Graph and Twitter Card metadata using the project cover |
| Browser identity | Local SVG favicon matching the site palette |
| Accessibility foundations | Semantic sections, image alternative text, visible keyboard focus styles, and an accessible status region |
| Reduced motion | Disables smooth scrolling and control transitions when reduced motion is requested |

**Browser behavior:** downloading a contact file does not automatically add a contact to the visitor’s address book. Visitors must open and import it using their device’s contact application. Native sharing, clipboard access, and contact importing vary by browser and device.

## Selected projects

| Project | Current presentation |
| --- | --- |
| **ZAFEER** | Brand and performance marketing strategy case study |
| **AdPilot AI** | AI-powered media buying tool prototype |
| **AI & Media Buying** | Educational professional magazine project |

The labels describe the linked work’s intended scope. They do not imply independently verified commercial results. Access to the external presentations and prototype depends on their own sharing settings.

## Visual identity

| Token | Value | Use |
| --- | --- | --- |
| Navy | `#14253B` | Main brand color |
| Deep navy | `#0A1524` | Dark surfaces and theme color |
| Ivory | `#F4F0E7` | Primary text |
| Muted | `#C1C8D0` | Supporting text |
| Gold | `#C9A86A` | Borders and accents |
| Light gold | `#F0D9A0` | Highlights |

The interface uses a system font stack, translucent surfaces, rounded corners, soft gradients, and restrained gold accents. The card has a maximum width of 430 pixels.

## Technology

- **HTML5** for page content and structure.
- **Tailwind CSS Play CDN** for utility classes.
- **Custom CSS** for the visual identity and component styles.
- **Vanilla JavaScript** for sharing, contact downloads, and contact actions.
- **GitHub Pages** for static hosting.

There is no backend, database, package manifest, or build step in the current source. The portrait is hosted externally, and Tailwind is loaded from a CDN, so the current page is not fully self-contained offline.

## Repository structure

```text
nehal-digital-card/
├── index.html   # Markup, custom styles, configuration, and interactions
├── README.md    # Project overview, features, and setup
├── portfolio/   # Full marketing portfolio, case studies, assets, and generator
├── assets/
│   └── favicon.svg
└── docs/
    └── images/
        ├── project-cover.png
        ├── profile-contact.jpg
        └── selected-projects.jpg
```

## Run locally

Clone the repository and start a local static server:

```bash
git clone https://github.com/nehalmohamedazzam-ctrl/nehal-digital-card.git
cd nehal-digital-card
python3 -m http.server 8000
```

Open `http://localhost:8000` in a browser. Python 3 is required for this server command. Internet access is required for the current CDN and portrait dependencies. Use the live HTTPS site to check browser sharing and clipboard behavior in its deployment context.

## Customize the content

1. Update the profile headline, biography, portrait, and project links in the HTML.
2. Update `CONFIG` in the script for the name, job title, email, LinkedIn URL, and map destination.
3. Update the vCard name components and address in the Save Contact handler if those details change.
4. Check the visible profile and downloaded contact file together: some values are maintained in separate places.

## Sharing the live card

Use the live HTTPS URL to share the card:

https://nehalmohamedazzam-ctrl.github.io/nehal-digital-card/

The page provides a title, description, canonical URL, and Open Graph and Twitter Card metadata. The social image uses the project cover already stored in this repository. Individual platforms decide when to fetch or refresh previews, so previously shared links may continue to show cached information. Platform-rendered previews have not been independently verified.

## Deployment

The current site is available through GitHub Pages at the live link above. There is no application build command. The active Pages publishing source should be checked in the repository settings before changing the deployment configuration.

## Validation status

Review baseline: **28 December 2026**, source commit **`17d9f1c426f9849fc528042bf44284c7d6286a27`**.

- The live page was opened and visually reviewed in desktop Chrome.
- The Portfolio link changed the page location to `#portfolio`.
- Clicking Save Contact displayed the contact-download status message.
- Source review confirmed the sharing fallback, vCard generation, focus styles, and reduced-motion rules.

The review did not verify contact import on a physical phone, native sharing on mobile, cross-browser behavior, all external destinations, or measured performance and accessibility scores. No user research, conversion lift, campaign results, or analytics outcomes are claimed.

## Planned improvements

- Record a short walkthrough of the live interface.
- Replace the Tailwind Play CDN with a generated static stylesheet or equivalent local CSS before treating this as a production-ready implementation. [Tailwind’s guidance](https://v3.tailwindcss.com/docs/installation/play-cdn).
- Host an optimized portrait within the repository and specify image dimensions.
- Review the order of portfolio and contact actions for recruiter-focused visits.
- Validate mobile layouts, keyboard navigation, text contrast, contact importing, sharing, and public project access.

## Project ownership and scope

**Personal project by Nehal Mohamed Azzam.**

For a marketing portfolio, the strongest angle is the connection between professional positioning, visual identity, selected work, and a clear contact journey. The current project supports that story; campaign planning and paid media results should be demonstrated through separate case studies.

## License

No license file was present at the review baseline. This documentation does not grant a reuse license for the code, portrait, personal identity, or linked project assets.
