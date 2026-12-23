package com.thaliplan.app;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;

/**
 * Reminders. The page hands over a dated list, one per line: millis, title, text, what to open (tab separated).
 * Only the next one is ever set as an alarm; when it fires, it shows what is due and sets the one after.
 * Restarting the phone or updating the app sets it again.
 */
public class Remind extends BroadcastReceiver {
    static final String FIRE = "com.thaliplan.app.REMIND";
    private static final int PI = 0x0C000000; // FLAG_UPDATE_CURRENT | FLAG_IMMUTABLE
    private static final long LATE = 90 * 60000L;

    static SharedPreferences prefs(Context c) { return c.getSharedPreferences("thali", 0); }

    @Override
    public void onReceive(Context c, Intent i) {
        try {
            if (i != null && FIRE.equals(i.getAction())) fire(c, System.currentTimeMillis());
            next(c, System.currentTimeMillis());
        } catch (Throwable t) { }
    }

    static void set(Context c, String lines) {
        prefs(c).edit().putString("ev", lines).apply();
        next(c, System.currentTimeMillis());
    }

    /** Lines that are due: after the last one shown, up to now, and not so old that they no longer matter. */
    static String[][] due(String ev, long last, long now) {
        String[] all = ev.split("\n");
        java.util.ArrayList<String[]> out = new java.util.ArrayList<String[]>();
        for (int n = 0; n < all.length; n++) {
            String[] f = all[n].split("\t", -1);
            if (f.length < 4) continue;
            long t = Long.parseLong(f[0]);
            if (t > last && t <= now + 20000L && now - t < LATE) out.add(f);
        }
        return out.toArray(new String[0][]);
    }

    /** The first time after both now and the last one shown, or 0. */
    static long following(String ev, long last, long now) {
        String[] all = ev.split("\n");
        long from = Math.max(last, now), best = 0;
        for (int n = 0; n < all.length; n++) {
            String[] f = all[n].split("\t", -1);
            if (f.length < 4) continue;
            long t = Long.parseLong(f[0]);
            if (t > from && (best == 0 || t < best)) best = t;
        }
        return best;
    }

    private static void fire(Context c, long now) {
        SharedPreferences p = prefs(c);
        long last = p.getLong("last", 0L);
        String[][] d = due(p.getString("ev", ""), last, now);
        last = Math.max(last, now);
        for (int n = 0; n < d.length; n++) {
            last = Math.max(last, Long.parseLong(d[n][0]));
            show(c, d[n][1], d[n][2], d[n][3]);
        }
        p.edit().putLong("last", last).commit();
    }

    static void next(Context c, long now) {
        SharedPreferences p = prefs(c);
        long t = following(p.getString("ev", ""), p.getLong("last", 0L), now);
        AlarmManager m = (AlarmManager) c.getSystemService("alarm");
        PendingIntent pi = PendingIntent.getBroadcast(c, 1, new Intent(c, Remind.class).setAction(FIRE), PI);
        if (t == 0) { m.cancel(pi); return; }
        try {
            m.setExactAndAllowWhileIdle(0, t, pi); // RTC_WAKEUP
        } catch (SecurityException e) {
            m.setAndAllowWhileIdle(0, t, pi);
        }
    }

    private static void show(Context c, String title, String text, String open) {
        NotificationManager n = (NotificationManager) c.getSystemService("notification");
        // one slot per kind, so a new water reminder replaces the old one
        int id = 100 + (open.split(":")[0].hashCode() & 0xffff);
        Intent i = new Intent(c, MainActivity.class);
        i.putExtra("open", open);
        i.addFlags(0x34000000); // NEW_TASK | SINGLE_TOP | CLEAR_TOP: return to the open app if there is one
        Notification.Builder b = Build.VERSION.SDK_INT >= 26 ? Channel.builder(c, n) : new Notification.Builder(c);
        if (Build.VERSION.SDK_INT < 26) b.setDefaults(-1);
        b.setSmallIcon(c.getResources().getIdentifier("ic_note", "drawable", c.getPackageName()));
        b.setColor(0xFFA52B16);
        b.setContentTitle(title);
        b.setContentText(text);
        b.setStyle(new Notification.BigTextStyle().bigText(text));
        b.setContentIntent(PendingIntent.getActivity(c, id, i, PI));
        b.setAutoCancel(true);
        n.notify(id, b.build());
    }

    /** Notification channels exist from Android 8; kept apart so older phones never load the class. */
    private static final class Channel {
        static Notification.Builder builder(Context c, NotificationManager n) {
            n.createNotificationChannel(new NotificationChannel("reminders", "Reminders", 3)); // IMPORTANCE_DEFAULT
            return new Notification.Builder(c, "reminders");
        }
    }
}
