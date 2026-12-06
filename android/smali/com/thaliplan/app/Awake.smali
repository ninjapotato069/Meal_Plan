.class public Lcom/thaliplan/app/Awake;
.super Ljava/lang/Object;
.source "Awake.java"

# Runs on the UI thread: keeps the screen on while cook mode is open, then lets it sleep again.
.implements Ljava/lang/Runnable;

.field private final a:Landroid/app/Activity;
.field private final on:Z

.method public constructor <init>(Landroid/app/Activity;Z)V
    .locals 0
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V
    iput-object p1, p0, Lcom/thaliplan/app/Awake;->a:Landroid/app/Activity;
    iput-boolean p2, p0, Lcom/thaliplan/app/Awake;->on:Z
    return-void
.end method

.method public run()V
    .locals 3
    :try_start
    iget-object v0, p0, Lcom/thaliplan/app/Awake;->a:Landroid/app/Activity;
    invoke-virtual {v0}, Landroid/app/Activity;->getWindow()Landroid/view/Window;
    move-result-object v0
    const/16 v1, 0x80
    iget-boolean v2, p0, Lcom/thaliplan/app/Awake;->on:Z
    if-eqz v2, :off
    invoke-virtual {v0, v1}, Landroid/view/Window;->addFlags(I)V
    goto :done
    :off
    invoke-virtual {v0, v1}, Landroid/view/Window;->clearFlags(I)V
    :done
    :try_end
    .catch Ljava/lang/Throwable; {:try_start .. :try_end} :err
    return-void
    :err
    return-void
.end method
