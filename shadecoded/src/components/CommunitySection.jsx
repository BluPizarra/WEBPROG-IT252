import { useState } from "react";
import { FEEDBACK_CATEGORIES, INITIAL_POLLS } from "../data/shadecodedData";

function PollCard({ poll, onVote }) {
  const totalVotes = poll.options.reduce((sum, option) => sum + option.votes, 0);

  return (
    <div className="rounded border border-[var(--line)] bg-[var(--lighting-card)] p-5.5">
      <h3 className="mb-3.5 font-[var(--font-serif)] text-[1.08rem] font-semibold">{poll.question}</h3>
      <div className="grid gap-2.5">
        {poll.options.map((option) => {
          const pct = totalVotes > 0 ? Math.round((option.votes / totalVotes) * 100) : 0;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onVote(poll.id, option.id)}
              className="relative min-h-[44px] w-full overflow-hidden rounded border border-[var(--line)] bg-[var(--lighting-bg)] px-3 py-2.5 text-left text-[0.84rem] hover:border-[var(--rose)]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 z-0 bg-[var(--rose-soft)] transition-[width] duration-300"
                style={{ width: `${pct}%` }}
              />
              <span className="relative z-10 flex items-center justify-between gap-2">
                <span>{option.label}</span>
                <span className="font-[var(--font-mono)] text-[0.8rem]">{pct}%</span>
              </span>
            </button>
          );
        })}
      </div>
      <div className="mt-2.5 text-[0.76rem] text-[var(--lighting-ink-soft)]">
        {totalVotes === 0 ? "0 votes so far. Tap an option to cast a vote." : `${totalVotes} vote${totalVotes === 1 ? "" : "s"}`}
      </div>
    </div>
  );
}

export default function CommunitySection() {
  const [polls, setPolls] = useState(INITIAL_POLLS);
  const [feedbackList, setFeedbackList] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");

  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState(FEEDBACK_CATEGORIES[0]);
  const [noteText, setNoteText] = useState("");
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");

  const handleVote = (pollId, optionId) => {
    setPolls((prev) =>
      prev.map((poll) => {
        if (poll.id !== pollId) return poll;
        return {
          ...poll,
          options: poll.options.map((opt) =>
            opt.id === optionId ? { ...opt, votes: opt.votes + 1 } : opt
          ),
        };
      })
    );
  };

  const handleSubmitNote = (event) => {
    event.preventDefault();
    const trimmedAuthor = author.trim();
    const trimmedNote = noteText.trim();

    if (!trimmedAuthor || trimmedNote.length < 10) {
      setFormError("Enter your name and a shade note of at least 10 characters.");
      setFormSuccess("");
      return;
    }

    const newEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      author: trimmedAuthor,
      category,
      text: trimmedNote,
      likes: 0,
    };

    setFeedbackList((prev) => [newEntry, ...prev]);
    setAuthor("");
    setNoteText("");
    setFormError("");
    setFormSuccess("Your shade note was added to the board below.");
  };

  const handleLike = (entryId) => {
    setFeedbackList((prev) =>
      prev.map((item) => (item.id === entryId ? { ...item, likes: item.likes + 1 } : item))
    );
  };

  const filterTabs = ["All", ...FEEDBACK_CATEGORIES];
  const visibleFeedback =
    activeCategory === "All"
      ? feedbackList
      : feedbackList.filter((item) => item.category === activeCategory);

  return (
    <section id="community" className="dotfield border-t border-[var(--line)] py-14 sm:py-18">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-7">
        <div className="mb-10 max-w-[640px]">
          <p className="font-[var(--font-mono)] text-[0.72rem] uppercase tracking-[0.035em] text-[var(--rose)]">
            Step 05: Community
          </p>
          <h2 className="mt-2.5 font-[var(--font-serif)] text-[clamp(1.7rem,3vw,2.4rem)] font-semibold">
            Vote on the brands doing it best.
          </h2>
          <p className="mt-3 leading-relaxed text-[var(--lighting-ink-soft)]">
            Session polls updated as you tap, paired with a shade-note board for your own wear tests.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5.5 md:grid-cols-3">
          {polls.map((poll) => (
            <PollCard key={poll.id} poll={poll} onVote={handleVote} />
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[360px_1fr] lg:items-start">
          <form
            onSubmit={handleSubmitNote}
            noValidate
            className="rounded border border-[var(--line)] bg-[var(--lighting-card)] p-5.5"
          >
            <p className="font-[var(--font-mono)] text-[0.72rem] uppercase tracking-[0.035em] text-[var(--rose)]">
              Add a wear-test note
            </p>
            <h3 className="mt-1.5 font-[var(--font-serif)] text-[1.35rem] font-semibold">Share your shade note</h3>

            <div className="mt-4 grid gap-3.5">
              <div>
                <label htmlFor="noteAuthor" className="mb-1.5 block text-[0.8rem] font-medium text-[var(--lighting-ink)]">
                  Your name
                </label>
                <input
                  id="noteAuthor"
                  type="text"
                  value={author}
                  onChange={(event) => {
                    setAuthor(event.target.value);
                    setFormError("");
                  }}
                  placeholder="Your Name"
                  className="min-h-[44px] w-full rounded border border-[var(--line)] bg-[var(--lighting-bg)] px-3.5 py-2 text-[0.88rem] text-[var(--lighting-ink)] placeholder:text-[var(--lighting-ink-soft)]"
                />
              </div>

              <div>
                <label htmlFor="noteCategory" className="mb-1.5 block text-[0.8rem] font-medium text-[var(--lighting-ink)]">
                  Category
                </label>
                <select
                  id="noteCategory"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="min-h-[44px] w-full rounded border border-[var(--line)] bg-[var(--lighting-bg)] px-3.5 py-2 text-[0.88rem] text-[var(--lighting-ink)]"
                >
                  {FEEDBACK_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="noteText" className="mb-1.5 block text-[0.8rem] font-medium text-[var(--lighting-ink)]">
                  Wear-test observation
                </label>
                <textarea
                  id="noteText"
                  rows={3}
                  value={noteText}
                  onChange={(event) => {
                    setNoteText(event.target.value);
                    setFormError("");
                  }}
                  placeholder="Note how a shade oxidized, wore in daylight, or compared across brands..."
                  className="w-full rounded border border-[var(--line)] bg-[var(--lighting-bg)] px-3.5 py-2.5 text-[0.88rem] text-[var(--lighting-ink)] placeholder:text-[var(--lighting-ink-soft)]"
                />
              </div>
            </div>

            {formError && (
              <p role="alert" className="mt-3 text-[0.84rem] font-medium text-[var(--rose)]">
                {formError}
              </p>
            )}
            {formSuccess && (
              <p role="status" className="mt-3 text-[0.84rem] font-medium text-[var(--ok-dot)]">
                {formSuccess}
              </p>
            )}

            <button
              type="submit"
              className="mt-4 min-h-[44px] w-full rounded-full bg-[var(--rose)] px-5 py-2.5 text-[0.88rem] font-semibold text-[#FBF9F5] transition-colors hover:brightness-95"
            >
              Post shade note
            </button>
          </form>

          <div>
            <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-[var(--font-mono)] text-[0.72rem] uppercase tracking-[0.035em] text-[var(--rose)]">
                  Session notes board
                </p>
                <h3 className="mt-1 font-[var(--font-serif)] text-[1.45rem] font-semibold">
                  Logged wear-test observations
                </h3>
              </div>

              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter notes by category">
                {filterTabs.map((tab) => {
                  const isActive = tab === activeCategory;
                  return (
                    <button
                      key={tab}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveCategory(tab)}
                      className={`min-h-[44px] rounded-full border px-3.5 py-1.5 text-[0.78rem] font-medium transition-colors ${
                        isActive
                          ? "border-[var(--lighting-ink)] bg-[var(--lighting-ink)] text-[var(--lighting-bg)]"
                          : "border-[var(--line)] bg-[var(--lighting-card)] text-[var(--lighting-ink)] hover:border-[var(--rose)]"
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>

            {visibleFeedback.length === 0 ? (
              <div className="rounded border border-[var(--line)] bg-[var(--lighting-card)] p-6 text-[0.9rem] text-[var(--lighting-ink-soft)]">
                {feedbackList.length === 0
                  ? "No shade notes posted yet. Submit the form on the left to log your first wear-test observation."
                  : `No shade notes logged under "${activeCategory}" yet. Switch categories or add one on the left.`}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {visibleFeedback.map((entry) => (
                  <article
                    key={entry.id}
                    className="rounded border border-[var(--line)] bg-[var(--lighting-card)] p-4.5"
                  >
                    <div className="flex justify-between gap-3 font-[var(--font-mono)] text-[0.68rem] uppercase text-[var(--rose)]">
                      <span>{entry.category}</span>
                      <span>{entry.author}</span>
                    </div>
                    <p className="my-3 leading-relaxed text-[var(--lighting-ink-soft)]">“{entry.text}”</p>
                    <button
                      type="button"
                      onClick={() => handleLike(entry.id)}
                      aria-label={`Like note from ${entry.author}`}
                      className="inline-flex min-h-[36px] items-center gap-1.5 bg-transparent p-0 text-[0.8rem] font-medium text-[var(--lighting-ink-soft)] hover:text-[var(--rose)]"
                    >
                      <span>Helpful</span>
                      <span aria-hidden="true">♥</span>
                      <span>{entry.likes}</span>
                    </button>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
