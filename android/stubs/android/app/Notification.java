package android.app;
import android.content.Context;
public class Notification {
    public static class Builder {
        public Builder(Context c) {}
        public Builder(Context c, String channel) {}
        public Builder setDefaults(int d) { return this; }
        public Builder setSmallIcon(int id) { return this; }
        public Builder setColor(int argb) { return this; }
        public Builder setContentTitle(CharSequence s) { return this; }
        public Builder setContentText(CharSequence s) { return this; }
        public Builder setStyle(Style s) { return this; }
        public Builder setContentIntent(PendingIntent p) { return this; }
        public Builder setAutoCancel(boolean on) { return this; }
        public Notification build() { return null; }
    }
    public static abstract class Style {}
    public static class BigTextStyle extends Style {
        public BigTextStyle bigText(CharSequence s) { return this; }
    }
}
