# Signeroo by CoreDevs

## Iteration 1 - Review & Retrospect

- **When**: Sunday, February 15, 2026
- **Where**: Discord

## Process - Reflection

### Decisions That Turned Out Well

1. **Proactively Seek Clarifiction** – Rather than waiting for the next standup meeting to ask questions/bring up blockers, we were able to continuously progress by immediately raising concerns in the group chat
2. **Peer Code Reviews** – Ensuring at least one other team member reviewed code before merging a PR into develop allowed us to catch bugs early and keep everyone’s knowledge of the codebase consistent

### Decisions That Did Not Turn Out as Well as We Hoped

1. **Wait for the founder to share the dataset before starting the common phrases implementation** – This caused a delay as the founder has yet to share the dataset, forcing the implementation to be rushed towards the end of the sprint
2. **Create the sprint deliverables only after all the code has been implemented** – while this made it easier as we could base the deliverables on our final code, this caused us to cram the deliverables right before the end of the sprint

### Planned Changes

- **Move the 1st stand up meeting on the first week of a sprint to Friday 8pm** – Since the meeting would’ve originally been on Monday, when we haven’t made much progress since the Sprint Planning Meeting.
- **When creating a PR you must request a review from at least 2 team members** – one team member who has a good idea of what code you’re modifying/extending and one team member who has limited knowledge – Enables better contextual review from a member well-informed on the design and a member with a fresh perspective who can spot initial confusing logic or assumptions while spreading codebase knowledge
- **When making git commits, commit messages should follow an agreed-upon format (ex. prepending “fix:” and “feat:”)** – This makes the commit history more readable and consistent

## Product - Review

### Goals and/or Tasks That Were Met/Completed:

- Translate common phrases to temporary video of signing (see Dashboard and Demo screenshots)
- Landing page to guide user upon entering the app
  ![](./page-screenshots/landing.jpeg)
- Dashboard to access main features of app
  ![](./page-screenshots/dashboard.jpeg)
- User Login and Registration, including option to use Google OAuth
  ![](./page-screenshots/login.jpeg)
  ![](./page-screenshots/register.jpeg)
- Profile Page to view user account information
  ![](./page-screenshots/profile.jpeg)
- Demo page for guest users to interact with
  ![](./page-screenshots/demo.jpeg)
- Text Input Page to submit a message and an optional emotion for translation
  ![](./page-screenshots/text-input.jpeg)

### Goals And/or Tasks That Were Planned but Not Met/Completed:

- Collect dataset from founder for common phrases feature. This was delayed, so we were unable to use the intended dataset to convert common phrases into proper sign language videos/animations. Instead, we relied on an online dataset and implemented only a few common phrase examples.

## Meeting Highlights

Going into the next iteration, our main insights are:

- **Consistent and accessible communication** – use shared group chat to discuss async-friendly updates so no one is waiting for real-time meetings to catch up
- **Commit early and often** – avoid end-of-sprint crunches and promote parallel work to reduce bottlenecks
- **Thorough integration testing** – test frontend and backend interactions extensively to prevent further issues in later development
