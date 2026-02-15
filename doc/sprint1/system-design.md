# System Design Document

## CRC Cards

### 1. API Clients (`frontend/src/api`)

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

### 2. Components (`frontend/src/components`)

|                          | Common Phrases (`CommonPhrases.jsx`)                                                                                         |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | CommonPhrases                                                                                                                |
| **Parent Class**         | None                                                                                                                         |
| **Subclasses**           | None                                                                                                                         |
| **Responsibilities**     | - Provide UI for interaction with common phrases <br> - Navigate to translation page on selecting common phrase to translate |
| **Collaborators**        | - `CommonPhraseContext` <br> - `Translation`                                                                                 |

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
| **Collaborators**        | - `Translation Page`                                                                     |

### 3. Context (`frontend/src/context`)

|                          | Common Phrase Context (`CommonPhraseContext.jsx`)                                                                                                                  |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Class/Component Name** | CommonPhraseContext                                                                                                                                                |
| **Parent Class**         | None                                                                                                                                                               |
| **Subclasses**           | None                                                                                                                                                               |
| **Responsibilities**     | - Provide common phrase categories and phrases to the app <br> - Load categories and phrases from API clients on mount <br> - Store mapping of category to phrases |
| **Collaborators**        | - `common-phrases`                                                                                                                                                 |

### 4. Pages (`frontend/src/pages`)

|                          | Translation Page (`Translation.jsx`)                                                                                         |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | Translation                                                                                                                  |
| **Parent Class**         | None                                                                                                                         |
| **Subclasses**           | None                                                                                                                         |
| **Responsibilities**     | - Fetch translation for a given phrase <br> - Display signing video or gloss result <br> - Show loading state while fetching |
| **Collaborators**        | - `translation` <br> - `Spinner` <br>                                                                                        |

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

|                          | Guest User (`GuestUser.jsx`)                                                                                         |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | Profile                                                                                                                  |
| **Parent Class**         | None                                                                                                                         |
| **Subclasses**           | None                                                                                                                         |
| **Responsibilities**     | - Displays a heading and description encouraging the user to try the app demo without signing in
 <br> - Renders the Common Phrases component. <br> - Provides a Link to Registration page for full app experience.|
| **Collaborators**        | - `App` <br> -`React Router (Link)` <br> - `Common Phrases Component`                                                                                        |


### 5. Controllers (`backend/controllers`)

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
| **Responsibilities** | - Handle HTTP requests (path, get) for profile <br> - Get profile details for logged-in users from Supabase database <br> - Updates profile data directly in the database <br> - Handle API responses and errors |
| **Collaborators**    | - Supabase <br> - `profile-data`                                                                                                                     |

### 6. Models (`backend/models`)

|                      | Common Phrase Model (`CommonPhrase.js`)                                                |
| -------------------- | -------------------------------------------------------------------------------------- |
| **Class Name**       | CommonPhrase                                                                           |
| **Parent Class**     | None                                                                                   |
| **Subclasses**       | None                                                                                   |
| **Responsibilities** | - Represent a common phrase domain entity <br> - Store phrase, category, and video URL |
| **Collaborators**    | None                                                                                   |

### 7. Repositories (`backend/repositories`)

|                      | Common Phrase Repository (`CommonPhraseRepository.js`)                                                                                 |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| **Class Name**       | CommonPhraseRepository                                                                                                                 |
| **Parent Class**     | None                                                                                                                                   |
| **Subclasses**       | None                                                                                                                                   |
| **Responsibilities** | - Persist and retrieve categories and phrases <br> - Convert DB rows to domain objects <br> - Fetch public URLs for stored videos <br> |
| **Collaborators**    | - Supabase client <br> - Supabase storage <br> - `CommonPhrase` <br> - `NotFoundError` <br> - `DatabaseError`                          |

### 8. Routes (`backend/routes`)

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

### 9. Services (`backend/services`)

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

### 10. Errors (`backend/errors`)

|                      | App Errors (`AppErrors.js`)                                                                                     |
| -------------------- | --------------------------------------------------------------------------------------------------------------- |
| **Class Name**       | AppErrors                                                                                                       |
| **Parent Class**     | None                                                                                                            |
| **Subclasses**       | - ValidationError <br> - ExistsError <br> - NotFoundError <br> - DatabaseError                                  |
| **Responsibilities** | - Define application-specific error types <br> - Provide consistent error messages for controllers and services |
| **Collaborators**    | - Controllers <br> - Services <br> - Repositories                                                               |

## System Interactions and Assumptions

### Runtime Environment and Assumptions

While not yet deployed, this app can run locally following the instructions in **README.md**. Given the instructions are followed correctly, this app can run on Windows, macOS, or Linux. The frontend runs with Vite via `localhost:5173` on any modern web browser, while the backend runs on `localhost:3000`.

When running the app, an internet connection is required for Supabase, OpenRouter API, and Google OAuth access.

### System Interactions

- Frontend (React app) communicates with backend using REST API calls
- Backend routes are implemented with Express.js and currently handle the following functionality:
  - Authentication: `/auth/register`, `/auth/login`, `/auth/google`
  - Translation: `/translate` – returns video of signing (if common phrase) or gloss translation of input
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

#### Frontend

- `React`, `React DOM`, `React Router DOM`: UI rendering and client-side navigation
- `Tailwind CSS`, `@tailwindcss/vite`: CSS styling framework
- `@react-oauth/google`: Google OAuth login
- `Vite`: Frontend build tool

## System Architecture

### Diagram

### Design Reasoning
