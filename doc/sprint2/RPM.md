# Release Plan

Release Name: Release 2

## Release Objectives

### Smart Goal #1
- **Specific:** Implement speech input functionality which allows users to record a short audio message (10 seconds maximum) using their device microphone.
- **Measurable:** Users should be able to start and stop recording and successfully record a short message that's within 10 seconds. If microphone permissions are not granted, an appropriate error should be displayed. Users should also be able to play their recording to review and cancel a recording.
- **Achievable:** Achievable by using the MediaStream Recording API and MediaRecorder interface
- **Relevant:** Allows users to provide their message input through speech, which is an easy and natural communication method.
- **Time Bound:** To be completed and user tested by the end of Sprint 2.

### Smart Goal #2
- **Specific:** Implement speech to text conversion so that recorded messages can be converted into editable text for review and further processing.
- **Measurable:** After recording a message, users should be able to click a button to convert their audio into text (with 90%+ accuracy), which they can edit.
- **Achievable:** Achievable through Deepgram API for converting speech to text.
- **Relevant:** Converting speech to text allows further processing of the input message so it could be eventually translated. Allowing the user to edit helps improve accuracy and gives more freedom to users. 
- **Time Bound:** To be completed and user tested by the end of Sprint 2.

### Smart Goal #3
- **Specific:** Implement a flow which converts submitted input text into more accurate SASL gloss and generates the corresponding SASL translation video
- **Measurable:** When a user submits an input text, SASL gloss should be generated and stored in the database (on the backend). If the input is supported (ie. is present in the current database that we have), a SASL video composed of a series of sign language clips should be displayed to the user. An appropriate message should be shown if the translation cannot be generated.
- **Achievable:** Achievable using existing LLM integration for gloss generation (OpenRouter) along with access to SASL database.
- **Relevant:** This workflow is needed to convert user input to 	SASL translation, which is a core purpose of this app.
- **Time Bound:** To be completed and user tested by the end of Sprint 2.

### Smart Goal #4
- **Specific:** Partially implement the saved translations feature that allows users to view a list of translations with only the preview text displayed.
- **Measurable:** Users should be able to view a list of translations generated in the past 24 hours on their profile page. Each translation should display a preview of the input text and the date it was requested. Users should also be able to save selected translations for longer access. 
- **Achievable:** Achievable by simply retrieving the translation message records in the existing Supabase database. 
- **Relevant:** Allows users to quickly access their previous inputs.
- **Time Bound:** To be completed and user tested by the end of Sprint 2.


## Release Scope
### Included Features

1. **Recording:**

    a. Users are able to record a short message (10 seconds maximum) using their device microphone so that they’re able to easily and naturally give their input. The time limit is set to prevent overly long messages.
    
    b. An error message is shown if microphone access is not allowed so that there is clarity for the user

    c. Once successfully recorded, user is able to play their recording for review so that they can cancel proceeding with the recording and go back if they’re not satisfied
  
3. **Speech to Text Conversion:**

     a. User is able to convert their recording to text so that they are able to review their input and see a text version of their recording

     b. The converted text is editable to allow the user to modify and improve their message input

5. **Text to Gloss Conversion:**

   Please note that this functionality was implemented in the last sprint, but for this sprint, we refined the prompts further for better, more accurate results.

   a. Submitted input text is translated to SASL gloss and stored with the corresponding message in the database. This is important as the final SASL translations correspond to the gloss generated at this stage of the process.

7. **Play SASL Translation:**

   a. Once a user submits the input message (and it's converted to gloss in the backend only), a SASL translation is displayed in video format. For this sprint, this video is made up of multiple individual videos merged together in a sequence. This feature provides users with a visual sign language interpretation of the gloss.

   b. If the app is not able to generate a translation due to any limitations, a popup message is shown to communicate this to the user so that the user is not confused and there is clarity.

   Note: An SASL translation will be generated and displayed for only a limited number of user inputs for this sprint due to limitations in the database. We are in the process of working with the founder to properly set up the database to improve this functionality.

9. **List Saved Translations:** 

    a. Users are able to view a list of their translations for the past 24 hours through their profile page so that they can easily come back to their previous messages for quick translations.

    b. Users are able to save a given translation for longer than 24 hours by pressing the save button so that they don’t lose a translation that they want to keep for reasons like frequent use.

    Note: For this sprint, the list of saved translations only shows a preview of input text and the date that the translation was requested. The user is not able to play the SASL translation for a saved translation or delete saved translations yet. 


### Excluded Features
1. The feature to access the help page for support on how to use the app was excluded as the team decided to focus on core functionality for this sprint. It was decided that the Help page should be developed after the main features are fully implemented so that the page reflects the functionality accurately. For similar reasons, instructions for visitor users (not logged in) and the ability to contact the team for questions/feedback/etc. was also excluded for this sprint. 

2. The ability to replay SASL videos for saved translations was not implemented because in this sprint, we worked on generating and displaying SASL translations. Thus replaying them would be done in a future sprint so that it's easier to test and connect it with the existing logic.

3. The ability to download SASL translations is also excluded in this sprint for the same reason as above. It would make more sense to implement downloading SASL translations once the translations are actually generated.

4. In future sprints, we will continue to make the SASL translation feature better so that it is able to translate more diverse inputs. Currently, only few inputs are supported due to database limitations. This is a core feature that must be improved.

### Bug Fixes
No major bugs were resolved in this sprint. However, some high-impact issues were identified and planned for the upcoming sprint. Below are some smaller yet impactful fixes resolved in this sprint.

- **Fixed:** missing error handling when the microphone permissions are not enabled
  
  **Impact:** Users can now see an error message indicating them to enable mic permissions on browser to record a message

- **Fixed:** wrong button (discard and Record Again) showed up when the users selected “Type instead of Recording” feature even though they didn’t record speech in the first place
  
  **Impact:** Users are now seeing the correct button label (Cancel and Discard Message) with the proper behavior, and it takes them back to the previous page as expected.

### Non-Functional Requirements
- The API call to Deepgram for transcribing audio requests should be completed and returned within less than 5 seconds.
- The App should enforce the 10-second recording limit, where the recording is automatically stopped after 10 seconds to prevent any server timeouts.
- Users must be able to complete the main workflow (recording speech -> convert to editable text -> submit text -> see video translation, save translations, etc) with limited guidance.
- The user interface should be intuitive and accessible with proper navigation and layout structure (including readable fonts, high contrast, etc).


### Dependencies and Limitations
- Supabase: Main database which stores users, messages, gloss, and cache.
- Node / Express: Backend runtime and web framework
- OAuth Google: Alternative login and registration
- OpenRouter API: To access API for Text to Gloss conversion
- Deepgram API: Transcribes the audio recordings to text
- Ffmpeg: External library collection to create video translation

**Limitations:**
- Rate‑limit requests apply to the OpenRouter API, resulting in a **429: Too Many Requests error.** This prevents the message along with its gloss from being stored in the database, even though the backend flow on our end is correct.
- For this sprint, only words that already exist in the database (provided by the founder) have corresponding video sign language translations that can be displayed. Videos are not generated for the words missing from the database.
