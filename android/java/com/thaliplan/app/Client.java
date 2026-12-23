package com.thaliplan.app;

import android.content.Intent;
import android.net.Uri;
import android.view.View;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebView;
import android.webkit.WebViewClient;

/** Keeps the bundled page inside the app and hands every other link to the phone. */
class Client extends WebViewClient {
    private final MainActivity a;

    Client(MainActivity a) { this.a = a; }

    @Override
    public boolean shouldOverrideUrlLoading(WebView v, String url) {
        if (url.startsWith("file:")) return false;
        try { a.startActivity(new Intent("android.intent.action.VIEW", Uri.parse(url))); } catch (Exception e) { }
        return true;
    }

    /** If Android reclaims the page's process, reopen instead of crashing. Data is saved as it changes. */
    @Override
    public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
        a.setContentView(new View(a));
        v.destroy();
        a.recreate();
        return true;
    }
}
