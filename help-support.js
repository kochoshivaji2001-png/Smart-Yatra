document.addEventListener("DOMContentLoaded", () => {
  const topicDetails = {
    "travel-id": {
      title: "Travel ID Assistance",
      description: "The Travel ID page is a frontend demonstration. It shows sample passenger details and a demo QR code; it does not register a passenger or verify a real account.",
      href: "digital-travel-id.html",
      link: "Open Digital Travel ID"
    },
    tickets: {
      title: "Digital Ticket Help",
      description: "You can preview a sample ticket and use the print or download demo actions. It is not a valid ticket, and no booking or official ticket is issued.",
      href: "digital-ticket.html",
      link: "Open Ticket Demo"
    },
    journey: {
      title: "Search Journey Help",
      description: "Choose a mandal, select a stop, then review any available routes. Only verified route information is displayed; missing details are not guessed.",
      href: "passenger-dashboard.html",
      link: "Open Passenger Dashboard"
    },
    stops: {
      title: "Nearby Bus Stops",
      description: "Choose a mandal in the passenger dashboard to browse its stops. Stop locations, villages, distances and map markers appear only when verified data is available.",
      href: "passenger-dashboard.html?step=2",
      link: "Browse Mandals and Stops"
    },
    tracking: {
      title: "Live Bus Tracking",
      description: "The tracking page reports a bus location only when an authorised GPS source supplies it. If no tracking source is connected, the location remains unavailable.",
      href: "live-tracking.html",
      link: "Open Live Tracking"
    },
    voice: {
      title: "AI Voice Assistant",
      description: "The assistant uses browser speech tools and local verified transport data. Text input is available when speech recognition is unsupported. No AI service is connected.",
      href: "voice-assistant.html",
      link: "Open Voice Assistant"
    },
    profile: {
      title: "Passenger Profile",
      description: "View and edit the sample profile and accessibility preferences. Changes are held in page memory only and reset when the page reloads.",
      href: "passenger-profile.html",
      link: "Open Passenger Profile"
    },
    notifications: {
      title: "Notifications & Alerts",
      description: "You can view demo notification preferences in your profile. There is no live alert feed or notification delivery connected in this frontend demo.",
      href: "passenger-profile.html#travelPreferences",
      link: "Open Notification Preferences"
    }
  };

  const topicButtons = [...document.querySelectorAll("[data-help-topic]")];
  const topicTitle = document.getElementById("topicTitle");
  const topicDescription = document.getElementById("topicDescription");
  const topicLink = document.getElementById("topicLink");

  topicButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const topic = topicDetails[button.dataset.helpTopic];
      if (!topic) return;

      topicButtons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      topicTitle.textContent = topic.title;
      topicDescription.textContent = topic.description;
      topicLink.href = topic.href;
      topicLink.firstChild.textContent = `${topic.link} `;
      topicLink.hidden = false;
    });
  });

  const faqSearch = document.getElementById("faqSearch");
  const clearSearchButton = document.getElementById("clearSearchButton");
  const faqItems = [...document.querySelectorAll(".faq-item")];
  const faqCount = document.getElementById("faqCount");
  const faqEmpty = document.getElementById("faqEmpty");

  function filterFaqs() {
    const query = faqSearch.value.trim().toLocaleLowerCase();
    let visibleCount = 0;

    faqItems.forEach((item) => {
      const matches = !query || item.textContent.toLocaleLowerCase().includes(query);
      item.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    faqCount.textContent = query
      ? `Showing ${visibleCount} of ${faqItems.length} questions`
      : `Showing ${faqItems.length} questions`;
    faqEmpty.hidden = visibleCount > 0;
  }

  faqSearch.addEventListener("input", filterFaqs);
  clearSearchButton.addEventListener("click", () => {
    faqSearch.value = "";
    filterFaqs();
    faqSearch.focus();
  });

  const voiceCopy = {
    en: {
      ready: "Ready. You can also type a question below.",
      unsupported: "Speech recognition is not supported in this browser. Type your question below.",
      permission: "Microphone access was blocked. Allow it in your browser settings, or type your question.",
      noMicrophone: "No microphone was detected. Check your device or type your question.",
      noSpeech: "No speech was detected. Try again or type your question.",
      error: "Speech recognition could not start. Type your question instead.",
      noMatch: "I couldn't match that to a built-in help topic. Try the FAQ search or choose a topic above.",
      topics: {
        travelId: "The Travel ID page currently shows demo details only. It does not create or register a real passenger ID.",
        tickets: "The ticket page creates a demo preview only. It is not valid for travel and does not issue an official ticket.",
        journey: "Choose a mandal in the passenger dashboard, then review available stops and verified routes. Missing route details are not guessed.",
        stops: "Choose a mandal to browse its stops. Stop locations and distances appear only when verified information is available.",
        tracking: "Live tracking shows a bus location only when an authorised GPS source supplies it. Otherwise, the location is unavailable.",
        voice: "The Voice Assistant uses browser speech tools and loaded verified data. You can type if speech recognition is unavailable. No AI backend is connected.",
        profile: "Profile edits and preferences stay in page memory and reset when the page reloads.",
        notifications: "Notification controls are demo preferences only. No live alert feed or delivery is connected."
      }
    },
    te: {
      ready: "సిద్ధంగా ఉంది. కింద మీ ప్రశ్నను టైప్ చేయవచ్చు.",
      unsupported: "ఈ బ్రౌజర్‌లో మాటల గుర్తింపు లేదు. కింద మీ ప్రశ్నను టైప్ చేయండి.",
      permission: "మైక్రోఫోన్ అనుమతి నిలిపివేయబడింది. బ్రౌజర్ సెట్టింగ్‌లలో అనుమతించండి లేదా ప్రశ్న టైప్ చేయండి.",
      noMicrophone: "మైక్రోఫోన్ గుర్తించబడలేదు. పరికరాన్ని తనిఖీ చేయండి లేదా ప్రశ్న టైప్ చేయండి.",
      noSpeech: "మాటలు గుర్తించబడలేదు. మళ్లీ ప్రయత్నించండి లేదా ప్రశ్న టైప్ చేయండి.",
      error: "మాటల గుర్తింపు ప్రారంభం కాలేదు. బదులుగా ప్రశ్న టైప్ చేయండి.",
      noMatch: "ఈ ప్రశ్నకు సరిపోయే సహాయ అంశం దొరకలేదు. FAQ వెతకండి లేదా పై అంశాన్ని ఎంచుకోండి.",
      topics: {
        travelId: "ట్రావెల్ ID పేజీలో ప్రస్తుతం డెమో వివరాలే ఉన్నాయి. ఇది నిజమైన ప్రయాణికుల IDని సృష్టించదు లేదా నమోదు చేయదు.",
        tickets: "టికెట్ పేజీ డెమో ప్రివ్యూ మాత్రమే చూపిస్తుంది. ఇది ప్రయాణానికి చెల్లదు; అధికారిక టికెట్ జారీ చేయదు.",
        journey: "ప్రయాణికుల డాష్‌బోర్డ్‌లో మండలాన్ని ఎంచుకుని అందుబాటులో ఉన్న స్టాప్‌లు, ధృవీకరించిన రూట్లను చూడండి. లేని వివరాలను ఊహించము.",
        stops: "స్టాప్‌లను చూడటానికి మండలాన్ని ఎంచుకోండి. ధృవీకరించిన సమాచారం ఉన్నప్పుడే స్థానాలు, దూరాలు కనిపిస్తాయి.",
        tracking: "అధికారిక GPS సమాచారం అందినప్పుడే లైవ్ ట్రాకింగ్ బస్సు స్థానాన్ని చూపిస్తుంది. లేకపోతే స్థానం అందుబాటులో ఉండదు.",
        voice: "వాయిస్ అసిస్టెంట్ బ్రౌజర్ మాటల సాధనాలు, లోడ్ చేసిన ధృవీకరించిన సమాచారాన్ని ఉపయోగిస్తుంది. మాటల గుర్తింపు లేకుంటే టైప్ చేయండి. AI బ్యాక్‌ఎండ్ అనుసంధానించలేదు.",
        profile: "ప్రొఫైల్ మార్పులు, ప్రాధాన్యతలు ఈ పేజీ మెమరీలోనే ఉంటాయి; పేజీ మళ్లీ లోడ్ అయితే తొలగిపోతాయి.",
        notifications: "నోటిఫికేషన్ నియంత్రణలు డెమో ప్రాధాన్యతలు మాత్రమే. లైవ్ అలర్ట్‌లు లేదా డెలివరీ అనుసంధానించలేదు."
      }
    },
    hi: {
      ready: "तैयार है। आप नीचे अपना सवाल टाइप भी कर सकते हैं।",
      unsupported: "इस ब्राउज़र में वाक् पहचान उपलब्ध नहीं है। नीचे सवाल टाइप करें।",
      permission: "माइक्रोफ़ोन की अनुमति नहीं मिली। ब्राउज़र सेटिंग में अनुमति दें या सवाल टाइप करें।",
      noMicrophone: "माइक्रोफ़ोन नहीं मिला। डिवाइस जाँचें या सवाल टाइप करें।",
      noSpeech: "कोई आवाज़ नहीं पहचानी गई। फिर कोशिश करें या सवाल टाइप करें।",
      error: "वाक् पहचान शुरू नहीं हो सकी। इसके बजाय सवाल टाइप करें।",
      noMatch: "इस सवाल से जुड़ा मदद विषय नहीं मिला। FAQ खोजें या ऊपर कोई विषय चुनें।",
      topics: {
        travelId: "Travel ID पेज पर अभी केवल डेमो जानकारी है। इससे असली यात्री ID नहीं बनती या पंजीकृत नहीं होती।",
        tickets: "टिकट पेज केवल डेमो प्रीव्यू बनाता है। यह यात्रा के लिए मान्य नहीं है और आधिकारिक टिकट जारी नहीं करता।",
        journey: "यात्री डैशबोर्ड में मंडल चुनें और उपलब्ध स्टॉप तथा सत्यापित रूट देखें। अनुपलब्ध जानकारी का अनुमान नहीं लगाया जाता।",
        stops: "स्टॉप देखने के लिए मंडल चुनें। स्थान और दूरी केवल सत्यापित जानकारी उपलब्ध होने पर दिखते हैं।",
        tracking: "लाइव ट्रैकिंग बस की स्थिति तभी दिखाती है जब अधिकृत GPS जानकारी मिले। अन्यथा स्थिति उपलब्ध नहीं होती।",
        voice: "वॉइस असिस्टेंट ब्राउज़र के वाक् टूल और लोड किए गए सत्यापित डेटा का उपयोग करता है। वाक् पहचान न हो तो टाइप करें। AI बैकएंड जुड़ा नहीं है।",
        profile: "प्रोफ़ाइल और प्राथमिकता में बदलाव केवल पेज की मेमोरी में रहते हैं और पेज रीफ़्रेश होने पर हट जाते हैं।",
        notifications: "सूचना विकल्प केवल डेमो प्राथमिकताएँ हैं। लाइव अलर्ट या सूचना भेजना जुड़ा नहीं है।"
      }
    },
    or: {
      ready: "ପ୍ରସ୍ତୁତ। ଆପଣ ତଳେ ପ୍ରଶ୍ନ ଟାଇପ୍ କରିପାରିବେ।",
      unsupported: "ଏହି ବ୍ରାଉଜରରେ କଥା ଚିହ୍ନଟ ସମର୍ଥିତ ନୁହେଁ। ତଳେ ପ୍ରଶ୍ନ ଟାଇପ୍ କରନ୍ତୁ।",
      permission: "ମାଇକ୍ରୋଫୋନ୍ ଅନୁମତି ମିଳିଲା ନାହିଁ। ବ୍ରାଉଜର ସେଟିଂରେ ଅନୁମତି ଦିଅନ୍ତୁ କିମ୍ବା ପ୍ରଶ୍ନ ଟାଇପ୍ କରନ୍ତୁ।",
      noMicrophone: "ମାଇକ୍ରୋଫୋନ୍ ମିଳିଲା ନାହିଁ। ଡିଭାଇସ୍ ଯାଞ୍ଚ କରନ୍ତୁ କିମ୍ବା ପ୍ରଶ୍ନ ଟାଇପ୍ କରନ୍ତୁ।",
      noSpeech: "କୌଣସି କଥା ଚିହ୍ନଟ ହେଲା ନାହିଁ। ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ କିମ୍ବା ପ୍ରଶ୍ନ ଟାଇପ୍ କରନ୍ତୁ।",
      error: "କଥା ଚିହ୍ନଟ ଆରମ୍ଭ ହୋଇପାରିଲା ନାହିଁ। ବଦଳରେ ପ୍ରଶ୍ନ ଟାଇପ୍ କରନ୍ତୁ।",
      noMatch: "ଏହି ପ୍ରଶ୍ନ ପାଇଁ ସହାୟତା ବିଷୟ ମିଳିଲା ନାହିଁ। FAQ ଖୋଜନ୍ତୁ କିମ୍ବା ଉପରେ ଏକ ବିଷୟ ବାଛନ୍ତୁ।",
      topics: {
        travelId: "ଟ୍ରାଭେଲ୍ ID ପୃଷ୍ଠାରେ ବର୍ତ୍ତମାନ କେବଳ ଡେମୋ ସୂଚନା ଅଛି। ଏହା ପ୍ରକୃତ ଯାତ୍ରୀ ID ସୃଷ୍ଟି କିମ୍ବା ପଞ୍ଜୀକରଣ କରେ ନାହିଁ।",
        tickets: "ଟିକେଟ୍ ପୃଷ୍ଠା କେବଳ ଡେମୋ ପ୍ରିଭ୍ୟୁ ଦେଖାଏ। ଏହା ଯାତ୍ରା ପାଇଁ ବୈଧ ନୁହେଁ ଏବଂ ଅଧିକୃତ ଟିକେଟ୍ ଜାରି କରେ ନାହିଁ।",
        journey: "ଯାତ୍ରୀ ଡାଶବୋର୍ଡରେ ମଣ୍ଡଳ ବାଛନ୍ତୁ, ପରେ ଉପଲବ୍ଧ ଷ୍ଟପ୍ ଏବଂ ଯାଞ୍ଚ ହୋଇଥିବା ରୁଟ୍ ଦେଖନ୍ତୁ। ଅନୁପଲବ୍ଧ ସୂଚନା ଅନୁମାନ କରାଯାଏ ନାହିଁ।",
        stops: "ଷ୍ଟପ୍ ଦେଖିବାକୁ ମଣ୍ଡଳ ବାଛନ୍ତୁ। ଯାଞ୍ଚ ହୋଇଥିବା ସୂଚନା ଥିଲେ ମାତ୍ର ସ୍ଥାନ ଏବଂ ଦୂରତା ଦେଖାଯାଏ।",
        tracking: "ଅଧିକୃତ GPS ସୂଚନା ମିଳିଲେ ମାତ୍ର ଲାଇଭ୍ ଟ୍ରାକିଂ ବସ୍ ସ୍ଥାନ ଦେଖାଏ। ନହେଲେ ସ୍ଥାନ ଉପଲବ୍ଧ ନୁହେଁ।",
        voice: "ଭଏସ୍ ଆସିଷ୍ଟାଣ୍ଟ ବ୍ରାଉଜର କଥା ଉପକରଣ ଏବଂ ଲୋଡ୍ ହୋଇଥିବା ଯାଞ୍ଚିତ ତଥ୍ୟ ବ୍ୟବହାର କରେ। କଥା ଚିହ୍ନଟ ନହେଲେ ଟାଇପ୍ କରନ୍ତୁ। AI ବ୍ୟାକଏଣ୍ଡ୍ ସଂଯୁକ୍ତ ନୁହେଁ।",
        profile: "ପ୍ରୋଫାଇଲ୍ ଏବଂ ପସନ୍ଦର ପରିବର୍ତ୍ତନ କେବଳ ପୃଷ୍ଠାର ମେମୋରୀରେ ରହେ ଏବଂ ପୃଷ୍ଠା ପୁନଃଲୋଡ୍ ହେଲେ ହଟିଯାଏ।",
        notifications: "ବିଜ୍ଞପ୍ତି ବିକଳ୍ପଗୁଡ଼ିକ କେବଳ ଡେମୋ ପସନ୍ଦ। ଲାଇଭ୍ ଆଲର୍ଟ କିମ୍ବା ବିଜ୍ଞପ୍ତି ପଠାଇବା ସଂଯୁକ୍ତ ନୁହେଁ।"
      }
    }
  };

  const voiceTopics = [
    { key: "travelId", keywords: ["travel id", "digital id", "id assistance", "ట్రావెల్ id", "డిజిటల్ ఐడి", "యాత్ర ఐడి", "यात्रा आईडी", "ट्रैवल आईडी", "ଡିଜିଟାଲ୍ ଆଇଡି", "ଟ୍ରାଭେଲ୍ id"] },
    { key: "tickets", keywords: ["ticket", "fare", "టికెట్", "భారం", "టికెటింగ్", "टिकट", "किराया", "ଟିକେଟ୍", "ଭଡ଼ା"] },
    { key: "journey", keywords: ["journey", "route", "destination", "bus from", "ప్రయాణం", "రూట్", "గమ్యం", "यात्रा", "रूट", "गंतव्य", "ଯାତ୍ରା", "ରୁଟ୍", "ଗନ୍ତବ୍ୟ"] },
    { key: "stops", keywords: ["nearby", "bus stop", "stops", "స్థానాలు", "బస్ స్టాప్", "సమీప", "बस स्टॉप", "नज़दीक", "निकट", "ବସ୍ ଷ୍ଟପ୍", "ନିକଟ"] },
    { key: "tracking", keywords: ["tracking", "bus location", "where is bus", "gps", "ట్రాకింగ్", "బస్సు ఎక్కడ", "స్థానం", "ट्रैकिंग", "बस कहाँ", "स्थान", "ଟ୍ରାକିଂ", "ବସ୍ କେଉଁଠି", "ସ୍ଥାନ"] },
    { key: "voice", keywords: ["voice assistant", "microphone", "speech", "వాయిస్", "మైక్రోఫోన్", "ఆడియో", "वॉइस", "माइक्रोफ़ोन", "आवाज़", "ଭଏସ୍", "ମାଇକ୍ରୋଫୋନ୍", "କଥା"] },
    { key: "profile", keywords: ["profile", "settings", "accessibility", "ప్రొఫైల్", "సెట్టింగ్స్", "ప్రాధాన్యత", "प्रोफ़ाइल", "सेटिंग", "सुलभता", "ପ୍ରୋଫାଇଲ୍", "ସେଟିଂ", "ପ୍ରବେଶଯୋଗ୍ୟତା"] },
    { key: "notifications", keywords: ["notification", "alert", "notifications", "నోటిఫికేషన్", "అలర్ట్", "सूचना", "अलर्ट", "ବିଜ୍ଞପ୍ତି", "ଆଲର୍ଟ"] }
  ];

  const voiceLanguage = document.getElementById("voiceLanguage");
  const voiceMicButton = document.getElementById("voiceMicButton");
  const voiceStatus = document.getElementById("voiceStatus");
  const voiceQuestion = document.getElementById("voiceQuestion");
  const recognizedQuestion = document.getElementById("recognizedQuestion");
  const voiceAnswer = document.getElementById("voiceAnswer");
  const readAnswerButton = document.getElementById("readAnswerButton");
  const repeatAnswerButton = document.getElementById("repeatAnswerButton");
  const stopSpeechButton = document.getElementById("stopSpeechButton");
  const slowSpeechToggle = document.getElementById("slowSpeechToggle");
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognition = null;
  let isListening = false;
  let lastAnswer = "";

  function currentVoiceCopy() {
    return voiceCopy[voiceLanguage.value.slice(0, 2)] || voiceCopy.en;
  }

  function updateListeningState(listening) {
    isListening = listening;
    voiceMicButton.setAttribute("aria-pressed", String(listening));
  }

  function getVoiceAnswer(question) {
    const normalized = question.toLocaleLowerCase();
    const match = voiceTopics.find((topic) => topic.keywords.some((keyword) => normalized.includes(keyword)));
    return match ? currentVoiceCopy().topics[match.key] : currentVoiceCopy().noMatch;
  }

  function showVoiceAnswer(question) {
    const trimmed = question.trim();
    if (!trimmed) {
      voiceStatus.textContent = currentVoiceCopy().noMatch;
      return;
    }

    recognizedQuestion.textContent = trimmed;
    lastAnswer = getVoiceAnswer(trimmed);
    voiceAnswer.textContent = lastAnswer;
    readAnswerButton.disabled = false;
    repeatAnswerButton.disabled = false;
    voiceStatus.textContent = currentVoiceCopy().ready;
  }

  function speakAnswer() {
    if (!lastAnswer) {
      voiceStatus.textContent = "Ask a question to get a help answer first.";
      return;
    }
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
      voiceStatus.textContent = "Speech playback is not supported here. Read the captioned answer above.";
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(lastAnswer);
    utterance.lang = voiceLanguage.value;
    utterance.rate = slowSpeechToggle.checked ? 0.78 : 1;
    const baseLanguage = voiceLanguage.value.slice(0, 2).toLocaleLowerCase();
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find((voice) => voice.lang.toLocaleLowerCase() === voiceLanguage.value.toLocaleLowerCase())
      || voices.find((voice) => voice.lang.toLocaleLowerCase().startsWith(baseLanguage));
    if (preferredVoice) utterance.voice = preferredVoice;
    utterance.onstart = () => { voiceStatus.textContent = "Speaking the captioned help answer."; };
    utterance.onend = () => { voiceStatus.textContent = currentVoiceCopy().ready; };
    utterance.onerror = () => { voiceStatus.textContent = "Speech playback is unavailable. Read the captioned answer above."; };
    window.speechSynthesis.speak(utterance);
  }

  if (!Recognition) {
    voiceMicButton.disabled = true;
    voiceStatus.textContent = currentVoiceCopy().unsupported;
  } else {
    recognition = new Recognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.lang = voiceLanguage.value;
    recognition.onstart = () => {
      updateListeningState(true);
      voiceStatus.textContent = "Listening. Speak your question.";
    };
    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || "";
      voiceQuestion.value = transcript;
      showVoiceAnswer(transcript);
    };
    recognition.onerror = (event) => {
      updateListeningState(false);
      const errors = currentVoiceCopy();
      if (event.error === "not-allowed" || event.error === "service-not-allowed") {
        voiceStatus.textContent = errors.permission;
      } else if (event.error === "audio-capture") {
        voiceStatus.textContent = errors.noMicrophone;
      } else if (event.error === "no-speech") {
        voiceStatus.textContent = errors.noSpeech;
      } else {
        voiceStatus.textContent = errors.error;
      }
    };
    recognition.onend = () => {
      updateListeningState(false);
      if (voiceStatus.textContent === "Listening. Speak your question.") {
        voiceStatus.textContent = currentVoiceCopy().ready;
      }
    };
  }

  voiceLanguage.addEventListener("change", () => {
    if (isListening && recognition) recognition.stop();
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    if (recognition) recognition.lang = voiceLanguage.value;
    if (!isListening && !lastAnswer) voiceStatus.textContent = currentVoiceCopy().ready;
  });

  voiceMicButton.addEventListener("click", () => {
    if (!recognition) {
      voiceStatus.textContent = currentVoiceCopy().unsupported;
      return;
    }
    if (isListening) {
      recognition.stop();
      updateListeningState(false);
      voiceStatus.textContent = currentVoiceCopy().ready;
      return;
    }
    try {
      recognition.lang = voiceLanguage.value;
      recognition.start();
    } catch (error) {
      updateListeningState(false);
      voiceStatus.textContent = currentVoiceCopy().error;
    }
  });

  document.getElementById("voiceHelpForm").addEventListener("submit", (event) => {
    event.preventDefault();
    showVoiceAnswer(voiceQuestion.value);
  });

  readAnswerButton.addEventListener("click", speakAnswer);
  repeatAnswerButton.addEventListener("click", speakAnswer);
  stopSpeechButton.addEventListener("click", () => {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    voiceStatus.textContent = "Speech stopped. The written answer remains available.";
  });

  document.getElementById("supportForm").addEventListener("submit", (event) => {
    event.preventDefault();
    document.getElementById("supportFormStatus").textContent =
      "Demo only: your message was not sent, stored, or delivered.";
  });
});
