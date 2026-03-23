# Signeroo by CoreDevs

## Iteration 3 - Review & Retrospect

- **When**: Sunday, March 22, 2026
- **Where**: Discord

## Process - Reflection

### Decisions That Turned Out Well

1. **Encouraging more comments while reviewing PRs** – The increased use of comments on PRs improved code quality by catching issues early and enabled team members to clarify necessary changes easier.
2. **Maintain ongoing communication** – By raising questions and blockers as they arose in the group chat instead of waiting for the next standup, we were able to keep work moving continuously.


### Decisions That Did Not Turn Out as Well as We Hoped

1. **Not identifying the critical path early** – A high risk story on the critical path was not broken down into smaller stories at the start of the sprint, which contributed to bottlenecks and inefficient sequencing of work.
2. **Not factoring unit tests into Jira planning** – This led to unit testing being postponed until the very end of the sprint, creating last-minute pressure.

### Planned Changes

- **Plan ahead for story dependencies** – During the Sprint Planning Meeting, anticipate the critical path ahead of time and ensure our stories don’t create any bottlenecks – This was because we had one story this sprint that had many dependencies, causing a delay in its development and the overall project workflow.

## Product - Review

### Goals and/or Tasks That Were Met/Completed:

- **Support mobile view:** All pages are well-formated for small devices.
![](./page-screenshots/ss-1.png)

- **Save and unsave video translations:** Implemented backend logic to save and unsave previous video translations.
![](./page-screenshots/ss-2.png)

- **Edit profile – Reset password:** Allow users to change their password. Users receive a link to reset their password from their registered email.
![](./page-screenshots/ss-3_1.png)
![](./page-screenshots/ss-3_2.png)
![](./page-screenshots/ss-3_3.png)

- **Help and Support page:** Area for users to see Frequently Asked Questions.
![](./page-screenshots/ss-4.png)

- **Option to re-record message:** After recording a message, users can redo their recording.
![](./page-screenshots/ss-5.png)

- **Visual cue while recording speech:** While recording a message, users can see the time elapsed until their recording stops (max limit is 10 seconds).
![](./page-screenshots/ss-6.png)

- **Error dialog if speech recording was unable to be converted to text:** If the user doesn't say anything or gibberish, the user doesn't proceed to the next step, displaying an error.
![](./page-screenshots/ss-7.png)


### Goals And/or Tasks That Were Planned but Not Met/Completed:

- **Additional UI improvements (dark mode, more buttons for clearer navigation)** – While we had planned for these improvements, we didn’t have enough time within the sprint to get to them.

## Meeting Highlights

Going into the next iteration, our main insights are:

- **Promote active PR discussions** – Team members should leave comments on pull requests early to catch issues sooner and improve feedback for everyone.
- **Plan for dependencies and bottlenecks** – Identify stories with multiple dependencies ahead of time to prevent delay and keep the workflow smooth.
