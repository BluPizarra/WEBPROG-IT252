import { useState } from 'react'

const INITIAL_TOPICS = [
  { id: 1, label: 'JSX & Component Composition', completed: true },
  { id: 2, label: 'Props & Reusable UI Elements', completed: true },
  { id: 3, label: 'State Management with useState', completed: false },
  { id: 4, label: 'Event Handling & Conditional Rendering', completed: false },
]

function TopicItem({ topic, onToggle, onRemove }) {
  return (
    <li className={`demo-item${topic.completed ? ' is-done' : ''}`}>
      <label className="demo-item-label">
        <input
          type="checkbox"
          checked={topic.completed}
          onChange={() => onToggle(topic.id)}
        />
        <span>{topic.label}</span>
      </label>
      <button
        type="button"
        className="demo-remove-btn"
        onClick={() => onRemove(topic.id)}
        aria-label={`Remove ${topic.label}`}
      >
        Remove
      </button>
    </li>
  )
}

function ReactJsDemo() {
  const [visitorName, setVisitorName] = useState('')
  const [topics, setTopics] = useState(INITIAL_TOPICS)
  const [newTopic, setNewTopic] = useState('')

  const completedCount = topics.filter((topic) => topic.completed).length

  function handleAddTopic(event) {
    event.preventDefault()
    const trimmed = newTopic.trim()
    if (!trimmed) return

    setTopics((prev) => [
      ...prev,
      { id: Date.now(), label: trimmed, completed: false },
    ])
    setNewTopic('')
  }

  function handleToggleTopic(id) {
    setTopics((prev) =>
      prev.map((topic) =>
        topic.id === id ? { ...topic, completed: !topic.completed } : topic,
      ),
    )
  }

  function handleRemoveTopic(id) {
    setTopics((prev) => prev.filter((topic) => topic.id !== id))
  }

  return (
    <section id="react-demo-section" aria-labelledby="react-demo-heading">
      <div className="demo-header">
        <h2 id="react-demo-heading">Interactive ReactJS Demo</h2>
        <p>
          Explore controlled inputs, props, list rendering, and live state updates
          in React.
        </p>
      </div>

      <div className="demo-grid">
        <div className="demo-card">
          <h3>Live Greeting</h3>
          <label htmlFor="visitor-name" className="demo-field-label">
            Enter your name
          </label>
          <input
            id="visitor-name"
            type="text"
            className="demo-input"
            placeholder="e.g., Blu"
            value={visitorName}
            onChange={(event) => setVisitorName(event.target.value)}
          />
          <p className="demo-greeting-output">
            {visitorName.trim()
              ? `Hello, ${visitorName.trim()}! Welcome to the ReactJS Demo.`
              : 'Hello! Type your name above to see live state updates.'}
          </p>
        </div>

        <div className="demo-card">
          <div className="demo-card-title-row">
            <h3>React Topics Checklist</h3>
            <span className="demo-badge">
              {completedCount}/{topics.length} done
            </span>
          </div>

          <form className="demo-form" onSubmit={handleAddTopic}>
            <input
              type="text"
              className="demo-input"
              placeholder="Add a React concept..."
              aria-label="New React concept"
              value={newTopic}
              onChange={(event) => setNewTopic(event.target.value)}
            />
            <button type="submit" className="demo-add-btn">
              Add
            </button>
          </form>

          {topics.length > 0 ? (
            <ul className="demo-list">
              {topics.map((topic) => (
                <TopicItem
                  key={topic.id}
                  topic={topic}
                  onToggle={handleToggleTopic}
                  onRemove={handleRemoveTopic}
                />
              ))}
            </ul>
          ) : (
            <p className="demo-empty">
              All topics removed. Add one above to get started.
            </p>
          )}
        </div>
      </div>
    </section>
  )
}

export default ReactJsDemo
