# Asset Manifest — Mariam Sayed Portfolio

Complete specification for every visual and document asset slot in the approved design (`design-preview.html`). Place all files inside `assets/portfolio-content/` using the destination folders below.

---

## Asset Specifications

| Asset Name | Purpose | Required / Optional | Destination Folder | Recommended Dimensions | Aspect Ratio | Accepted Formats | Max File Size | Transparency Required? | Alt Text Required? |
|---|---|---|---|---|---|---|---|---|---|
| **Profile Portrait** (`portrait.*`) | Hero right-column portrait plate | Required *(or confirm monogram plate)* | `assets/portfolio-content/profile/` | `800 × 1000 px` (min `600 × 750 px`) | `4:5` | `.webp`, `.jpg`, `.png` | `400 KB` | No | **Yes** |
| **Project Main Image / Screenshot** (`project-XX.*`) | Featured (`01`) and Standard (`02+`) project cards | Required for Featured & Standard; Optional for Archive | `assets/portfolio-content/projects/` | `1200 × 750 px` (min `800 × 500 px`) | `16:10` | `.webp`, `.png`, `.jpg` | `500 KB` | No | **Yes** |
| **Project Thumbnail** (`project-XX-thumb.*`) | Optional smaller crop if different from main screenshot | Optional | `assets/portfolio-content/projects/` | `800 × 500 px` | `16:10` | `.webp`, `.png`, `.jpg` | `250 KB` | No | **Yes** |
| **Project Downloadable File** | Target for card `Download` button (report, PDF, build, dataset) | Optional *(only if project has a Download action)* | `assets/portfolio-content/projects/` | N/A | N/A | `.pdf`, `.zip` (approved safe files only) | `10 MB` | N/A | No (button label required) |
| **CV / Résumé** (`Mariam-Sayed-CV.pdf`) | Target for Hero `Download CV` & Contact `CV / résumé` | Optional *(requires explicit public approval)* | `assets/portfolio-content/documents/` | A4 / Letter PDF | N/A | `.pdf` | `2 MB` | N/A | No |
| **Education / Experience Logos** | Optional institution or organization marks for Timeline entries | Optional | `assets/portfolio-content/logos/` | `128 × 128 px` (or vector SVG) | `1:1` | `.svg`, `.png`, `.webp` | `100 KB` | **Yes** (preferred) | **Yes** |
| **Certificates** | Verified certificate PDFs or images linked from Timeline | Optional | `assets/portfolio-content/certificates/` | `1600 × 1200 px` (images) or PDF | `4:3` / A4 | `.pdf`, `.png`, `.jpg`, `.webp` | `2 MB` | No | **Yes** (if displayed as image) |
| **Open Graph Social Preview** (`og-preview.*`) | Link preview image when sharing portfolio URL | Optional | `assets/portfolio-content/other/` | `1200 × 630 px` | `1.91:1` | `.png`, `.jpg`, `.webp` | `500 KB` | No | No |
| **Custom Favicon Override** | Optional custom icon if replacing `#mark-mariam` SVG | Optional | `assets/portfolio-content/other/` | `512 × 512 px` / vector | `1:1` | `.svg`, `.png` | `50 KB` | **Yes** | No |

---

## Notes on Optimization & Security

- During production build, approved assets in `assets/portfolio-content/` will be copied/optimized into the production `assets/` paths (`assets/images/`, `assets/icons/`, `assets/fonts/`).
- Do not include stock photos, watermarked images, or assets you do not have permission to publish.
- Every content image (`portrait`, project screenshots, logos) **must** have meaningful alt text in the corresponding `content/*.md` file to satisfy WCAG 2.2 AA.
