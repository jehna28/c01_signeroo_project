# [App Name TBD] — CoreDevs

## Project Overview
For deaf individals in South Africa, everyday conversations with hearing individuals can be difficult due to the lack of translation support for South African Sign Language (SASL), which has its own nuances compared to other predominant sign languages.

[App name TBD] is a full-stack application developed in collaboration with Deaftouch to translate text or speech into SASL. This project is built using a React + Vite frontend and a Python (FastAPI) backend.

## Installation Instructions (for development)

### Prerequisites

- Node.js (LTS recommended)
- npm (comes with Node.js)
- Python 3.11+ (recommended)

### Setup

1. Clone the repository and open the project root.
```bash
# Clone repository
git clone <repo-url>

# Change to project directory
cd term-group-project-c01-coredevs
```

2. Setup backend:
```bash
# Change to backend directory
cd backend

# Optional but recommended
## Create Python virtual environment
python3 -m venv .venv

## Activate virtual environment
source .venv/bin/activate

# Install dependencies
pip install "fastapi[standard]"

# Run backend server
# Hosted on http://localhost:8000
fastapi dev main.py
```

3. Setup frontend:
```bash
# Change to frontend directory
cd frontend

# Install dependencies
npm install

# Run frontend dev server
# Hosted on http://localhost:5173
npm run dev
```

## Branching Strategy

We use Git Flow as our branching strategy with the following structure:

`main`: Main branch for production-ready code. Requires a PR to merge into.

`develop`: Integration branch to merge features. Only feature branches associated with a Jira ticket link require a PR to merge.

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
