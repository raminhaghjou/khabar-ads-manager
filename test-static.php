<?php
/**
 * تست فایل‌های استاتیک
 */
header('Content-Type: text/html; charset=utf-8');
?>
<!DOCTYPE html>
<html dir="rtl" lang="fa">
<head>
    <meta charset="UTF-8">
    <title>تست فایل‌های استاتیک</title>
    <style>
        body { font-family: Tahoma, Arial; padding: 20px; }
        .status { padding: 10px; margin: 10px 0; border-radius: 4px; }
        .success { background: #d4edda; color: #155724; }
        .error { background: #f8d7da; color: #721c24; }
        pre { background: #f8f9fa; padding: 10px; border-radius: 4px; }
    </style>
</head>
<body>
    <h1>تست فایل‌های استاتیک</h1>
    
    <?php
    $publicDir = __DIR__ . '/public';
    
    echo '<div class="status ' . (is_dir($publicDir) ? 'success' : 'error') . '">';
    echo '<strong>پوشه public:</strong> ';
    if (is_dir($publicDir)) {
        echo '✓ موجود است';
    } else {
        echo '✗ پیدا نشد';
    }
    echo '</div>';
    
    $indexFile = $publicDir . '/index.html';
    echo '<div class="status ' . (file_exists($indexFile) ? 'success' : 'error') . '">';
    echo '<strong>فایل index.html:</strong> ';
    if (file_exists($indexFile)) {
        echo '✓ موجود است (' . filesize($indexFile) . ' bytes)';
    } else {
        echo '✗ پیدا نشد';
    }
    echo '</div>';
    
    // بررسی پوشه assets
    $assetsDir = $publicDir . '/assets';
    if (is_dir($assetsDir)) {
        $assetsFiles = scandir($assetsDir);
        $jsFiles = array_filter($assetsFiles, function($file) {
            return pathinfo($file, PATHINFO_EXTENSION) === 'js';
        });
        $cssFiles = array_filter($assetsFiles, function($file) {
            return pathinfo($file, PATHINFO_EXTENSION) === 'css';
        });
        
        echo '<div class="status success">';
        echo '<strong>فایل‌های assets:</strong><br>';
        echo 'JavaScript: ' . count($jsFiles) . ' فایل<br>';
        echo 'CSS: ' . count($cssFiles) . ' فایل<br>';
        echo '<pre>';
        foreach ($jsFiles as $file) {
            echo 'JS: ' . $file . ' (' . filesize($assetsDir . '/' . $file) . ' bytes)<br>';
        }
        foreach ($cssFiles as $file) {
            echo 'CSS: ' . $file . ' (' . filesize($assetsDir . '/' . $file) . ' bytes)<br>';
        }
        echo '</pre>';
        echo '</div>';
    }
    
    // تست MIME type
    if (is_dir($assetsDir)) {
        $testJsFile = null;
        $assetsFiles = scandir($assetsDir);
        foreach ($assetsFiles as $file) {
            if (pathinfo($file, PATHINFO_EXTENSION) === 'js') {
                $testJsFile = $assetsDir . '/' . $file;
                break;
            }
        }
        
        if ($testJsFile) {
            $mimeType = mime_content_type($testJsFile);
            echo '<div class="status ' . ($mimeType === 'application/javascript' || $mimeType === 'text/javascript' ? 'success' : 'error') . '">';
            echo '<strong>MIME Type برای JS:</strong> ' . $mimeType;
            if ($mimeType !== 'application/javascript' && $mimeType !== 'text/javascript') {
                echo '<br>⚠️ باید application/javascript باشد';
            }
            echo '</div>';
        }
    }
    ?>
    
    <h2>تست دسترسی مستقیم</h2>
    <p>اگر index.html موجود است، <a href="/">اینجا</a> کلیک کنید.</p>
</body>
</html>






