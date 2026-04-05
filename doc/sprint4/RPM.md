# Release Plan

Release Name: Release 4

## Release Objectives

### Smart Goal #1
- **Specific:** Replace stitched sign language video clips with a skeleton based avatar output.
- **Measurable:** Avatar videos should render and begin playback within 1-2 minutes for short inputs, with a smooth and continuous motion.
- **Achievable:** Implemented using MediaPipe and OpenCV with the existing video dataset as input
- **Relevant:** To comply with dataset restrictions and to improve visual consistency and user experience
- **Time Bound:** By end of sprint 4.

### Smart Goal #2
- **Specific:** Improve overall user interface by refactoring layout, navigation (back buttons), as well as visually appealing and intuitive design across all pages.
- **Measurable:** Users can complete the full workflow (speech → text → translation → playback) without external guidance and minimal navigation difficulties.
- **Achievable:** Achievable by making UI improvements to existing frontend components.
- **Relevant:** Enhances usability and over user satisfaction.
- **Time Bound:** By end of sprint 4.

### Smart Goal #3
- **Specific:** Add a Contact Us page and About page to improve user communication with the team, and to provide context behind the application
- **Measurable:** Users can successfully submit messages through the contact form, and new users can understand the app’s purpose and usage from the About page.
- **Achievable:** By using existing frontend components and email services used earlier.
- **Relevant:** Improves transparency and onboarding experience for users.
- **Time Bound:** End of sprint 4.


## Release Scope
### Included Features

1. **Contact Us Page**
   
    a. Description: A dedicated page which allows users to contact the developers of the app via an email or built-in form. 

    b. Purpose: To enable users to report issues, ask questions, or provide feedback easily in order to improve communication between the user and the team.

2. **Avatar Display of Sign Language**

     a. Description: A visual avatar that performs sign language gestures based on user input. In previous sprints, the sign language output was a video composed of individual clips from the provided dataset, stitched together. This sprint, we improved the feature by generating a smoother, more continuous skeleton-based video output and making it more consistent with the rest of the UI.

     b. Purpose: In order to give a more smooth and visually consistent sign language output. Additionally, we are not permitted to display the original dataset clips in the final product, according to instructions given by the organization.

3. **About Page**

    a. Description: A page that provides information about the project and its mission, as well as an overview of how to use the app.
  
    b. Purpose: To give users context about the application, its purpose, and to teach new users on how to use the app.

4. **Better UI**
   
    a. Description: Improvements to layout, colors, spacing, and overall design across multiple pages for a more polished interface.
  
    b. Purpose: To enhance user experience by making the app more visually appealing, intuitive, and easier to use.

5. **Navigation (back buttons)**

    a. Description: Back buttons added across relevant pages to allow users to return to previous screens easily.
  
    b. Purpose: To improve usability and navigation flow, ensuring users don’t get stuck and can move through the app smoothly.




### Excluded Features
There were no excluded features for this sprint as the project is complete.

### Bug Fixes:
There were no bug fixes for this sprint.


### Non-Functional Requirements
- The API call to Deepgram for transcribing audio requests should be completed and returned within less than 5 seconds.
- The App should enforce the 10-second recording limit, where the recording is automatically stopped after 10 seconds to prevent any server timeouts.
- Users must be able to complete the main workflow (recording speech -> convert to editable text -> submit text -> see video translation, save translations -> replay or unsaved saved translations) with limited guidance.
- The user interface should be intuitive, responsive(mobile-friendly) and accessible with proper navigation and layout structure (including readable fonts, high contrast, etc).
- Password reset emails should be sent to the user’s email account within 2 minutes of the request being submitted.
- Password reset links should expire within 15 minutes to maintain security and prevent any unauthorized access.
- Test coverage for backend controllers and frontend components unit tests should be maintained between 70% and 90%.
- The generated sign language video (avatar output) for short input messages should render and begin playback within 1-2 minutes.

### Dependencies and Limitations
- Supabase: Main database which stores users, messages, gloss, and cache.
- Node / Express: Backend runtime and web framework
- OAuth Google: Alternative login and registration
- OpenRouter API: To access API for Text to Gloss conversion
- Deepgram API: Transcribes the audio recordings to text
- Ffmpeg: External library collection to create video translation
- Wavesurfer.js: Audio playback library used for recording audio and displaying waveform.
- Vitest: Unit testing framework for backend and frontend tests
- JSDOM: simulates a browser environment for testing React components
- React Testing Library: Provides utilities for testing React components
- Nodemailer: Email service used for sending password reset emails
- OpenCV: Used for reading, processing, and writing video frames for avatar generation
- MediaPipe: Used for detecting pose, hand and face landmarks to generate skeleton avatar output


**Limitations:**
- Rate‑limit requests apply to the OpenRouter API, resulting in a 429: Too Many Requests error. This prevents the message along with its gloss from being stored in the database, even though the backend flow on our end is correct.
- Only words that already exist in the database (provided by the founder) have corresponding video sign language translations that can be displayed. Videos are not generated for the words missing from the database.
- Password reset testing was done using a shared test email. Too many reset attempts from all the developers triggered "too many failed attempts" errors, thus we had to create separate email accounts for each of us to test the reset password functionality.
