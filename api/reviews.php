<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Cache-Control: no-cache, no-store, must-revalidate');
header('Pragma: no-cache');
header('Expires: 0');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$dataFile = __DIR__ . '/reviews.json';

// Ensure data file exists
if (!file_exists($dataFile)) {
    file_put_contents($dataFile, json_encode([], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
}

// GET Request: Retrieve all reviews for all visitors
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $content = file_get_contents($dataFile);
    if ($content === false || empty($content)) {
        $content = '[]';
    }
    echo $content;
    exit();
}

// POST Request: Add new review and make it instantly visible to all visitors
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $rawInput = file_get_contents('php://input');
    $data = json_decode($rawInput, true);

    if (!$data) {
        $data = $_POST;
    }

    $name = isset($data['name']) ? trim($data['name']) : '';
    $email = isset($data['email']) ? trim($data['email']) : '';
    $rating = isset($data['rating']) ? intval($data['rating']) : 5;
    $comment = isset($data['comment']) ? trim($data['comment']) : '';

    if (empty($name) || empty($comment)) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'يرجى إدخال الاسم والتعليق بشكل صحيح.'
        ], JSON_UNESCAPED_UNICODE);
        exit();
    }

    // Sanitize inputs
    $cleanName = htmlspecialchars(strip_tags($name), ENT_QUOTES, 'UTF-8');
    $cleanEmail = filter_var($email, FILTER_SANITIZE_EMAIL);
    $cleanComment = htmlspecialchars(strip_tags($comment), ENT_QUOTES, 'UTF-8');
    $cleanRating = max(1, min(5, $rating));

    // Load existing reviews
    $existingJson = file_get_contents($dataFile);
    $reviews = json_decode($existingJson, true);
    if (!is_array($reviews)) {
        $reviews = [];
    }

    // New review object with current date & time
    $newReview = [
        'id' => time() . rand(100, 999),
        'name' => $cleanName,
        'email' => $cleanEmail,
        'rating' => $cleanRating,
        'comment' => $cleanComment,
        'date' => date('Y-m-d H:i'),
        'city' => 'عميل محلي'
    ];

    // Prepend new review so it appears FIRST (top of list) for all visitors
    array_unshift($reviews, $newReview);

    // Save back to file with exclusive lock so concurrent requests don't corrupt it
    $saved = file_put_contents($dataFile, json_encode($reviews, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT), LOCK_EX);

    if ($saved !== false) {
        echo json_encode([
            'success' => true,
            'message' => 'شكراً لك! تم إضافة تقييمك بنجاح وسيطهر فوراً لجميع زوار الموقع.',
            'review' => $newReview,
            'allReviews' => $reviews
        ], JSON_UNESCAPED_UNICODE);
    } else {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'حدث خطأ في حفظ التقييم على الخادم.'
        ], JSON_UNESCAPED_UNICODE);
    }
    exit();
}
