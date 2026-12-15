# Setup guide

## 1. Sign in

Use the Google account that owns the Gmail drafts and the resume in Google Drive.

- Gmail: https://mail.google.com/
- Google Drive: https://drive.google.com/
- Google Apps Script: https://script.google.com/

## 2. Create the Apps Script project

1. Open Google Apps Script.
2. Click **New project**.
3. Rename it to `Gmail Cloud DevOps Job Automation`.
4. Open the default `Code.gs` file.
5. Replace its contents with the repository's `Code.gs`.
6. Save.

## 3. Upload the resume to Drive

1. Open Google Drive while signed in to the intended account.
2. Upload your PDF resume.
3. Open the file and copy its file ID from the URL.
4. In Apps Script, open **Project Settings**.
5. Under **Script Properties**, click **Add script property**.
6. Set the property name to `RESUME_FILE_ID` and its value to the copied file ID.
7. Save the property.

Do not put the file ID in a public README or commit the PDF to GitHub.

## 4. Prepare a safe test draft

Create a test draft in Gmail with:
- One recipient that you control.
- A subject containing one supported keyword, such as `Application for Cloud Intern`.
- No CC or BCC recipients.

The script skips ambiguous recipient cases and CC/BCC drafts.

## 5. Authorize and run manually

1. Return to Apps Script.
2. Select `scanGmailDrafts` in the function selector.
3. Click **Run**.
4. Review the Google authorization screen.
5. Confirm that the requested Gmail and Drive access is appropriate for this script and your account.
6. Return to Gmail Drafts and inspect the result.

The first run may require you to complete Google's authorization flow. The script does not send the draft.

## 6. Enable scheduled execution

Only after the manual test is successful:

1. In Apps Script, select `createFiveMinuteTrigger`.
2. Click **Run** once.
3. Approve any additional authorization prompt.
4. Open **Triggers** in the Apps Script sidebar and verify that `scanGmailDrafts` has a time-driven trigger.

If you need to remove the schedule, open **Triggers** and delete the trigger for `scanGmailDrafts`.

## 7. API key information

This repository version does not call Gemini or another external API. It uses Apps Script's built-in `GmailApp` and `DriveApp` services, so there is no API key to obtain or configure. Gemini API was considered during development but is not part of this final implementation.

## Troubleshooting

- **Missing resume:** Check that `RESUME_FILE_ID` is correct and that the signed-in Google account can access the Drive file.
- **Authorization error:** Run the function manually while signed in to the correct Google account and review the permission prompt.
- **No draft changed:** Confirm the keyword appears in the subject, the draft has one recipient, and there are no CC/BCC recipients.
- **Already processed:** The script stores a processed marker for a draft. Use a fresh test draft when validating a new run.
- **Unexpected result:** Disable the time-driven trigger, inspect the Apps Script execution log, and test with a disposable draft before enabling automation again.
