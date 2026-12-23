package app.hoppa.oyunlar;

import android.app.Activity;
import android.view.View;
import android.widget.FrameLayout;
import androidx.annotation.NonNull;
import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.AdSize;
import com.google.android.gms.ads.AdView;
import com.google.android.gms.ads.FullScreenContentCallback;
import com.google.android.gms.ads.LoadAdError;
import com.google.android.gms.ads.MobileAds;
import com.google.android.gms.ads.RequestConfiguration;
import com.google.android.gms.ads.interstitial.InterstitialAd;
import com.google.android.gms.ads.interstitial.InterstitialAdLoadCallback;

/* Her istek çocuklara uygun ve kişiselleştirilmemiş reklam ister. Reklam yoksa oyun aynen sürer. */
class Reklam {
    private final Activity a;
    private final FrameLayout yer;
    private InterstitialAd hazir;
    private AdView serit;
    private boolean yukleniyor, basladi, seritAcik, kapandi;

    Reklam(Activity a, FrameLayout yer) {
        this.a = a; this.yer = yer; yer.setVisibility(View.GONE);
        MobileAds.setRequestConfiguration(new RequestConfiguration.Builder()
            .setTagForChildDirectedTreatment(RequestConfiguration.TAG_FOR_CHILD_DIRECTED_TREATMENT_TRUE)
            .setMaxAdContentRating(RequestConfiguration.MAX_AD_CONTENT_RATING_G).build());
        new Thread(() -> MobileAds.initialize(a, s -> a.runOnUiThread(() -> { if (kapandi) return; basladi = true; yukle(); serit(seritAcik); }))).start();
    }

    private void yukle() {
        if (!basladi || yukleniyor || hazir != null || kapandi) return; yukleniyor = true;
        InterstitialAd.load(a, BuildConfig.ARADA, new AdRequest.Builder().build(), new InterstitialAdLoadCallback() {
            @Override public void onAdLoaded(@NonNull InterstitialAd r) { yukleniyor = false; hazir = r; }
            @Override public void onAdFailedToLoad(@NonNull LoadAdError h) { yukleniyor = false; }
        });
    }

    void arada() {
        if (hazir == null) { yukle(); return; }
        InterstitialAd r = hazir; hazir = null;
        r.setFullScreenContentCallback(new FullScreenContentCallback() { @Override public void onAdDismissedFullScreenContent() { yukle(); } });
        r.show(a);
    }

    void serit(boolean acik) {
        seritAcik = acik; if (!basladi || kapandi) return;
        if (acik && serit == null) {
            int g = (int) (a.getResources().getDisplayMetrics().widthPixels / a.getResources().getDisplayMetrics().density);
            serit = new AdView(a); serit.setAdUnitId(BuildConfig.SERIT); serit.setAdSize(AdSize.getCurrentOrientationAnchoredAdaptiveBannerAdSize(a, g));
            yer.addView(serit); serit.loadAd(new AdRequest.Builder().build());
        }
        yer.setVisibility(acik ? View.VISIBLE : View.GONE);
        if (serit != null) { if (acik) serit.resume(); else serit.pause(); }
    }

    void dur() { if (serit != null) serit.pause(); }
    void sur() { if (serit != null && seritAcik) serit.resume(); }
    void kapat() { kapandi = true; if (serit != null) serit.destroy(); }
}
