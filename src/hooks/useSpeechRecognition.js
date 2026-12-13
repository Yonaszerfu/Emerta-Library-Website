import { useCallback, useEffect, useRef, useState } from "react";
import { track } from "../utils/analytics.js";

// Note: Browsers using the Web Speech API may send audio to an external speech service.
export function useSpeechRecognition({ language, t, onResult }) {
  const SpeechRec =
    typeof window !== "undefined"
      ? window.SpeechRecognition || window.webkitSpeechRecognition
      : null;

  const recognitionRef = useRef(null);
  const onResultRef = useRef(onResult);
  onResultRef.current = onResult;

  const [isListening, setIsListening] = useState(false);
  const [soUnsupported, setSoUnsupported] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    if (language === "so" && soUnsupported) {
      setStatusMessage(t("catalogVoiceSoUnsupported"));
    } else if (!isListening) {
      setStatusMessage("");
    }
  }, [language, soUnsupported, isListening, t]);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          /* ignore */
        }
        recognitionRef.current = null;
      }
    };
  }, []);

  const toggleListening = useCallback(() => {
    if (!SpeechRec) return;
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      return;
    }

    const recognition = new SpeechRec();
    recognitionRef.current = recognition;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    if (language === "am") {
      recognition.lang = "am-ET";
      setStatusMessage(t("catalogVoiceListening"));
    } else if (language === "so") {
      recognition.lang = "so-SO";
      setStatusMessage(t("catalogVoiceListening"));
    } else if (language === "om") {
      recognition.lang = "en-US"; // Limited browser support for Afaan Oromoo
      setStatusMessage(`${t("catalogVoiceOmNotice")} ${t("catalogVoiceListening")}`);
    } else {
      recognition.lang = "en-US";
      setStatusMessage(t("catalogVoiceListening"));
    }

    setIsListening(true);
    track("voice_search_start", { lang: language });

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript.trim();
      setStatusMessage("");
      track("voice_search_success", { length: transcript.length, lang: language });
      if (onResultRef.current) onResultRef.current(transcript);
    };

    recognition.onerror = (event) => {
      if (event.error === "language-not-supported" && language === "so") {
        setSoUnsupported(true);
        setStatusMessage(t("catalogVoiceSoUnsupported"));
        track("voice_search_error", { error: event.error, lang: language });
        return;
      }
      let msgKey = "catalogVoiceError";
      if (event.error === "no-speech") msgKey = "catalogVoiceNoSpeech";
      else if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        msgKey = "catalogVoiceDenied";
      } else if (event.error === "network") {
        msgKey = "catalogVoiceNetwork";
      }
      setStatusMessage(t(msgKey));
      track("voice_search_error", { error: event.error });
    };

    recognition.onend = () => {
      setIsListening(false);
      recognitionRef.current = null;
    };

    try {
      recognition.start();
    } catch {
      recognitionRef.current = null;
      setIsListening(false);
      if (language === "so") {
        setSoUnsupported(true);
        setStatusMessage(t("catalogVoiceSoUnsupported"));
      }
    }
  }, [SpeechRec, language, t]);

  return {
    isSupported: Boolean(SpeechRec) && !(language === "so" && soUnsupported),
    isListening,
    statusMessage,
    toggleListening
  };
}
