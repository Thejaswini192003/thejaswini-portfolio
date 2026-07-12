"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Sparkles, XCircle } from "lucide-react";
import { content } from "@/lib/content";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FadeIn, motion } from "@/components/motion";

/** Keywords derived from resume content — the analyzer matches these against a JD. */
const resumeKeywords = Array.from(
  new Set(
    [
      ...content.skills.flatMap((s) => [s.name, ...s.tools]),
      ...content.experience.flatMap((e) => e.tech),
      ...content.projects.flatMap((p) => p.tech),
      "ETL", "Data Cleaning", "Dashboards", "Reporting", "Forecasting",
      "Business Intelligence", "Stakeholder Communication", "EDA", "MySQL",
      "Pandas", "NumPy", "Scikit-learn", "Data Analysis", "KPI",
    ].map((k) => k.trim()),
  ),
);

const strengths = [
  "Quantified impact throughout (70% accuracy gain, 20% cost reduction, 15% reporting accuracy)",
  "End-to-end analytics coverage: SQL → ETL → dashboards → ML",
  "Teaching & mentoring experience signals strong communication skills",
  "Independent product builds (Research-X-AI, MLverse) show initiative",
];

interface Result {
  score: number;
  matched: string[];
  missing: string[];
  jdKeywords: { word: string; count: number }[];
}

function analyze(jd: string): Result {
  const text = jd.toLowerCase();
  const matched: string[] = [];
  const lowerSet = new Map(resumeKeywords.map((k) => [k.toLowerCase(), k]));

  lowerSet.forEach((original, lower) => {
    if (text.includes(lower)) matched.push(original);
  });

  // naive keyword frequency for JD terms (words > 4 chars, skip stopwords)
  const stop = new Set(["with", "will", "your", "have", "this", "that", "from", "team", "work", "role", "years", "strong", "ability", "experience", "including", "required", "preferred", "skills", "about", "their", "other", "using"]);
  const freq = new Map<string, number>();
  text.replace(/[^a-z0-9+#. ]/g, " ").split(/\s+/).forEach((w) => {
    if (w.length > 4 && !stop.has(w)) freq.set(w, (freq.get(w) ?? 0) + 1);
  });
  const jdKeywords = Array.from(freq.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(([word, count]) => ({ word, count }));

  // missing: frequent JD terms that resume keywords don't cover
  const coveredWords = new Set(
    matched.flatMap((m) => m.toLowerCase().split(/\s+/)),
  );
  const missing = jdKeywords
    .filter((k) => !coveredWords.has(k.word))
    .slice(0, 8)
    .map((k) => k.word);

  const score = Math.min(
    98,
    Math.round((matched.length / Math.max(6, matched.length + missing.length)) * 100),
  );

  return { score, matched, missing, jdKeywords };
}

export function ResumeAnalyzer() {
  const [jd, setJd] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  const suggestions = useMemo(() => {
    if (!result) return [];
    const s = [
      "Mirror the job description's exact terminology in the resume summary.",
      "Move the most relevant projects to the top of the project section.",
    ];
    if (result.missing.length > 0) {
      s.unshift(
        `Consider addressing these JD themes if applicable: ${result.missing.slice(0, 4).join(", ")}.`,
      );
    }
    return s;
  }, [result]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 pb-24">
      <FadeIn>
        <h1 className="font-display text-4xl font-bold">Resume Analyzer</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Recruiters: paste a job description below and see how my profile
          matches — an ATS-style analysis, built by an analyst. Runs entirely
          in your browser.
        </p>
      </FadeIn>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Job description</CardTitle>
          </CardHeader>
          <CardContent>
            <label htmlFor="jd" className="sr-only">
              Paste job description
            </label>
            <textarea
              id="jd"
              value={jd}
              onChange={(e) => setJd(e.target.value)}
              rows={12}
              placeholder="Paste the job description here…"
              className="w-full resize-y rounded-xl border border-border bg-background p-4 text-sm outline-none focus:border-primary"
            />
            <Button
              className="mt-4 w-full"
              onClick={() => setResult(analyze(jd))}
              disabled={jd.trim().length < 40}
            >
              <Sparkles className="h-4 w-4" /> Analyze match
            </Button>
            {jd.trim().length > 0 && jd.trim().length < 40 && (
              <p className="mt-2 text-xs text-muted-foreground">
                Paste a bit more text for a meaningful analysis.
              </p>
            )}
          </CardContent>
        </Card>

        <div className="space-y-6">
          {result ? (
            <>
              <Card>
                <CardHeader>
                  <CardTitle>ATS match score</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center gap-6">
                  <div className="relative h-28 w-28 shrink-0">
                    <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                      <circle cx="50" cy="50" r="42" fill="none" strokeWidth="10" className="stroke-muted" />
                      <motion.circle
                        cx="50" cy="50" r="42" fill="none" strokeWidth="10"
                        strokeLinecap="round"
                        className="stroke-[hsl(var(--primary))]"
                        strokeDasharray={2 * Math.PI * 42}
                        initial={{ strokeDashoffset: 2 * Math.PI * 42 }}
                        animate={{ strokeDashoffset: 2 * Math.PI * 42 * (1 - result.score / 100) }}
                        transition={{ duration: 1, ease: "easeOut" }}
                      />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center font-display text-2xl font-bold">
                      {result.score}%
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {result.score >= 70
                      ? "Strong match — this role aligns well with my experience."
                      : result.score >= 45
                        ? "Good partial match — core skills align, some themes to verify."
                        : "Lower keyword overlap — but skills often transfer beyond keywords."}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Matching skills ({result.matched.length})</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {result.matched.map((m) => (
                    <Badge key={m} className="border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="mr-1 h-3 w-3" /> {m}
                    </Badge>
                  ))}
                  {result.matched.length === 0 && (
                    <p className="text-sm text-muted-foreground">No direct keyword matches found.</p>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>JD keyword analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {result.jdKeywords.map((k) => (
                      <li key={k.word} className="flex items-center gap-3 text-sm">
                        <span className="w-28 truncate text-muted-foreground">{k.word}</span>
                        <div className="h-1.5 flex-1 rounded-full bg-muted">
                          <div
                            className="h-full rounded-full bg-primary"
                            style={{ width: `${Math.min(100, k.count * 20)}%` }}
                          />
                        </div>
                        <span className="w-6 text-right text-xs text-muted-foreground">{k.count}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {result.missing.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Themes to verify</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-2">
                    {result.missing.map((m) => (
                      <Badge key={m} className="border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400">
                        <XCircle className="mr-1 h-3 w-3" /> {m}
                      </Badge>
                    ))}
                  </CardContent>
                </Card>
              )}

              <Card>
                <CardHeader>
                  <CardTitle>Resume strengths & suggestions</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {strengths.map((s) => (
                      <li key={s} className="flex gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {s}
                      </li>
                    ))}
                    {suggestions.map((s) => (
                      <li key={s} className="flex gap-2">
                        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" /> {s}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card className="flex h-full min-h-64 items-center justify-center">
              <p className="p-8 text-center text-sm text-muted-foreground">
                Results will appear here — score, matching skills, keyword
                analysis, and suggestions.
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
