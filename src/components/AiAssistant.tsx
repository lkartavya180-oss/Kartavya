import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, Bot, User as UserIcon, Sparkles, RefreshCw, MessageSquare, 
  Flame, Clock, BookOpen, MapPin, Volume2, VolumeX, Mic, MicOff, 
  Sliders, Settings, Copy, Check, Code, ExternalLink, Eye, HelpCircle, 
  Layers, X, ChevronRight, MessageCircle, AlertCircle, CalendarRange, Coffee,
  Smile, Minimize2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import kulhadChai from '../assets/images/kulhad_chai_1780921225564.png';
import paneerButterMasala from '../assets/images/paneer_butter_masala_1782967806739.jpg';

interface Message {
  role: 'user' | 'model';
  content: string;
  timestamp: Date;
}

const PRESET_QUESTIONS = [
  { text: "☕ स्पेशल कुल्हड़ चाय की क्या विशेषता है?", tag: "signature" },
  { text: "🍛 अपना स्पेशल देसी वेज थाली में क्या मिलता है?", tag: "menu" },
  { text: "🎉 बर्थडे पार्टी बुकिंग के लिए क्या सुविधाएं हैं?", tag: "booking" },
  { text: "📍 अपना कैफ़े कहाँ पर है और टाइमिंग्स क्या हैं?", tag: "info" }
];

export default function AiAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      content: "नमस्ते! 🙏 अपना कैफ़े (Apna Cafe) AI सहायक में आपका स्वागत है। मैं यहाँ आपके सभी सवालों का जवाब देने के लिए तैयार हूँ। आप मुझसे हमारे स्वादिष्ट मेनू, पार्टी बुकिंग, या सामान्य ज्ञान, कोडिंग, रेसिपी जैसी कोई भी चीज़ पूछ सकते हैं! आप आज क्या जानना चाहते हैं?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [speakingIndex, setSpeakingIndex] = useState<number | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(true); // Default to True to highlight the voice assistant capability!
  const [showVoiceSettings, setShowVoiceSettings] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedHindiVoice, setSelectedHindiVoice] = useState<string>('');
  const [selectedEnglishVoice, setSelectedEnglishVoice] = useState<string>('');
  const [speechRate, setSpeechRate] = useState<number>(0.80); // 0.80x speed for royal butler
  const [speechPitch, setSpeechPitch] = useState<number>(0.82); // Baritone pitch for realistic male resonance
  
  // States for Voice Personas
  const [voicePersona, setVoicePersona] = useState<'warm' | 'polite' | 'deep' | 'custom'>('deep');

  const chatEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  // Auto-set speed/pitch based on selected Voice Persona (tuned for highly attractive and magnetic resonance)
  useEffect(() => {
    if (voicePersona === 'warm') {
      setSpeechRate(0.84);
      setSpeechPitch(0.92); // Smooth velvet male resonance (very attractive & comforting)
    } else if (voicePersona === 'polite') {
      setSpeechRate(0.89);
      setSpeechPitch(0.95); // Charismatic, energetic young host (builds instant trust & rapport)
    } else if (voicePersona === 'deep') {
      setSpeechRate(0.78);
      setSpeechPitch(0.84); // Seductive & deep royal male voice (luxurious classic vibe)
    }
  }, [voicePersona]);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Load and pre-select best human/neural voices list
  useEffect(() => {
    if (!('speechSynthesis' in window)) return;

    const isMaleVoice = (v: SpeechSynthesisVoice) => {
      const name = v.name.toLowerCase();
      return name.includes('male') || 
             name.includes('david') || 
             name.includes('george') || 
             name.includes('mark') || 
             name.includes('richard') || 
             name.includes('james') || 
             name.includes('ravi') || 
             name.includes('hemant') || 
             name.includes('alex') || 
             name.includes('fred') || 
             name.includes('bruce') || 
             name.includes('ralph') || 
             name.includes('daniel') || 
             name.includes('steward') || 
             name.includes('butler');
    };

    const loadVoices = () => {
      const allVoices = window.speechSynthesis.getVoices();
      if (allVoices.length === 0) return;
      setVoices(allVoices);

      // Pre-select best Hindi male voice
      const bestHindi = allVoices.find(v => 
        (v.lang.startsWith('hi-IN') || v.lang.startsWith('hi')) && 
        isMaleVoice(v)
      ) || allVoices.find(v => 
        (v.lang.startsWith('hi-IN') || v.lang.startsWith('hi')) && 
        (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Neural') || v.name.includes('Premium') || v.name.includes('Enhanced') || v.name.includes('Online'))
      ) || allVoices.find(v => v.lang.startsWith('hi-IN') || v.lang.startsWith('hi'));

      if (bestHindi) {
        setSelectedHindiVoice(prev => prev || bestHindi.name);
      }

      // Pre-select best English male voice
      const bestEnglish = allVoices.find(v => 
        (v.lang.startsWith('en-IN') || v.lang.startsWith('en-GB') || v.lang.startsWith('en-US')) && 
        isMaleVoice(v)
      ) || allVoices.find(v => 
        (v.lang.startsWith('en-IN') || v.lang.startsWith('en-GB') || v.lang.startsWith('en-US')) && 
        (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Neural') || v.name.includes('Premium') || v.name.includes('Enhanced') || v.name.includes('Online'))
      ) || allVoices.find(v => v.lang.startsWith('en-IN') || v.lang.startsWith('en-GB') || v.lang.startsWith('en'));

      if (bestEnglish) {
        setSelectedEnglishVoice(prev => prev || bestEnglish.name);
      }
    };

    loadVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }

    // Polling interval to catch asynchronous load of high-quality neural voices
    const pollInterval = setInterval(() => {
      const currentVoices = window.speechSynthesis.getVoices();
      if (currentVoices.length > 0) {
        loadVoices();
        clearInterval(pollInterval);
      }
    }, 500);

    // Timeout fallback to clear interval
    const timeoutId = setTimeout(() => {
      clearInterval(pollInterval);
    }, 6000);

    return () => {
      clearInterval(pollInterval);
      clearTimeout(timeoutId);
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Initialize Speech Recognition API
  useEffect(() => {
    const SpeechRecognitionAPI = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognitionAPI) {
      const rec = new SpeechRecognitionAPI();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = 'hi-IN'; // Default to Hindi + English support

      rec.onstart = () => {
        setIsListening(true);
        setError(null);
      };

      rec.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setInput(prev => prev ? prev + ' ' + transcript : transcript);
        }
      };

      rec.onerror = (event: any) => {
        console.error("Speech recognition error:", event.error);
        if (event.error === 'not-allowed') {
          setError("Microphone permission blocked. Please allow mic access, or click the 'Open in new tab' button at the top-right to run outside the iframe! (कृपया माइक्रोफोन अनुमति दें या नए टैब में खोलें)");
        } else if (event.error !== 'aborted') {
          setError(`Voice input failed: ${event.error} (आवाज़ इनपुट विफल रहा)`);
        }
        setIsListening(false);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = rec;
    }
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      setError("Speech recognition (Voice Input) is not supported in this browser. Try Chrome, Safari, or Edge.");
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      // Cancel speech output first if playing
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        setSpeakingIndex(null);
      }
      try {
        recognitionRef.current.start();
      } catch (err) {
        console.error("Failed to start speech recognition:", err);
      }
    }
  };

  const containsHindi = (text: string) => {
    return /[\u0900-\u097F]/.test(text);
  };

  const speakText = (text: string, msgIndex: number) => {
    if ('speechSynthesis' in window) {
      if (speakingIndex === msgIndex) {
        window.speechSynthesis.cancel();
        setSpeakingIndex(null);
        return;
      }

      window.speechSynthesis.cancel();

      // Clean up markdown/emojis a bit for standard speaking
      const cleanText = text
        .replace(/\[SHOW_IMAGE:\s*\w+\]/gi, '')
        .replace(/[*#_`~]/g, '')
        .replace(/[\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDD00-\uDFFF]/g, '');

      const utterance = new SpeechSynthesisUtterance(cleanText);
      const allVoices = window.speechSynthesis.getVoices();
      
      let selectedVoice = null;
      if (containsHindi(text)) {
        selectedVoice = allVoices.find(v => v.name === selectedHindiVoice) ||
                        allVoices.find(v => (v.lang.startsWith('hi-IN') || v.lang.startsWith('hi')) && (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Neural') || v.name.includes('Premium') || v.name.includes('Enhanced') || v.name.includes('Online'))) ||
                        allVoices.find(v => v.lang.startsWith('hi-IN') || v.lang.startsWith('hi'));
        utterance.lang = 'hi-IN';
      } else {
        selectedVoice = allVoices.find(v => v.name === selectedEnglishVoice) ||
                        allVoices.find(v => (v.lang.startsWith('en-IN') || v.lang.startsWith('en')) && (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Neural') || v.name.includes('Premium') || v.name.includes('Enhanced') || v.name.includes('Online'))) ||
                        allVoices.find(v => v.lang.startsWith('en-IN') || v.lang.startsWith('en-GB') || v.lang.startsWith('en'));
        utterance.lang = 'en-IN';
      }

      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }

      utterance.rate = speechRate;
      utterance.pitch = speechPitch;

      utterance.onend = () => {
        setSpeakingIndex(null);
      };

      utterance.onerror = () => {
        setSpeakingIndex(null);
      };

      setSpeakingIndex(msgIndex);
      window.speechSynthesis.speak(utterance);
    } else {
      setError("Text-to-speech is not supported in this browser.");
    }
  };

  // Trigger autoSpeak when messages update
  useEffect(() => {
    if (autoSpeak && messages.length > 0) {
      const lastMessage = messages[messages.length - 1];
      if (lastMessage.role === 'model') {
        speakText(lastMessage.content, messages.length - 1);
      }
    }
  }, [messages.length, autoSpeak, selectedHindiVoice, selectedEnglishVoice, speechRate, speechPitch]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    setError(null);
    const userMessage: Message = {
      role: 'user',
      content: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Cancel currently speaking if any
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setSpeakingIndex(null);
    }

    try {
      // Map current messages for history payload (excluding the new one since we send it separately)
      const historyPayload = messages.map(msg => ({
        role: msg.role,
        content: msg.content
      }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: textToSend,
          history: historyPayload
        })
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || `Server responded with status ${response.status}`);
      }

      const data = await response.json();
      
      const assistantMessage: Message = {
        role: 'model',
        content: data.reply,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (err: any) {
      console.error("Failed to query assistant:", err);
      setError(err.message || "I apologize, but I am facing difficulty connecting to my server. Please ensure your GEMINI_API_KEY is configured.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(input);
  };

  const handleResetChat = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setSpeakingIndex(null);
    }
    setMessages([
      {
        role: 'model',
        content: "नमस्ते! 🙏 चैट रीसेट कर दी गई है। मैं आपकी फिर से मदद करने के लिए यहाँ हूँ। अपना कैफ़े या किसी अन्य विषय के बारे में पूछें!",
        timestamp: new Date()
      }
    ]);
    setError(null);
  };

  const triggerGreetingAction = () => {
    setError(null);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setSpeakingIndex(null);
    }

    const greetingContent = "नमस्ते! 🙏 अपना कैफ़े (Apna Cafe) में आपका बहुत-बहुत स्वागत है। मैं आपका डिजिटल वॉयस असिस्टेंट हूँ। यहाँ का शांत बगीचा, चहचहाते तोते, सुंदर मछलियाँ और हमारा स्वादिष्ट शुद्ध शाकाहारी खाना आपकी शाम को यादगार बना देंगे। आप आज क्या मंगवाना चाहेंगे? हमारे स्वादिष्ट मेनू या टेबल बुकिंग के बारे में पूछने के लिए बिल्कुल संकोच न करें!";
    
    const assistantMessage: Message = {
      role: 'model',
      content: greetingContent,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, assistantMessage]);
    
    // We play it after a tiny delay so the state update clears the queue
    setTimeout(() => {
      speakText(greetingContent, messages.length);
    }, 120);
  };

  const triggerSpecialsAction = () => {
    setError(null);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setSpeakingIndex(null);
    }

    const specialsContent = "आज हमारे शेफ ने आपके लिए बहुत ही खास व्यंजन तैयार किए हैं! 🍲\n\n1. *स्पेशल अदरक-इलायची कुल्हड़ चाय* (₹35) - मिट्टी के कुल्हड़ की सोंधी खुशबू के साथ ताज़ा पिसी अदरक और हरी इलायची की गरमा-गरम चाय। [SHOW_IMAGE: tea]\n\n2. *क्रीमी पनीर बटर मसाला* (₹180) - मखमली काजू और टमाटर की ग्रेवी में लिपटा हुआ मलाई पनीर, जो तंदूरी रोटी के साथ कमाल लगता है! [SHOW_IMAGE: paneer]\n\n3. *अपना स्पेशल देसी वेज थाली* (₹260) - दाल मखनी, शाही पनीर, सूखी सब्जी, रायता, पुलाव, गरमा-गरम बटर रोटी और मीठे में गुलाब जामुन का संपूर्ण कॉम्बो।\n\nइन्हें अभी चखने के लिए हमारे काउंटर पर ऑर्डर करें!";
    
    const assistantMessage: Message = {
      role: 'model',
      content: specialsContent,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, assistantMessage]);
    
    const spokenSpecials = "आज हमारे स्पेशल मेनू में है: मिट्टी के कुल्हड़ की सोंधी सोंधी महक वाली गरमा-गरम अदरक इलायची चाय सिर्फ पैंतीस रुपये में। और साथ ही है लाजवाब क्रीमी पनीर बटर मसाला सिर्फ एक सौ अस्सी रुपये में, और हमारी संपूर्ण अपना स्पेशल देसी वेज थाली केवल दो सौ साठ रुपये में। ये व्यंजन आज हमारे शेफ की तरफ से सबसे खास सिफारिश हैं, एक बार जरूर आर्डर करें!";

    setTimeout(() => {
      speakText(spokenSpecials, messages.length);
    }, 120);
  };

  const triggerReservationAction = () => {
    setError(null);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setSpeakingIndex(null);
    }

    const reservationContent = "बिल्कुल! अपना कैफ़े में टेबल बुक करना बहुत ही आसान है। 📅\n\nआप हमारे खूबसूरत बगीचे में बर्थडे पार्टी, किटी पार्टी या फैमिली डिनर के लिए जगह रिज़र्व कर सकते हैं।\n\n👉 मैं आपको हमारे ऑनलाइन बुकिंग फॉर्म की ओर स्क्रॉल कर रही हूँ जहाँ आप डिटेल्स भरकर WhatsApp पर कन्फर्मेशन पा सकते हैं। या आप सीधे हमें कॉल भी कर सकते हैं: *081260 80003*!";
    
    const assistantMessage: Message = {
      role: 'model',
      content: reservationContent,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, assistantMessage]);

    const spokenReservation = "अपना कैफ़े में टेबल रिज़र्व करना बिल्कुल आसान है। आप नीचे दिए गए फॉर्म में अपनी डिटेल्स भरकर सीधे व्हाट्सऐप पर स्लॉट बुक कर सकते हैं। मैं आपको टेबल बुकिंग फॉर्म की तरफ गाइड कर रही हूँ, कृपया अपनी डिटेल्स भरें!";

    setTimeout(() => {
      speakText(spokenReservation, messages.length);
    }, 120);

    // Smooth scroll down to book-event section after speech starts
    setTimeout(() => {
      const bookSection = document.getElementById('book-event');
      if (bookSection) {
        bookSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
        // Visual flash or highlights
        bookSection.classList.add('ring-4', 'ring-amber-500/50', 'transition-all', 'duration-1000');
        setTimeout(() => {
          bookSection.classList.remove('ring-4', 'ring-amber-500/50');
        }, 3000);
      }
    }, 2000);
  };

  const renderMessageContent = (msg: Message) => {
    const text = msg.content;
    
    // Check for image tokens
    const teaRegex = /\[SHOW_IMAGE:\s*tea\]/gi;
    const paneerRegex = /\[SHOW_IMAGE:\s*paneer\]/gi;
    
    const hasTea = teaRegex.test(text);
    const hasPaneer = paneerRegex.test(text);
    
    // Remove the tokens from display text
    const cleanedText = text
      .replace(teaRegex, '')
      .replace(paneerRegex, '')
      .trim();
      
    return (
      <div className="space-y-4">
        <div className="whitespace-pre-wrap leading-relaxed tracking-wide">{cleanedText}</div>
        {hasTea && (
          <div className="mt-4 overflow-hidden rounded-2xl border border-stone-800 bg-stone-900/90 shadow-xl max-w-full sm:max-w-md md:max-w-lg transition-all hover:border-amber-500/30">
            <img 
              src={kulhadChai} 
              alt="Ginger Cardamom Kulhad Chai" 
              className="w-full h-56 sm:h-64 md:h-72 object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="p-4 bg-stone-950/80 text-xs sm:text-sm text-amber-400 font-brand font-bold flex justify-between items-center border-t border-stone-850">
              <span className="tracking-wide">Special Ginger-Cardamom Kulhad Chai (अदरक-इलायची कुल्हड़ चाय)</span>
              <span className="text-sm sm:text-base bg-amber-500/10 px-2.5 py-1 rounded-md text-amber-300">₹35</span>
            </div>
          </div>
        )}
        {hasPaneer && (
          <div className="mt-4 overflow-hidden rounded-2xl border border-stone-800 bg-stone-900/90 shadow-xl max-w-full sm:max-w-md md:max-w-lg transition-all hover:border-amber-500/30">
            <img 
              src={paneerButterMasala} 
              alt="Creamy Paneer Butter Masala" 
              className="w-full h-56 sm:h-64 md:h-72 object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="p-4 bg-stone-950/80 text-xs sm:text-sm text-amber-400 font-brand font-bold flex justify-between items-center border-t border-stone-850">
              <span className="tracking-wide">Creamy Paneer Butter Masala (पनीर बटर मसाला)</span>
              <span className="text-sm sm:text-base bg-amber-500/10 px-2.5 py-1 rounded-md text-amber-300">₹180</span>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <section id="ai-assistant" className="relative py-16 bg-gradient-to-b from-stone-950 via-stone-900 to-stone-950 border-b border-stone-800 text-white overflow-hidden">
      {/* Absolute Decorative Glows */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header Title with premium badge */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/20 px-3.5 py-1.5 rounded-full mb-3">
            <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
            <span className="font-brand font-bold text-xs tracking-[0.15em] text-amber-400 uppercase">
              Apna Cafe AI Concierge
            </span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight">
            पूछें <span className="font-brand italic text-amber-400 font-semibold">कुछ भी!</span>
          </h2>
          <p className="font-sans text-stone-400 text-xs sm:text-sm mt-3 max-w-xl mx-auto leading-relaxed">
            Our smart AI assistant is online 24/7. Ask questions about our garden restaurant, pure vegetarian thalis, booking details, or even code, recipes, and trivia!
          </p>
        </div>

        {/* Chat / Workspace Container */}
        <div className="bg-stone-900/80 border border-stone-800 rounded-3xl overflow-hidden shadow-2xl backdrop-blur-md flex flex-col h-[850px] transition-all">
              {/* Top Bar of the Chat */}
              <div className="px-6 py-4 bg-stone-950/40 border-b border-stone-850 flex items-center justify-between shrink-0">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-amber-500/10">
                    <Bot className="w-5 h-5 text-stone-950" />
                  </div>
                  <div>
                    <h3 className="font-brand font-bold text-sm text-stone-100 flex items-center">
                      Apna AI Assistant
                      <span className="w-2 h-2 bg-emerald-500 rounded-full ml-2 animate-ping"></span>
                    </h3>
                    <p className="font-sans text-[10px] text-stone-400">Powered by Gemini 3.5 Flash</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  {/* Prominent Voice Input Button at the Top */}
                  <button
                    onClick={toggleListening}
                    className={`px-3 py-1.5 rounded-lg border text-xs flex items-center space-x-1.5 transition-all font-sans font-bold shadow-md cursor-pointer ${
                      isListening
                        ? 'bg-red-500/20 border-red-500/40 text-red-400 animate-pulse scale-105'
                        : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 hover:border-emerald-500/40'
                    }`}
                    title={isListening ? "Listening... Click to stop" : "Speak (बोलकर पूछें)"}
                  >
                    <Mic className={`w-3.5 h-3.5 ${isListening ? 'animate-bounce text-red-500' : 'text-emerald-400'}`} />
                    <span>{isListening ? 'सुन रहे हैं...' : 'बोलकर पूछें (Speak)'}</span>
                  </button>

                  {/* Auto Speak Toggle */}
                  <button
                    onClick={() => {
                      setAutoSpeak(!autoSpeak);
                      if (!autoSpeak && 'speechSynthesis' in window) {
                        window.speechSynthesis.cancel();
                        setSpeakingIndex(null);
                      }
                    }}
                    className={`px-2.5 py-1.5 rounded-lg border text-xs flex items-center space-x-1.5 transition-all font-sans font-medium cursor-pointer ${
                      autoSpeak
                        ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                        : 'bg-stone-900 border-stone-850 text-stone-400 hover:text-stone-300'
                    }`}
                    title="Toggle auto-speak replies"
                  >
                    <Volume2 className={`w-3.5 h-3.5 ${autoSpeak ? 'animate-pulse text-amber-400' : ''}`} />
                    <span className="hidden xs:inline">ऑटो-बोलो: {autoSpeak ? 'On' : 'Off'}</span>
                  </button>

                  {/* Voice Settings Toggle */}
                  <button
                    onClick={() => setShowVoiceSettings(!showVoiceSettings)}
                    className={`p-1.5 rounded-lg border transition-all text-xs flex items-center space-x-1 font-sans font-medium cursor-pointer ${
                      showVoiceSettings
                        ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                        : 'bg-stone-900 border-stone-850 text-stone-400 hover:text-stone-300'
                    }`}
                    title="Voice Settings (आवाज़ की सेटिंग्स)"
                  >
                    <Settings className={`w-3.5 h-3.5 ${showVoiceSettings ? 'rotate-45 text-amber-400' : ''}`} />
                    <span className="hidden sm:inline">आवाज़ (Voice)</span>
                  </button>

                  <button
                    onClick={handleResetChat}
                    className="p-1.5 hover:bg-stone-850 text-stone-400 hover:text-white rounded-lg border border-stone-850 hover:border-stone-750 transition-colors text-xs flex items-center space-x-1 font-sans font-medium cursor-pointer"
                    title="Reset Conversation"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Clear Chat</span>
                  </button>
                </div>
              </div>

              {/* Collapsible Voice Settings Panel */}
              <AnimatePresence>
                {showVoiceSettings && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="bg-stone-950 border-b border-stone-850 overflow-hidden shrink-0"
                  >
                    <div className="p-5 space-y-4 text-stone-300 text-xs sm:text-sm">
                      <div className="flex items-center justify-between border-b border-stone-850 pb-2">
                        <h4 className="font-brand font-bold text-amber-400 flex items-center space-x-1.5">
                          <Sliders className="w-4 h-4" />
                          <span>AI Voice Customizer (आवाज़ के विकल्प)</span>
                        </h4>
                        <p className="text-[10px] text-stone-500">Choose natural/human voice personalities</p>
                      </div>

                      {/* Pro Voice Tip */}
                      <div className="p-3.5 rounded-xl bg-amber-500/5 border border-amber-500/10 text-stone-300 space-y-1.5">
                        <p className="font-bold flex items-center gap-1.5 text-xs text-amber-400">
                          <span>💡</span>
                          <span>इंसानी आवाज़ (Real Human Sound) के लिए सुझाव:</span>
                        </p>
                        <p className="text-xs leading-relaxed">
                          सभी ब्राउज़रों में सबसे बेहतरीन और असली प्राकृतिक (Natural) इंसानी आवाज़ सुनने के लिए कृपया <strong className="text-amber-400">Google Chrome</strong> या <strong className="text-amber-400">Microsoft Edge</strong> का उपयोग करें और नीचे दी गई लिस्ट में से <span className="text-amber-400">🔥 निशान</span> वाली आवाज़ (जैसे <strong>Google हिन्दी</strong> या <strong>Online Neural Voice</strong>) को चुनें। यह बिल्कुल असली इंसान की तरह स्पष्ट बोलती है!
                        </p>
                      </div>

                      {/* Voice Persona Quick Presets */}
                      <div className="space-y-1.5">
                        <label className="block text-[11px] font-bold text-stone-400 uppercase tracking-wider">
                          Choose Persona Preset (पूर्व-निर्धारित आकर्षक आवाज़ें)
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            { id: 'warm', label: '✨ जादुई मखमली आवाज़ (Magnetic Velvet)', desc: 'Smooth, deeply comforting & attractive male tone (0.84x speed, 0.92 pitch)' },
                            { id: 'deep', label: '🍷 शाही शाही आवाज़ (Royal Mystic Charm)', desc: 'Elegant, slow-paced, royal classic male baritone (0.78x speed, 0.84 pitch)' },
                            { id: 'polite', label: '🌟 चार्मिंग होस्ट (Charismatic Young Host)', desc: 'Energetic, polite, incredibly engaging youth voice (0.89x speed, 0.95 pitch)' },
                          ].map(preset => (
                            <button
                              key={preset.id}
                              onClick={() => setVoicePersona(preset.id as any)}
                              className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                                voicePersona === preset.id
                                  ? 'bg-amber-500/10 border-amber-500/40 text-amber-300 shadow-md shadow-amber-500/5'
                                  : 'bg-stone-900 border-stone-850 text-stone-400 hover:text-stone-300'
                              }`}
                            >
                              <p className="font-bold text-[11px] sm:text-xs text-amber-400/90">{preset.label}</p>
                              <p className="text-[9px] text-stone-500 mt-1 leading-snug">{preset.desc}</p>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                        {/* Hindi Voice Selection */}
                        <div className="space-y-1.5">
                          <label className="block text-[11px] font-bold text-stone-400 uppercase tracking-wider">
                            Hindi Voice (हिंदी आवाज़)
                          </label>
                          <div className="flex space-x-2">
                            <select
                              value={selectedHindiVoice}
                              onChange={(e) => {
                                setSelectedHindiVoice(e.target.value);
                                setVoicePersona('custom');
                              }}
                              className="flex-1 bg-stone-900 border border-stone-800 rounded-lg px-3 py-2 text-xs text-stone-200 focus:outline-none focus:border-amber-500/50"
                            >
                              {voices.filter(v => v.lang.startsWith('hi')).length === 0 ? (
                                <option value="">No Hindi voices available on this device</option>
                              ) : (
                                voices.filter(v => v.lang.startsWith('hi')).map((v, i) => (
                                  <option key={i} value={v.name}>
                                    {v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Neural') || v.name.includes('Online') || v.name.includes('Premium') || v.name.includes('Enhanced')
                                      ? `🔥 ${v.name.replace('Microsoft', 'MS').replace('Google', 'Google')}`
                                      : `🤖 ${v.name}`
                                    }
                                  </option>
                                ))
                              )}
                            </select>
                            <button
                              type="button"
                              onClick={() => {
                                if ('speechSynthesis' in window) {
                                  window.speechSynthesis.cancel();
                                  const testUtterance = new SpeechSynthesisUtterance("नमस्ते! यह अपना कैफ़े की बहुत ही सुंदर और इंसानी आवाज़ का परीक्षण है।");
                                  const voice = voices.find(v => v.name === selectedHindiVoice);
                                  if (voice) testUtterance.voice = voice;
                                  testUtterance.rate = speechRate;
                                  testUtterance.pitch = speechPitch;
                                  window.speechSynthesis.speak(testUtterance);
                                }
                              }}
                              className="px-3 py-2 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/20 rounded-lg font-bold text-[10px] transition-all cursor-pointer"
                            >
                              Test (सुने)
                            </button>
                          </div>
                        </div>

                        {/* English Voice Selection */}
                        <div className="space-y-1.5">
                          <label className="block text-[11px] font-bold text-stone-400 uppercase tracking-wider">
                            English Voice (अंग्रेजी आवाज़)
                          </label>
                          <div className="flex space-x-2">
                            <select
                              value={selectedEnglishVoice}
                              onChange={(e) => {
                                setSelectedEnglishVoice(e.target.value);
                                setVoicePersona('custom');
                              }}
                              className="flex-1 bg-stone-900 border border-stone-800 rounded-lg px-3 py-2 text-xs text-stone-200 focus:outline-none focus:border-amber-500/50"
                            >
                              {voices.filter(v => v.lang.startsWith('en')).length === 0 ? (
                                <option value="">No English voices available</option>
                              ) : (
                                voices.filter(v => v.lang.startsWith('en')).map((v, i) => (
                                  <option key={i} value={v.name}>
                                    {v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Neural') || v.name.includes('Online') || v.name.includes('Premium') || v.name.includes('Enhanced')
                                      ? `🔥 ${v.name.replace('Microsoft', 'MS')}`
                                      : `🤖 ${v.name}`
                                    }
                                  </option>
                                ))
                              )}
                            </select>
                            <button
                              type="button"
                              onClick={() => {
                                if ('speechSynthesis' in window) {
                                  window.speechSynthesis.cancel();
                                  const testUtterance = new SpeechSynthesisUtterance("Hello! This is a test of the beautiful human voice for Apna Cafe.");
                                  const voice = voices.find(v => v.name === selectedEnglishVoice);
                                  if (voice) testUtterance.voice = voice;
                                  testUtterance.rate = speechRate;
                                  testUtterance.pitch = speechPitch;
                                  window.speechSynthesis.speak(testUtterance);
                                }
                              }}
                              className="px-3 py-2 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/20 rounded-lg font-bold text-[10px] transition-all cursor-pointer"
                            >
                              Test
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Sliders for Speech Rate and Pitch */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-[11px] font-bold text-stone-400 uppercase tracking-wider">
                            <span>Speech Speed (बोलने की गति): {speechRate}x</span>
                            <span className="text-[10px] text-stone-500 lowercase">0.85x - 0.95x is best for clarity</span>
                          </div>
                          <input
                            type="range"
                            min="0.7"
                            max="1.5"
                            step="0.05"
                            value={speechRate}
                            onChange={(e) => {
                              setSpeechRate(parseFloat(e.target.value));
                              setVoicePersona('custom');
                            }}
                            className="w-full accent-amber-500 h-1.5 bg-stone-900 rounded-lg cursor-pointer"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex justify-between text-[11px] font-bold text-stone-400 uppercase tracking-wider">
                            <span>Speech Pitch (सुर/तारत्व): {speechPitch}</span>
                            <span className="text-[10px] text-stone-500 lowercase">1.05 - 1.1 sounds more sweet & warm</span>
                          </div>
                          <input
                            type="range"
                            min="0.7"
                            max="1.4"
                            step="0.05"
                            value={speechPitch}
                            onChange={(e) => {
                              setSpeechPitch(parseFloat(e.target.value));
                              setVoicePersona('custom');
                            }}
                            className="w-full accent-amber-500 h-1.5 bg-stone-900 rounded-lg cursor-pointer"
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Quick Welcoming Voice Actions Guide Bar */}
              <div className="px-5 py-3.5 bg-stone-950/60 border-b border-stone-850 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 shrink-0">
                <div className="flex items-center space-x-2 text-stone-300">
                  <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
                  <div>
                    <span className="text-xs font-black uppercase tracking-wider text-amber-400 block">
                      Quick Voice Helpers (त्वरित वॉयस गाइड):
                    </span>
                    <span className="text-[10px] text-stone-500 block">Single-tap to hear our concierge describe hospitality & menu</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2 w-full md:w-auto md:max-w-xl md:ml-auto">
                  <button
                    type="button"
                    onClick={triggerGreetingAction}
                    className="px-3 py-2 bg-gradient-to-r from-amber-500/10 to-amber-600/10 hover:from-amber-500/20 hover:to-amber-600/20 border border-amber-500/20 hover:border-amber-500/40 text-[10px] sm:text-xs font-bold text-amber-300 rounded-xl flex items-center justify-center space-x-1.5 transition-all text-center cursor-pointer shadow-sm"
                    title="Warm Voice Greeting (स्वागतम)"
                  >
                    <Smile className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Greet (स्वागतम)</span>
                  </button>
                  <button
                    type="button"
                    onClick={triggerSpecialsAction}
                    className="px-3 py-2 bg-gradient-to-r from-emerald-500/10 to-emerald-600/10 hover:from-emerald-500/20 hover:to-emerald-600/20 border border-emerald-500/20 hover:border-emerald-500/40 text-[10px] sm:text-xs font-bold text-emerald-300 rounded-xl flex items-center justify-center space-x-1.5 transition-all text-center cursor-pointer shadow-sm"
                    title="Today's Culinary Specials (विशेष व्यंजन)"
                  >
                    <Coffee className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Specials (व्यंजन)</span>
                  </button>
                  <button
                    type="button"
                    onClick={triggerReservationAction}
                    className="px-3 py-2 bg-gradient-to-r from-rose-500/10 to-rose-600/10 hover:from-rose-500/20 hover:to-rose-600/20 border border-rose-500/20 hover:border-rose-500/40 text-[10px] sm:text-xs font-bold text-rose-300 rounded-xl flex items-center justify-center space-x-1.5 transition-all text-center cursor-pointer shadow-sm"
                    title="Table Bookings & Party Room (बुकिंग)"
                  >
                    <CalendarRange className="w-4 h-4 text-rose-400 shrink-0" />
                    <span>Book Table (बुकिंग)</span>
                  </button>
                </div>
              </div>

              {/* Top Controls and Input */}
              <div className="p-5 bg-stone-950/20 border-b border-stone-850 shrink-0 space-y-3.5">
                {/* Main Form */}
                <form onSubmit={handleFormSubmit} className="flex items-center space-x-3">
                  <div className="relative flex-1 flex items-center">
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="पूछें - हमारे व्यंजन, बगीचा या पार्टी बुकिंग के बारे में..."
                      disabled={isLoading}
                      className="w-full bg-stone-900 border border-stone-800 rounded-2xl pl-5 pr-14 py-4 text-sm sm:text-base text-stone-200 focus:outline-none focus:border-amber-500/70 placeholder:text-stone-500"
                    />
                    
                    {/* Microphone Button */}
                    <button
                      type="button"
                      onClick={toggleListening}
                      className={`absolute right-4 p-2 rounded-xl transition-all cursor-pointer ${
                        isListening
                          ? 'bg-red-500/20 text-red-400 border border-red-500/30 scale-110 animate-pulse'
                          : 'text-stone-400 hover:text-amber-400 hover:bg-stone-850'
                      }`}
                      title={isListening ? "Listening... Click to stop" : "Speak (बोलो)"}
                    >
                      <Mic className="w-5 h-5" />
                    </button>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading || !input.trim()}
                    className="w-14 h-14 rounded-2xl bg-amber-500 hover:bg-amber-400 disabled:bg-stone-850 disabled:text-stone-600 text-stone-950 flex items-center justify-center cursor-pointer transition-colors shrink-0 shadow-lg"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </form>

                {/* Quick Presets */}
                <div className="flex flex-wrap gap-2 overflow-x-auto pb-1 max-h-[70px] scrollbar-none">
                  {PRESET_QUESTIONS.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(q.text)}
                      disabled={isLoading}
                      className="px-3.5 py-1.5 bg-stone-900 hover:bg-stone-850 hover:border-amber-500/30 border border-stone-800 text-[10px] sm:text-xs text-stone-300 hover:text-amber-400 rounded-full transition-all shrink-0 cursor-pointer"
                    >
                      {q.text}
                    </button>
                  ))}
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-stone-900/10 scrollbar-thin scrollbar-thumb-stone-800 scrollbar-track-transparent">
                
                <AnimatePresence initial={false}>
                  {messages.map((msg, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className={`flex items-start space-x-3 max-w-[85%] ${
                        msg.role === 'user' ? 'ml-auto flex-row-reverse space-x-reverse' : 'mr-auto'
                      }`}
                    >
                      {/* Icon Avatar */}
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                        msg.role === 'user' 
                          ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' 
                          : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                      }`}>
                        {msg.role === 'user' ? (
                          <UserIcon className="w-4 h-4" />
                        ) : (
                          <Bot className="w-4 h-4" />
                        )}
                      </div>

                      {/* Bubble Content */}
                      <div className={`p-4 md:p-5 rounded-2xl text-sm sm:text-base md:text-lg leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-amber-500 text-stone-950 font-semibold rounded-tr-none shadow-md shadow-amber-500/5'
                          : 'bg-stone-950/80 border border-stone-850 text-stone-200 rounded-tl-none'
                      }`}>
                        {renderMessageContent(msg)}
                        
                        {/* Speak controls inside bubble */}
                        <div className={`flex items-center justify-between mt-2 pt-2 border-t ${
                          msg.role === 'user' ? 'border-stone-950/10' : 'border-stone-800/40'
                        }`}>
                          <button
                            onClick={() => speakText(msg.content, index)}
                            className={`flex items-center space-x-1 py-0.5 px-2 rounded-md text-[10px] transition-colors cursor-pointer ${
                              msg.role === 'user'
                                ? 'text-stone-900 hover:bg-stone-950/10 font-bold'
                                : 'text-stone-400 hover:text-amber-400 hover:bg-stone-900 font-bold'
                            }`}
                            title={speakingIndex === index ? "Stop Speaking" : "Listen (बोलो)"}
                          >
                            {speakingIndex === index ? (
                              <>
                                <VolumeX className="w-3.5 h-3.5 text-red-500 animate-pulse shrink-0" />
                                <span className={msg.role === 'user' ? 'text-stone-900 font-bold animate-pulse' : 'text-amber-400 font-bold animate-pulse'}>Stop</span>
                              </>
                            ) : (
                              <>
                                <Volume2 className="w-3.5 h-3.5 shrink-0" />
                                <span>सुनें (Listen)</span>
                              </>
                            )}
                          </button>

                          <div className={`text-[9px] ${
                            msg.role === 'user' ? 'text-stone-850/80' : 'text-stone-500'
                          }`}>
                            {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {/* Loading bubble */}
                {isLoading && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center space-x-3 max-w-[80%]"
                  >
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 text-emerald-400">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div className="bg-stone-950/80 border border-stone-850 p-4 rounded-2xl rounded-tl-none flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                      <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                      <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                    </div>
                  </motion.div>
                )}

                {/* Error Message */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-xs flex items-center space-x-2"
                  >
                    <span>⚠️ {error}</span>
                  </motion.div>
                )}

                <div ref={chatEndRef} />
              </div>

            </div>

          </div>
        </section>
      );
    }
