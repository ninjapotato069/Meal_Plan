package android.content;
import android.net.Uri; import android.os.Parcelable;
public class Intent implements Parcelable {
    public Intent(String action) {}
    public Intent(String action, Uri u) {}
    public Intent(Context c, Class<?> k) {}
    public static Intent createChooser(Intent i, CharSequence title) { return null; }
    public Intent setAction(String a) { return this; }
    public String getAction() { return null; }
    public Intent setType(String mime) { return this; }
    public Intent setDataAndType(Uri u, String mime) { return this; }
    public Intent addCategory(String c) { return this; }
    public Intent addFlags(int f) { return this; }
    public int getFlags() { return 0; }
    public Intent putExtra(String k, String v) { return this; }
    public Intent putExtra(String k, int v) { return this; }
    public Intent putExtra(String k, Parcelable v) { return this; }
    public String getStringExtra(String k) { return null; }
    public void removeExtra(String k) {}
}
