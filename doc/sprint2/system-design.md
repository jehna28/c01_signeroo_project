# System Design Document

## CRC Cards

### 1. `frontend/src`

|                          | App (`App.jsx`)                                                                                                                                       |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | App                                                                                                                                                  |
| **Parent Class**         | None                                                                                                                                                 |
| **Subclasses**           | None                                                                                                                                                 |
| **Responsibilities**     | - Define main application routes <br> - Manage global authentication state (user + token) <br> - Store token in localStorage/session <br> - Pass authentication success handlers to Login and Registration pages <br> - Protect authenticated routes if implemented <br> - Render main application structure |
| **Collaborators**        | - Login page <br> - Registration page <br> - React Router (`Routes`, `Route`, `Navigate`) <br> - Browser storage (`localStorage`) |

|                          | Main Entry (`main.jsx`)                                                                                                                              |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | main                                                                                                                                                 |
| **Parent Class**         | None                                                                                                                                                 |
| **Subclasses**           | None                                                                                                                                                 |
| **Responsibilities**     | - Entry point of React application <br> - Render root React component into DOM <br> - Wrap App with required providers (Router, StrictMode etc.) <br> - Initialize application |
| **Collaborators**        | - App.jsx <br> - ReactDOM <br> - Browser DOM root element |



### 2. API Clients (`frontend/src/api`)

|                          | Auth API Client (`auth.js`)                                                                                                                          |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | auth                                                                                                                                                 |
| **Parent Class**         | None                                                                                                                                                 |
| **Subclasses**           | None                                                                                                                                                 |
| **Responsibilities**     | - Store backend base API URL <br> - Send registration requests to backend <br> - Send login requests to backend <br> - Send Google OAuth authentication data <br> - Handle API responses and errors <br> - Return parsed JSON data to frontend components <br> - Provide reusable authentication request functions |
| **Collaborators**        | - Login page <br> - Registration page <br> - Fetch API / Axios <br> - Backend auth routes |

|                          | Translation API Client (`translation.js`)                                                                                                                         |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | translation                                                                                                                                                       |
| **Parent Class**         | None                                                                                                                                                              |
| **Subclasses**           | None                                                                                                                                                              |
| **Responsibilities**     | - Call backend `translate` endpoint to translate given message <br> - Call backend `messages` endpoint to save message and translation <br> - Parse JSON response |
| **Collaborators**        | - `MessageController` <br> - `TranslationController`                                                                                                              |

|                       | Common Phrases API Client (`common-phrases.js`)                                                                                               |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| **Class/Common Name** | common-phrases                                                                                                                                |
| **Parent Class**      | None                                                                                                                                          |
| **Subclasses**        | None                                                                                                                                          |
| **Responsibilities**  | - Call backend endpoint to fetch categories of common phrases <br> - Call backend endpoint to fetch common phrases <br> - Parse JSON response |
| **Collaborators**     | - `CommonPhraseController`                                                                                                                    |

|                          | Profile API Client (`profile-data.js`)                                                                                                                         |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | profile-data                                                                                                                                                       |
| **Parent Class**         | None                                                                                                                                                              |
| **Subclasses**           | None                                                                                                                                                              |
| **Responsibilities**     | - Store backend API base URL <br> - Send requests to `ProfileController` to update user profile information <br> - Send requests to get profile details for the logged-in user |
| **Collaborators**        | - `ProfileController` <br> - `profile`                                                                                                              |

|                          | Saved Translation API Client (`saved-translations.js`)                                                                                                                         |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | saved-translations                                                                                                                                                       |
| **Parent Class**         | None                                                                                                                                                              |
| **Subclasses**           | None                                                                                                                                                              |
| **Responsibilities**     | - Store backend API base URL <br> - Send requests to `SavedTransController` to get saved translations and recent translations for logged-in users <br> - Send requests to mark a particular message as saved with a boolean variable in database for the logged-in user |
| **Collaborators**        | - `SavedTransController` <br> - `saved-translation`                                                                                                              |

|                          | Speech API Client (`speech.js`)                                                                                                                         |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | speech                                                                                                                                                       |
| **Parent Class**         | None                                                                                                                                                              |
| **Subclasses**           | None                                                                                                                                                              |
| **Responsibilities**     | - Recieves the recorded audio in the browser <br> - Sends it to backend via POST request to 'speech' endpoint <br> - Waits for backend 'speech' endpoint to return transcript response and returns it to frontend |
| **Collaborators**        | - `/backend/routes/speech.js` <br> - `Record.jsx`                                                                                                              |

### 3. Components (`frontend/src/components`)

|                          | Page Header (`PageHeader.jsx`)                                                                                                              |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | PageHeader                                                                                                                                       |
| **Parent Class**         | None                                                                                                                                                  |
| **Subclasses**           | None                                                                                                                                                  |
| **Responsibilities**     | - Render application name, description, help icon, user icon <br> - Provide and render a consistent header section of pages |
| **Collaborators**        | - `Dashboard` <br> - `TextInput` <br> -react-router-dom                                                                                               |

|                          | Common Phrases (`CommonPhrases.jsx`)                                                                                         |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | CommonPhrases                                                                                                                |
| **Parent Class**         | None                                                                                                                         |
| **Subclasses**           | None                                                                                                                         |
| **Responsibilities**     | - Provide UI for interaction with common phrases <br> - Navigate to translation page on selecting common phrase to translate |
| **Collaborators**        | - `CommonPhraseContext` <br> - `Translation` <br> - `LoadingDialog` <br> - `StatusDialog` <br> - `translation.service` <br> - React Router                                                                                 |

|                          | Header (`Header.jsx`)                                                                                         |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | Header                                                                                                                |
| **Parent Class**         | None                                                                                                                         |
| **Subclasses**           | None                                                                                                                         |
| **Responsibilities**     | - Display navigation links to main pages (Support, Product, Demo, Contact, About) <br> - Display Login, Register links when the user is not logged in <br> - Display dashboard link and Logout button when the user is logged in <br> - Redirect guest users to Landing page <br> - Redirect logged-in users to Dashboard page
| **Collaborators**        | - `App`   <br> - react-router-dom                                                                               |

|                          | Footer (`Footer.jsx`)                                                                                         |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | Footer                                                                                                               |
| **Parent Class**         | None                                                                                                                         |
| **Subclasses**           | None                                                                                                                         |
| **Responsibilities**     | - Display quick navigation links to main pages (Support, Product, Contact, About) <br> - Redirect users to appropriate routes when quick links are clicked <br> - Logo link should redirect guest users to Landing page <br> - Logo link should redirect logged-in users to Dashboard <br> - (Future Enhancement) provide access to external social media pages (instagram, linkedin, facebook) via icons
| **Collaborators**        | - `App`             <br> - react-router-dom                                                                     |

|                          | Spinner (`Spinner.jsx`)                                                                                         |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | Spinner                                                                                                               |
| **Parent Class**         | None                                                                                                                         |
| **Subclasses**           | None                                                                                                                         |
| **Responsibilities**     | - Render a loading spinner (reusable) <br> - Supports different sizes through Props
| **Collaborators**        | - `LoadingDialog`                                                                     |

|                          | SavedTranslationContainer (`SavedTranslationContainer.jsx`)                                                                                         |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | SavedTranslationContainer                                                                                                               |
| **Parent Class**         | None                                                                                                                         |
| **Subclasses**           | None                                                                                                                         |
| **Responsibilities**     | - Displays the UI container representing the date of translation, the message, and the edit, view and delete buttons <br> - Handle button click for saving message
| **Collaborators**        | - `SavedTranslations`                                                                     |

|                          | Loading Dialog (`LoadingDialog.jsx`)                                                                                         |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | LoadingDialog                                                                                                               |
| **Parent Class**         | None                                                                                                                         |
| **Subclasses**           | None                                                                                                                         |
| **Responsibilities**     | - Display overlay dialog with loading spinner and message <br> - Block user interaction during async operations <br> - Accept customizable loading message via props
| **Collaborators**        | - `Spinner` <br> - `TextInput` <br> - `CommonPhrases`                                                                     |

|                          | Status Dialog (`StatusDialog.jsx`)                                                                                         |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | StatusDialog                                                                                                               |
| **Parent Class**         | None                                                                                                                         |
| **Subclasses**           | None                                                                                                                         |
| **Responsibilities**     | - Display overlay dialog with status/error message <br> - Provide close button to dismiss dialog <br> - Conditionally render based on message prop
| **Collaborators**        | - `TextInput` <br> - `CommonPhrases`                                                                     |

### 4. Context (`frontend/src/context`)

|                          | Common Phrase Context (`CommonPhraseContext.jsx`)                                                                                                                  |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Class/Component Name** | CommonPhraseContext                                                                                                                                                |
| **Parent Class**         | None                                                                                                                                                               |
| **Subclasses**           | None                                                                                                                                                               |
| **Responsibilities**     | - Provide common phrase categories and phrases to the app <br> - Load categories and phrases from API clients on mount <br> - Store mapping of category to phrases |
| **Collaborators**        | - `common-phrases`                                                                                                                                                 |

### 5. Pages (`frontend/src/pages`)

|                          | Dashboard Page (`Dashboard.jsx`)                                                                                                                      |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | Dashboard                                                                                                                                             |
| **Parent Class**         | None                                                                                                                                                  |
| **Subclasses**           | None                                                                                                                                                  |
| **Responsibilities**     | - Render the main translator dashboard page <br> - Provide navigation to common phrases, text translation, speech translation, and saved translations |
| **Collaborators**        | - `PageHeader` <br> - `CommonPhrases` <br> - react-router-dom                                                                                    |

|                          | Text Input Page (`TextInput.jsx`)                                                                                                                                         |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | TextInput                                                                                                                                                                 |
| **Parent Class**         | None                                                                                                                                                                      |
| **Subclasses**           | None                                                                                                                                                                      |
| **Responsibilities**     | - Display text input form and emotion options <br> - Allow users to input a message as text and select an emotion <br> - Send text and emotion for translation and saving |
| **Collaborators**        | - `PageHeader` <br> - `LoadingDialog` <br> - `StatusDialog` <br> - `translation` (API) <br> - `translation.service` <br> - React Router                                                                                                                                  |

|                          | Registration Page (`Registration.jsx`)                                                                                                               |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | Registration                                                                                                                                        |
| **Parent Class**         | None                                                                                                                                                 |
| **Subclasses**           | None                                                                                                                                                 |
| **Responsibilities**     | - Render user registration form (firstname, lastname, email, region, username, password) <br> - Capture and manage form input using React state <br> - Validate required fields before submission <br> - Send registration data to backend via auth API <br> - Display loading state during registration <br> - Display error messages from backend <br> - Handle successful registration and authentication token storage via callback <br> - Provide navigation link to Login page <br> - Maintain consistent UI spacing and layout for registration box |
| **Collaborators**        | - auth API (`frontend/src/api/auth.js`) <br> - App (handles authentication state + token storage) <br> - React (`useState`) <br> - React Router (`Link`) |

|                          | Login Page (`Login.jsx`)                                                                                                                             |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | Login                                                                                                                                                 |
| **Parent Class**         | None                                                                                                                                                 |
| **Subclasses**           | None                                                                                                                                                 |
| **Responsibilities**     | - Render login form (email/username + password) <br> - Capture user credentials using state <br> - Send login request to backend authentication endpoint <br> - Handle Google OAuth login flow <br> - Display authentication errors and loading state <br> - Store returned JWT token and user data on success <br> - Redirect authenticated users to dashboard/home <br> - Provide navigation link to Registration page |
| **Collaborators**        | - auth API (`frontend/src/api/auth.js`) <br> - App (authentication handler) <br> - React Router <br> - Google OAuth provider <br> - React (`useState`) |

|                          | Translation Page (`Translation.jsx`)                                                                                         |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | Translation                                                                                                                  |
| **Parent Class**         | None                                                                                                                         |
| **Subclasses**           | None                                                                                                                         |
| **Responsibilities**     | - Receive video URL and text from navigation state <br> - Display translated signing video with controls <br> - Display original text message <br> - Handle error state when no video URL provided |
| **Collaborators**        | - `PageHeader` <br> - React Router (`useLocation`, `useNavigate`)                                                                                        |

|                          | Landing Page (`Landing.jsx`)                                                                                         |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | Landing                                                                                                                  |
| **Parent Class**         | None                                                                                                                         |
| **Subclasses**           | None                                                                                                                         |
| **Responsibilities**     | - Renders the main Landing page layout <br> - Provide access to the Login page for users not signed in via a “Get Started” button |
| **Collaborators**        | - `App` <br> -`Login`                                                                                        |

|                          | Profile Page (`Profile.jsx`)                                                                                         |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | Profile                                                                                                                  |
| **Parent Class**         | None                                                                                                                         |
| **Subclasses**           | None                                                                                                                         |
| **Responsibilities**     | - Renders the main Profile page layout <br> - Displays information of the currently logged-in user <br> - Allows the user to update and store profile details including firstname, lastname, region, and avatar. <br> - Provide access to support page via a help icon <br> - (Future Enhancement) Provide users access to the Saved Translations page to view and replay their saved translations. <br> - (Future Enhancement) Redirect users to a page to change their password|
| **Collaborators**        | - `App` <br> -`profile-data` <br> - `Support`                                                                                        |

|                          | Saved Translations (`SavedTranslations.jsx`)                                                                                         |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | SavedTranslations                                                                                                                  |
| **Parent Class**         | None                                                                                                                         |
| **Subclasses**           | None                                                                                                                         |
| **Responsibilities**     | - Renders the main SavedTranslations page layout <br> - Displays the recent translations & saved translations <br> - Allows the user to save the translation. <br> - (Future Enhancement) allow the user to view translation video and delete the translation |
| **Collaborators**        | - `App` <br> -`saved-translations` <br> - `SavedTranslationContainer`                                                                                        |

|                          | Guest User (`GuestUser.jsx`)                                                                                         |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | Profile                                                                                                                  |
| **Parent Class**         | None                                                                                                                         |
| **Subclasses**           | None                                                                                                                         |
| **Responsibilities**     | - Displays a heading and description encouraging the user to try the app demo without signing in <br> - Renders the Common Phrases component. <br> - Provides a Link to Registration page for full app experience.|
| **Collaborators**        | - `App` <br> -`React Router (Link)` <br> - `Common Phrases Component`                                                                                        |

|                          | Record Page (`Record.jsx`)                                                                                         |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | Record                                                                                                                  |
| **Parent Class**         | None                                                                                                                         |
| **Subclasses**           | None                                                                                                                         |
| **Responsibilities**     | - Renders a button that allows the user to record speech <br> - Renders an audio card and waveform that allows the user to preview the recorded audio. <br> - Allows the user to submit the recorded audio to be converted into text.|
| **Collaborators**        | - `MediaStream Recording API` <br> -`React Router (useNavigate)` <br> - `speech` (API)                                                                                        |


### 6. Services (`frontend/src/services`)

|                          | Translation Service (`translation.service.js`)                                                                                         |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | translation.service                                                                                                                  |
| **Parent Class**         | None                                                                                                                         |
| **Subclasses**           | None                                                                                                                         |
| **Responsibilities**     | - Preload video from URL to ensure smooth playback <br> - Handle video loading promises and errors <br> - Coordinate translation API calls and video preloading <br> - Return translation data with preloaded video|
| **Collaborators**        | - `translation` (API) <br> - Browser DOM (video element)                                                                                        |

### 7. Controllers (`backend/controllers`)

|                          | Auth Controller (`AuthController.js`)                                                                                                               |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Class Name**           | AuthController                                                                                                                                      |
| **Parent Class**         | None                                                                                                                                               |
| **Subclasses**           | None                                                                                                                                               |
| **Responsibilities**     | - Handle user registration requests <br> - Validate required user fields <br> - Hash user passwords securely <br> - Create new user records in Supabase database <br> - Handle login authentication <br> - Verify user credentials <br> - Generate JWT tokens for authenticated users <br> - Handle Google OAuth login/registration <br> - Extract firstname, lastname, email from Google users <br> - Create user if Google user does not exist <br> - Return authenticated user data and token <br> - Handle API errors and send responses |
| **Collaborators**        | - Supabase client <br> - JWT library <br> - bcrypt (password hashing) <br> - auth routes <br> - frontend auth API |

|                      | Common Phrase Controller (`CommonPhraseController.js`)                                                                                                                                                                 |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Class Name**       | CommonPhraseController                                                                                                                                                                                                 |
| **Parent Class**     | None                                                                                                                                                                                                                   |
| **Subclasses**       | None                                                                                                                                                                                                                   |
| **Responsibilities** | - Handle HTTP requests for common phrase categories and phrases <br> - Validate request payloads for add category/phrase <br> - Map service errors to HTTP responses <br> - Return category and phrase data to clients |
| **Collaborators**    | - `CommonPhraseService` <br> - `AppErrors`                                                                                                                                                                             |

|                      | Translation Controller (`TranslationController.js`)                                                                                                               |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Class Name**       | TranslationController                                                                                                                                             |
| **Parent Class**     | None                                                                                                                                                              |
| **Subclasses**       | None                                                                                                                                                              |
| **Responsibilities** | - Handle HTTP requests for translation <br> - Validate translation input <br> - Map service errors to HTTP responses <br> - Return translation results to clients |
| **Collaborators**    | - `TranslationService` <br> - `NotFoundError`                                                                                                                     |

|                      | Profile Controller (`ProfileController.js`)                                                                                                               |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Class Name**       | ProfileController                                                                                                                                             |
| **Parent Class**     | None                                                                                                                                                              |
| **Subclasses**       | None                                                                                                                                                              |
| **Responsibilities** | - Handle HTTP requests (patch, get) for profile <br> - Get profile details for logged-in users from Supabase database <br> - Updates profile data directly in the database <br> - Handle API responses and errors |
| **Collaborators**    | - Supabase <br> - `profile-data`                                                                                                                     |

|                      | Saved Translation Controller (`SavedTransController.js`)                                                                                                               |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Class Name**       | SavedTransController                                                                                                                                             |
| **Parent Class**     | None                                                                                                                                                              |
| **Subclasses**       | None                                                                                                                                                              |
| **Responsibilities** | - Handle HTTP requests (patch, get) for savedTranslation <br> - Get saved and recent translations for logged-in users from Supabase database <br> - Update and marks the message as saved in supabase to ensure saved messages are displayed under that section <br> - Handle API responses and errors |
| **Collaborators**    | - Supabase <br> - `saved-translation`                                                                                                                     |

|                      | Speech Controller (`SpeechController.js`)                                                                                                               |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Class Name**       | SpeechController                                                                                                                                             |
| **Parent Class**     | None                                                                                                                                                              |
| **Subclasses**       | None                                                                                                                                                              |
| **Responsibilities** | - Handle HTTP requests from frontend to transcribe audio <br> - Calls transcribeAudio function from Speech Service <br> - Returns JSON response with the transcript |
| **Collaborators**    | - SpeechService

### 8. Models (`backend/models`)

|                      | Common Phrase Model (`CommonPhrase.js`)                                                |
| -------------------- | -------------------------------------------------------------------------------------- |
| **Class Name**       | CommonPhrase                                                                           |
| **Parent Class**     | None                                                                                   |
| **Subclasses**       | None                                                                                   |
| **Responsibilities** | - Represent a common phrase domain entity <br> - Store phrase, category, and video URL |
| **Collaborators**    | None                                                                                   |

### 9. Repositories (`backend/repositories`)

|                      | Common Phrase Repository (`CommonPhraseRepository.js`)                                                                                 |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| **Class Name**       | CommonPhraseRepository                                                                                                                 |
| **Parent Class**     | None                                                                                                                                   |
| **Subclasses**       | None                                                                                                                                   |
| **Responsibilities** | - Persist and retrieve categories and phrases <br> - Convert DB rows to domain objects <br> - Fetch public URLs for stored videos <br> |
| **Collaborators**    | - Supabase client <br> - Supabase storage <br> - `CommonPhrase` <br> - `NotFoundError` <br> - `DatabaseError`                          |

|                      | Gloss Video Repository (`GlossVideoRepository.js`)                                                                                 |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| **Class Name**       | GlossVideoRepository                                                                                                                 |
| **Parent Class**     | None                                                                                                                                   |
| **Subclasses**       | None                                                                                                                                   |
| **Responsibilities** | - Fetch public URLs for gloss signing videos by language <br> - Fetch public URLs for translation videos by file name <br> - Upload translation videos to Supabase storage <br> - Remove gloss videos from storage <br> - Check file existence before operations |
| **Collaborators**    | - Supabase client <br> - Supabase storage <br> - `NotFoundError` <br> - `DatabaseError`

### 10. Routes (`backend/routes`)

|                          | Auth Routes (`auth.js`)                                                                                                                             |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Module Name**          | auth                                                                                                                                               |
| **Parent Class**         | None                                                                                                                                               |
| **Subclasses**           | None                                                                                                                                               |
| **Responsibilities**     | - Define authentication endpoints: POST /register, POST /login, POST /google-auth (if implemented) <br> - Route incoming requests to AuthController <br> - Validate request body format <br> - Apply middleware if needed <br> - Send responses back to client |
| **Collaborators**        | - AuthController <br> - Express router <br> - auth middleware <br> - frontend auth API |

|                      | Translate Routes (`translate.js`)                                                                                                      |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| **Module Name**      | translate                                                                                                                              |
| **Parent Class**     | None                                                                                                                                   |
| **Subclasses**       | None                                                                                                                                   |
| **Responsibilities** | - Register translation endpoint <br> - Wire controller and service dependencies                                                        |
| **Collaborators**    | - Express Router <br> - `TranslationController` <br> - `TranslationService` <br> - `CommonPhraseRepository` <br> - `OpenRouterService` |

|                      | Common Phrases Routes (`common-phrases.js`)                                                                   |
| -------------------- | ------------------------------------------------------------------------------------------------------------- |
| **Module Name**      | common-phrases                                                                                                |
| **Parent Class**     | None                                                                                                          |
| **Subclasses**       | None                                                                                                          |
| **Responsibilities** | - Register category/phrase endpoints <br> - Wire controller and service dependencies                          |
| **Collaborators**    | - Express Router <br> - `CommonPhraseController` <br> - `CommonPhraseService` <br> - `CommonPhraseRepository` |

|                      | Profile Routes (`profile.js`)                                                                   |
| -------------------- | ------------------------------------------------------------------------------------------------------------- |
| **Module Name**      | profile                                                                                                |
| **Parent Class**     | None                                                                                                          |
| **Subclasses**       | None                                                                                                          |
| **Responsibilities** | - Defines HTTP routes (patch, get) <br> - Applies authentication middleware to routes <br> - Sends requests to ProfileController                          |
| **Collaborators**    | - Express Router <br> - authMiddleware <br> - `ProfileController` |

|                      | Saved Translation Routes (`saved-translation.js`)                                                                   |
| -------------------- | ------------------------------------------------------------------------------------------------------------- |
| **Module Name**      | saved-translation                                                                                               |
| **Parent Class**     | None                                                                                                          |
| **Subclasses**       | None                                                                                                          |
| **Responsibilities** | - Defines HTTP routes (patch, get) <br> - Applies authentication middleware to routes <br> - Sends requests to SavedTransController                          |
| **Collaborators**    | - Express Router <br> - authMiddleware <br> - `SavedTransController` |

|                      | Speech Routes (`speech.js`)                                                                                                      |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| **Module Name**      | speech                                                                                                                              |
| **Parent Class**     | None                                                                                                                                   |
| **Subclasses**       | None                                                                                                                                   |
| **Responsibilities** | - Recieves the recorded audio in the browser <br> - Sends it to backend via POST request  <br> - Waits for backend to return transcript response and returns it to frontend                                        |
| **Collaborators**    | - SpeechController <br> - SpeechService |

### 11. Services (`backend/services`)

|                      | Translation Service (`TranslationService.js`)                                                                                                                                                                    |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Class Name**       | TranslationService                                                                                                                                                                                               |
| **Parent Class**     | None                                                                                                                                                                                                             |
| **Subclasses**       | None                                                                                                                                                                                                             |
| **Responsibilities** | - Decide between common phrase lookup and AI gloss translation <br> - Retrieve signing video URL when available <br> - Request gloss translation for non-common phrases <br> - Return video or gloss translation |
| **Collaborators**    | - `CommonPhraseRepository` <br> - `OpenRouterService`                                                                                                                                                            |

|                      | Common Phrase Service (`CommonPhraseService.js`)                                                                             |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| **Class Name**       | CommonPhraseService                                                                                                          |
| **Parent Class**     | None                                                                                                                         |
| **Subclasses**       | None                                                                                                                         |
| **Responsibilities** | - Retrieve common phrases and categories <br> - Add common phrases and categories with validation and duplication prevention |
| **Collaborators**    | - `CommonPhraseRepository` <br> - `ExistsError`                                                                              |

|                      | OpenRouter Service (`OpenRouterService.js`)                                                                                 |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| **Class Name**       | OpenRouterService                                                                                                            |
| **Parent Class**     | None                                                                                                                         |
| **Subclasses**       | None                                                                                                                         |
| **Responsibilities** | - Initialize OpenRouter API client with API key <br> - Send text to OpenRouter API for gloss translation <br> - Return gloss translation results |
| **Collaborators**    | - OpenRouter API (external) |

|                      | Gloss Video Service (`GlossVideoService.js`)                                                                                 |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| **Class Name**       | GlossVideoService                                                                                                            |
| **Parent Class**     | None                                                                                                                         |
| **Subclasses**       | None                                                                                                                         |
| **Responsibilities** | - Fetch single gloss video URL by gloss and language <br> - Fetch multiple gloss videos in parallel <br> - Report missing glosses with detailed error messages <br> - Upload translation videos to database and return public URL <br> - Remove translation videos by file name |
| **Collaborators**    | - `GlossVideoRepository` <br> - `NotFoundError` |

|                      | Stitch Video Service (`StitchVideoService.js`)                                                                                 |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| **Class Name**       | StitchVideoService                                                                                                            |
| **Parent Class**     | None                                                                                                                         |
| **Subclasses**       | None                                                                                                                         |
| **Responsibilities** | - Merge multiple video segments into single video file <br> - Download video segments from URLs to temporary files <br> - Use ffmpeg to concatenate videos with proper encoding <br> - Generate timestamped file names for merged output <br> - Clean up temporary files after processing <br> - Return file name and buffer of merged video |
| **Collaborators**    | - `GlossVideoRepository` <br> - `VideoAssetService` <br> - ffmpeg library <br> |

|                      | Video Asset Service (`VideoAssetService.js`)                                                                                 |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| **Class Name**       | VideoAssetService                                                                                                            |
| **Parent Class**     | None                                                                                                                         |
| **Subclasses**       | None                                                                                                                         |
| **Responsibilities** | - Download videos from URLs to local file system <br> - Stream video data efficiently using pipelines <br> - Handle HTTP errors during video download |
| **Collaborators**    | - node-fetch |

|                      | Speech Service (`SpeechService.js`)                                                                                                                                                                    |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Class Name**       | SpeechService                                                                                                                                                                                               |
| **Parent Class**     | None                                                                                                                                                                                                             |
| **Subclasses**       | None                                                                                                                                                                                                             |
| **Responsibilities** | - Sends audio to Deepgram API to transcribe <br> - Processes Deepgram API response and extracts transcript <br> - Returns transcripted text |
| **Collaborators**    | - `SpeechController` <br> - `Deepgram API`                                                                                                                                                            |

### 12. Middleware (`backend/middleware`)

|                          | Auth Middleware (`auth.js`)                                                                                                                         |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | auth middleware                                                                                                                                     |
| **Parent Class**         | None                                                                                                                                               |
| **Subclasses**           | None                                                                                                                                               |
| **Responsibilities**     | - Verify JWT token from request headers <br> - Decode token and extract user information <br> - Reject unauthorized requests <br> - Attach authenticated user to request object <br> - Protect private backend routes <br> - Handle authentication errors |
| **Collaborators**        | - JWT library <br> - Protected routes <br> - Express middleware chain <br> - AuthController (token generation) |

### 13. Errors (`backend/errors`)

|                      | App Errors (`AppErrors.js`)                                                                                     |
| -------------------- | --------------------------------------------------------------------------------------------------------------- |
| **Class Name**       | AppErrors                                                                                                       |
| **Parent Class**     | None                                                                                                            |
| **Subclasses**       | - ValidationError <br> - ExistsError <br> - NotFoundError <br> - DatabaseError                                  |
| **Responsibilities** | - Define application-specific error types <br> - Provide consistent error messages for controllers and services |
| **Collaborators**    | - Controllers <br> - Services <br> - Repositories                                                               |

### 14. Server (`backend/server.js`)

|                          | Server (`server.js`)                                                                                                                                 |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | server                                                                                                                                              |
| **Parent Class**         | None                                                                                                                                               |
| **Subclasses**           | None                                                                                                                                               |
| **Responsibilities**     | - Initialize Express server <br> - Configure middleware (JSON parsing, CORS, cookies if used) <br> - Register API routes (auth routes) <br> - Connect backend services <br> - Start server on specified port <br> - Handle server-level errors <br> - Provide base API endpoint |
| **Collaborators**        | - Express <br> - auth routes <br> - Supabase config <br> - Node.js runtime |

### 15. Config (`backend/supabase.js`)

|                          | Supabase Config (`supabase.js`)                                                                                                                     |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | supabase config                                                                                                                                     |
| **Parent Class**         | None                                                                                                                                               |
| **Subclasses**           | None                                                                                                                                               |
| **Responsibilities**     | - Initialize Supabase client <br> - Store Supabase project URL and API key <br> - Export configured Supabase instance <br> - Provide database access layer for controllers <br> - Secure connection to Supabase backend |
| **Collaborators**        | - AuthController <br> - Supabase SDK <br> - Environment variables (.env) <br> - Database tables (users) |

### 16. Handlers (`backend/handlers`)

|                          | Translation Handler (`TranslationHandler.js`)                                                                                                                         |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Class Name**           | TranslationHandler                                                                                                                                                     |
| **Parent Class**         | None                                                                                                                                                                   |
| **Subclasses**           | CommonPhraseHandler, GlossGenerationHandler, VideoFetchHandler, VideoStitchHandler                                                                                     |
| **Responsibilities**     | - Define base interface for all translation handlers <br> - Store reference to next handler in chain <br> - Provide default handle() method to pass request along chain <br> - Declare abstract process() method for concrete handlers to implement |
| **Collaborators**        | - Concrete handler subclasses <br> - TranslationService                                                                                                                |

|                          | Common Phrase Handler (`CommonPhraseHandler.js`)                                                                                                                       |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Class Name**           | CommonPhraseHandler                                                                                                                                                     |
| **Parent Class**         | TranslationHandler                                                                                                                                                      |
| **Subclasses**           | None                                                                                                                                                                   |
| **Responsibilities**     | - Check if input text matches any predefined common phrase <br> - Fetch direct video URL for common phrases from repository <br> - Stop chain immediately when common phrase found <br> - Pass request to next handler if not a common phrase |
| **Collaborators**        | - CommonPhraseRepository <br> - TranslationHandler (parent) <br> - GlossGenerationHandler (next)                                                                      |

|                          | Gloss Generation Handler (`GlossGenerationHandler.js`)                                                                                                                 |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Class Name**           | GlossGenerationHandler                                                                                                                                                  |
| **Parent Class**         | TranslationHandler                                                                                                                                                      |
| **Subclasses**           | None                                                                                                                                                                   |
| **Responsibilities**     | - Call OpenRouter LLM service to convert English text to SASL gloss <br> - Parse LLM response into gloss sequence array <br> - Handle LLM failures with appropriate errors <br> - Pass gloss sequence to next handler |
| **Collaborators**        | - OpenRouterService <br> - TranslationHandler (parent) <br> - VideoFetchHandler (next)                                                                                |

|                          | Video Fetch Handler (`VideoFetchHandler.js`)                                                                                                                           |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Class Name**           | VideoFetchHandler                                                                                                                                                       |
| **Parent Class**         | TranslationHandler                                                                                                                                                      |
| **Subclasses**           | None                                                                                                                                                                   |
| **Responsibilities**     | - Fetch video URLs for each gloss from Supabase storage <br> - Handle single gloss case (fetch and complete chain) <br> - Handle multiple gloss case (fetch segments and pass to stitcher) <br> - Report missing gloss videos with detailed errors |
| **Collaborators**        | - GlossVideoService <br> - TranslationHandler (parent) <br> - VideoStitchHandler (next)                                                                               |

|                          | Video Stitch Handler (`VideoStitchHandler.js`)                                                                                                                         |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Class Name**           | VideoStitchHandler                                                                                                                                                      |
| **Parent Class**         | TranslationHandler                                                                                                                                                      |
| **Subclasses**           | None                                                                                                                                                                   |
| **Responsibilities**     | - Merge multiple video segments into single video using FFmpeg <br> - Upload stitched video to Supabase storage <br> - Return final video URL to client <br> - Clean up temporary files after stitching |
| **Collaborators**        | - StitchVideoService <br> - GlossVideoService <br> - TranslationHandler (parent)                                                                                      |

### 17. Factories (`backend/factories`)

|                          | Translation Chain Factory (`TranslationChainFactory.js`)                                                                                                               |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Class Name**           | TranslationChainFactory                                                                                                                                                 |
| **Parent Class**         | None                                                                                                                                                                   |
| **Subclasses**           | None                                                                                                                                                                   |
| **Responsibilities**     | - Instantiate all translation handlers with their required dependencies <br> - Link handlers in correct order to form processing chain <br> - Return first handler in chain to client <br> - Centralize chain creation logic |
| **Collaborators**        | - CommonPhraseHandler <br> - GlossGenerationHandler <br> - VideoFetchHandler <br> - VideoStitchHandler <br> - TranslationService                                      |


## System Interactions and Assumptions

### Runtime Environment and Assumptions

While not yet deployed, this app can run locally following the instructions in **README.md**. Given the instructions are followed correctly, this app can run on Windows, macOS, or Linux. The frontend runs with Vite via `localhost:5173` on any modern web browser, while the backend runs on `localhost:3000`.

When running the app, an internet connection is required for Supabase, OpenRouter API, and Google OAuth access.

### System Interactions

- Frontend (React app) communicates with backend using REST API calls
- Backend routes are implemented with Express.js and currently handle the following functionality:
  - Authentication: `/auth/register`, `/auth/login`, `/auth/google`
  - Translation: `/translate` – returns video of signing and translated gloss sequence
  - Messages: `/messages` – save and retrieve the user’s past translations
  - Profile: `/profile` – update and retrieve profile data
  - Common Phrases: `/common-phrases/categories`, `/categories/:category/phrases` – fetch predefined common phrase categories and phrases
- Express routes forward requests to Controllers which use Services for database and OpenRouter API interaction
- Backend responses are sent back to the frontend as JSON, and protected routes (such as /messages) require authentication tokens in request headers

### External Dependencies

#### Backend

- `Express.js`, `CORS`: REST API routing and cross-origin request
- `Bcrypt`: Password hashing
- `@supabase/supabase-js`, `pg`: Supabase PostgreSQL database interaction
- `JWT`: Token-based authentication
- `node-fetch`: Server-side API calls
- `@openrouter/sdk`: Text to gloss API integration
- `Deepgram`: API to convert speech recording to text
- `ffmpeg`: Library collection to stitch video translation together

#### Frontend

- `React`, `React DOM`, `React Router DOM`: UI rendering and client-side navigation
- `Tailwind CSS`, `@tailwindcss/vite`: CSS styling framework
- `@react-oauth/google`: Google OAuth login
- `Vite`: Frontend build tool

## System Architecture

### Diagram
![System Architecture Diagram](./systemArchitecture.png)

### Design Reasoning
The system architecture follows a Four Tier Architecture which consists of the Client Tier, the Presentation Tier, the Application Tier, and the Data Tier.
This was chosen due to a number of reasons:
1. Division of Responsibilities. Each layer has a specific role:
     - Client tier allows user access through a browser
     - Presentation tier manages the UI and communicates with APIs
     - The application tier handles backend logic and requests
     - The data tier manages database storage
2. Due to modularity, each layer can be worked on independently and scaled on its own. This makes it ideal for large scale applications.
3. Since each layer has a clear separation of responsibilities, changes to one tier have minimal effect on the other tiers. This makes the code maintainable and easy to update for future development. It also makes collaboration easier as different team members can work on different tiers.
4. This architecture also improves security because the data tier (which stores sensitive information) is separate from every other tier. So for example, it's not easily accessible from the presentation tier making it hard to compromise.
