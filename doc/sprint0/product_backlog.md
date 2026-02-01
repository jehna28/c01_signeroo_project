# Product Backlog

20–25 user stories with acceptance criteria

---

## Core Translation Features

### User Story 1
**As a Deaf user,** I want to input text so that my message can be translated into SASL.  

**Acceptance Criteria:**  
Given the user is on the homepage, when the user clicks the text input field, then the field becomes editable and displays typed input.

---

### User Story 2
**As a hearing user,** I want to record speech so that my spoken message can be translated into SASL.  

**Acceptance Criteria:**  
Given the user is on the homepage, when the user clicks the microphone button and speaks, then the speech is transcribed into editable text.

---

### User Story 3
**As a user,** I want to submit my input (text or speech) so that it is translated into SASL.  

**Acceptance Criteria:**  
Given text input exists, when the user submits the message, then a sign-language translation is generated and displayed.

---

### User Story 4
**As a user,** I want to see a loading indicator so that I know translation is in progress.  

**Acceptance Criteria:**  
Given a translation request is submitted, when translation is processing, then a loading message or animation is displayed.

---

### User Story 5
**As a user,** I want to select an emotion so that the translation reflects the intended tone.  

**Acceptance Criteria:**  
Given the user is preparing a message, when an emotion is selected, then the translation includes the chosen emotion.

---

## Speech Recording Controls

### User Story 6
**As a hearing user,** I want a visual cue during recording so that I know the microphone is active.  

**Acceptance Criteria:**  
Given the user is recording, when audio is being captured, then a visual indicator shows recording is active.

---

### User Story 7
**As a hearing user,** I want to pause recording so that I can continue speaking without restarting.  

**Acceptance Criteria:**  
Given the user is recording, when the user clicks pause, then recording pauses and previously recorded speech is preserved.

---

### User Story 8
**As a hearing user,** I want to cancel a recording so that I can stop the translation process.  

**Acceptance Criteria:**  
Given the user is recording, when the user clicks cancel, then recording stops and no transcription is saved.

---

### User Story 9
**As a hearing user,** I want to re-record my message so that I can fix mistakes.  

**Acceptance Criteria:**  
Given a transcription is displayed, when the user clicks re-record, then the transcription is cleared and recording restarts.

---

## Sign Language Output

### User Story 10
**As a Deaf user,** I want an avatar to display sign language so that I can visually understand the message.  

**Acceptance Criteria:**  
Given a translation is ready, when the user views the output, then an avatar displays SASL using hand gestures.

---

## Saved Translations & History

### User Story 11
**As a user,** I want to save translations so that I can access them later.  

**Acceptance Criteria:**  
Given a translation is displayed, when the user clicks save, then the translation is stored in their account.

---

### User Story 12
**As a logged-in user,** I want to view my saved translations so that I can replay them.  

**Acceptance Criteria:**  
Given the user is logged in, when they open saved translations, then a list of saved messages is shown.

---

### User Story 13
**As a logged-in user,** I want to delete or replay saved translations so that I can manage my saved content and reuse translations when needed.  

**Acceptance Criteria:**  
Given saved translations exist, when the user selects one, then options to replay or delete are available.

---

### User Story 14
**As a logged-in user,** I want to download translations so that I can access them offline.  

**Acceptance Criteria:**  
Given a translation is displayed, when the user clicks download, then the video is saved locally.

---

## Shortcuts & Efficiency

### User Story 15
**As a hearing user,** I want to select common phrases so that I can translate faster.  

**Acceptance Criteria:**  
Given the user is on the homepage, when a shortcut phrase is selected, then it is translated immediately.

---

## Authentication & Profile Management

### User Story 16
**As a new user,** I want to register so that I can save translations and personalize my experience.  

**Acceptance Criteria:**  
Given valid registration details, when the user submits the form, then an account is created and logged in.

---

### User Story 17
**As a registered user,** I want to view my profile details so that I can review my account information and settings.  

**Acceptance Criteria:**  
Given the user is logged in, when they open the profile page, then their account information is displayed.

---

### User Story 18
**As a registered user,** I want to edit my profile so that my information stays up to date.  

**Acceptance Criteria:**  
Given the profile page is open, when changes are saved, then updates persist across sessions.

---

## Informational Pages

### User Story 19
**As a visitor,** I want to understand what the app does so that I can decide whether to use it.  

**Acceptance Criteria:**  
Given the user is on the landing page, when they view the product section, then app purpose and usage are clearly explained.

---

### User Story 20
**As a user,** I want access to a help page so that I can learn how to use the app.  

**Acceptance Criteria:**  
Given the user navigates to Help, when the page loads, then instructions and guidelines are shown.

---

### User Story 21
**As a user,** I want to contact the team for support or feedback so that I can report issues, ask questions, or suggest improvements.  

**Acceptance Criteria:**  
Given the user opens the Contact page, when the page loads, then contact information and a message form are displayed.

---

## Guest Usage

### User Story 22
**As an unregistered user,** I want to translate messages without an account so that I can use the core functionality without creating an account.  

**Acceptance Criteria:**  
Given the user is not logged in, when they submit a message, then translation works but saving is disabled.

---
