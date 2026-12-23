package android.app;
import android.content.Context; import android.database.Cursor; import android.net.Uri;
public class DownloadManager {
    public long enqueue(Request r) { return 0; }
    public Cursor query(Query q) { return null; }
    public Uri getUriForDownloadedFile(long id) { return null; }
    public static class Request {
        public Request(Uri u) {}
        public Request setTitle(CharSequence s) { return this; }
        public Request setMimeType(String s) { return this; }
        public Request setNotificationVisibility(int v) { return this; }
        public Request setDestinationInExternalFilesDir(Context c, String dir, String name) { return this; }
    }
    public static class Query {
        public Query setFilterById(long... ids) { return this; }
    }
}
