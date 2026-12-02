<?php
/**
 * Shalom Digital Solutions - Secure Contact Form Handler
 * Supports JSON POST submissions with server-side validation, anti-spam checks,
 * header-injection protection, and file/IP-based rate limiting.
 */

header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed.']);
    exit;
}

// Load configuration from environment variables or optional api/config.php
$recipientEmail = getenv('SHALOM_CONTACT_EMAIL') ?: '';
$fromEmail = getenv('SHALOM_FROM_EMAIL') ?: '';
$allowedOrigin = getenv('SHALOM_ALLOWED_ORIGIN') ?: 'https://shalomdigitalsolution.in';

$configPath = __DIR__ . '/config.php';
if (file_exists($configPath)) {
    $cfg = include $configPath;
    if (is_array($cfg)) {
        $recipientEmail = $cfg['recipient_email'] ?? $recipientEmail;
        $fromEmail = $cfg['from_email'] ?? $fromEmail;
        $allowedOrigin = $cfg['allowed_origin'] ?? $allowedOrigin;
    }
}

// Same-origin / Referer check (CSRF mitigation for stateless JSON endpoint)
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && strpos($origin, 'localhost') === false && strpos($origin, '127.0.0.1') === false && $origin !== $allowedOrigin) {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Origin not permitted.']);
    exit;
}

// Read JSON body
$rawBody = file_get_contents('php://input');
$data = json_decode($rawBody, true);
if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid request payload.']);
    exit;
}

// Anti-spam: honeypot and minimum elapsed time
$honeypot = trim((string)($data['websiteField'] ?? ''));
$elapsedMs = (int)($data['elapsedMs'] ?? 0);
if ($honeypot !== '' || $elapsedMs < 1500) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Spam check failed.']);
    exit;
}

// Rate limit: max 5 requests per IP per 10 minutes
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/shalom_rl_' . sha1($ip) . '.json';
$now = time();
$attempts = [];
if (file_exists($rateFile)) {
    $stored = json_decode((string)file_get_contents($rateFile), true);
    if (is_array($stored)) {
        $attempts = array_values(array_filter($stored, function ($ts) use ($now) {
            return is_int($ts) && ($now - $ts) < 600;
        }));
    }
}
if (count($attempts) >= 5) {
    http_response_code(429);
    echo json_encode(['success' => false, 'message' => 'Too many enquiries sent recently. Please try again shortly or message us on WhatsApp.']);
    exit;
}
$attempts[] = $now;
@file_put_contents($rateFile, json_encode($attempts), LOCK_EX);

// Sanitize & validate fields
function clean_line($val, $maxLen = 200) {
    $val = trim((string)$val);
    $val = str_replace(["\r", "\n", "\0"], ' ', $val);
    return mb_substr($val, 0, $maxLen, 'UTF-8');
}

$fullName = clean_line($data['fullName'] ?? '', 120);
$email = clean_line($data['email'] ?? '', 160);
$phone = clean_line($data['phone'] ?? '', 30);
$company = clean_line($data['company'] ?? '', 150);
$service = clean_line($data['service'] ?? '', 100);
$budget = clean_line($data['budget'] ?? '', 80);
$description = trim(mb_substr((string)($data['description'] ?? ''), 0, 3000, 'UTF-8'));

if (mb_strlen($fullName) < 2) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'Full Name is required.']);
    exit;
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'A valid Email Address is required.']);
    exit;
}
$digits = preg_replace('/\D+/', '', $phone);
if (strlen($digits) < 8 || strlen($digits) > 15) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'A valid Phone Number is required.']);
    exit;
}
if ($service === '' || mb_strlen($description) < 15) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'Please select a service and describe your requirements.']);
    exit;
}

// Verify recipient email is configured before attempting mail()
if ($recipientEmail === '' || !filter_var($recipientEmail, FILTER_VALIDATE_EMAIL)) {
    http_response_code(503);
    echo json_encode([
        'success' => false,
        'message' => 'Contact email recipient is not configured yet in api/config.php.'
    ]);
    exit;
}

$safeFrom = filter_var($fromEmail, FILTER_VALIDATE_EMAIL) ? $fromEmail : $recipientEmail;
$subject = '[Website Enquiry] ' . $service . ' - ' . $fullName;
$bodyLines = [
    "New Website Enquiry - Shalom Digital Solutions",
    "--------------------------------------------",
    "Full Name: " . $fullName,
    "Email: " . $email,
    "Phone: " . $phone,
    "Company: " . ($company !== '' ? $company : 'Not provided'),
    "Service Required: " . $service,
    "Project Budget: " . ($budget !== '' ? $budget : 'Not specified'),
    "",
    "Project Description:",
    $description,
    "",
    "Submitted at: " . gmdate('Y-m-d H:i:s') . " UTC"
];

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: Shalom Digital Solutions <' . $safeFrom . '>',
    'Reply-To: ' . $fullName . ' <' . $email . '>'
];

$sent = @mail($recipientEmail, $subject, implode("\r\n", $bodyLines), implode("\r\n", $headers));

if ($sent) {
    echo json_encode(['success' => true, 'message' => 'Enquiry sent successfully.']);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Server mail delivery failed. Please reach out on WhatsApp.']);
}
