package android.webkit;
public class WebViewClient {
    public boolean shouldOverrideUrlLoading(WebView v, String url) { return false; }
    public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { return false; }
}
