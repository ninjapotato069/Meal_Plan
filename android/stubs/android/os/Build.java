package android.os;
public class Build {
    public static class VERSION {
        public static final int SDK_INT = Integer.parseInt("0"); // not a constant, or javac would inline it
    }
}
