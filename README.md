# Software engineering portfolio

Responsive static portfolio with cinematic dark/red theme, optional light mode, CSS perspective/tilt effects, scroll reveals, and filterable project cards.

- [Live portfolio](https://varun615242.github.io/portfolio/)
- [Public resume](https://varun615242.github.io/portfolio/resume-public.html)
- [Case studies and engineering notes](https://varun615242.github.io/portfolio/case-studies.html)
- [Incident Triage Lab](https://varun615242.github.io/portfolio/incident-lab.html)

## Run locally

```bash
python -m http.server 8000
```

Open http://localhost:8000 in your browser. No frontend build is needed.

## Interactive incident lab

```bash
node incident-engine.test.js
```

The lab is an original synthetic, deterministic agent-workflow prototype: validate input → retrieve a sample runbook → score impact and duration → require human review. It does not use real client data, LLM services or production credentials. No remote actions are executed. A JSON report can be downloaded locally.

## Maintainer notes

- `index.html`: responsive homepage, project gallery, theme preference and section navigation.
- `case-studies.html`: public conceptual architecture, project summaries and technical notes.
- `incident-lab.html`, `incident-engine.js`, `incident-engine.test.js`: synthetic demonstration and automated tests.
- `resume-public.html`: printable public resume without private phone number.
- `varun_img.png`: original profile portrait.
- `robots.txt`, `sitemap.xml`: search engine discovery.

GitHub Pages publishes from the main branch. Use the Actions tab to check deployment. Confidential source code and enterprise data are not posted.
