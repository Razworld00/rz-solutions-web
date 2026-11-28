# Raznet Solutions — Visual assets and image credits

This visual pass adds photographic technology imagery while keeping the existing Raznet dark design language, SVG identity assets, and page structure intact.

## Remote photography

Images are served from the Unsplash CDN with responsive width and quality parameters. They are loaded directly by the browser; no image package or Next.js remote-image configuration is required.

| Use | Photographer | Image | Source / licence |
|---|---|---|---|
| Home hero — abstract AI neural brain | Mirella Callage | Blue geometric brain / AI network | https://unsplash.com/photos/brain-with-blue-geometric-triangles-UanZeoDZmXU — Unsplash License |
| RazCode and software engineering | Jakub Żerdzicki | Programmer coding at a desk with several monitors | https://unsplash.com/photos/programmer-coding-at-a-desk-with-several-monitors-bWVBCDtTRJI — Unsplash License |
| Intelligence Hub and infrastructure | Eric Stoynov | Two server racks filled with electronic components and wires | https://unsplash.com/photos/two-server-racks-filled-with-electronic-components-and-wires-k27hkqXuveo — Unsplash License |
| Industrial and manufacturing | Oso-rio | A robot arm works in a factory setting | https://unsplash.com/photos/a-robot-arm-works-in-a-factory-setting-nM71nHjH4Vk — Unsplash License |
| Software engineering / digital workplace | Abu Saeid | A developer at three computer monitors | https://unsplash.com/photos/a-man-sitting-in-front-of-three-computer-monitors-fdGTi4IcaJc — Unsplash License |

The CDN URLs are embedded in the relevant page components. The original source pages above identify the photographers and state that the images are free to use under the Unsplash License. Please retain this credit file when redistributing the website package.

## RazCode product reference

Reference website: https://raznet-solutions.vercel.app/

The public page describes RazCode as a local-first terminal coding agent and RazCode Build as an IDE-like agentic software engineering environment. It exposes a terminal example containing the `razcode` command, the `RZ<>CODE` terminal-agent label, model/provider details, and a Turbo-mode status line. It does not expose a separate downloadable gallery of authentic application screenshots in the public page content inspected for this update.

The RazCode page therefore includes a styled terminal preview using the public page's actual sample text and links directly to the live product website. It is deliberately presented as a terminal preview, not as a captured screenshot of the running app. Replace or supplement it with genuine desktop/dashboard screenshots when those are supplied or made publicly accessible.

## Director portrait

`public/images/bathandwa.jpeg` was already present in the supplied Raznet website ZIP. It is reused as a small, cropped director thumbnail on the About page; no new portrait was generated or sourced externally.

## Performance and implementation notes

- Hero photography uses high-priority loading only where it is visible immediately.
- Below-the-fold card imagery uses lazy loading.
- Images use Unsplash CDN width/quality parameters to avoid requesting full-resolution originals for small cards.
- Dark gradient overlays preserve text contrast and keep the existing visual identity consistent.
- Decorative images use empty alt text; meaningful images include descriptive alt text.
- The page continues to use existing SVG assets as a visual fallback layer behind selected hero sections.
