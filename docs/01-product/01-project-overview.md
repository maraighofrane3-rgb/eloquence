# 1. Project Overview: Eloquence

## 1.1 Vision
Eloquence is a web-based AI platform designed to create a continuous learning cycle for verbal communication:
$$ \text{Practice} \rightarrow \text{Record} \rightarrow \text{Analyze} \rightarrow \text{Feedback} \rightarrow \text{Improve} \rightarrow \text{Practice} $$

## 1.2 Problem Statement
Let $U$ be the set of users who understand a subject but struggle to express it verbally. Common difficulties $\forall u \in U$ include:
- Inability to organize thoughts into a clear structure.
- Excessive use of filler words and repetition.
- Lack of objective, actionable feedback on speaking performance.
- Difficulty speaking a foreign language spontaneously.

## 1.3 Core Product Modes
The platform operates in three distinct modes $M = \{M_1, M_2, M_3\}$:
1. **$M_1$ (Articulation):** Topic-based speaking exercises to develop argumentation and clear thought expression.
2. **$M_2$ (Language Practice):** AI-powered conversational tutoring adapted to a specific language and CEFR level ($L \in \{\text{A1, A2, B1, B2, C1, C2}\}$).
3. **$M_3$ (Presentation Rehearsal):** Structured practice for public speaking, including simulated Q&A. *(Deferred to later phases)*.

## 1.4 Target Personas
| Persona | Primary Need | Target Mode |
| :--- | :--- | :--- |
| University Student | Prepare for oral exams and discussions | $M_1$ |
| Language Learner | Improve spontaneous spoken proficiency | $M_2$ |
| Job Applicant | Articulate answers clearly in interviews | $M_1, M_2$ |
| Research Student | Rehearse presentations and defend ideas | $M_3$ |

## 1.5 Project Objectives
- **Product:** Provide private accounts, secure recording management, AI-generated structured feedback, and progress tracking.
- **Engineering:** Serve as a practical system-design project covering domain modeling, asynchronous processing, API design, and distributed-system failure handling.