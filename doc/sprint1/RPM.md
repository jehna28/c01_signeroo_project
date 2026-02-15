**Release Plan**

**Release Name: Release 1**

**Release Objectives**

**Smart Goal # 1**
- **Specific:** Implement user registration and login using email and password authentication as well as Google OAuth authentication. Store and display user information. 
- **Measurable:** User can successfully register with valid username/password and credentials are securely stored in Supabase. User can successfully log in with valid credentials. If the user enters an invalid credential, the appropriate error message is shown. Logged in users should be able to view and edit their personal information, which gets updated accordingly in the database.
- **Achievable:** Achievable through Supabase and Google OAuth Authentication, which have sufficient support/documentation. 
- **Relevant:** Registration is relevant to give users a personalized experience, save messages and other personal information.
- **Time Bound:** To be completed and user tested by the end of Sprint 1.

**Smart Goal # 2**
- **Specific:** Create an Input Page where users can submit a text message and optionally select an emotion, which are stored in Supabase and checked against the gloss_cache table. This is for logged in users.
- **Measurable:** All messages submitted by the user should be stored and visible in the Supabase database. Unique messages should be stored in gloss_cache.
- **Achievable:** Database supported through Supabase, and backend endpoints built using Node/Express.
- **Relevant:** Will serve as a foundation for text to gloss translation functionality.
- **Time Bound:** To be completed and user tested by the end of Sprint 1.

**Smart Goal # 3**
- **Specific:** Create a common phrases component which could be rendered on the Dashboard and Demo page. It includes common phrases, separated into categories, that the user can select and view the SASL translation for.
- **Measurable:** A user should be able to click on a predetermined common phrase, and as a result, be redirected to the Translation page which shows them the SASL translation.
- **Achievable:** Common phrases are mapped to pre-recorded translation videos, which makes it less complex to implement.
- **Relevant:** Provides immediate translation for commonly used phrases and creates a slow transition towards custom phrases for future sprints.
- **Time Bound:** To be completed and user tested by the end of Sprint 1.

**Smart Goal # 4**
- **Specific:** Create an intuitive and user friendly UI with consistent navigation and clear workflows. 
- **Measurable:** Users should be able to interact with core functionality and workflows such as Register, Login, selecting common phrases for translation, entering a message, etc. without errors. Limited guidance should be required. 
- **Achievable:** Frontend is organized well with reusable header, footer, and other components. 
- **Relevant:** Ensure positive user experience and compliance with non functional user requirements. 
- **Time Bound:** To be completed and user tested by the end of Sprint 1.


**Release Scope**
**Included Features**

1. **User Authentication (Login/Register):** Users are able to create an account and login using a username and a password which is securely stored. Alternatively, users may authenticate using their Google account through OAuth. The purpose of this feature is to differentiate access to features for registered versus unregistered users, as well as to personalize the app experience for logged in users. 

2. **Input Page:** Users can enter a message in a textbox and optionally select an intended emotion. Upon submission, the message and the selected emotion are sent to the backend. The purpose of this feature is to allow users to submit a message for translation and store it in the database for further processing. 

3. **Loading Indicator:** While a translation is being processed (for now, common phrases → SASL), a loading indicator is shown. The purpose of this feature is to keep users informed by providing visual feedback. 

4. **Common Phrases Translation:** On the dashboard page (and the guest user page), users can select one of the listed common phrases from one of the three categories: Greetings, Polite Phrases, and Basic Conversation. Once selected, the phrase is sent to the backend, which returns the translation video if it exists. The user is redirected to a translation page to view the result. The purpose of this feature is to allow faster translation for commonly used phrases without too many steps.

5. **Guest User Page:** A user who is not logged in or registered may experience an app demo by being able to select common phrases and view their translations. This feature reuses the common phrases component in the main dashboard. The purpose of this feature is to allow new or unauthenticated users to try out the application.

6. **Profile:** Registered users can view and update their personal information, such as their name and region. This supports a more personalized experience within the application.

7. **Landing Page:** This is the first page a user sees when they visit their website. It includes a basic overview of the website’s purpose and contains a header link to access the Demo page. It also includes a ‘Get Started →’ button which redirects users to the login page. The purpose of this feature is to introduce the app and guide users to next steps.

**Excluded Features**
1. The feature to record speech through a Microphone (with the purpose of being translated to text and eventually SASL) was excluded. Thus, all features related to audio input were also excluded, such as: 
- Visual cues to indicate an active microphone
- Re-record messages to fix mistakes 
- Cancel a recording to stop the translation process
- Pause recording and then continue when desired <br> <br>
These features were excluded this sprint as it is a more complex form of user input, and we choose text input for this sprint already.

2. The feature to access the help page for support on how to use the app was excluded as the team decided to focus on core functionality in the initial sprint. It was decided that the Help page should be developed after the main features are fully implemented so that the page reflects the functionality accurately. 

3. Another main feature which was excluded was the conversion of text input into gloss. Currently, a user may type their own input text but it is only stored in the database and there is no text to gloss conversion. This feature was excluded because it requires the implementation/integration of an LLM as well as extensive research into a suitable database, which is a learning curve and requires more time. It was decided that basic and core functionality should be implemented before getting to this stage. 

4. Since text to gloss functionality is not yet implemented, as a consequence, gloss to SASL translation is also not implemented. Thus, all features related to this feature, such as the avatar display while translation are also excluded. This feature is also something that requires access to a SASL signs database, which we are yet to receive from the founder.
Note: currently, the only translation process implemented is the conversion of pre-determined common phrases, directly mapping to a translation video. 

**Bug Fixes** <br>
As this is the first (initial) release, there were no bugs to include in this release. However, minor issues encountered during the development of each feature were resolved as part of the implementation process.

**Non-Functional Requirements**
- The API call for translating common phrases should complete and return results within less than 2 seconds
- The video for common phrases translation should be displayed and played for the user within less than 2 seconds
- The app should allow the user to complete main workflows such as login, registration, input text, translate common phrases, etc with limited guidance. Ensure the navigation and layout is intuitive.
- User credentials must be stored securely in the database using hashing
- UI should be consistent and accessible (readable fonts, sufficient contrast, etc.)

**Dependencies and Limitations**
- Supabase: Main database which stores users, messages, gloss, and cache.
- Node / Express:  Backend runtime and web framework
- OAuth Google: Alternative login and registration <br>
- OpenRouter API: To access API for Text to Gloss conversion <br>
<br> One limitation of this release is that translations show up for only some common phrases whose videos are pre-recorded.
