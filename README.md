# [App Name TBD] — CoreDevs

## Project Overview
[App name TBD] is a full-stack application that takes text or speech input and translates it into South African Sign Language (SASL). The project is built using a React + Vite frontend and a FastAPI backend.

## Installation Instructions (for development)

### Prerequisites

- Node.js (LTS recommended)
- npm (comes with Node.js)
- Python 3.11+ (recommended)

### Setup

1. Clone the repository and open the project root.
2. Install frontend dependencies:
	- `cd frontend`
	- `npm install`
3. Set up the backend environment:
	- `cd backend`
	- [Optional but recommended] Create and activate a virtual environment
      - `python3 -m venv .venv`
      - `source .venv/bin/activate`
	- Install dependencies:
	  - `pip install "fastapi[standard]`
4. Run the backend server:
	- From the `backend` directory:
	  - `fastapi dev main.py`
	- The server is hosted on `http://localhost:8000`.
5. Run the frontend dev server:
	- From the `frontend` directory:
	  - `npm run dev`
	- The app will be available at `http://localhost:5173`.

## Branching Strategy

We use GitFlow as our branching strategy with the following structure:

`main`: Main branch for production-ready code. Requires a PR to merge into.

`develop`: Integration branch to merge features.

`feat/<name>/<feature-name>`: Branch team members work on to implement new features.

`fix/<description>`: Branch containing fix for a bug found in the `main` or `develop` branch.

## Ticketing Tools
Jira is the primary tool we are using to track tickets on features, bug reports, and fixes.

## Contribution Guidelines
1. Ensure you follow the installation instructions to setup your local environment.
2. Assign yourself or be assigned a ticket under TO DO on Jira.
3. Create a branch with the proper naming conventions for your changes.
4. Move your ticket to IN PROGRESS on Jira.
5. Once you've completed your changes, create a pull request for the team to review.
6. After PR approval and successful merge into `develop`, move your ticket to DONE on Jira.
