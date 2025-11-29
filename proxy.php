<?php
/**
 * PHP Proxy برای Node.js در هاست اشتراکی
 * این فایل درخواست‌های API را به Node.js server ارسال می‌کند
 */

// تنظیمات
$nodeScript = __DIR__ . '/index.js';

// خواندن PORT از .env
$envFile = __DIR__ . '/.env';
$nodePort = 3000;
if (file_exists($envFile)) {
    $envVars = parse_ini_file($envFile);
    if (isset($envVars['PORT'])) {
        $nodePort = (int)$envVars['PORT'];
    }
} else {
    // fallback به environment variable
    $nodePort = (int)(getenv('PORT') ?: 3000);
}

$nodeHost = '127.0.0.1';

// بررسی اینکه Node.js server در حال اجرا است
function isNodeRunning($host, $port) {
    $connection = @fsockopen($host, $port, $errno, $errstr, 1);
    if ($connection) {
        fclose($connection);
        return true;
    }
    return false;
}

// شروع Node.js server اگر در حال اجرا نیست
function startNodeServer($script, $port) {
    $nodePath = findNodePath();
    if (!$nodePath) {
        return false;
    }
    
    // اجرای Node.js در background
    $command = escapeshellarg($nodePath) . ' ' . escapeshellarg($script) . ' > /dev/null 2>&1 &';
    shell_exec($command);
    
    // صبر کردن تا server شروع شود
    $maxAttempts = 10;
    $attempt = 0;
    while ($attempt < $maxAttempts) {
        if (isNodeRunning('127.0.0.1', $port)) {
            return true;
        }
        usleep(500000); // 0.5 second
        $attempt++;
    }
    
    return false;
}

// پیدا کردن مسیر Node.js
function findNodePath() {
    $possiblePaths = [
        '/usr/bin/node',
        '/usr/local/bin/node',
        '/opt/cpanel/ea-nodejs18/bin/node',
        '/opt/cpanel/ea-nodejs20/bin/node',
        '/opt/cpanel/ea-nodejs22/bin/node',
        'node',
    ];
    
    foreach ($possiblePaths as $path) {
        if (is_executable($path)) {
            return $path;
        }
        $which = trim(shell_exec("which $path 2>/dev/null"));
        if ($which && is_executable($which)) {
            return $which;
        }
    }
    
    return null;
}

// بررسی اینکه Node.js server در حال اجرا است
if (!isNodeRunning($nodeHost, $nodePort)) {
    // سعی می‌کنیم server را شروع کنیم
    $started = startNodeServer($nodeScript, $nodePort);
    
    if (!$started) {
        // اگر نتوانستیم شروع کنیم، یک بار دیگر سعی می‌کنیم
        sleep(2);
        if (!isNodeRunning($nodeHost, $nodePort)) {
            http_response_code(503);
            header('Content-Type: application/json');
            echo json_encode([
                'error' => 'Node.js server is not running',
                'message' => 'Please start Node.js server manually',
                'instructions' => [
                    '1. SSH to your server',
                    '2. Run: cd ' . __DIR__,
                    '3. Run: ./start-node.sh',
                    'Or set up a cron job: @reboot cd ' . __DIR__ . ' && /usr/bin/node index.js > node.log 2>&1 &'
                ],
                'check' => 'Run: ps aux | grep "node index.js"'
            ]);
            exit;
        }
    }
}

// دریافت درخواست
$method = $_SERVER['REQUEST_METHOD'];
$uri = $_SERVER['REQUEST_URI'];
$queryString = $_SERVER['QUERY_STRING'] ?? '';

// ساخت URL برای Node.js server
$url = "http://{$nodeHost}:{$nodePort}{$uri}";
if ($queryString) {
    $url .= "?{$queryString}";
}

// Headers
$headers = [];
$skipHeaders = ['host', 'connection', 'content-length', 'transfer-encoding'];
foreach (getallheaders() as $name => $value) {
    $nameLower = strtolower($name);
    if (!in_array($nameLower, $skipHeaders)) {
        $headers[] = "$name: $value";
    }
}

// Body
$body = file_get_contents('php://input');

// ارسال درخواست به Node.js
$ch = curl_init($url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, $method);
curl_setopt($ch, CURLOPT_HTTPHEADER, $headers);
curl_setopt($ch, CURLOPT_POSTFIELDS, $body);
curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
curl_setopt($ch, CURLOPT_HEADER, true);
curl_setopt($ch, CURLOPT_TIMEOUT, 30);
curl_setopt($ch, CURLOPT_CONNECTTIMEOUT, 5);
curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);

$response = curl_exec($ch);
$curlError = curl_error($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$headerSize = curl_getinfo($ch, CURLINFO_HEADER_SIZE);
curl_close($ch);

// اگر خطای curl داشتیم
if ($response === false || !empty($curlError)) {
    http_response_code(503);
    header('Content-Type: application/json');
    echo json_encode([
        'error' => 'Failed to connect to Node.js server',
        'message' => $curlError ?: 'Connection failed',
        'url' => $url,
        'hint' => 'Make sure Node.js server is running. Check: ps aux | grep "node index.js"'
    ]);
    exit;
}

// بررسی اینکه response خالی نیست
if (empty($response)) {
    http_response_code(503);
    header('Content-Type: application/json');
    echo json_encode([
        'error' => 'Empty response from Node.js server',
        'message' => 'Node.js server returned empty response',
        'hint' => 'Check Node.js server logs: tail -f node.log'
    ]);
    exit;
}

// جدا کردن headers و body
$responseHeaders = substr($response, 0, $headerSize);
$responseBody = substr($response, $headerSize);

// اگر body خالی است، خطا بده
if (empty($responseBody) && $httpCode >= 400) {
    http_response_code($httpCode ?: 500);
    header('Content-Type: application/json');
    echo json_encode([
        'error' => 'Empty response body',
        'httpCode' => $httpCode,
        'message' => 'Node.js server returned empty body'
    ]);
    exit;
}

// ارسال headers
$headerLines = explode("\r\n", $responseHeaders);
foreach ($headerLines as $headerLine) {
    if (empty(trim($headerLine))) {
        continue;
    }
    
    if (strpos($headerLine, ':') !== false) {
        list($name, $value) = explode(':', $headerLine, 2);
        $name = trim($name);
        $value = trim($value);
        
        // skip بعضی headers
        $skipResponseHeaders = ['transfer-encoding', 'connection', 'content-encoding', 'content-length'];
        if (!in_array(strtolower($name), $skipResponseHeaders)) {
            header("$name: $value", false);
        }
    } elseif (preg_match('/HTTP\/[\d.]+ (\d+)/', $headerLine, $matches)) {
        http_response_code((int)$matches[1]);
    }
}

// ارسال body
echo $responseBody;

