import { useEffect } from 'react'

export default function About() {
  // אחרי שיחה ארוכה הדפדפן נשאר גלול, אז מתחילים מראש הדף
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <article className="about">
      <div>
        <h1>About Igent</h1>
        <p className="about__lead">
          Igent is a chat assistant you can talk to in everyday language, in English or in Hebrew. It
          follows the whole conversation, so you can ask follow-up questions, and it saves your chats
          so you can come back to them.
        </p>
      </div>

      <section className="about__system">
        <h2>The system</h2>
        <p>
          Each message goes from the browser to a Python server. The server sends it to Google Gemini
          with the rest of the conversation, and saves the question and the answer. The API key never
          reaches the browser.
        </p>

        <dl className="about__stack">
          <div>
            <dt>Interface</dt>
            <dd>React and TypeScript</dd>
          </div>
          <div>
            <dt>Server</dt>
            <dd>Python and Flask</dd>
          </div>
          <div>
            <dt>AI model</dt>
            <dd>Google Gemini</dd>
          </div>
          <div>
            <dt>Database</dt>
            <dd>MySQL</dd>
          </div>
        </dl>
      </section>

      <section>
        <h2>The developer</h2>
        <p>
          Igent was created by Afik Cohen as the fourth project in the Full Stack Web Developer course
          at John Bryce Training.
        </p>
      </section>
    </article>
  )
}
