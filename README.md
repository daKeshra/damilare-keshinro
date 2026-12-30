# Damilare Keshinro – portfolio

Responsive static portfolio redesign. No build step or frameworks are required.

## Preview locally

```sh
python -m http.server 8000
```

Open http://localhost:8000. Deployment uses the same static root as the existing Netlify site.

The project gallery preserves the existing 12 projects, their images, and evidence links. The contact form uses Netlify Forms; enable form detection in the existing Netlify project, deploy, and set a submission email notification to the owner's address. A successful native POST redirects to `/thanks.html`. The local preview deliberately does not send messages. Verify one real submission in the Netlify Forms dashboard and the owner's inbox before claiming delivery. Existing image assets are retained, with optimized WebP versions used on the page. Self-hosted fonts are distributed under their respective SIL Open Font License files in `fonts/`.

## Design references

- [Free Figma Portfolio Template](https://www.figma.com/community/file/1182197835889504018/free-figma-portfolio-template), by Ibrahim Memon
- [Personal Portfolio Template](https://www.figma.com/community/file/1116316830579955404/personal-portfolio-template), by Shah

Both inspired the dark presentation, portrait-led introduction, and case-study hierarchy. The implementation and layout are original; no third-party template images or code were copied.
