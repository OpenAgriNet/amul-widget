import type { WidgetLocale } from "@openagrinet/amul-widget-contracts"

type WidgetCopy = {
  language: string
  welcome: string
  placeholder: string
  disclaimer: string
  unavailable: string
  retry: string
  close: string
  send: string
  copy: string
  copied: string
  seeMoreQuestions: string
  backToConversation: string
  backToQuestions: string
  loaderMessages: string[]
  pinnedQuestions: string[]
  questionPool: string[]
}

export const languageLabels: Record<WidgetLocale, string> = {
  en: "English",
  hi: "हिन्दी",
  gu: "ગુજરાતી",
}

// Welcome, placeholder, disclaimer, loader and question texts are copied from amul-ui's
// translations/{en,hi,gu}.json (amul-prod), so the widget reads the same as amulai.in/chat.
// The widget is anonymous, so only questions that need no farmer profile are kept: the main
// chat's "my milk / my earnings / my cattle / my village / my taluka" cards are left out.
export const widgetCopy: Record<WidgetLocale, WidgetCopy> = {
  en: {
    language: "Choose language",
    welcome: "I am Sarlaben. You can ask me any question about animal husbandry and farming.\nCall or WhatsApp me right now at 08035453545.",
    placeholder: "Ask your question...",
    disclaimer: "AI-generated content. Please verify locally if required.",
    unavailable: "The advisory service is temporarily unavailable.",
    retry: "Try again",
    close: "Close Amul AI",
    send: "Send question",
    copy: "Copy",
    copied: "Copied",
    seeMoreQuestions: "See more questions",
    backToConversation: "Back to conversation",
    backToQuestions: "Back to questions",
    loaderMessages: [
      "Understanding your question...",
      "Finding Right information...",
      "Preparing the answer...",
    ],
    pinnedQuestions: [
      "What should be done to increase milk production?",
      "Give me detailed information about all the animal husbandry and farming support schemes of the milk union, the Government of Gujarat and the Government of India.",
      "Tell me today's or the latest APMC prices for tomato, onion, potato, green chilli and lemon.",
      "Help me buy a new cow or buffalo",
    ],
    questionPool: [
      "When should a cow/buffalo in heat be bred?",
      "When should a cow/buffalo be bred again after calving?",
      "What are the reasons for the retention of the afterbirth (placenta)?",
      "When should the placenta be removed after calving?",
      "How can mastitis (udder swelling) be prevented?",
      "What to do to prevent FMD?",
      "What are the home remedies for bloat?",
      "What to do for tick control?",
      "When should deworming medicine be given to calves?",
      "How to take care of a pregnant animal?",
      "What is Silage?",
      "When should dehorning (disbudding) be done?",
      "Which animal breeds should be kept?",
    ],
  },
  hi: {
    language: "भाषा चुनें",
    welcome: "मैं सरलाबेन हूं। आप मुझसे पशुपालन और खेती के बारे में कोई भी सवाल पूछ सकते हैं।\nमुझसे अभी 08035453545 पर कॉल या व्हाट्सऐप करें।",
    placeholder: "मुझसे कुछ भी पूछें...",
    disclaimer: "यह जानकारी AI द्वारा बनाई गई है। जरूरत पड़ने पर कृपया नजदीकी डॉक्टर/विशेषज्ञ से जांच कराएं।",
    unavailable: "सलाह सेवा अभी उपलब्ध नहीं है।",
    retry: "फिर कोशिश करें",
    close: "Amul AI बंद करें",
    send: "सवाल भेजें",
    copy: "कॉपी करें",
    copied: "कॉपी हो गया",
    seeMoreQuestions: "और प्रश्न देखें",
    backToConversation: "बातचीत पर वापस जाएं",
    backToQuestions: "प्रश्नों पर वापस जाएं",
    loaderMessages: [
      "आपके सवाल को समझा जा रहा है...",
      "उपयुक्त जानकारी खोजी जा रही है...",
      "जवाब तैयार किया जा रहा है...",
    ],
    pinnedQuestions: [
      "दूध उत्पादन बढ़ाने के लिए क्या करना चाहिए?",
      "पशुपालन और खेती सहायता के लिए दूध संघ, गुजरात सरकार और भारत सरकार की सभी योजनाओं की विस्तृत जानकारी दें।",
      "आज के या पिछले टमाटर, प्याज, आलू, हरी मिर्च और नींबू के APMC भाव बताइए।",
      "नई गाय या भैंस खरीदने में मदद करें",
    ],
    questionPool: [
      "हीट में आई गाय/भैंस को कब दोबारा गर्भाधान कराना चाहिए?",
      "ब्याने के बाद गाय/भैंस को फिर कब गर्भाधान कराना चाहिए?",
      "झिल्ली (मेली) न गिरने के कारण क्या हैं?",
      "ब्याने के बाद मेली कब गिरवानी चाहिए?",
      "थन में सूजन (मास्टाइटिस) को कैसे रोका जा सकता है?",
      "खुरपका-मुंहपका (FMD) रोकने के लिए क्या करना चाहिए?",
      "अफरा होने पर घरेलू उपचार क्या हैं?",
      "टिक (इतरड़ी) नियंत्रण के लिए क्या करना चाहिए?",
      "बछड़ों को कृमिनाशक दवा कब देनी चाहिए?",
      "गाभिन पशु की देखभाल कैसे करें?",
      "सायलेज क्या है?",
      "सींग दागने (डीहॉर्निंग) का सही समय कब है?",
      "कौन सी नस्ल के पशु रखने चाहिए?",
    ],
  },
  gu: {
    language: "ભાષા પસંદ કરો",
    welcome: "હું સરલાબેન છું, તમે મને પશુપાલન અને ખેતી વિષે કોઈ પણ પ્રશ્ન પૂછી શકો છો.\nમારી સાથે ૦૮૦૩૫૪૫૩૫૪૫ પર હમણાં જ કોલ / વૉટ્સએપ કરો.",
    placeholder: "મને કંઈપણ પૂછો...",
    disclaimer: "આ માહિતી AI દ્વારા બનાવેલી છે. જરૂરી જણાય તો કૃપા કરીને નજીકના ડૉક્ટર / નિષ્ણાત પાસે ચકાસણી કરાવો.",
    unavailable: "સલાહ સેવા હાલમાં ઉપલબ્ધ નથી.",
    retry: "ફરી પ્રયાસ કરો",
    close: "Amul AI બંધ કરો",
    send: "પ્રશ્ન મોકલો",
    copy: "કૉપિ કરો",
    copied: "કૉપિ થઈ ગયું",
    seeMoreQuestions: "વધુ પ્રશ્નો જુઓ",
    backToConversation: "વાતચીત પર પાછા જાઓ",
    backToQuestions: "પ્રશ્નો પર પાછા જાઓ",
    loaderMessages: [
      "તમારો પ્રશ્ન સમજવામાં આવી રહ્યો છે...",
      "યોગ્ય માહિતી શોધવામાં આવી રહી છે...",
      "જવાબ તૈયાર કરવામાં આવી રહ્યો છે...",
    ],
    pinnedQuestions: [
      "દૂધ ઉત્પાદન વધારવા માટે શું કરવું જોઈએ?",
      "પશુપાલન અને ખેતી સહાય માટેની દૂધ સંઘ, ગુજરાત સરકાર અને ભારત સરકારની બધી યોજનાઓની વિગતવાર માહિતી આપો",
      "આજના અથવા છેલ્લા ટામેટાં, ડુંગળી, બટાકા, લીલા મરચાં અને લીંબુ ના APMC ના ભાવ જણાવો.",
      "નવી ગાય કે ભેંસ ખરીદવા માટે મદદ કરો",
    ],
    questionPool: [
      "વેતર આવેલ ગાય- ભેંસ ક્યારે ફેળવવી?",
      "વિયાણ બાદ ગાય/ભેંસને ફરી ક્યારે ફેળવવી?",
      "મેલી ન પડવાના કારણો શું છે?",
      "વિયાણ બાદ મેલી ક્યારે પડાવી જોઈએ?",
      "આઉનો સોજો કેવી રીતે અટકાવી શકાય?",
      "ખરવામોંવાસો અટકાવવા શું કરવું?",
      "આફરામાં ઘરગથ્થુ ઉપચાર શું છે?",
      "ઈતરડી નિયંત્રણ માટે શું કરવું?",
      "બચ્ચાઓને કરમિયાની દવા ક્યારે આપવી?",
      "ગાભણ પશુની માવજત કેવી રીતે કરવી?",
      "સાયલેજ એટલે શું?",
      "શિંગ ડામવા ક્યારે જોઈએ?",
      "કઈ ઓલાદના પશુ રાખવા જોઈએ?",
    ],
  },
}
