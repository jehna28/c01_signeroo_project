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

### 2. Components (`frontend/src/components`)

|                          | Common Phrases (`CommonPhrases.jsx`)                                                                                         |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| **Class/Component Name** | CommonPhrases                                                                                                                |
| **Parent Class**         | None                                                                                                                         |
| **Subclasses**           | None                                                                                                                         |
| **Responsibilities**     | - Provide UI for interaction with common phrases <br> - Navigate to translation page on selecting common phrase to translate |
| **Collaborators**        | - `CommonPhraseContext` <br> - `Translation`                                                                                 |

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
  - Translation: `/translate` – converts input into gloss and returns video of signing
  - Messages: `/messages` – save and retrieve the user’s past translations
  - Profile: `/profile` – update and retrieve profile data
  - Common Phrases: `/common-phrases` – fetch predefined common phrases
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
