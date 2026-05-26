# AI Resume Analyzer

An AI-powered resume analysis tool built with React and Claude (Anthropic). Upload your resume PDF and get instant, structured feedback — including ATS compatibility, keyword gaps, strengths, and a job description match score.

![Resume Analyzer](src/assets/hero.png)

## Features

- **PDF Upload** — drag-and-drop or click-to-browse resume upload
- **Overall Score** — 0–100 quality rating of the resume
- **ATS Score** — how well the resume will pass Applicant Tracking Systems
- **JD Match** — optional job description comparison with a match percentage
- **Keyword Analysis** — highlights strong keywords and flags missing ones
- **Strengths & Improvements** — structured actionable feedback
- **Quick Wins** — prioritized suggestions to improve the resume fast
- **AI Summary** — plain-English summary of the resume's overall standing

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + Vite 8 |
| Styling | Tailwind CSS v4 |
| AI Model | Claude Sonnet (`claude-sonnet-4-20250514`) |
| AI API | Anthropic Messages API (direct browser access) |
| PDF Parsing | Native Anthropic document support (base64) |

## Getting Started

### Prerequisites

- Node.js 18+
- An [Anthropic API key](https://console.anthropic.com/)

### Installation

```bash
git clone https://github.com/sanjay3722/resume-analyzer.git
cd resume-analyzer
npm install
```

### Environment Setup

Create a `.env` file in the project root:

```env
VITE_ANTHROPIC_API_KEY=your_anthropic_api_key_here
```

> **Note:** This app calls the Anthropic API directly from the browser using the `anthropic-dangerous-direct-browser-access` header. This is suitable for personal/demo use. For production, proxy requests through a backend server to keep your API key secure.

### Run Locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## How It Works

1. User uploads a resume PDF via drag-and-drop or file picker
2. The PDF is read as base64 in the browser using the `FileReader` API
3. The base64 PDF is sent directly to the Anthropic API as a `document` content block
4. Claude analyzes the resume and returns a structured JSON response
5. The UI renders scores, keywords, strengths, and improvement suggestions

## Project Structure

```
resume-analyzer/
├── src/
│   ├── components/
│   │   ├── UploadZone.jsx     # Drag-and-drop PDF uploader
│   │   └── ScoreCard.jsx      # Score display card with color coding
│   ├── services/
│   │   └── anthropic.js       # Anthropic API integration & prompt
│   ├── App.jsx                # Main app layout and state
│   └── main.jsx               # React entry point
├── public/
│   └── favicon.svg
├── index.html
├── vite.config.js
└── package.json
```

## AI Response Schema

The Claude model returns a structured JSON object:

```json
{
  "overall_score": 82,
  "ats_score": 74,
  "jd_match": 68,
  "strengths": ["Strong quantified achievements", "..."],
  "improvements": ["Add more technical keywords", "..."],
  "missing_keywords": ["Kubernetes", "CI/CD", "..."],
  "strong_keywords": ["Python", "Machine Learning", "..."],
  "summary": "A well-structured resume with...",
  "quick_wins": ["Add a skills section", "..."]
}
```

`jd_match` is only included when a job description is provided.

## Security Note

The Anthropic API key is exposed in the browser bundle via `VITE_ANTHROPIC_API_KEY`. This is acceptable for local or demo use but **not recommended for public production deployments**. For production, build a lightweight backend proxy (e.g., Express, FastAPI, or a serverless function) that holds the key server-side.

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "add your feature"`
4. Push and open a Pull Request

## License

MIT — see [LICENSE](LICENSE) for details.

---

Built with [Claude](https://www.anthropic.com/claude) · [React](https://react.dev) · [Vite](https://vitejs.dev) · [Tailwind CSS](https://tailwindcss.com)
