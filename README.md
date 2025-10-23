# Frontend Wizards — Stage 0: Profile Card

A small, accessible, responsive Profile Card built with semantic HTML, modern CSS, and vanilla JS. Every visible element includes a `data-testid` attribute for automated testing.

## Live demo

- Deploy to Netlify or GitHub Pages, then put the URL here.

## Requirements coverage

### Stage 0 (Profile Card)
- Profile card root — `data-testid="test-profile-card"`
- Name — `data-testid="test-user-name"`
- Bio — `data-testid="test-user-bio"`
- Current time (ms) — `data-testid="test-user-time"` (updates every second via `Date.now()`)
- Avatar image — `data-testid="test-user-avatar"` with accessible `alt`
- Social links list — `data-testid="test-user-social-links"` with links opening in a new tab using `rel="noopener noreferrer"`
- Hobbies — `data-testid="test-user-hobbies"`
- Dislikes — `data-testid="test-user-dislikes"`
- Semantic elements: `article`, `header`, `section`, `figure`, `nav`, `footer`, headings (`h2/h3`)
- Keyboard focus styles visible for links, buttons, and inputs
- Responsive layout using CSS Grid; stacks on mobile, two-column on wider screens
- Avatar accepts URL or uploaded image (upload generates a Blob URL displayed in a read-only field)

### Stage 1 (New Pages)
- Contact page fields: `test-contact-name`, `test-contact-email`, `test-contact-subject`, `test-contact-message`, `test-contact-submit`
- Error messages: `test-contact-error-name|email|subject|message`; success: `test-contact-success`
- Validation: all fields required, email format, message min 10 chars; success only after valid submission
- Accessibility: labels linked via `for`, errors tied via `aria-describedby`, `aria-invalid` on invalid
- About page sections: `test-about-bio`, `test-about-goals`, `test-about-confidence`, `test-about-future-note`, `test-about-extra`
- Semantic: `main`, `section`, `h2/h3`, lists for goals

## Getting started (local)

Open `index.html` in a browser. The page loads `styles.css` and `script.js`.

Or serve it locally with any static server.

### Windows PowerShell (optional):

```powershell
# Use Python's simple server if you have Python
python -m http.server 5500
# Then open http://localhost:5500/index.html
```

## Deploy

### GitHub Pages (simple)
1. Create a repository and push this folder.
2. In GitHub repo Settings > Pages, choose the `main` branch and `/ (root)` folder.
3. Save. Your site will be published at `https://<username>.github.io/<repo>/`.

### Netlify
1. Drag-and-drop the folder into https://app.netlify.com/drop, or connect Git.
2. Build command: none. Publish directory: the repo root containing `index.html`.

## Notes

- `test-user-time` value should be within a reasonable delta of `Date.now()` when tests run; it updates every second to keep it fresh.
- All interactive elements are keyboard-focusable and have visible focus rings.
- Content is resilient: long names/bios will wrap without breaking layout.
 - CSS and JS are split into `styles.css` and `script.js` for clarity and testability.

## Submission

- Live URL: <paste here>
- GitHub repo: <paste here>
- Submit via: https://forms.gle/p7PcQ8nqVeH7rVcs9
- Deadline: 19th October, 2025
