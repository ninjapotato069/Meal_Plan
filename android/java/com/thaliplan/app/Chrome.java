package com.thaliplan.app;

import android.content.Intent;
import android.net.Uri;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebView;

/** Lets the page's file input open the phone's file picker. */
class Chrome extends WebChromeClient {
    static final int PICK = 7;
    private final MainActivity a;

    Chrome(MainActivity a) { this.a = a; }

    @Override
    public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
        if (a.picking != null) a.picking.onReceiveValue(null);
        a.picking = cb;
        try {
            Intent i = new Intent("android.intent.action.GET_CONTENT");
            i.addCategory("android.intent.category.OPENABLE");
            i.setType("*/*");
            a.startActivityForResult(i, PICK);
            return true;
        } catch (Throwable t) {
            a.picking = null;
            return false;
        }
    }
}
