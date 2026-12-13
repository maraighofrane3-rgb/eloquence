# 2. Functional Requirements

This document defines the functional requirements (FR) for the Minimum Viable Product (MVP). 

## 2.1 Authentication and Account Management
| ID | Requirement | Priority |
| :--- | :--- | :--- |
| **FR-001** | The system SHALL allow a user to register using an email and password. | Must |
| **FR-002** | The system SHALL allow an authenticated user to log in and obtain a session token. | Must |
| **FR-003** | The system SHALL allow users to log out and invalidate their session. | Must |
| **FR-004** | The system SHALL allow users to reset forgotten passwords via a secure, time-limited token. | Must |
| **FR-005** | The system SHALL allow users to view and update their profile preferences. | Must |
| **FR-007** | The system SHALL allow users to request permanent account and data deletion. | Must |
| **FR-008** | The system SHALL enforce strict isolation: $\forall \text{resource } r, \text{access}(u, r) \iff \text{owner}(r) = u$. | Must |

## 2.2 Articulation Mode ($M_1$)
| ID | Requirement | Priority |
| :--- | :--- | :--- |
| **FR-010** | The user SHALL be able to select a topic from a randomly generated list or enter a custom topic. | Must |
| **FR-013** | The user SHALL be able to select a speaking duration $t \in \{30s, 1m, 2m, 5m, 15m\}$. | Must |
| **FR-015** | The user SHALL be able to start, pause, and stop recording using the browser microphone. | Must |
| **FR-018** | The system SHALL save the recording metadata and binary data under the authenticated user's account. | Must |
| **FR-019** | The system SHALL generate a text transcript from the submitted audio recording. | Must |
| **FR-021** | The system SHALL generate a structured report containing strengths, weaknesses, and recommendations. | Must |

## 2.3 Recording and Session Management
| ID | Requirement | Priority |
| :--- | :--- | :--- |
| **FR-060** | Every recording SHALL be strictly associated with exactly one speaking session. | Must |
| **FR-062** | Users SHALL be able to list their historical sessions, filtered by date and mode. | Must |
| **FR-064** | Users SHALL be able to play back their recordings via a secure, short-lived URL. | Must |
| **FR-067** | The system SHALL display the real-time processing status of an asynchronous analysis job. | Must |
| **FR-068** | The system SHALL handle failed analysis jobs gracefully without deleting the original recording. | Must |