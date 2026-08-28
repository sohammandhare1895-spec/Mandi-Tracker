import React, { useState } from 'react';
import { 
  Language 
} from '../types';
import { translations } from '../i18n/translations';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  Sparkles, 
  Send, 
  HelpCircle, 
  MessageSquare, 
  Bot, 
  User, 
  ThumbsUp, 
  ShieldCheck 
} from 'lucide-react';

interface FarmerVoiceAssistantProps {
  language: Language;
}

interface Message {
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}

const PRESET_QUESTIONS: Record<Language, { q: string; a: string }[]> = {
  en: [
    {
      q: "When will Onion prices rise in Nashik Mandi?",
      a: "AgriConnect AI predicts Lasalgaon and Nashik Onion prices will rise by +8.4% (reaching ~₹3,140/Qtl) over the next 4 days due to unseasonal rain forecasts and increased export shipments from JNPT. Recommendation: HOLD harvest."
    },
    {
      q: "How does 100% Escrow protect me from payment fraud?",
      a: "Before the truck arrives at your farmgate, the corporate buyer must pre-deposit 25% into an RBI-regulated escrow account. The remaining 75% is triggered instantly to your bank/UPI the moment the digital weighbridge QR code is scanned."
    },
    {
      q: "How to pool my crop in FPO 10+ Ton Bulk Lot?",
      a: "Go to the FPO Aggregation tab and click 'Pool Farmer Yield'. Enter your tonnage and moisture. Corporate buyers like ITC pay a +10% bulk premium compared to individual smallholder spot sales."
    },
    {
      q: "What is the 50% Cold Storage subsidy in Maharashtra?",
      a: "Under the Maharashtra Agribusiness & Rural Transformation Project (SMART), farmers storing produce in WDRA accredited warehouses receive up to 50% rental subsidy and electronic warehouse receipts (e-NWR) for low-interest bank loans."
    }
  ],
  mr: [
    {
      q: "नाशिक बाजारात कांद्याचे भाव कधी वाढतील?",
      a: "अॅग्रीकनेक्ट AI अंदाजानुसार लासलगाव आणि नाशिक बाजारात पुढील ४ दिवसांत कांद्याचे भाव +८.४% (सुमारे ₹३,१४०/क्विंटल) वाढण्याची शक्यता आहे. कारण जेएनपीटी बंदरातून निर्यात मागणी वाढली असून अवकाळी पावसाचा अंदाज आहे. सल्ला: माल रोखून ठेवा."
    },
    {
      q: "एस्क्रो पेमेंटमुळे शेतकऱ्याची फसवणूक कशी टळते?",
      a: "गाडी शेतावर येण्यापूर्वी व्यापारी २५% अग्रिम रक्कम बँकेच्या सुरक्षित एस्क्रो खात्यात जमा करतो. शेतात डिजिटल वजन होताच उर्वरित ७५% रक्कम थेट तुमच्या बँक खात्यात तात्काळ जमा होते."
    },
    {
      q: "FPO द्वारे १०+ टन एकत्रित माल कसा विकावा?",
      a: "FPO टॅबवर जाऊन 'शेतकरी माल जोडा' वर क्लिक करा. तुमचे वजन व आर्द्रता नोंदवा. आयटीसी व रिलायन्ससारख्या कंपन्या एकत्रित मालाला ८-१५% जास्त भाव देतात."
    },
    {
      q: "शीतगृहासाठी ५०% शासकीय अनुदान कसे मिळते?",
      a: "महाराष्ट्र शासनाच्या 'स्मार्ट' (SMART) प्रकल्पांतर्गत मान्यताप्राप्त गोदामात माल ठेवल्यास ५०% भाडे अनुदान मिळते आणि गोदाम पावतीवर तात्काळ बँक कर्जही मिळते."
    }
  ],
  hi: [
    {
      q: "नासिक मंडी में प्याज के भाव कब बढ़ेंगे?",
      a: "एग्रीकनेक्ट AI के अनुसार लासलगांव व नासिक मंडी में अगले 4 दिनों में प्याज के भाव +8.4% (लगभग ₹3,140/क्विंटल) बढ़ने का अनुमान है। सलाह: माल रोककर रखें।"
    },
    {
      q: "एस्क्रो गारंटी से किसान को क्या सुरक्षा मिलती है?",
      a: "खेत पर गाड़ी आने से पहले खरीदार को 25% अग्रिम राशि एस्क्रो खाते में जमा करनी होती है। खेत पर धर्मकांटे से तौल होते ही शेष राशि सीधे बैंक खाते में जमा हो जाती है।"
    },
    {
      q: "FPO में 10+ टन सामूहिक लॉट में उपज कैसे बेचें?",
      a: "FPO टैब में जाकर 'किसान उपज जोड़ें' पर क्लिक करें। आईटीसी और बिगबास्केट जैसी कंपनियां बड़े लॉट पर 10% अतिरिक्त प्रीमियम भाव देती हैं।"
    },
    {
      q: "कोल्ड स्टोरेज पर 50% सरकारी सब्सिडी कैसे प्राप्त करें?",
      a: "महाराष्ट्र शासन के तहत मान्यता प्राप्त WDRA गोदामों में माल रखने पर 50% किराया सब्सिडी और गोदाम रसीद पर तुरंत बैंक ऋण मिलता है।"
    }
  ]
};

export const FarmerVoiceAssistant: React.FC<FarmerVoiceAssistantProps> = ({ language }) => {
  const t = translations[language];
  const [isListening, setIsListening] = useState(false);
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'bot',
      text: language === 'mr'
        ? 'नमस्कार! मी आपला अॅग्रीकनेक्ट AI कृषी सल्लागार आहे. मंडी भाव, AI अंदाज किंवा एस्क्रो पेमेंटबद्दल काहीही विचारा.'
        : language === 'hi'
        ? 'नमस्ते! मैं आपका एग्रीकनेक्ट AI कृषि सलाहकार हूँ। मंडी भाव, AI पूर्वानुमान या एस्क्रो भुगतान के बारे में कुछ भी पूछें।'
        : 'Namaskar! I am your AgriConnect AI Agricultural Advisor. Ask me about APMC Mandi prices, AI forecasts, Escrow protection, or FPO bulk pooling.',
      timestamp: 'Just now'
    }
  ]);

  const handleSend = (queryText?: string) => {
    const textToSend = queryText || inputText;
    if (!textToSend.trim()) return;

    const userMsg: Message = {
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');

    // Simulate AI response
    setTimeout(() => {
      // Check if matches a preset query
      const presets = PRESET_QUESTIONS[language] || PRESET_QUESTIONS.en;
      const matched = presets.find(p => textToSend.toLowerCase().includes(p.q.toLowerCase().split(' ')[0]));
      
      const botResponseText = matched 
        ? matched.a 
        : language === 'mr'
        ? `आपल्या प्रश्नाबद्दल धन्यवाद: "${textToSend}". कृषी उत्पन्न बाजार समितीच्या ताज्या माहितीनुसार सर्व व्यवहार सुरक्षित एस्क्रो आणि AI भावावर आधारित आहेत.`
        : language === 'hi'
        ? `आपके प्रश्न के लिए धन्यवाद: "${textToSend}". मंडी के लाइव डेटा और AI मॉडल के अनुसार सभी सौदे पूरी तरह सुरक्षित एस्क्रो पर आधारित हैं।`
        : `Thank you for your question regarding: "${textToSend}". Grounded in MSAMB data, all transactions are secured with 100% Escrow advance and direct farmgate pickup.`;

      const botMsg: Message = {
        sender: 'bot',
        text: botResponseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMsg]);
    }, 600);
  };

  const handleToggleVoice = () => {
    if (!isListening) {
      setIsListening(true);
      // Simulate listening speech
      setTimeout(() => {
        setIsListening(false);
        const randomPreset = (PRESET_QUESTIONS[language] || PRESET_QUESTIONS.en)[0].q;
        handleSend(randomPreset);
      }, 2000);
    } else {
      setIsListening(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-emerald-200 shadow-sm p-5 sm:p-6 space-y-4">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-700 to-emerald-900 text-white flex items-center justify-center font-bold shadow-xs">
            <Bot className="w-5 h-5 text-amber-300" />
          </div>
          <div>
            <h3 className="font-extrabold text-sm sm:text-base text-emerald-950">
              Kisan AI Voice & Market Intelligence Assistant
            </h3>
            <p className="text-xs text-slate-500">
              Multilingual regional speech & query assistant for Maharashtra farmers
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>Agri-LLM Ready</span>
        </div>
      </div>

      {/* Preset Quick Chips */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
        {(PRESET_QUESTIONS[language] || PRESET_QUESTIONS.en).map((preset, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(preset.q)}
            className="px-3 py-1.5 rounded-full bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-950 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0"
          >
            {preset.q}
          </button>
        ))}
      </div>

      {/* Message Chat Container */}
      <div className="space-y-3 max-h-72 overflow-y-auto p-4 rounded-2xl bg-slate-50 border border-slate-200">
        {messages.map((m, idx) => {
          const isUser = m.sender === 'user';

          return (
            <div
              key={idx}
              className={`flex items-start gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              {!isUser && (
                <div className="w-7 h-7 rounded-lg bg-emerald-800 text-white flex items-center justify-center text-xs shrink-0 mt-0.5">
                  <Bot className="w-4 h-4 text-amber-300" />
                </div>
              )}

              <div
                className={`p-3.5 rounded-2xl text-xs max-w-md shadow-xs leading-relaxed ${
                  isUser
                    ? 'bg-emerald-800 text-white rounded-tr-none'
                    : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none font-medium'
                }`}
              >
                <p>{m.text}</p>
                <div className={`text-[10px] mt-1 text-right ${isUser ? 'text-emerald-200' : 'text-slate-400'}`}>
                  {m.timestamp}
                </div>
              </div>

              {isUser && (
                <div className="w-7 h-7 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center text-xs shrink-0 mt-0.5 font-bold">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Input Bar & Voice Mic */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleToggleVoice}
          className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all cursor-pointer shadow-xs shrink-0 ${
            isListening
              ? 'bg-rose-500 text-white animate-pulse ring-4 ring-rose-200'
              : 'bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold'
          }`}
          title={isListening ? 'Listening to speech...' : 'Speak in Marathi/Hindi/English'}
        >
          {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
        </button>

        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder={
            language === 'mr'
              ? 'कांदा भाव, वाहतूक किंवा एस्क्रो बद्दल विचारा...'
              : language === 'hi'
              ? 'प्याज भाव, ढुलाई या एस्क्रो के बारे में पूछें...'
              : 'Ask anything about crop prices, transport, or escrow...'
          }
          className="flex-1 bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold text-emerald-950 focus:ring-2 focus:ring-emerald-600 focus:outline-hidden"
        />

        <button
          type="button"
          onClick={() => handleSend()}
          className="w-11 h-11 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white flex items-center justify-center transition-colors cursor-pointer shadow-xs shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
