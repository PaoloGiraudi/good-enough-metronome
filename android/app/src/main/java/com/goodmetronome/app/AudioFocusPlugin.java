package com.goodmetronome.app;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.media.AudioAttributes;
import android.media.AudioFocusRequest;
import android.media.AudioManager;
import androidx.core.content.ContextCompat;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "AudioFocus")
public class AudioFocusPlugin extends Plugin {

    private AudioManager audioManager;
    private AudioFocusRequest focusRequest;
    private boolean hasFocus = false;
    private boolean noisyReceiverRegistered = false;
    private BroadcastReceiver noisyReceiver;

    @Override
    public void load() {
        Context context = getContext();
        audioManager = (AudioManager) context.getSystemService(Context.AUDIO_SERVICE);

        AudioAttributes attributes = new AudioAttributes.Builder()
            .setUsage(AudioAttributes.USAGE_MEDIA)
            .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
            .build();

        focusRequest = new AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN_TRANSIENT)
            .setAudioAttributes(attributes)
            .setOnAudioFocusChangeListener(this::onFocusChange)
            .build();

        noisyReceiver = new BroadcastReceiver() {
            @Override
            public void onReceive(Context context, Intent intent) {
                if (AudioManager.ACTION_AUDIO_BECOMING_NOISY.equals(intent.getAction())) {
                    notifyInterruption("becomingNoisy");
                }
            }
        };
    }

    @PluginMethod
    public void requestFocus(PluginCall call) {
        if (!hasFocus) {
            int result = audioManager.requestAudioFocus(focusRequest);
            hasFocus = result == AudioManager.AUDIOFOCUS_REQUEST_GRANTED;
            if (hasFocus) registerNoisyReceiver();
        }

        JSObject result = new JSObject();
        result.put("granted", hasFocus);
        call.resolve(result);
    }

    @PluginMethod
    public void abandonFocus(PluginCall call) {
        abandonFocus();
        call.resolve();
    }

    private void abandonFocus() {
        if (hasFocus) {
            audioManager.abandonAudioFocusRequest(focusRequest);
            hasFocus = false;
        }
        unregisterNoisyReceiver();
    }

    private void onFocusChange(int focusChange) {
        if (
            focusChange == AudioManager.AUDIOFOCUS_LOSS ||
            focusChange == AudioManager.AUDIOFOCUS_LOSS_TRANSIENT
        ) {
            boolean permanent = focusChange == AudioManager.AUDIOFOCUS_LOSS;
            abandonFocus();
            notifyInterruption(permanent ? "focusLoss" : "focusLossTransient");
        }
    }

    private void notifyInterruption(String reason) {
        JSObject data = new JSObject();
        data.put("reason", reason);
        notifyListeners("interruption", data);
    }

    private void registerNoisyReceiver() {
        if (noisyReceiverRegistered) return;
        ContextCompat.registerReceiver(
            getContext(),
            noisyReceiver,
            new IntentFilter(AudioManager.ACTION_AUDIO_BECOMING_NOISY),
            ContextCompat.RECEIVER_EXPORTED
        );
        noisyReceiverRegistered = true;
    }

    private void unregisterNoisyReceiver() {
        if (!noisyReceiverRegistered) return;
        try {
            getContext().unregisterReceiver(noisyReceiver);
        } catch (IllegalArgumentException ignored) {
            // Receiver was already unregistered.
        }
        noisyReceiverRegistered = false;
    }

    @Override
    protected void handleOnDestroy() {
        abandonFocus();
        super.handleOnDestroy();
    }
}
