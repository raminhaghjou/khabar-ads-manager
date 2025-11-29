<?php
/**
 * PHP Proxy برای اجرای Node.js در هاست اشتراکی
 * این فایل Node.js را در background اجرا می‌کند و درخواست‌ها را proxy می‌کند
 */

// مسیر فایل index.js
$nodeScript = __DIR__ . '/index.js';
$nodePath = '/usr/bin/node'; // یا مسیر node در سرور شما

// بررسی اینکه Node.js نصب است
if (!file_exists($nodePath)) {
    // سعی می‌کنیم node را پیدا کنیم
    $possiblePaths = [
        '/usr/bin/node',
        '/usr/local/bin/node',
        '/opt/cpanel/ea-nodejs18/bin/node',
        '/opt/cpanel/ea-nodejs20/bin/node',
        '/opt/cpanel/ea-nodejs22/bin/node',
        'node', // اگر در PATH است
    ];
    
    $nodePath = null;
    foreach ($possiblePaths as $path) {
        if (is_executable($path) || shell_exec("which $path")) {
            $nodePath = $path;
            break;
        }
    }
    
    if (!$nodePath) {
        http_response_code(500);
        header('Content-Type: application/json');
        echo json_encode(['error' => 'Node.js not found. Please contact your hosting provider.']);
        exit;
    }
}

// بررسی اینکه فایل index.js وجود دارد
if (!file_exists($nodeScript)) {
    http_response_code(500);
    header('Content-Type: application/json');
    echo json_encode(['error' => 'index.js not found']);
    exit;
}

// دریافت درخواست
$method = $_SERVER['REQUEST_METHOD'];
$path = $_SERVER['REQUEST_URI'];
$queryString = $_SERVER['QUERY_STRING'] ?? '';

// Headers
$headers = [];
foreach (getallheaders() as $name => $value) {
    $headers[] = "$name: $value";
}

// Body
$body = file_get_contents('php://input');

// اجرای Node.js و ارسال درخواست
$command = escapeshellarg($nodePath) . ' ' . escapeshellarg($nodeScript);
$env = [
    'REQUEST_METHOD' => $method,
    'REQUEST_URI' => $path,
    'QUERY_STRING' => $queryString,
    'HTTP_HOST' => $_SERVER['HTTP_HOST'],
    'SERVER_PORT' => $_SERVER['SERVER_PORT'] ?? '80',
    'HTTPS' => (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'on' : 'off',
];

// اضافه کردن متغیرهای محیطی از .env
if (file_exists(__DIR__ . '/.env')) {
    $envVars = parse_ini_file(__DIR__ . '/.env');
    foreach ($envVars as $key => $value) {
        $env[$key] = $value;
    }
}

// ساخت environment string
$envString = '';
foreach ($env as $key => $value) {
    $envString .= escapeshellarg($key) . '=' . escapeshellarg($value) . ' ';
}

// اجرا (این روش ساده است اما برای production بهتر است از PM2 استفاده کنید)
$fullCommand = $envString . $command;
$output = shell_exec($fullCommand . ' 2>&1');

// این روش برای API calls مناسب نیست - بهتر است از روش دیگری استفاده کنیم
// به جای این، از فایل proxy.php استفاده کنید

http_response_code(503);
header('Content-Type: application/json');
echo json_encode([
    'error' => 'Please use proxy.php instead',
    'message' => 'This file is a placeholder. Use the proper proxy setup.'
]);






