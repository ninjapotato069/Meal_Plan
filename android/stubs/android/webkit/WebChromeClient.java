package android.webkit;
import android.content.Intent; import android.net.Uri;
public class WebChromeClient {
    public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) { return false; }
    public static abstract class FileChooserParams {
        public static Uri[] parseResult(int result, Intent data) { return null; }
    }
}
