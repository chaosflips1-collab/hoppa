package app.hoppa.oyunlar;

import android.annotation.SuppressLint;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.view.ViewGroup;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import androidx.activity.ComponentActivity;
import androidx.activity.EdgeToEdge;
import androidx.activity.OnBackPressedCallback;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.webkit.WebViewAssetLoader;

/* Oyunlar paketin içinden açılır. Adres sitenin adresiyle aynıdır: davet linkleri ve oda sunucusu iki yerde de aynı çalışır. */
public class Ana extends ComponentActivity {
    static final String ALAN = "hoppa-cc34.onrender.com", KOK = "https://" + ALAN + "/";
    private WebView w;
    private Reklam reklam;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b); EdgeToEdge.enable(this);
        LinearLayout k0 = new LinearLayout(this); k0.setOrientation(LinearLayout.VERTICAL); k0.setBackgroundColor(0xFF2B1742); setContentView(k0);
        FrameLayout f = new FrameLayout(this); k0.addView(f, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1));
        FrameLayout serit = new FrameLayout(this); k0.addView(serit, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
        reklam = new Reklam(this, serit);
        ViewCompat.setOnApplyWindowInsetsListener(k0, (v, i) -> {
            Insets k = i.getInsets(WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout() | WindowInsetsCompat.Type.ime());
            v.setPadding(k.left, k.top, k.right, k.bottom); return WindowInsetsCompat.CONSUMED;
        });
        kur(f, adres(getIntent()));
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override public void handleOnBackPressed() { if (w.canGoBack()) w.goBack(); else finish(); }
        });
    }

    /* Yalnız davet (oda) ve meydan okuma (oyun-puan) parçası alınır, gerisi yok sayılır */
    private static String adres(Intent i) {
        Uri u = i == null ? null : i.getData(); String p = u == null ? null : u.getFragment();
        return p != null && p.matches("oda-[A-Za-z]{5}|[a-z]{2,14}-[0-9]{1,9}") ? KOK + "#" + p : KOK;
    }

    @SuppressLint("SetJavaScriptEnabled")
    private void kur(FrameLayout f, String adres) {
        WebViewAssetLoader.AssetsPathHandler a = new WebViewAssetLoader.AssetsPathHandler(this);
        WebViewAssetLoader y = new WebViewAssetLoader.Builder().setDomain(ALAN).addPathHandler("/", p -> a.handle("www/" + (p.isEmpty() ? "index.html" : p))).build();
        w = new WebView(this); w.setBackgroundColor(0xFF2B1742); w.setOverScrollMode(WebView.OVER_SCROLL_NEVER);
        WebSettings s = w.getSettings(); s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setMediaPlaybackRequiresUserGesture(false); s.setAllowFileAccess(false); s.setAllowContentAccess(false); s.setTextZoom(100);
        w.addJavascriptInterface(new Kopru(), "HoppaApp");
        w.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) { return y.shouldInterceptRequest(r.getUrl()); }
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                if (ALAN.equals(r.getUrl().getHost())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, r.getUrl())); } catch (ActivityNotFoundException e) { /* tarayıcı yok */ } return true;
            }
            @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) { f.removeView(v); v.destroy(); kur(f, KOK); return true; }
        });
        f.addView(w, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT)); w.loadUrl(adres);
    }

    private class Kopru {
        /* Site yalnız el bitince çağırır; sıklığı orada ayarlanır */
        @JavascriptInterface public void arada() { runOnUiThread(() -> reklam.arada()); }
        @JavascriptInterface public void serit(boolean acik) { runOnUiThread(() -> reklam.serit(acik)); }
        @JavascriptInterface public boolean odulVar() { return reklam.odulVar(); }
        @JavascriptInterface public void odul() { runOnUiThread(() -> reklam.odul(tamam -> w.evaluateJavascript("window.hoppaOdul&&hoppaOdul(" + (tamam ? 1 : 0) + ")", null))); }
        @JavascriptInterface public void paylas(String yazi) {
            runOnUiThread(() -> startActivity(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, yazi), null)));
        }
    }

    @Override protected void onNewIntent(Intent i) { super.onNewIntent(i); if (i.getData() != null) w.loadUrl(adres(i)); }
    @Override protected void onPause() { super.onPause(); w.onPause(); reklam.dur(); }
    @Override protected void onResume() { super.onResume(); w.onResume(); reklam.sur(); }
    @Override protected void onDestroy() { reklam.kapat(); w.destroy(); super.onDestroy(); }
}
