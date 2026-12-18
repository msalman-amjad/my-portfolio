import { defaultHomepageLabels, type HomepageLabels } from "@/lib/portfolio";
import { useRef, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export function PortfolioAssistant({ copy }: { copy?: Partial<HomepageLabels> }) {
  const labels = { ...defaultHomepageLabels, ...copy };
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [source, setSource] = useState("");
  const [sent, setSent] = useState("");
  const inFlight = useRef(false);
  const composer = useRef<HTMLTextAreaElement>(null);

  async function ask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const submitted = question.trim();
    if (inFlight.current || !submitted) return;

    inFlight.current = true;
    setSent(submitted);
    setQuestion("");
    composer.current?.focus();
    setSource("");

    setBusy(true);
    setAnswer("");
    setError("");
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: submitted }),
        signal: AbortSignal.timeout(16000),
      });
      const result = await response.json();
      if (!response.ok || typeof result.answer !== "string") {
        setError(typeof result.error === "string" ? result.error : "Could not answer that question.");
        return;
      }
      setAnswer(result.answer);
      setSource(result.source === "groq" ? "Groq" : result.source === "portfolio" ? "Portfolio lookup" : "");
    } catch {
      setError("The assistant could not reply. Try again in a moment.");
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  return (
    <Dialog>
      <DialogTrigger className="studio-assistant fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold shadow-lg sm:right-6 sm:bottom-6">
        <MessageCircle className="h-4 w-4" aria-hidden="true" /> {labels.assistantButton}
      </DialogTrigger>
      <DialogContent className="assistant-dialog">
        <DialogHeader>
          <DialogTitle>{labels.assistantButton}</DialogTitle>
          <DialogDescription>
            Ask about Salman’s projects, skills, education, or work experience.
          </DialogDescription>
        </DialogHeader>
        <div className="assistant-transcript" role="log" aria-label="Conversation" aria-live="polite">
          {sent ? <p className="assistant-question"><span>You</span>{sent}</p> : <p className="assistant-empty">Try asking about Salman’s AI projects.</p>}
          {(busy || answer || error) && (
            <div className="assistant-reply">
              <p className="assistant-reply-label">{source ? "Assistant · " + source : "Assistant"}</p>
              <p className="whitespace-pre-wrap">{busy ? "Looking through the portfolio…" : error || answer}</p>
            </div>
          )}
        </div>
        <form className="assistant-composer" onSubmit={ask}>
          <label className="sr-only" htmlFor="portfolio-question">Your message</label>
          <textarea ref={composer} id="portfolio-question" rows={2} maxLength={500} required value={question}
            onChange={(event) => setQuestion(event.target.value)}
            onKeyDown={(event) => {
              if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
              event.preventDefault();
              if (!event.repeat) event.currentTarget.form?.requestSubmit();
            }}
            placeholder="Ask about Salman…" />
          <button type="submit" disabled={busy || !question.trim()}
            className="assistant-submit rounded-lg px-4 py-2 text-sm font-semibold disabled:opacity-50">
            Send
          </button>

        </form>
        <Link to="/cv" className="text-sm underline">{labels.cvButton}</Link>
      </DialogContent>
    </Dialog>
  );
}
