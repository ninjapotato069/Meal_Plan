package android.app;
import android.content.*; import android.content.res.Configuration; import android.os.Bundle; import android.view.*;
public class Activity extends Context {
    protected void onCreate(Bundle b) {}
    protected void onNewIntent(Intent i) {}
    protected void onActivityResult(int request, int result, Intent data) {}
    public void onConfigurationChanged(Configuration c) {}
    public void onBackPressed() {}
    public Intent getIntent() { return null; }
    public void setIntent(Intent i) {}
    public void setContentView(View v) {}
    public Window getWindow() { return null; }
    public final void runOnUiThread(Runnable r) {}
    public final void requestPermissions(String[] p, int request) {}
    public void startActivityForResult(Intent i, int request) {}
    public void recreate() {}
}
