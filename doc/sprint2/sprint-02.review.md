# Signeroo by CoreDevs

## Iteration 2 - Review & Retrospect

- **When**: Sunday, March 8, 2026
- **Where**: Discord

## Process - Reflection

### Decisions That Turned Out Well

1. **Sharing implementation details and blockers in the group chat** – Team members continued to communicate progress and issues asynchronously in the shared Discord chat, enabling problems to be addressed quickly and keep everyone aware of the current development progress.
2. **Adding two reviewers for each pull request (PR) on GitHub** – By adding reviewers who were familiar with or involved in the feature being implemented or modified, they helped catch potential errors, remove unnecessary code, and provide constructive feedback before merging changes. This improved code quality and ensured multiple team members reviewed important updates.

### Decisions That Did Not Turn Out as Well as We Hoped

1. **Uneven distribution of work near the end of the sprint** – Some tasks took longer than initially expected, which resulted in a few team members completing multiple tasks close to the end of sprint. More frequent progress check-ins during the sprint could help redistribute work earlier if needed.

2. **Some pull requests became larger than expected before review** – In some cases, features were developed for an extended period before opening a PR. This resulted in larger code changes that were harder to review thoroughly. Creating smaller and more frequent PRs could improve reviews in future iterations.

### Planned Changes

- **Assign all tasks and story points (for user stories and subtasks) on the first day of the sprint** – Delaying and updating story points mid-sprint caused fluctuations in the burndown chart, making it difficult to accurately track sprint progress and assess whether the team was on schedule.
- **Encourage smaller and more frequent pull requests** – By opening PRs earlier in the development process, reviews can happen more quickly and reviewers can provide feedback on smaller, easier-to-review changes.
- **Begin testing integrated features earlier in the sprint** – Instead of waiting until most components are completed, we plan to test interactions between the frontend and backend earlier to catch integration issues sooner.

## Product - Review

### Goals and/or Tasks That Were Met/Completed:

- **Audio Recording**: Allow a user to record their speech (with max 10-sec limit) and preview the recording.
  ![](./page-screenshots/record-audio.png)
  ![](./page-screenshots/audio-recording.png)
- **Cancel recording**: Allow the user to discard a recording and re-record.
- **Speech-to-text**: The recorded speech is converted to an editable text to review, and edit any mistakes before submitting.
  ![](./page-screenshots/edit-text.png)
- **Backend gloss-to-video translation**: Complete pipeline (text → gloss → video fetching → stitching → upload)
  ![](./page-screenshots/gloss-to-video-translation.png)
  ![](./page-screenshots/sign-output-video.png)
- **Saved-Translations page**: Allow the user to save messages and view their saved and recent messages. Unsaved Messages are no longer shown after 24 hours.
  ![](./page-screenshots/save-translations.png)
- **Design patterns**: Refactored translation flow using Chain of Responsibility and Factory patterns.

### Goals And/or Tasks That Were Planned but Not Met/Completed:

- **Database setup for SASL gloss videos** – Our initial plan was to have the database set up by the founder of Deaftouch this sprint. However, he experienced issues setting up the database. As such, while we’ve implemented a temporary solution to manually upload some of the videos to Supabase, completing the full database setup with the founder will be prioritized in the next sprint.

## Meeting Highlights

Going into the next iteration, our main insights are:

- **Address carryover bugs first** – Prioritize resolving unresolved issues from previous sprints before introducing new complex features.
- **Distribute work evenly across the sprint** – Assign tasks earlier and more evenly to prevent workload bottlenecks near the deadline.
- **Maintain real-time Jira updates** – Consistently update tasks and progress in Jira to ensure accurate tracking and team visibility throughout the sprint.
