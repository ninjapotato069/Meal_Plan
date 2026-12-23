package android.view;
public abstract class Window {
    public abstract View getDecorView();
    public abstract void setStatusBarColor(int c);
    public abstract void setNavigationBarColor(int c);
    public void addFlags(int f) {}
    public void clearFlags(int f) {}
}
