<?php
/**
 * فایل تست برای بررسی وضعیت Node.js server
 * این فایل را در مرورگر باز کنید: https://your-domain.com/check-node.php
 */

header('Content-Type: text/html; charset=utf-8');
?>
<!DOCTYPE html>
<html dir="rtl" lang="fa">
<head>
    <meta charset="UTF-8">
    <title>بررسی وضعیت Node.js Server</title>
    <style>
        body { font-family: Tahoma, Arial; padding: 20px; background: #f5f5f5; }
        .container { max-width: 800px; margin: 0 auto; background: white; padding: 20px; border-radius: 8px; }
        h1 { color: #333; }
        .status { padding: 10px; margin: 10px 0; border-radius: 4px; }
        .success { background: #d4edda; color: #155724; border: 1px solid #c3e6cb; }
        .error { background: #f8d7da; color: #721c24; border: 1px solid #f5c6cb; }
        .info { background: #d1ecf1; color: #0c5460; border: 1px solid #bee5eb; }
        pre { background: #f8f9fa; padding: 10px; border-radius: 4px; overflow-x: auto; }
        code { font-family: 'Courier New', monospace; }
    </style>
</head>
<body>
    <div class="container">
        <h1>بررسی وضعیت Node.js Server</h1>
        
        <?php
        $nodeScript = __DIR__ . '/index.js';
        $nodePort = getenv('PORT') ?: 3000;
        $nodeHost = '127.0.0.1';
        
        // بررسی وجود فایل index.js
        echo '<div class="status ' . (file_exists($nodeScript) ? 'success' : 'error') . '">';
        echo '<strong>فایل index.js:</strong> ';
        if (file_exists($nodeScript)) {
            echo '✓ موجود است (' . filesize($nodeScript) . ' bytes)';
        } else {
            echo '✗ پیدا نشد در: ' . $nodeScript;
        }
        echo '</div>';
        
        // بررسی Node.js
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
        
        $nodePath = findNodePath();
        echo '<div class="status ' . ($nodePath ? 'success' : 'error') . '">';
        echo '<strong>Node.js:</strong> ';
        if ($nodePath) {
            $version = shell_exec("$nodePath --version 2>&1");
            echo '✓ نصب است در: ' . $nodePath . ' (Version: ' . trim($version) . ')';
        } else {
            echo '✗ پیدا نشد<br>';
            echo '<strong>بررسی مسیرهای ممکن:</strong><br>';
            $possiblePaths = [
                '/usr/bin/node',
                '/usr/local/bin/node',
                '/opt/cpanel/ea-nodejs18/bin/node',
                '/opt/cpanel/ea-nodejs20/bin/node',
                '/opt/cpanel/ea-nodejs22/bin/node',
            ];
            foreach ($possiblePaths as $path) {
                $exists = file_exists($path);
                $executable = $exists && is_executable($path);
                echo ($exists ? '✓' : '✗') . ' ' . $path;
                if ($exists) {
                    echo ' (' . ($executable ? 'قابل اجرا' : 'غیرقابل اجرا') . ')';
                }
                echo '<br>';
            }
            $which = trim(shell_exec("which node 2>/dev/null"));
            if ($which) {
                echo '✓ which node: ' . $which . '<br>';
            } else {
                echo '✗ which node: پیدا نشد<br>';
            }
        }
        echo '</div>';
        
        // بررسی Port
        function isNodeRunning($host, $port) {
            $connection = @fsockopen($host, $port, $errno, $errstr, 1);
            if ($connection) {
                fclose($connection);
                return true;
            }
            return false;
        }
        
        $isRunning = isNodeRunning($nodeHost, $nodePort);
        echo '<div class="status ' . ($isRunning ? 'success' : 'error') . '">';
        echo '<strong>وضعیت Server:</strong> ';
        if ($isRunning) {
            echo '✓ در حال اجرا است روی ' . $nodeHost . ':' . $nodePort;
        } else {
            echo '✗ متوقف است (Port ' . $nodePort . ' در دسترس نیست)';
        }
        echo '</div>';
        
        // بررسی Process
        $processCheck = shell_exec("ps aux | grep 'node index.js' | grep -v grep");
        echo '<div class="status ' . ($processCheck ? 'success' : 'error') . '">';
        echo '<strong>Process:</strong> ';
        if ($processCheck) {
            echo '✓ Process در حال اجرا است<br><pre>' . htmlspecialchars($processCheck) . '</pre>';
        } else {
            echo '✗ Process پیدا نشد';
        }
        echo '</div>';
        
        // تست Health Check
        if ($isRunning) {
            $url = "http://{$nodeHost}:{$nodePort}/api/health";
            $ch = curl_init($url);
            curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
            curl_setopt($ch, CURLOPT_TIMEOUT, 5);
            curl_setopt($ch, CURLOPT_CONNECTTIMEOUT, 2);
            $response = curl_exec($ch);
            $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
            $curlError = curl_error($ch);
            curl_close($ch);
            
            echo '<div class="status ' . ($httpCode === 200 ? 'success' : 'error') . '">';
            echo '<strong>Health Check:</strong> ';
            if ($httpCode === 200) {
                echo '✓ موفق (HTTP ' . $httpCode . ')<br><pre>' . htmlspecialchars($response) . '</pre>';
            } else {
                echo '✗ ناموفق (HTTP ' . $httpCode . ')';
                if ($curlError) {
                    echo '<br>خطا: ' . htmlspecialchars($curlError);
                }
            }
            echo '</div>';
        }
        
        // بررسی Logs
        $logFile = __DIR__ . '/node.log';
        if (file_exists($logFile)) {
            $logContent = file_get_contents($logFile);
            $logLines = explode("\n", $logContent);
            $lastLines = array_slice($logLines, -10);
            
            echo '<div class="status info">';
            echo '<strong>آخرین خطوط Log:</strong>';
            echo '<pre>' . htmlspecialchars(implode("\n", $lastLines)) . '</pre>';
            echo '</div>';
        }
        
        // دستورالعمل‌ها
        if (!$isRunning) {
            echo '<div class="status info">';
            echo '<strong>راه‌حل:</strong><br>';
            echo '1. از Terminal SSH به سرور وصل شوید<br>';
            echo '2. دستورات زیر را اجرا کنید:<br>';
            echo '<pre>';
            echo 'cd ' . __DIR__ . "\n";
            echo 'chmod +x start-node.sh' . "\n";
            echo './start-node.sh' . "\n";
            echo '</pre>';
            echo 'یا از Cron Job استفاده کنید:<br>';
            echo '<pre>@reboot cd ' . __DIR__ . ' && /usr/bin/node index.js > node.log 2>&1 &</pre>';
            echo '</div>';
        }
        ?>
    </div>
</body>
</html>

