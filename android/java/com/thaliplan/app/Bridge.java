package com.thaliplan.app;

import android.app.DownloadManager;
import android.app.NotificationManager;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.database.Cursor;
import android.graphics.Color;
import android.media.Ringtone;
import android.media.RingtoneManager;
import android.net.Uri;
import android.os.Build;
import android.os.Parcelable;
import android.os.Vibrator;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.View;
import android.view.Window;
import android.webkit.JavascriptInterface;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.OutputStream;

/**
 * What the page can ask the phone to do, as window.ThaliNative.
 * Calls answer "ok", "err", or "err:api" when the phone's Android version is too old.
 */
public class Bridge {
    private static final String UPDATES = "https://(github\\.com|raw\\.githubusercontent\\.com)/ninjapotato069/Meal_Plan/[A-Za-z0-9._/-]+\\.apk";
    private static final String APK = "application/vnd.android.package-archive";
    private final MainActivity a;

    Bridge(MainActivity a) { this.a = a; }

    // ---------- sharing and files

    private void send(String mime, String text, Uri file) {
        Intent i = new Intent("android.intent.action.SEND");
        i.setType(mime);
        if (text != null) i.putExtra("android.intent.extra.TEXT", text);
        if (file != null) {
            i.putExtra("android.intent.extra.STREAM", (Parcelable) file);
            i.addFlags(1); // FLAG_GRANT_READ_URI_PERMISSION
        }
        a.startActivity(Intent.createChooser(i, null));
    }

    /** Writes to Pictures/ThaliPlan or Download/ThaliPlan. From Android 10 this needs no storage permission. */
    private Uri put(String name, String mime, byte[] data, boolean image) throws Exception {
        if (Build.VERSION.SDK_INT < 29) return null;
        ContentValues v = new ContentValues();
        v.put("_display_name", name);
        v.put("mime_type", mime);
        v.put("relative_path", (image ? "Pictures" : "Download") + "/ThaliPlan");
        ContentResolver r = a.getContentResolver();
        Uri u = r.insert(image ? MediaStore.Images.Media.EXTERNAL_CONTENT_URI : Uri.parse("content://media/external/downloads"), v);
        if (u == null) throw new Exception("no row");
        OutputStream o = r.openOutputStream(u);
        try { o.write(data); } finally { o.close(); }
        return u;
    }

    @JavascriptInterface
    public String shareText(String text) {
        try { send("text/plain", text, null); return "ok"; } catch (Throwable t) { return "err"; }
    }

    @JavascriptInterface
    public String saveImage(String b64, String name) {
        try { return put(name, "image/png", Base64.decode(b64, 0), true) == null ? "err:api" : "ok"; } catch (Throwable t) { return "err"; }
    }

    @JavascriptInterface
    public String shareImage(String b64, String name) {
        try {
            Uri u = put(name, "image/png", Base64.decode(b64, 0), true);
            if (u == null) return "err:api";
            send("image/png", null, u);
            return "ok";
        } catch (Throwable t) { return "err"; }
    }

    @JavascriptInterface
    public String saveText(String name, String mime, String text) {
        try { return put(name, mime, text.getBytes("UTF-8"), false) == null ? "err:api" : "ok"; } catch (Throwable t) { return "err"; }
    }

    @JavascriptInterface
    public String shareFile(String name, String mime, String text) {
        try {
            Uri u = put(name, mime, text.getBytes("UTF-8"), false);
            if (u == null) return "err:api";
            send(mime, null, u);
            return "ok";
        } catch (Throwable t) { return "err"; }
    }

    // ---------- a second copy of the app's data, in case the page's own storage is ever cleared

    @JavascriptInterface
    public String backup(String json) {
        try {
            File f = new File(a.getFilesDir(), "state.json"), t = new File(a.getFilesDir(), "state.tmp");
            if (json == null || json.length() == 0) { f.delete(); return "ok"; }
            FileOutputStream o = new FileOutputStream(t);
            try { o.write(json.getBytes("UTF-8")); o.getFD().sync(); } finally { o.close(); }
            return t.renameTo(f) ? "ok" : "err";
        } catch (Throwable t) { return "err"; }
    }

    @JavascriptInterface
    public String restore() {
        try {
            File f = new File(a.getFilesDir(), "state.json");
            if (!f.exists()) return "";
            FileInputStream in = new FileInputStream(f);
            try {
                ByteArrayOutputStream b = new ByteArrayOutputStream();
                byte[] buf = new byte[65536];
                int n;
                while ((n = in.read(buf)) > 0) b.write(buf, 0, n);
                return b.toString("UTF-8");
            } finally { in.close(); }
        } catch (Throwable t) { return ""; }
    }

    // ---------- screen: colours of the system bars, dark mode, staying on while cooking, the timer alert

    @JavascriptInterface
    public String bars(String top, boolean topLight, String bottom, boolean bottomLight, String paper) {
        try { Remind.prefs(a).edit().putString("look", top + " " + topLight + " " + bottom + " " + bottomLight + " " + paper).apply(); } catch (Throwable t) { }
        a.runOnUiThread(new Bars(a, top, topLight, bottom, bottomLight));
        return "ok";
    }

    /** Opens in the colours the app was closed in, so there is no white flash before the page draws. */
    static void lastLook(MainActivity a) {
        String[] f = Remind.prefs(a).getString("look", "").split(" ");
        if (f.length < 5) return;
        new Bars(a, f[0], "true".equals(f[1]), f[2], "true".equals(f[3])).run();
        int paper = Color.parseColor(f[4]);
        a.getWindow().getDecorView().setBackgroundColor(paper);
        a.web.setBackgroundColor(paper);
    }

    @JavascriptInterface
    public String night() {
        try { return (a.getResources().getConfiguration().uiMode & 0x30) == 0x20 ? "1" : "0"; } catch (Throwable t) { return "0"; }
    }

    @JavascriptInterface
    public String keepAwake(boolean on) {
        a.runOnUiThread(new Awake(a, on));
        return "ok";
    }

    @JavascriptInterface
    public String alert() {
        try {
            Ringtone r = RingtoneManager.getRingtone(a, RingtoneManager.getDefaultUri(2)); // TYPE_NOTIFICATION
            if (r != null) r.play();
            Vibrator v = (Vibrator) a.getSystemService("vibrator");
            if (v != null) v.vibrate(700L);
            return "ok";
        } catch (Throwable t) { return "err"; }
    }

    // ---------- reminders

    @JavascriptInterface
    public String remind(String lines) {
        try { Remind.set(a.getApplicationContext(), lines == null ? "" : lines); return "ok"; } catch (Throwable t) { return "err"; }
    }

    boolean needsPermission() {
        return Build.VERSION.SDK_INT >= 33 && a.checkSelfPermission("android.permission.POST_NOTIFICATIONS") != 0;
    }

    @JavascriptInterface
    public String canNotify() {
        try {
            if (needsPermission()) return "no";
            return ((NotificationManager) a.getSystemService("notification")).areNotificationsEnabled() ? "yes" : "no";
        } catch (Throwable t) { return "no"; }
    }

    /** Asks once with Android's own dialog; after a refusal, opens the app's notification settings instead. */
    @JavascriptInterface
    public String askNotify() {
        a.runOnUiThread(new Ask(a, this));
        return "ok";
    }

    /** What the tapped reminder points at, once. */
    @JavascriptInterface
    public String opened() {
        try {
            Intent i = a.getIntent();
            if (i == null || (i.getFlags() & 0x00100000) != 0) return ""; // FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY
            String o = i.getStringExtra("open");
            i.removeExtra("open");
            return o == null ? "" : o;
        } catch (Throwable t) { return ""; }
    }

    // ---------- app updates, only ever from this app's own repository

    private DownloadManager downloads() { return (DownloadManager) a.getSystemService("download"); }

    @JavascriptInterface
    public String updStart(String url, String name) {
        try {
            if (url == null || !url.matches(UPDATES) || url.contains("..") || !name.matches("ThaliPlan-[0-9.]+\\.apk")) return "err";
            File dir = a.getExternalFilesDir("Download"), old = new File(dir, name);
            if (old.exists()) old.delete();
            DownloadManager.Request r = new DownloadManager.Request(Uri.parse(url));
            r.setTitle("ThaliPlan update");
            r.setMimeType(APK);
            r.setNotificationVisibility(1); // visible while running and when done
            r.setDestinationInExternalFilesDir(a, "Download", name);
            Remind.prefs(a).edit().putLong("dl", downloads().enqueue(r)).apply();
            return "ok";
        } catch (Throwable t) { return "err"; }
    }

    /** "run:0.42" while downloading, "ok" when the file is ready, "err" if it failed. */
    @JavascriptInterface
    public String updState() {
        Cursor c = null;
        try {
            c = downloads().query(new DownloadManager.Query().setFilterById(Remind.prefs(a).getLong("dl", -1L)));
            if (c == null || !c.moveToFirst()) return "err";
            int st = c.getInt(c.getColumnIndex("status"));
            if (st == 8) return "ok";
            if (st == 16) return "err";
            long got = c.getLong(c.getColumnIndex("bytes_so_far")), all = c.getLong(c.getColumnIndex("total_size"));
            return "run:" + (all > 0 ? (double) got / all : 0);
        } catch (Throwable t) {
            return "err";
        } finally {
            if (c != null) c.close();
        }
    }

    @JavascriptInterface
    public String updInstall() {
        try {
            Uri u = downloads().getUriForDownloadedFile(Remind.prefs(a).getLong("dl", -1L));
            if (u == null) return "err";
            Intent i = new Intent("android.intent.action.VIEW");
            i.setDataAndType(u, APK);
            i.addFlags(1 | 0x10000000); // read permission for the installer, new task
            a.startActivity(i);
            return "ok";
        } catch (Throwable t) { return "err"; }
    }

    // ---------- the parts that must run on the screen's own thread

    private static final class Bars implements Runnable {
        private final MainActivity a;
        private final String top, bottom;
        private final boolean topLight, bottomLight;

        Bars(MainActivity a, String top, boolean topLight, String bottom, boolean bottomLight) {
            this.a = a;
            this.top = top;
            this.topLight = topLight;
            this.bottom = bottom;
            this.bottomLight = bottomLight;
        }

        @Override
        public void run() {
            try {
                Window w = a.getWindow();
                View d = w.getDecorView();
                int f = d.getSystemUiVisibility();
                w.setStatusBarColor(Color.parseColor(top));
                f = topLight ? f | 0x2000 : f & ~0x2000; // SYSTEM_UI_FLAG_LIGHT_STATUS_BAR
                if (Build.VERSION.SDK_INT >= 27) {
                    w.setNavigationBarColor(Color.parseColor(bottom));
                    f = bottomLight ? f | 0x10 : f & ~0x10; // SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR
                }
                d.setSystemUiVisibility(f);
            } catch (Throwable t) { }
        }
    }

    private static final class Awake implements Runnable {
        private final MainActivity a;
        private final boolean on;

        Awake(MainActivity a, boolean on) {
            this.a = a;
            this.on = on;
        }

        @Override
        public void run() {
            try {
                if (on) a.getWindow().addFlags(0x80); else a.getWindow().clearFlags(0x80); // FLAG_KEEP_SCREEN_ON
            } catch (Throwable t) { }
        }
    }

    private static final class Ask implements Runnable {
        private final MainActivity a;
        private final Bridge b;

        Ask(MainActivity a, Bridge b) {
            this.a = a;
            this.b = b;
        }

        @Override
        public void run() {
            try {
                SharedPreferences p = Remind.prefs(a);
                if (b.needsPermission() && !p.getBoolean("asked", false)) {
                    p.edit().putBoolean("asked", true).apply();
                    a.requestPermissions(new String[] {"android.permission.POST_NOTIFICATIONS"}, 9);
                } else if (!"yes".equals(b.canNotify())) {
                    Intent i = new Intent("android.settings.APP_NOTIFICATION_SETTINGS");
                    i.putExtra("android.provider.extra.APP_PACKAGE", a.getPackageName());
                    i.putExtra("app_package", a.getPackageName());
                    i.putExtra("app_uid", a.getApplicationInfo().uid);
                    a.startActivity(i);
                }
            } catch (Throwable t) { }
        }
    }
}
