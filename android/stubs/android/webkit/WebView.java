package android.webkit;
import android.content.Context;
public class WebView extends android.view.View {
    public WebView(Context c) { super(c); }
    public WebSettings getSettings() { return null; }
    public void addJavascriptInterface(Object o, String name) {}
    public void setWebChromeClient(WebChromeClient c) {}
    public void setWebViewClient(WebViewClient c) {}
    public void loadUrl(String u) {}
    public void evaluateJavascript(String js, ValueCallback<String> cb) {}
    public boolean canGoBack() { return false; }
    public void goBack() {}
    public void destroy() {}
}
