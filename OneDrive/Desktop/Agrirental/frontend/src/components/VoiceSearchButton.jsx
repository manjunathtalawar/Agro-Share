import React, { useState, useEffect, useRef } from 'react';
import { Mic, Loader } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useStore } from '../store/useStore';

const VoiceSearchButton = ({ onResult }) => {
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState('');
  const { i18n } = useTranslation();
  const { showNotification } = useStore();
  const recognitionRef = useRef(null);

  useEffect(() => {
    // Initialize Web Speech API
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onstart = () => {
        setIsListening(true);
        setError('');
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (onResult) {
          onResult(transcript);
        }
        setIsListening(false);
      };

      recognition.onerror = (event) => {
        console.error('Speech recognition error', event.error);
        if (event.error === 'not-allowed') {
          showNotification('Microphone access denied. Please allow it in your browser settings.', 'error');
        } else if (event.error !== 'no-speech') {
          showNotification('Error recognizing speech. Please try again.', 'error');
        }
        setIsListening(false);
        setError(event.error);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, [onResult, showNotification]);

  const getLocaleMap = (lang) => {
    const map = {
      'en': 'en-IN',
      'hi': 'hi-IN',
      'kn': 'kn-IN',
      'te': 'te-IN'
    };
    return map[lang] || 'en-IN';
  };

  const toggleListening = () => {
    if (!recognitionRef.current) {
      showNotification('Voice search is not supported in this browser.', 'error');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      // Set the language before starting
      recognitionRef.current.lang = getLocaleMap(i18n.language);
      try {
        recognitionRef.current.start();
      } catch (err) {
        console.error('Error starting speech recognition:', err);
      }
    }
  };

  if (!window.SpeechRecognition && !window.webkitSpeechRecognition) {
    return null; // Hide button if not supported
  }

  return (
    <button
      onClick={toggleListening}
      className={`p-1.5 rounded-full transition-all flex items-center justify-center ${
        isListening 
          ? 'bg-red-100 text-red-500 animate-pulse dark:bg-red-900/30' 
          : 'text-slate-400 hover:bg-slate-100 hover:text-primary-500 dark:hover:bg-slate-700'
      }`}
      title={isListening ? "Listening..." : "Search by voice"}
      type="button"
    >
      {isListening ? (
        <Loader className="h-5 w-5 animate-spin" />
      ) : (
        <Mic className="h-5 w-5" />
      )}
    </button>
  );
};

export default VoiceSearchButton;
