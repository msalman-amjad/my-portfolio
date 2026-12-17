import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export function PortfolioAssistant() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function ask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || !question.trim()) return;

    setBusy(true);
    setAnswer("");
    setError("");
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: question.trim() }),
        signal: AbortSignal.timeout(16000),
      });
      const result = await response.json();
      if (!response.ok || typeof result.answer !== "string") {
        setError(typeof result.error === "string" ? result.error : "Could not answer that question.");
        return;
      }
      setAnswer(result.answer);
    } catch {
      setError("The assistant could not reply. Try again in a moment.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog>
      <DialogTrigger className="studio-assistant fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold shadow-lg sm:right-6 sm:bottom-6">
        <MessageCircle className="h-4 w-4" aria-hidden="true" /> Ask about Salman
      </DialogTrigger>
      <DialogContent className="assistant-dialog">
        <DialogHeader>
          <DialogTitle>Ask about Salman</DialogTitle>
          <DialogDescription>
            Ask about Salman’s projects, skills, education, or work experience.
          </DialogDescription>
        </DialogHeader>
        <form className="assistant-form" onSubmit={ask}>
          <label className="sr-only" htmlFor="portfolio-question">Your question</label>
          <textarea id="portfolio-question" rows={1} maxLength={500} required value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="What machine learning projects has Salman built?"
            className="rounded-lg border border-input bg-background p-3 text-sm" />
          <button type="submit" disabled={busy || !question.trim()}
            className="assistant-submit justify-self-start rounded-lg px-4 py-2 text-sm font-semibold disabled:opacity-50">
            {busy ? "Getting an answer." : "Ask"}
          </button>
        </form>
        <div role="status" className="assistant-answer whitespace-pre-wrap text-sm" tabIndex={error || answer ? 0 : undefined}>{error || answer}</div>
        <Link to="/cv" className="text-sm underline">View CV</Link>
      </DialogContent>
    </Dialog>
  );
}
