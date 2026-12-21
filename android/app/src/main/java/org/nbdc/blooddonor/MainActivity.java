package org.nbdc.blooddonor;

import android.content.ContentResolver;
import android.content.ContentValues;
import android.media.MediaScannerConnection;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import com.getcapacitor.BridgeActivity;
import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;

public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // Apply system bar / cutout insets safely so the WebView header never sits
        // behind the Android status bar on Android 15/16 or custom OEM skins.
        View contentView = findViewById(android.R.id.content);
        if (contentView != null) {
            ViewCompat.setOnApplyWindowInsetsListener(contentView, (view, windowInsets) -> {
                Insets bars = windowInsets.getInsets(
                    WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout()
                );
                view.setPadding(bars.left, bars.top, bars.right, bars.bottom);
                return windowInsets;
            });
            ViewCompat.requestApplyInsets(contentView);
        }

        // Register native 1-tap PNG download bridge so Digital ID Cards & QR posters
        // save directly to the phone's Gallery (Pictures/NBDC).
        if (getBridge() != null) {
            WebView webView = getBridge().getWebView();
            if (webView != null) {
                webView.addJavascriptInterface(new NativeDownloadBridge(), "NBDCNative");
            }
        }
    }

    private class NativeDownloadBridge {
        @JavascriptInterface
        public String savePngToGallery(String base64OrDataUrl, String rawFileName) {
            try {
                if (base64OrDataUrl == null || base64OrDataUrl.isEmpty()) {
                    return "ERR:Empty image data";
                }

                String cleanBase64 = base64OrDataUrl;
                int commaIdx = cleanBase64.indexOf(',');
                if (commaIdx >= 0) {
                    cleanBase64 = cleanBase64.substring(commaIdx + 1);
                }

                byte[] imageBytes = Base64.decode(cleanBase64, Base64.DEFAULT);
                if (imageBytes == null || imageBytes.length == 0) {
                    return "ERR:Invalid PNG data";
                }
                if (imageBytes.length > 15 * 1024 * 1024) {
                    return "ERR:Image too large";
                }

                String safeName = (rawFileName == null ? "NBDC_Card.png" : rawFileName)
                    .replaceAll("[^a-zA-Z0-9._-]", "_");
                if (safeName.isEmpty() || safeName.startsWith(".")) {
                    safeName = "NBDC_Card.png";
                }
                if (!safeName.toLowerCase().endsWith(".png")) {
                    safeName = safeName + ".png";
                }

                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    ContentResolver resolver = getContentResolver();
                    ContentValues values = new ContentValues();
                    values.put(MediaStore.Images.Media.DISPLAY_NAME, safeName);
                    values.put(MediaStore.Images.Media.MIME_TYPE, "image/png");
                    values.put(
                        MediaStore.Images.Media.RELATIVE_PATH,
                        Environment.DIRECTORY_PICTURES + "/NBDC"
                    );
                    values.put(MediaStore.Images.Media.IS_PENDING, 1);

                    Uri uri = resolver.insert(
                        MediaStore.Images.Media.EXTERNAL_CONTENT_URI,
                        values
                    );
                    if (uri == null) {
                        return "ERR:Could not create gallery entry";
                    }

                    try (OutputStream out = resolver.openOutputStream(uri)) {
                        if (out == null) {
                            resolver.delete(uri, null, null);
                            return "ERR:Could not open output stream";
                        }
                        out.write(imageBytes);
                        out.flush();
                    }

                    values.clear();
                    values.put(MediaStore.Images.Media.IS_PENDING, 0);
                    resolver.update(uri, values, null, null);
                    return "OK:Pictures/NBDC/" + safeName;
                } else {
                    File picturesDir = Environment.getExternalStoragePublicDirectory(
                        Environment.DIRECTORY_PICTURES
                    );
                    File nbdcDir = new File(picturesDir, "NBDC");
                    if (!nbdcDir.exists() && !nbdcDir.mkdirs()) {
                        return "ERR:Could not create NBDC folder";
                    }
                    File target = new File(nbdcDir, safeName);
                    try (FileOutputStream fos = new FileOutputStream(target)) {
                        fos.write(imageBytes);
                        fos.flush();
                    }
                    MediaScannerConnection.scanFile(
                        MainActivity.this,
                        new String[] { target.getAbsolutePath() },
                        new String[] { "image/png" },
                        null
                    );
                    return "OK:Pictures/NBDC/" + safeName;
                }
            } catch (Exception e) {
                return "ERR:" + (e.getMessage() != null ? e.getMessage() : "Save failed");
            }
        }
    }
}
