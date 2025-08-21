const fs = require('fs');

function logFeedback(suggestion, status, reason = '') {
  const feedback = {
    suggestion,
    status,
    reason,
    timestamp: new Date(),
  };

  fs.appendFileSync('feedback-log.json', JSON.stringify(feedback) + '\n');
}

module.exports = { logFeedback };
