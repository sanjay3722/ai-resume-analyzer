import { useState } from "react";
import UploadZone from "./components/UploadZone";
import ScoreCard from "./components/ScoreCard";
import { analyzeResume } from "./services/anthropic";

export default function App() {
  const [pdfBase64, setPdfBase64] = useState(null);
  const [jobDesc, setJobDesc] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    if (!pdfBase64) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const data = await analyzeResume(pdfBase64, jobDesc);
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-semibold text-gray-900 mb-1">
          Resume Analyzer
        </h1>
        <p className="text-gray-500 text-sm mb-6">
          AI-powered resume analysis using Claude
        </p>

        <UploadZone onFile={(base64) => setPdfBase64(base64)} />

        <div className="mt-4">
          <label className="text-sm text-gray-500 block mb-1">
            Job description (optional)
          </label>
          <textarea
            value={jobDesc}
            onChange={(e) => setJobDesc(e.target.value)}
            rows={3}
            placeholder="Paste job description to get a match score..."
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-300 resize-none"
          />
        </div>

        <button
          onClick={handleAnalyze}
          disabled={!pdfBase64 || loading}
          className="mt-4 w-full py-3 rounded-xl bg-gray-900 text-white font-medium
            disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-700 transition-colors">
          {loading ? "Analyzing..." : "✦ Analyze Resume"}
        </button>

        {error && (
          <div className="mt-4 bg-red-50 text-red-600 text-sm px-4 py-3 rounded-xl">
            {error}
          </div>
        )}

        {result && (
          <div className="mt-6 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <ScoreCard
                label="Overall Score"
                value={result.overall_score}
                suffix="/100"
              />
              <ScoreCard
                label="ATS Score"
                value={result.ats_score}
                suffix="%"
              />
              {result.jd_match != null && (
                <ScoreCard
                  label="JD Match"
                  value={result.jd_match}
                  suffix="%"
                />
              )}
            </div>

            <div className="bg-white border border-gray-100 rounded-xl p-5">
              <h3 className="font-medium text-sm mb-2">Summary</h3>
              <p className="text-sm text-gray-600">{result.summary}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white border border-gray-100 rounded-xl p-5">
                <h3 className="font-medium text-sm text-green-700 mb-2">
                  ✓ Strengths
                </h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  {result.strengths?.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-white border border-gray-100 rounded-xl p-5">
                <h3 className="font-medium text-sm text-amber-600 mb-2">
                  ↑ Improvements
                </h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  {result.improvements?.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-white border border-gray-100 rounded-xl p-5">
              <h3 className="font-medium text-sm mb-3">Keywords</h3>
              <p className="text-xs text-gray-400 mb-2">Strong</p>
              <div className="flex flex-wrap gap-2 mb-3">
                {result.strong_keywords?.map((k, i) => (
                  <span
                    key={i}
                    className="text-xs bg-green-50 text-green-700 px-3 py-1 rounded-full">
                    {k}
                  </span>
                ))}
              </div>
              <p className="text-xs text-gray-400 mb-2">Missing</p>
              <div className="flex flex-wrap gap-2">
                {result.missing_keywords?.map((k, i) => (
                  <span
                    key={i}
                    className="text-xs bg-red-50 text-red-600 px-3 py-1 rounded-full">
                    {k}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
