package com.thaliplan.app;

import android.app.Activity;
import android.content.Intent;
import android.content.res.Configuration;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;

/** One full-screen WebView on the bundled page. Everything else is in the page or behind Bridge. */
public class MainActivity extends Activity {
    WebView web;
    ValueCallback<Uri[]> picking;

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        // The page works without these, so a failure here must never stop the app from opening.
        try { web.addJavascriptInterface(new Bridge(this), "ThaliNative"); } catch (Throwable t) { }
        try { web.setWebChromeClient(new Chrome(this)); } catch (Throwable t) { }
        web.setWebViewClient(new Client(this));
        setContentView(web);
        try { Bridge.lastLook(this); } catch (Throwable t) { }
        web.loadUrl("file:///android_asset/index.html");
    }

    /** A reminder was tapped while the app was already open. */
    @Override
    protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        setIntent(i);
        tell("onNativeOpen");
    }

    /** The phone switched between light and dark. */
    @Override
    public void onConfigurationChanged(Configuration c) {
        super.onConfigurationChanged(c);
        tell("onNativeNight");
    }

    private void tell(String fn) {
        try { web.evaluateJavascript("window." + fn + "&&" + fn + "()", null); } catch (Throwable t) { }
    }

    /** The backup file picked for "Restore". */
    @Override
    protected void onActivityResult(int request, int result, Intent data) {
        if (request == Chrome.PICK) {
            ValueCallback<Uri[]> cb = picking;
            picking = null;
            if (cb != null) cb.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(result, data));
            return;
        }
        super.onActivityResult(request, result, data);
    }

    @Override
    public void onBackPressed() {
        if (web.canGoBack()) web.goBack(); else super.onBackPressed();
    }
}
