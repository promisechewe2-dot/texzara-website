const fs = require('fs');
const path = require('path');

const submissionsPath = path.join(__dirname, '..', 'submissions.json');

function ensureStorageFile() {
  if (!fs.existsSync(submissionsPath)) {
    fs.writeFileSync(submissionsPath, '[]', 'utf8');
  }
}

function loadSubmissions() {
  try {
    ensureStorageFile();
    const content = fs.readFileSync(submissionsPath, 'utf8') || '[]';
    return JSON.parse(content);
  } catch (error) {
    console.error('submissionService.loadSubmissions error:', error);
    return [];
  }
}

function saveSubmission(submission) {
  const submissions = loadSubmissions();
  submissions.push(submission);
  fs.writeFileSync(submissionsPath, JSON.stringify(submissions, null, 2), 'utf8');
}

module.exports = {
  loadSubmissions,
  saveSubmission,
};
