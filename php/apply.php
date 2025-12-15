<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit();
}

$to = 'jobs@miraclesolutionsllc.com';
$subject = 'New Job Application';

$firstName = $_POST['firstName'] ?? '';
$lastName = $_POST['lastName'] ?? '';
$email = $_POST['email'] ?? '';
$phone = $_POST['phone'] ?? '';
$address = $_POST['address'] ?? '';
$city = $_POST['city'] ?? '';
$state = $_POST['state'] ?? '';
$zipCode = $_POST['zipCode'] ?? '';
$country = $_POST['country'] ?? '';
$visaCategory = $_POST['visaCategory'] ?? '';
$linkedinUrl = $_POST['linkedinUrl'] ?? '';
$coverLetter = $_POST['coverLetter'] ?? '';
$jobTitle = $_POST['jobTitle'] ?? 'Unknown Position';
$jobId = $_POST['jobId'] ?? '';

$ipAddress = $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? 'Unknown';

if (empty($firstName) || empty($lastName) || empty($email) || empty($phone) || empty($visaCategory)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Required fields are missing']);
    exit();
}

$subject = "New Job Application: $jobTitle - $firstName $lastName";

$boundary = md5(time());

$headers = "From: noreply@miraclesolutionsllc.com\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: multipart/mixed; boundary=\"$boundary\"\r\n";

$body = "--$boundary\r\n";
$body .= "Content-Type: text/html; charset=UTF-8\r\n";
$body .= "Content-Transfer-Encoding: 7bit\r\n\r\n";

$body .= "<html><body>";
$body .= "<h2>New Job Application</h2>";
$body .= "<p><strong>Position:</strong> $jobTitle</p>";
$body .= "<hr>";
$body .= "<h3>Applicant Information</h3>";
$body .= "<p><strong>Name:</strong> $firstName $lastName</p>";
$body .= "<p><strong>Email:</strong> $email</p>";
$body .= "<p><strong>Phone:</strong> $phone</p>";

if (!empty($address) || !empty($city) || !empty($state) || !empty($zipCode) || !empty($country)) {
    $body .= "<p><strong>Address:</strong><br>";
    if (!empty($address)) $body .= "$address<br>";
    $addressParts = array_filter([$city, $state, $zipCode]);
    if (!empty($addressParts)) $body .= implode(', ', $addressParts) . "<br>";
    if (!empty($country)) $body .= "$country";
    $body .= "</p>";
}

$body .= "<p><strong>Visa Category:</strong> $visaCategory</p>";

if (!empty($linkedinUrl)) {
    $body .= "<p><strong>LinkedIn:</strong> <a href=\"$linkedinUrl\">$linkedinUrl</a></p>";
}

if (!empty($coverLetter)) {
    $body .= "<h3>Cover Letter</h3>";
    $body .= "<p>" . nl2br(htmlspecialchars($coverLetter)) . "</p>";
}

$body .= "<hr>";
$body .= "<p><small>Submitted from IP: $ipAddress</small></p>";
$body .= "<p><small>Submitted on: " . date('Y-m-d H:i:s') . "</small></p>";
$body .= "</body></html>";
$body .= "\r\n";

if (isset($_FILES['resume']) && $_FILES['resume']['error'] === UPLOAD_ERR_OK) {
    $fileTmpPath = $_FILES['resume']['tmp_name'];
    $fileName = $_FILES['resume']['name'];
    $fileType = $_FILES['resume']['type'];
    $fileContent = file_get_contents($fileTmpPath);
    $fileEncoded = chunk_split(base64_encode($fileContent));
    
    $body .= "--$boundary\r\n";
    $body .= "Content-Type: $fileType; name=\"$fileName\"\r\n";
    $body .= "Content-Disposition: attachment; filename=\"$fileName\"\r\n";
    $body .= "Content-Transfer-Encoding: base64\r\n\r\n";
    $body .= $fileEncoded . "\r\n";
}

$body .= "--$boundary--";

$result = mail($to, $subject, $body, $headers);

if ($result) {
    echo json_encode(['success' => true, 'message' => 'Application submitted successfully']);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Failed to send email. Please try again later.']);
}
?>
