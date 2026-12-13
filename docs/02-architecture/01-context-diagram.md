# System Context Diagram (C4 Level 1)

This diagram defines the boundary $\partial S$ of the Eloquence system and its high-level interactions with external actors and systems.

```mermaid
C4Context
  title System Context Diagram for Eloquence

  Person(user, "Registered User", "Practices speaking and reviews AI feedback.")
  System(eloquence, "Eloquence Platform", "Provides AI-powered articulation and language coaching.")
  
  System_Ext(browser, "Web Browser", "Provides MediaRecorder API and UI rendering.")
  System_Ext(stt, "Speech-to-Text Engine", "e.g., Whisper (transcribes audio to text).")
  System_Ext(llm, "Large Language Model", "e.g., Ollama (evaluates transcripts and generates feedback).")

  Rel(user, browser, "Uses to interact with the platform")
  Rel(browser, eloquence, "HTTPS REST API")
  Rel(eloquence, stt, "Sends audio, receives transcript")
  Rel(eloquence, llm, "Sends transcript + rubric, receives structured JSON")