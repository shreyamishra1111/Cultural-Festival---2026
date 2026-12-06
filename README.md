# Cultural Fest 2026 - College Cultural Festival Website

**Course:** Web Designing (DCSE0152) | **Group:** B10 | **Institute:** NIET Greater Noida
**Program:** B.Tech. CSE (Cybersecurity) | **Faculty:** Ms. Juhi

A responsive, static website for a college cultural festival, built with plain HTML, CSS and JavaScript.
Visitors can browse events by category, read event details, view the gallery, contact the organisers,
and submit validated registration and enquiry forms. No login, database or server is needed.

## Team
| Name | ERP ID |
|---|---|
| Shivanshu Srivastav | 0261CYS197 |
| Shivansh Rawat | 0261CYS157 |
| Shivansh Yadav | 0261CYS074 |
| Shivesh Pathak | 0261CYS135 |
| Shreya Mishra | 0261CYS146 |

## Pages
| Page | File |
|---|---|
| Home | `index.html` |
| Events (with category filter) | `events.html` |
| Event Details | `event-details.html` |
| Register | `register.html` |
| Gallery | `gallery.html` |
| Contact | `contact.html` |

## Project structure
```
cultural-fest-2026/
├── index.html
├── events.html
├── event-details.html
├── register.html
├── gallery.html
├── contact.html
├── css/style.css      (one shared mobile-first stylesheet)
├── js/script.js       (form validation + events filter)
└── images/            (placeholder SVG images)
```

## Features
- Same header, navigation, main and footer on every page (semantic HTML)
- Mobile-first responsive layout with breakpoints at 600 px and 992 px
- Horizontally scrolling events table on small screens
- Client-side validation (name, email, 10-digit phone, year, event type, message) with a message beside each field and focus moved to the first error
- Keyboard-friendly: skip link, visible focus, labelled fields, alt text on images

## Run locally
Open `index.html` in any browser. No build step is required.

## Deploy on GitHub Pages
1. Push all files to a GitHub repository (keep `index.html` in the root).
2. Go to **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
4. After a minute the site is live at `https://<your-username>.github.io/<repo-name>/`.

## Limitations
This is a student prototype with sample data. Validation runs in the browser only and can be bypassed,
so a real version would also need server-side checks. No form data is stored.
