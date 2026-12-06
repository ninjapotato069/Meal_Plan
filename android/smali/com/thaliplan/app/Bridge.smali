.class public Lcom/thaliplan/app/Bridge;
.super Ljava/lang/Object;
.source "Bridge.java"

# JavaScript bridge: share text, save or share PNG images (Android 10+ via MediaStore),
# keep the screen on in cook mode, and ring and buzz when a cooking timer ends.

.field private a:Landroid/app/Activity;

.method public constructor <init>(Landroid/app/Activity;)V
    .locals 0
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V
    iput-object p1, p0, Lcom/thaliplan/app/Bridge;->a:Landroid/app/Activity;
    return-void
.end method

.method public static attach(Landroid/app/Activity;Landroid/webkit/WebView;)V
    .locals 2
    new-instance v0, Lcom/thaliplan/app/Bridge;
    invoke-direct {v0, p0}, Lcom/thaliplan/app/Bridge;-><init>(Landroid/app/Activity;)V
    const-string v1, "ThaliNative"
    invoke-virtual {p1, v0, v1}, Landroid/webkit/WebView;->addJavascriptInterface(Ljava/lang/Object;Ljava/lang/String;)V
    return-void
.end method

.method private save(Ljava/lang/String;Ljava/lang/String;)Landroid/net/Uri;
    .locals 5
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I
    const/16 v1, 0x1d
    if-ge v0, v1, :ok
    const/4 v0, 0x0
    return-object v0
    :ok
    const/4 v0, 0x0
    invoke-static {p1, v0}, Landroid/util/Base64;->decode(Ljava/lang/String;I)[B
    move-result-object v0
    new-instance v1, Landroid/content/ContentValues;
    invoke-direct {v1}, Landroid/content/ContentValues;-><init>()V
    const-string v2, "_display_name"
    invoke-virtual {v1, v2, p2}, Landroid/content/ContentValues;->put(Ljava/lang/String;Ljava/lang/String;)V
    const-string v2, "mime_type"
    const-string v3, "image/png"
    invoke-virtual {v1, v2, v3}, Landroid/content/ContentValues;->put(Ljava/lang/String;Ljava/lang/String;)V
    const-string v2, "relative_path"
    const-string v3, "Pictures/ThaliPlan"
    invoke-virtual {v1, v2, v3}, Landroid/content/ContentValues;->put(Ljava/lang/String;Ljava/lang/String;)V
    iget-object v2, p0, Lcom/thaliplan/app/Bridge;->a:Landroid/app/Activity;
    invoke-virtual {v2}, Landroid/app/Activity;->getContentResolver()Landroid/content/ContentResolver;
    move-result-object v2
    sget-object v3, Landroid/provider/MediaStore$Images$Media;->EXTERNAL_CONTENT_URI:Landroid/net/Uri;
    invoke-virtual {v2, v3, v1}, Landroid/content/ContentResolver;->insert(Landroid/net/Uri;Landroid/content/ContentValues;)Landroid/net/Uri;
    move-result-object v3
    if-nez v3, :have
    return-object v3
    :have
    invoke-virtual {v2, v3}, Landroid/content/ContentResolver;->openOutputStream(Landroid/net/Uri;)Ljava/io/OutputStream;
    move-result-object v4
    invoke-virtual {v4, v0}, Ljava/io/OutputStream;->write([B)V
    invoke-virtual {v4}, Ljava/io/OutputStream;->close()V
    return-object v3
.end method

.method public saveImage(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    :try_start_0
    invoke-direct {p0, p1, p2}, Lcom/thaliplan/app/Bridge;->save(Ljava/lang/String;Ljava/lang/String;)Landroid/net/Uri;
    move-result-object v0
    :try_end_0
    .catch Ljava/lang/Throwable; {:try_start_0 .. :try_end_0} :catch_0
    if-nez v0, :ok
    const-string v1, "err:api"
    return-object v1
    :ok
    const-string v1, "ok"
    return-object v1
    :catch_0
    move-exception v0
    const-string v1, "err"
    return-object v1
.end method

.method public shareImage(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;
    .locals 4
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    new-instance v1, Landroid/content/Intent;
    const-string v2, "android.intent.action.SEND"
    invoke-direct {v1, v2}, Landroid/content/Intent;-><init>(Ljava/lang/String;)V
    :try_start_0
    invoke-direct {p0, p1, p2}, Lcom/thaliplan/app/Bridge;->save(Ljava/lang/String;Ljava/lang/String;)Landroid/net/Uri;
    move-result-object v0
    if-nez v0, :ok
    const-string v2, "err:api"
    return-object v2
    :ok
    const-string v2, "image/png"
    invoke-virtual {v1, v2}, Landroid/content/Intent;->setType(Ljava/lang/String;)Landroid/content/Intent;
    const-string v2, "android.intent.extra.STREAM"
    invoke-virtual {v1, v2, v0}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Landroid/os/Parcelable;)Landroid/content/Intent;
    const/4 v2, 0x1
    invoke-virtual {v1, v2}, Landroid/content/Intent;->addFlags(I)Landroid/content/Intent;
    const-string v2, "Share meal plan"
    invoke-static {v1, v2}, Landroid/content/Intent;->createChooser(Landroid/content/Intent;Ljava/lang/CharSequence;)Landroid/content/Intent;
    move-result-object v2
    iget-object v3, p0, Lcom/thaliplan/app/Bridge;->a:Landroid/app/Activity;
    invoke-virtual {v3, v2}, Landroid/app/Activity;->startActivity(Landroid/content/Intent;)V
    :try_end_0
    .catch Ljava/lang/Throwable; {:try_start_0 .. :try_end_0} :catch_0
    const-string v2, "ok"
    return-object v2
    :catch_0
    move-exception v0
    const-string v2, "err"
    return-object v2
.end method

.method public shareText(Ljava/lang/String;)Ljava/lang/String;
    .locals 3
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation

    new-instance v0, Landroid/content/Intent;
    const-string v1, "android.intent.action.SEND"
    invoke-direct {v0, v1}, Landroid/content/Intent;-><init>(Ljava/lang/String;)V
    :try_start_0
    const-string v1, "text/plain"
    invoke-virtual {v0, v1}, Landroid/content/Intent;->setType(Ljava/lang/String;)Landroid/content/Intent;
    const-string v1, "android.intent.extra.TEXT"
    invoke-virtual {v0, v1, p1}, Landroid/content/Intent;->putExtra(Ljava/lang/String;Ljava/lang/String;)Landroid/content/Intent;
    const/4 v1, 0x0
    invoke-static {v0, v1}, Landroid/content/Intent;->createChooser(Landroid/content/Intent;Ljava/lang/CharSequence;)Landroid/content/Intent;
    move-result-object v1
    iget-object v2, p0, Lcom/thaliplan/app/Bridge;->a:Landroid/app/Activity;
    invoke-virtual {v2, v1}, Landroid/app/Activity;->startActivity(Landroid/content/Intent;)V
    :try_end_0
    .catch Ljava/lang/Throwable; {:try_start_0 .. :try_end_0} :catch_0
    const-string v1, "ok"
    return-object v1
    :catch_0
    move-exception v0
    const-string v1, "err"
    return-object v1
.end method

.method public keepAwake(Z)Ljava/lang/String;
    .locals 2
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation
    new-instance v0, Lcom/thaliplan/app/Awake;
    iget-object v1, p0, Lcom/thaliplan/app/Bridge;->a:Landroid/app/Activity;
    invoke-direct {v0, v1, p1}, Lcom/thaliplan/app/Awake;-><init>(Landroid/app/Activity;Z)V
    invoke-virtual {v1, v0}, Landroid/app/Activity;->runOnUiThread(Ljava/lang/Runnable;)V
    const-string v0, "ok"
    return-object v0
.end method

.method public alert()Ljava/lang/String;
    .locals 4
    .annotation runtime Landroid/webkit/JavascriptInterface;
    .end annotation
    :try_start
    iget-object v0, p0, Lcom/thaliplan/app/Bridge;->a:Landroid/app/Activity;
    const/4 v1, 0x2
    invoke-static {v1}, Landroid/media/RingtoneManager;->getDefaultUri(I)Landroid/net/Uri;
    move-result-object v1
    invoke-static {v0, v1}, Landroid/media/RingtoneManager;->getRingtone(Landroid/content/Context;Landroid/net/Uri;)Landroid/media/Ringtone;
    move-result-object v1
    if-eqz v1, :vib
    invoke-virtual {v1}, Landroid/media/Ringtone;->play()V
    :vib
    const-string v1, "vibrator"
    invoke-virtual {v0, v1}, Landroid/app/Activity;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;
    move-result-object v1
    check-cast v1, Landroid/os/Vibrator;
    if-eqz v1, :done
    const-wide/16 v2, 0x2bc
    invoke-virtual {v1, v2, v3}, Landroid/os/Vibrator;->vibrate(J)V
    :done
    :try_end
    .catch Ljava/lang/Throwable; {:try_start .. :try_end} :err
    const-string v0, "ok"
    return-object v0
    :err
    const-string v0, "err"
    return-object v0
.end method
