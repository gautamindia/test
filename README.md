# Gmail Cloud & DevOps Job Application Draft Automation

A Google Apps Script project that helps prepare Gmail job-application drafts for entry-level Cloud and DevOps roles. It checks Gmail drafts on a schedule, matches configured role keywords, updates the draft content, and attaches a resume stored in Google Drive.

> **Safety:** This project updates drafts only. It does not send emails automatically. Review every draft before sending it yourself.

## What this project uses

- **Google Apps Script** for the automation logic and time-driven trigger.
- **GmailApp** to read and update existing Gmail drafts.
- **DriveApp** to retrieve the resume PDF from Google Drive.
- **GitHub** to version and share the project source.

Gemini was explored during the project, but this implementation does not call the Gemini API and does not require an API key.

## Features

- Checks Gmail drafts on a five-minute schedule.
- Matches configurable keywords: `cloud intern`, `devops intern`, `devops engineer`, and `cloud engineer`.
- Updates the subject and application message for matching drafts.
- Attaches the resume PDF from Google Drive.
- Skips drafts that do not meet the configured safety checks.
- Never sends email automatically.

## Repository structure

```text
.
├── Code.gs
├── docs/
│   └── SETUP.md
├── .gitignore
├── LICENSE
└── README.md
```

## Quick start

1. Open [Google Apps Script](https://script.google.com/) and create a new project.
2. Copy the contents of `Code.gs` into the Apps Script editor.
3. Upload your resume PDF to Google Drive.
4. Copy the resume file ID from its Drive URL.
5. In Apps Script, open **Project Settings** and add a Script Property named `RESUME_FILE_ID` with your file ID as its value.
6. Review the keywords and email text in `Code.gs`, then save.
7. Run the setup function described in `docs/SETUP.md` and authorize the requested Google permissions.
8. Test with a non-critical draft before relying on the automation.

See [docs/SETUP.md](docs/SETUP.md) for the full setup and troubleshooting instructions.

## Configuration

The resume file ID is stored in Script Properties, not hard-coded into the source. Do not commit personal resume files, credentials, OAuth tokens, or private data to this repository.

## Important implementation note

This repository contains a documented reconstruction of the project implementation. Compare `Code.gs` with your final tested Apps Script version before using it with your Gmail account. Review all message text, keyword rules, and safety checks before enabling the trigger.

## License

MIT. See [LICENSE](LICENSE).
