# Résumé / CV

Place your résumé here with this exact name:

```
public/resume/Kesavaraja-Murugesan-Resume.pdf
```

## Enabling the download button

The button is **off by default** so the site never presents a call to action
that leads to a 404. Once the PDF is in place, open
`src/data/profile.ts` and set:

```ts
resume: {
  enabled: true, // ← change this
  href: '/resume/Kesavaraja-Murugesan-Resume.pdf',
  label: 'Download CV',
},
```

When `enabled` is `true` the button appears in the hero action row. When it is
`false` the button is not rendered at all — not hidden with CSS, simply absent.

## Renaming

If you use a different filename, update `resume.href` to match. The path is
always relative to the site root, so `/resume/<your-file>.pdf`.
