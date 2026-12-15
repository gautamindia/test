/**
 * Gmail Cloud & DevOps Job Application Draft Automation
 *
 * Scans Gmail drafts for selected Cloud / DevOps role keywords,
 * prepares the draft subject and body, and attaches a Drive resume.
 *
 * SAFETY: This script updates drafts only. It NEVER sends email.
 *
 * Required Script Property:
 *   RESUME_FILE_ID = Google Drive file ID of your PDF resume
 */

const CONFIG = {
  KEYWORDS: [
    "cloud intern",
    "devops intern",
    "devops engineer",
    "cloud engineer"
  ],
  RESUME_FILE_NAME: "Gautam_Saini_Resume.pdf",
  PROCESSED_PREFIX: "TEMPLATE_PREPARED_",
  SIGNATURE: "Best regards,\nGautam Saini"
};

/**
 * Main function. Run manually first, then optionally schedule it.
 */
function scanGmailDrafts() {
  const properties = PropertiesService.getScriptProperties();
  const resumeFileId = properties.getProperty("RESUME_FILE_ID");

  if (!resumeFileId) {
    throw new Error("Missing Script Property: RESUME_FILE_ID");
  }

  const resumeFile = DriveApp.getFileById(resumeFileId);
  const resumeBlob = resumeFile.getBlob().setName(CONFIG.RESUME_FILE_NAME);
  const drafts = GmailApp.getDrafts();

  let updated = 0;
  let skipped = 0;

  drafts.forEach(function(draft) {
    const message = draft.getMessage();
    const subject = message.getSubject() || "";
    const role = getJobRole(subject);

    if (!role) {
      skipped++;
      return;
    }

    const marker = CONFIG.PROCESSED_PREFIX + draft.getId();
    if (properties.getProperty(marker) === "true") {
      skipped++;
      return;
    }

    const to = (message.getTo() || "").trim();
    const cc = (message.getCc() || "").trim();
    const bcc = (message.getBcc() || "").trim();

    // Avoid modifying drafts with ambiguous/multiple recipients or CC/BCC.
    if (!to || to.indexOf(",") !== -1 || cc || bcc) {
      skipped++;
      return;
    }

    const newSubject = "Applying for " + role;
    const newBody = buildEmailTemplate(role);

    // Preserve existing attachments and add the resume only once.
    const attachments = message.getAttachments({
      includeInlineImages: false,
      includeAttachments: true
    });

    const resumeAlreadyAttached = attachments.some(function(file) {
      return file.getName() === CONFIG.RESUME_FILE_NAME;
    });

    if (!resumeAlreadyAttached) {
      attachments.push(resumeBlob);
    }

    // GmailDraft.update modifies the draft; it does not send it.
    draft.update(to, newSubject, newBody, {
      attachments: attachments
    });

    properties.setProperty(marker, "true");
    updated++;
  });

  Logger.log("Draft scan completed. Updated: " + updated + "; skipped: " + skipped);
}

/**
 * Returns the standardized role label when a supported keyword
 * is found in the subject. Matching is case-insensitive.
 */
function getJobRole(subject) {
  const normalized = String(subject || "").toLowerCase();

  if (normalized.indexOf("cloud intern") !== -1) {
    return "Cloud Intern";
  }
  if (normalized.indexOf("devops intern") !== -1) {
    return "DevOps Intern";
  }
  if (normalized.indexOf("devops engineer") !== -1) {
    return "DevOps Engineer";
  }
  if (normalized.indexOf("cloud engineer") !== -1) {
    return "Cloud Engineer";
  }

  return null;
}

/**
 * Email template used for matching drafts.
 * Edit this function if you want to customize your application message.
 */
function buildEmailTemplate(role) {
  return [
    "Hello,",
    "",
    "I am writing to express my interest in the " + role + " opportunity.",
    "I am currently pursuing my Master of Computer Applications and have",
    "hands-on experience through an AWS Cloud internship and practical",
    "Cloud and DevOps projects.",
    "",
    "My practical experience includes AWS services, Linux, Docker,",
    "Terraform, Git, and CI/CD workflows. I would welcome the opportunity",
    "to discuss how my skills and enthusiasm could contribute to your team.",
    "",
    "Please find my resume attached for your consideration.",
    "",
    CONFIG.SIGNATURE
  ].join("\n");
}

/**
 * Creates one five-minute trigger for scanGmailDrafts.
 * Removes existing triggers for this handler first to avoid duplicates.
 */
function createFiveMinuteTrigger() {
  ScriptApp.getProjectTriggers().forEach(function(trigger) {
    if (trigger.getHandlerFunction() === "scanGmailDrafts") {
      ScriptApp.deleteTrigger(trigger);
    }
  });

  ScriptApp.newTrigger("scanGmailDrafts")
    .timeBased()
    .everyMinutes(5)
    .create();

  Logger.log("Five-minute trigger created for scanGmailDrafts.");
}
