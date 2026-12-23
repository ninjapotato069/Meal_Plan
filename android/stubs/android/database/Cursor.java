package android.database;
public interface Cursor extends java.io.Closeable {
    boolean moveToFirst();
    int getColumnIndex(String name);
    int getInt(int col);
    long getLong(int col);
    void close();
}
