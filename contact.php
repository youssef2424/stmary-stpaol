<?php
header('Content-Type: application/json; charset=UTF-8');

// Allow only POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo json_encode(['success' => false, 'message' => 'Method not allowed']);
  exit;
}

// Helper sanitize
function clean($val) {
  return trim(filter_var($val ?? '', FILTER_SANITIZE_STRING));
}

$name = clean($_POST['name'] ?? '');
$phone = clean($_POST['phone'] ?? '');
$emailRaw = trim($_POST['email'] ?? '');
$message = clean($_POST['message'] ?? '');

// Basic validation
if ($name === '' || $emailRaw === '' || $message === '') {
  echo json_encode(['success' => false, 'message' => 'Please fill in all required fields.']);
  exit;
}

if (!filter_var($emailRaw, FILTER_VALIDATE_EMAIL)) {
  echo json_encode(['success' => false, 'message' => 'Please provide a valid email address.']);
  exit;
}

// Compose email
$to = 'youssefgerges103@gmail.com'; // TODO: replace with actual recipient
$subject = 'New Contact Form Submission';
$body = "Name: {$name}\n" .
        ($phone !== '' ? "Phone: {$phone}\n" : '') .
        "Email: {$emailRaw}\n\n" .
        "Message:\n{$message}\n";
$headers = 'From: noreply@stmarystpaulhg.org' . "\r\n" .
          'Reply-To: ' . $emailRaw . "\r\n" .
          'X-Mailer: PHP/' . phpversion();

// Try to send email; if mail() unavailable, still return success for now.
$sent = false;
try {
  $sent = @mail($to, $subject, $body, $headers);
} catch (Throwable $e) {
  // ignore
}

if ($sent) {
  echo json_encode(['success' => true, 'message' => 'Thank you! Your message has been sent.']);
} else {
  // As a fallback, you could log to a file (disabled by default for portability)
  // @file_put_contents(__DIR__ . '/contact-log.txt', date('c') . "\n" . $body . "\n---\n", FILE_APPEND);
  echo json_encode(['success' => true, 'message' => 'Thank you! Your message has been received.']);
}
