<?php
/**
 * فایل اصلی برای هاست اشتراکی
 * این فایل static files را serve می‌کند و API calls را به proxy.php می‌فرستد
 */

$requestUri = $_SERVER['REQUEST_URI'];
$requestPath = parse_url($requestUri, PHP_URL_PATH);

// اگر درخواست API است، به proxy.php redirect کن
if (strpos($requestPath, '/api/') === 0) {
    require __DIR__ . '/proxy.php';
    exit;
}

// برای بقیه درخواست‌ها، فایل‌های استاتیک را serve کن
$publicDir = __DIR__ . '/public';

// اگر فایل درخواستی وجود دارد، آن را serve کن
$requestedFile = $publicDir . $requestPath;

if ($requestPath !== '/' && file_exists($requestedFile) && is_file($requestedFile)) {
    // تعیین MIME type بر اساس extension
    $extension = strtolower(pathinfo($requestedFile, PATHINFO_EXTENSION));
    $mimeTypes = [
        'js' => 'application/javascript',
        'mjs' => 'application/javascript',
        'json' => 'application/json',
        'css' => 'text/css',
        'html' => 'text/html',
        'png' => 'image/png',
        'jpg' => 'image/jpeg',
        'jpeg' => 'image/jpeg',
        'gif' => 'image/gif',
        'svg' => 'image/svg+xml',
        'ico' => 'image/x-icon',
        'woff' => 'font/woff',
        'woff2' => 'font/woff2',
        'ttf' => 'font/ttf',
        'eot' => 'application/vnd.ms-fontobject',
    ];
    
    $mimeType = $mimeTypes[$extension] ?? mime_content_type($requestedFile) ?? 'application/octet-stream';
    
    header('Content-Type: ' . $mimeType);
    
    // Cache headers برای static files
    if (in_array($extension, ['js', 'css', 'png', 'jpg', 'jpeg', 'gif', 'svg', 'woff', 'woff2'])) {
        header('Cache-Control: public, max-age=31536000');
    }
    
    readfile($requestedFile);
    exit;
}

// برای SPA routing، index.html را برگردان
$indexFile = $publicDir . '/index.html';
if (file_exists($indexFile)) {
    header('Content-Type: text/html; charset=utf-8');
    readfile($indexFile);
} else {
    http_response_code(404);
    echo '<h1>404 - File Not Found</h1>';
    echo '<p>index.html not found in public directory</p>';
}

