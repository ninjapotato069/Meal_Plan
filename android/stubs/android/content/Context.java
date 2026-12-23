package android.content;
import android.content.pm.ApplicationInfo; import android.content.res.Resources; import java.io.File;
public class Context {
    public Object getSystemService(String name) { return null; }
    public ContentResolver getContentResolver() { return null; }
    public Resources getResources() { return null; }
    public String getPackageName() { return null; }
    public ApplicationInfo getApplicationInfo() { return null; }
    public Context getApplicationContext() { return null; }
    public File getFilesDir() { return null; }
    public File getExternalFilesDir(String type) { return null; }
    public SharedPreferences getSharedPreferences(String name, int mode) { return null; }
    public int checkSelfPermission(String p) { return 0; }
    public void startActivity(Intent i) {}
}
