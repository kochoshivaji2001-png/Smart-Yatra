document.addEventListener("DOMContentLoaded", () => {
  const mandals = window.SMART_MOVE_MANDALS || [];
  const copy = {
    en: {
      locale: "en-IN", language: "English", title: "AI Travel Assistant",
      intro: "Speak or type to get help with journeys, bus stops and your Digital Travel ID.",
      languageLabel: "Choose language", serviceNotice: "No AI backend is connected. This assistant uses browser speech tools and searches only verified transport data currently loaded in SMART MOVE. Audio processing depends on your browser's speech provider.",
      backDashboard: "Back to dashboard", conversationLabel: "Voice travel assistant", playbackLabel: "Speech playback controls", modeLabel: "Assistance mode", passengerMode: "Passenger",
      conductorMode: "Conductor", assistantLabel: "SMART MOVE Assistant", youLabel: "You",
      welcome: "Hello! I can help you explore verified travel information. Choose a language and speak or type a request.",
      speakNow: "Tap the microphone and speak", recognizedLabel: "Recognised speech",
      transcriptPlaceholder: "Your words will appear here.", confirmHeading: "Please confirm your journey",
      originLabel: "Starting point", destinationLabel: "Destination", confirmButton: "Confirm and search",
      changeButton: "Change details", textLabel: "Type your request",
      textPlaceholder: "For example: travel from Paderu to Araku", sendButton: "Send",
      speakResponse: "Hear response", repeat: "Repeat", stop: "Stop speaking", slowSpeech: "Speak slowly",
      quickHelpEyebrow: "QUICK HELP", quickHelpTitle: "What can I help with?",
      nearbyTitle: "Nearby bus stops", locationPrivacy: "Share your location only when you choose. It is used here to sort verified stop locations.",
      useLocation: "Use my location", sourceNote: "Bus stop, route and GPS details are shown only when verified data is available. Voice support depends on your browser.",
      ready: "Ready. Speak or type a request.", listening: "Listening. Speak now.",
      unsupported: "Speech recognition is not supported in this browser. Type your request below instead.",
      recognitionError: "Speech recognition could not start. Check microphone permission or type your request.",
      speechError: "Speech playback is unavailable in this browser. The written response is still available.",
      noText: "Please type or speak a request first.", journeyNeed: "Please say both your starting point and destination, for example: “from Paderu to Araku”.",
      confirmJourney: (origin, destination) => `I heard a journey from ${origin} to ${destination}. Please confirm these locations before I search.`,
      changedJourney: "You can edit your journey in the text box, then send it again.",
      routesFound: (count) => `I found ${count} verified route${count === 1 ? "" : "s"} matching your journey.`,
      noRoutes: "No verified route information is available for that journey yet. SMART MOVE will show routes here when verified data is added.",
      routeHelp: "Tell me your starting point and destination so I can check the verified route data. You can also open the route explorer.",
      nearbyNeedLocation: "To find the closest verified bus stops, choose “Use my location” and allow your browser to share your location. I will not request it automatically.",
      locationUnsupported: "Location is not supported by this browser. You can still browse verified stops from the passenger dashboard.",
      locationDenied: "Location was not shared. You can allow it in browser settings or browse stops from the passenger dashboard.",
      locationError: "Your location could not be determined. Try again or browse stops from the passenger dashboard.",
      locationReady: "Your location is being used on this page to sort verified stops. It is not sent to a SMART MOVE backend.",
      noStops: "No verified bus stop coordinates are available yet, so I cannot identify nearby stops.",
      nearbyResults: (count) => `Here are the ${count} closest verified bus stop${count === 1 ? "" : "s"} in the loaded data.`,
      boardingMissing: "I do not have a selected route or boarding stop. Choose a route and stop in the passenger dashboard first.",
      boardingFound: (stop) => `Your selected boarding stop is ${stop}. Please verify the stop name before you travel.`,
      nextStopMissing: "A next stop is not available because no selected route or authorised tracking update is loaded.",
      nextStopFound: (stop) => `The latest loaded route information lists ${stop} as your next stop. Check the bus display or ask the conductor before getting off.`,
      travelId: "Your Digital Travel ID helps identify your travel profile. Open it from the passenger account area and check that its details are correct. Do not share passwords or one-time codes.",
      travelCard: "Keep your Digital Travel ID available on your device. Show it only when requested for travel assistance, and protect your phone and account credentials.",
      showId: "Open your Digital Travel ID and show the displayed ID to the conductor when asked. Confirm that the name and journey details are correct; never share your password or one-time code.",
      ticketInfo: "Check the ticket for the route, boarding point, destination and fare shown by the authorised ticketing process. Ticket and fare details are not available in this assistant.",
      travelHelp: "For travel assistance, ask the conductor or use the verified route and stop information in SMART MOVE. If there is an emergency, contact local emergency services.",
      conductorPassenger: "Ask the passenger to present their Digital Travel ID or ticket, then visually verify the displayed details. Do not request passwords or one-time codes.",
      conductorDestination: "Confirm the passenger’s destination and boarding stop verbally before ticketing. Repeat the details back and ask the passenger to confirm.",
      conductorTicket: "Use the authorised ticketing process after the passenger and conductor confirm the journey and fare. This assistant does not issue tickets or submit ticket requests.",
      conductorFare: "Explain the fare using the approved fare information for the confirmed route. No verified fare table is connected here, so do not guess an amount.",
      conductorSafety: "Keep passenger details private. Do not issue a ticket until both the passenger and conductor confirm the destination and applicable fare.",
      generic: "I can help with journey searches, nearby bus stops, your Digital Travel ID and conductor guidance. Try one of the quick-help options.",
      speaking: "Speaking the response.", stopped: "Speech stopped.", changedMode: "Assistance mode changed.",
      searching: "Checking the verified transport data currently loaded.", searchLink: "Open routes", verifiedRoute: "Verified route", routeLabel: "Route",
      travelIdLink: "Open Digital Travel ID",
      stopsLink: "View stops", distanceLabel: "From your shared location", passengerJourney: "Search a journey",
      passengerNearby: "Find nearby bus stops", passengerId: "Understand your Digital Travel ID", passengerRoute: "Boarding stop and next stop",
      conductorId: "Passenger identification", conductorDestinationAction: "Confirm destination", conductorTicketAction: "Ticket guidance", conductorFareAction: "Explain the fare",
      distanceKm: (distance) => `${distance} km away`, stopDetails: (mandal, village) => village ? `${mandal} · ${village}` : mandal,
      searchRoutes: "Find buses available for my destination", journeyPrompt: "Say or type a starting point and destination."
    },
    te: {
      locale: "te-IN", language: "తెలుగు", title: "AI ప్రయాణ సహాయకుడు",
      intro: "ప్రయాణం, బస్ స్టాప్‌లు మరియు డిజిటల్ ట్రావెల్ ID గురించి సహాయం కోసం మాట్లాడండి లేదా టైప్ చేయండి.",
      languageLabel: "భాషను ఎంచుకోండి", serviceNotice: "AI బ్యాక్‌ఎండ్ అనుసంధానించబడలేదు. ఈ సహాయకుడు బ్రౌజర్ వాయిస్ సాధనాలను ఉపయోగిస్తుంది మరియు SMART MOVEలో ప్రస్తుతం ఉన్న ధృవీకరించిన ప్రయాణ సమాచారాన్నే వెతుకుతుంది. ఆడియో ప్రాసెసింగ్ మీ బ్రౌజర్ వాయిస్ ప్రొవైడర్‌పై ఆధారపడి ఉంటుంది.",
      backDashboard: "డాష్‌బోర్డ్‌కు తిరిగి", conversationLabel: "వాయిస్ ప్రయాణ సహాయకుడు", playbackLabel: "వాయిస్ ప్లేబ్యాక్ నియంత్రణలు", modeLabel: "సహాయ విధానం", passengerMode: "ప్రయాణికుడు",
      conductorMode: "కండక్టర్", assistantLabel: "SMART MOVE సహాయకుడు", youLabel: "మీరు",
      welcome: "నమస్కారం! ధృవీకరించిన ప్రయాణ సమాచారాన్ని కనుగొనడంలో సహాయం చేస్తాను. భాషను ఎంచుకుని మాట్లాడండి లేదా అభ్యర్థన టైప్ చేయండి.",
      speakNow: "మైక్రోఫోన్‌ను నొక్కి మాట్లాడండి", recognizedLabel: "గుర్తించిన మాటలు",
      transcriptPlaceholder: "మీరు చెప్పిన మాటలు ఇక్కడ కనిపిస్తాయి.", confirmHeading: "మీ ప్రయాణాన్ని నిర్ధారించండి",
      originLabel: "ప్రారంభ స్థలం", destinationLabel: "గమ్యం", confirmButton: "నిర్ధారించి వెతకండి",
      changeButton: "వివరాలు మార్చండి", textLabel: "మీ అభ్యర్థనను టైప్ చేయండి",
      textPlaceholder: "ఉదాహరణ: పాడేరు నుండి అరకు వరకు ప్రయాణం", sendButton: "పంపండి",
      speakResponse: "సమాధానం వినండి", repeat: "మళ్లీ వినండి", stop: "మాట్లాడటం ఆపండి", slowSpeech: "నెమ్మదిగా మాట్లాడండి",
      quickHelpEyebrow: "త్వరిత సహాయం", quickHelpTitle: "ఏ సహాయం కావాలి?",
      nearbyTitle: "సమీప బస్ స్టాప్‌లు", locationPrivacy: "మీరు ఎంచుకున్నప్పుడే మీ స్థానాన్ని పంచుకోండి. ధృవీకరించిన స్టాప్‌లను క్రమబద్ధీకరించడానికి మాత్రమే ఇది ఉపయోగించబడుతుంది.",
      useLocation: "నా స్థానాన్ని ఉపయోగించండి", sourceNote: "ధృవీకరించిన సమాచారం ఉన్నప్పుడే బస్ స్టాప్, రూట్, GPS వివరాలు చూపబడతాయి. వాయిస్ సదుపాయం మీ బ్రౌజర్‌పై ఆధారపడి ఉంటుంది.",
      ready: "సిద్ధంగా ఉంది. మాట్లాడండి లేదా అభ్యర్థన టైప్ చేయండి.", listening: "వింటున్నాను. ఇప్పుడు మాట్లాడండి.",
      unsupported: "ఈ బ్రౌజర్‌లో వాయిస్ గుర్తింపు లేదు. కింద మీ అభ్యర్థనను టైప్ చేయండి.",
      recognitionError: "వాయిస్ గుర్తింపు ప్రారంభం కాలేదు. మైక్రోఫోన్ అనుమతిని తనిఖీ చేయండి లేదా అభ్యర్థన టైప్ చేయండి.",
      speechError: "ఈ బ్రౌజర్‌లో సమాధానాన్ని వినిపించడం అందుబాటులో లేదు. వ్రాతపూర్వక సమాధానం కనిపిస్తుంది.",
      noText: "ముందుగా అభ్యర్థనను టైప్ చేయండి లేదా మాట్లాడండి.", journeyNeed: "ప్రారంభ స్థలం మరియు గమ్యం రెండింటినీ చెప్పండి. ఉదాహరణ: పాడేరు నుండి అరకు వరకు.",
      confirmJourney: (origin, destination) => `${origin} నుండి ${destination} వరకు ప్రయాణమని గుర్తించాను. వెతకడానికి ముందు ఈ స్థలాలను నిర్ధారించండి.`,
      changedJourney: "ప్రయాణ వివరాలను టైప్ చేసి మళ్లీ పంపండి.",
      routesFound: (count) => `ఈ ప్రయాణానికి సరిపడే ధృవీకరించిన రూట్లు ${count} కనుగొన్నాను.`,
      noRoutes: "ఈ ప్రయాణానికి ధృవీకరించిన రూట్ సమాచారం ఇంకా లేదు. ధృవీకరించిన సమాచారం జోడించిన తర్వాత ఇక్కడ చూపబడుతుంది.",
      routeHelp: "ధృవీకరించిన రూట్ సమాచారాన్ని పరిశీలించడానికి ప్రారంభ స్థలం మరియు గమ్యాన్ని చెప్పండి. రూట్ ఎక్స్‌ప్లోరర్‌ను కూడా తెరవవచ్చు.",
      nearbyNeedLocation: "సమీప ధృవీకరించిన బస్ స్టాప్‌ల కోసం “నా స్థానాన్ని ఉపయోగించండి” ఎంచుకుని, బ్రౌజర్‌లో అనుమతించండి. నేను స్వయంగా స్థానాన్ని అడగను.",
      locationUnsupported: "ఈ బ్రౌజర్‌లో స్థానం అందుబాటులో లేదు. ప్రయాణికుల డాష్‌బోర్డ్‌లో ధృవీకరించిన స్టాప్‌లను చూడవచ్చు.",
      locationDenied: "స్థానం పంచుకోలేదు. బ్రౌజర్ సెట్టింగ్‌లలో అనుమతించండి లేదా డాష్‌బోర్డ్‌లో స్టాప్‌లను చూడండి.",
      locationError: "మీ స్థానాన్ని గుర్తించలేకపోయాం. మళ్లీ ప్రయత్నించండి లేదా డాష్‌బోర్డ్‌లో స్టాప్‌లను చూడండి.",
      locationReady: "ధృవీకరించిన స్టాప్‌లను క్రమబద్ధీకరించడానికి మీ స్థానం ఈ పేజీలోనే ఉపయోగించబడుతుంది. SMART MOVE సర్వర్‌కు పంపబడదు.",
      noStops: "ధృవీకరించిన బస్ స్టాప్ స్థానాలు ఇంకా లేవు. సమీప స్టాప్‌లను గుర్తించలేను.",
      nearbyResults: (count) => `లోడ్ చేసిన సమాచారంలో మీకు సమీపంలోని ${count} ధృవీకరించిన బస్ స్టాప్‌లు ఇవి.`,
      boardingMissing: "ఎంచుకున్న రూట్ లేదా ఎక్కే స్టాప్ సమాచారం లేదు. ముందుగా డాష్‌బోర్డ్‌లో రూట్ మరియు స్టాప్ ఎంచుకోండి.",
      boardingFound: (stop) => `మీరు ఎక్కాల్సిన స్టాప్ ${stop}. ప్రయాణానికి ముందు స్టాప్ పేరును నిర్ధారించండి.`,
      nextStopMissing: "ఎంచుకున్న రూట్ లేదా అనుమతించిన ట్రాకింగ్ సమాచారం లేదు. తదుపరి స్టాప్ తెలియదు.",
      nextStopFound: (stop) => `లోడ్ చేసిన తాజా రూట్ సమాచారం ప్రకారం తదుపరి స్టాప్ ${stop}. దిగే ముందు బస్ బోర్డు లేదా కండక్టర్‌ను అడగండి.`,
      travelId: "మీ డిజిటల్ ట్రావెల్ ID మీ ప్రయాణ ప్రొఫైల్‌ను గుర్తించడంలో సహాయపడుతుంది. ప్రయాణికుల ఖాతాలో తెరిచి వివరాలు సరిచూసుకోండి. పాస్‌వర్డ్ లేదా OTP పంచుకోవద్దు.",
      travelCard: "డిజిటల్ ట్రావెల్ IDని మీ పరికరంలో సిద్ధంగా ఉంచండి. ప్రయాణ సహాయం కోసం అడిగినప్పుడు మాత్రమే చూపండి. ఫోన్ మరియు ఖాతా వివరాలను సురక్షితంగా ఉంచండి.",
      showId: "డిజిటల్ ట్రావెల్ ID తెరిచి అడిగినప్పుడు కండక్టర్‌కు చూపండి. పేరు, ప్రయాణ వివరాలు సరిచూసుకోండి; పాస్‌వర్డ్ లేదా OTP చెప్పవద్దు.",
      ticketInfo: "అధీకృత టికెట్ విధానంలో రూట్, ఎక్కే స్థలం, గమ్యం మరియు ఛార్జీని సరిచూడండి. టికెట్, ఛార్జీ వివరాలు ఈ సహాయకుడికి అందుబాటులో లేవు.",
      travelHelp: "ప్రయాణ సహాయం కోసం కండక్టర్‌ను అడగండి లేదా SMART MOVEలో ధృవీకరించిన రూట్, స్టాప్ వివరాలను చూడండి. అత్యవసర పరిస్థితిలో స్థానిక అత్యవసర సేవలను సంప్రదించండి.",
      conductorPassenger: "ప్రయాణికుడిని డిజిటల్ ట్రావెల్ ID లేదా టికెట్ చూపమని అడిగి, కనిపించే వివరాలను పరిశీలించండి. పాస్‌వర్డ్ లేదా OTP అడగవద్దు.",
      conductorDestination: "టికెట్ ముందు ప్రయాణికుడితో ఎక్కే స్టాప్, గమ్యాన్ని నిర్ధారించండి. వివరాలను తిరిగి చెప్పి ప్రయాణికుడి సమ్మతి తీసుకోండి.",
      conductorTicket: "ప్రయాణికుడు, కండక్టర్ రూట్ మరియు ఛార్జీని నిర్ధారించిన తర్వాత మాత్రమే అధీకృత టికెట్ విధానాన్ని ఉపయోగించండి. ఈ సహాయకుడు టికెట్ జారీ చేయదు.",
      conductorFare: "నిర్ధారించిన రూట్‌కు ఆమోదిత ఛార్జీ సమాచారాన్ని వివరించండి. ఇక్కడ ధృవీకరించిన ఛార్జీ పట్టిక లేదు; మొత్తం ఊహించవద్దు.",
      conductorSafety: "ప్రయాణికుల వివరాలను గోప్యంగా ఉంచండి. ప్రయాణికుడు, కండక్టర్ గమ్యం మరియు ఛార్జీని నిర్ధారించే వరకు టికెట్ జారీ చేయవద్దు.",
      generic: "ప్రయాణ శోధన, సమీప బస్ స్టాప్‌లు, డిజిటల్ ట్రావెల్ ID మరియు కండక్టర్ సహాయంపై అడగండి.",
      speaking: "సమాధానం వినిపిస్తోంది.", stopped: "మాట్లాడటం ఆపబడింది.", changedMode: "సహాయ విధానం మార్చబడింది.",
      searching: "లోడ్ చేసిన ధృవీకరించిన ప్రయాణ సమాచారాన్ని పరిశీలిస్తున్నాను.", searchLink: "రూట్లు తెరవండి", verifiedRoute: "ధృవీకరించిన రూట్", routeLabel: "రూట్",
      travelIdLink: "డిజిటల్ ట్రావెల్ ID తెరవండి",
      stopsLink: "స్టాప్‌లు చూడండి", distanceLabel: "మీరు పంచుకున్న స్థానం నుండి", passengerJourney: "ప్రయాణాన్ని వెతకండి",
      passengerNearby: "సమీప బస్ స్టాప్‌లు కనుగొనండి", passengerId: "డిజిటల్ ట్రావెల్ ID గురించి", passengerRoute: "ఎక్కే స్టాప్, తదుపరి స్టాప్",
      conductorId: "ప్రయాణికుడి గుర్తింపు", conductorDestinationAction: "గమ్యాన్ని నిర్ధారించండి", conductorTicketAction: "టికెట్ మార్గదర్శకం", conductorFareAction: "ఛార్జీ వివరించండి",
      distanceKm: (distance) => `${distance} కి.మీ.`, stopDetails: (mandal, village) => village ? `${mandal} · ${village}` : mandal,
      searchRoutes: "గమ్యానికి బస్సులు చూపండి", journeyPrompt: "ప్రారంభ స్థలం, గమ్యం చెప్పండి లేదా టైప్ చేయండి."
    },
    hi: {
      locale: "hi-IN", language: "हिन्दी", title: "AI यात्रा सहायक",
      intro: "यात्रा, बस स्टॉप और डिजिटल ट्रैवल ID की सहायता के लिए बोलें या लिखें।",
      languageLabel: "भाषा चुनें", serviceNotice: "कोई AI बैकएंड जुड़ा नहीं है। यह सहायक ब्राउज़र के वॉइस टूल का उपयोग करता है और केवल SMART MOVE में उपलब्ध सत्यापित परिवहन जानकारी खोजता है। ऑडियो प्रोसेसिंग आपके ब्राउज़र के वॉइस प्रदाता पर निर्भर करती है।",
      backDashboard: "डैशबोर्ड पर वापस", conversationLabel: "वॉइस यात्रा सहायक", playbackLabel: "बोलने के नियंत्रण", modeLabel: "सहायता मोड", passengerMode: "यात्री",
      conductorMode: "कंडक्टर", assistantLabel: "SMART MOVE सहायक", youLabel: "आप",
      welcome: "नमस्ते! मैं सत्यापित यात्रा जानकारी खोजने में मदद कर सकता हूँ। भाषा चुनें और बोलें या अनुरोध लिखें।",
      speakNow: "माइक्रोफ़ोन दबाकर बोलें", recognizedLabel: "पहचानी गई बात",
      transcriptPlaceholder: "आपकी बात यहाँ दिखाई देगी।", confirmHeading: "कृपया अपनी यात्रा की पुष्टि करें",
      originLabel: "शुरुआती स्थान", destinationLabel: "गंतव्य", confirmButton: "पुष्टि करके खोजें",
      changeButton: "जानकारी बदलें", textLabel: "अपना अनुरोध लिखें",
      textPlaceholder: "उदाहरण: पाडेरू से अराकू तक यात्रा", sendButton: "भेजें",
      speakResponse: "जवाब सुनें", repeat: "फिर से सुनें", stop: "बोलना रोकें", slowSpeech: "धीरे बोलें",
      quickHelpEyebrow: "त्वरित सहायता", quickHelpTitle: "मैं किसमें मदद करूँ?",
      nearbyTitle: "नज़दीकी बस स्टॉप", locationPrivacy: "अपना स्थान तभी साझा करें जब आप चाहें। इसका उपयोग यहाँ सत्यापित स्टॉप की दूरी क्रमबद्ध करने के लिए होगा।",
      useLocation: "मेरा स्थान उपयोग करें", sourceNote: "बस स्टॉप, रूट और GPS विवरण केवल सत्यापित जानकारी उपलब्ध होने पर दिखते हैं। वॉइस सुविधा आपके ब्राउज़र पर निर्भर करती है।",
      ready: "तैयार है। बोलें या अनुरोध लिखें।", listening: "सुन रहा हूँ। अब बोलें।",
      unsupported: "इस ब्राउज़र में वॉइस पहचान उपलब्ध नहीं है। नीचे अनुरोध लिखें।",
      recognitionError: "वॉइस पहचान शुरू नहीं हो सकी। माइक्रोफ़ोन अनुमति जाँचें या अनुरोध लिखें।",
      speechError: "इस ब्राउज़र में जवाब सुनाना उपलब्ध नहीं है। लिखित जवाब यहाँ रहेगा।",
      noText: "पहले अनुरोध बोलें या लिखें।", journeyNeed: "कृपया शुरुआती स्थान और गंतव्य दोनों बताएं। उदाहरण: पाडेरू से अराकू।",
      confirmJourney: (origin, destination) => `मैंने ${origin} से ${destination} तक की यात्रा सुनी। खोजने से पहले इन स्थानों की पुष्टि करें।`,
      changedJourney: "यात्रा की जानकारी लिखकर फिर से भेजें।",
      routesFound: (count) => `आपकी यात्रा से मेल खाने वाले सत्यापित रूट: ${count}।`,
      noRoutes: "इस यात्रा के लिए सत्यापित रूट जानकारी अभी उपलब्ध नहीं है। जानकारी जुड़ने पर SMART MOVE यहाँ रूट दिखाएगा।",
      routeHelp: "सत्यापित रूट जानकारी जाँचने के लिए शुरुआती स्थान और गंतव्य बताएं। आप रूट एक्सप्लोरर भी खोल सकते हैं।",
      nearbyNeedLocation: "नज़दीकी सत्यापित बस स्टॉप खोजने के लिए “मेरा स्थान उपयोग करें” चुनें और ब्राउज़र में अनुमति दें। मैं अपने आप स्थान नहीं माँगूँगा।",
      locationUnsupported: "इस ब्राउज़र में स्थान सुविधा उपलब्ध नहीं है। यात्री डैशबोर्ड पर सत्यापित स्टॉप देख सकते हैं।",
      locationDenied: "स्थान साझा नहीं किया गया। ब्राउज़र सेटिंग में अनुमति दें या डैशबोर्ड पर स्टॉप देखें।",
      locationError: "आपका स्थान पता नहीं चल सका। फिर कोशिश करें या डैशबोर्ड पर स्टॉप देखें।",
      locationReady: "आपका स्थान इसी पेज पर सत्यापित स्टॉप क्रमबद्ध करने के लिए उपयोग हो रहा है। यह SMART MOVE बैकएंड पर नहीं भेजा जाता।",
      noStops: "अभी सत्यापित बस स्टॉप के निर्देशांक उपलब्ध नहीं हैं, इसलिए नज़दीकी स्टॉप नहीं बता सकता।",
      nearbyResults: (count) => `लोड की गई जानकारी में ये ${count} सबसे नज़दीकी सत्यापित बस स्टॉप हैं।`,
      boardingMissing: "चुना हुआ रूट या बोर्डिंग स्टॉप उपलब्ध नहीं है। पहले यात्री डैशबोर्ड पर रूट और स्टॉप चुनें।",
      boardingFound: (stop) => `आपका बोर्डिंग स्टॉप ${stop} है। यात्रा से पहले स्टॉप का नाम जाँच लें।`,
      nextStopMissing: "चुना हुआ रूट या अधिकृत ट्रैकिंग अपडेट उपलब्ध नहीं है, इसलिए अगला स्टॉप नहीं बता सकता।",
      nextStopFound: (stop) => `लोड किए गए नवीनतम रूट के अनुसार अगला स्टॉप ${stop} है। उतरने से पहले बस डिस्प्ले या कंडक्टर से पुष्टि करें।`,
      travelId: "आपका डिजिटल ट्रैवल ID आपकी यात्रा प्रोफ़ाइल की पहचान में मदद करता है। यात्री खाते में इसे खोलकर विवरण जाँचें। पासवर्ड या OTP साझा न करें।",
      travelCard: "डिजिटल ट्रैवल ID अपने डिवाइस पर तैयार रखें। यात्रा सहायता के लिए माँगे जाने पर ही दिखाएँ और अपना फ़ोन व खाता सुरक्षित रखें।",
      showId: "डिजिटल ट्रैवल ID खोलकर माँगे जाने पर कंडक्टर को दिखाएँ। नाम और यात्रा विवरण जाँचें; पासवर्ड या OTP कभी न दें।",
      ticketInfo: "अधिकृत टिकट प्रक्रिया में रूट, बोर्डिंग स्थान, गंतव्य और दिखाई गई किराया राशि जाँचें। इस सहायक के पास टिकट या किराया विवरण नहीं हैं।",
      travelHelp: "यात्रा सहायता के लिए कंडक्टर से पूछें या SMART MOVE में सत्यापित रूट और स्टॉप जानकारी देखें। आपात स्थिति में स्थानीय आपात सेवाओं से संपर्क करें।",
      conductorPassenger: "यात्री से डिजिटल ट्रैवल ID या टिकट दिखाने को कहें और दिखाई गई जानकारी जाँचें। पासवर्ड या OTP न माँगें।",
      conductorDestination: "टिकट बनाने से पहले यात्री से बोर्डिंग स्टॉप और गंतव्य की पुष्टि करें। विवरण दोहराकर यात्री की सहमति लें।",
      conductorTicket: "यात्री और कंडक्टर द्वारा यात्रा व किराए की पुष्टि के बाद अधिकृत टिकट प्रक्रिया अपनाएँ। यह सहायक टिकट जारी या अनुरोध नहीं करता।",
      conductorFare: "पुष्टि किए गए रूट के लिए स्वीकृत किराया जानकारी समझाएँ। यहाँ सत्यापित किराया सूची नहीं है, इसलिए राशि का अनुमान न लगाएँ।",
      conductorSafety: "यात्री की जानकारी निजी रखें। यात्री और कंडक्टर द्वारा गंतव्य व लागू किराए की पुष्टि से पहले टिकट जारी न करें।",
      generic: "यात्रा खोज, नज़दीकी बस स्टॉप, डिजिटल ट्रैवल ID और कंडक्टर सहायता के बारे में पूछें।",
      speaking: "जवाब सुनाया जा रहा है।", stopped: "बोलना रोक दिया गया।", changedMode: "सहायता मोड बदल गया।",
      searching: "लोड की गई सत्यापित परिवहन जानकारी जाँची जा रही है।", searchLink: "रूट खोलें", verifiedRoute: "सत्यापित रूट", routeLabel: "रूट",
      travelIdLink: "डिजिटल ट्रैवल ID खोलें",
      stopsLink: "स्टॉप देखें", distanceLabel: "आपके साझा किए स्थान से", passengerJourney: "यात्रा खोजें",
      passengerNearby: "नज़दीकी बस स्टॉप खोजें", passengerId: "डिजिटल ट्रैवल ID समझें", passengerRoute: "बोर्डिंग और अगला स्टॉप",
      conductorId: "यात्री की पहचान", conductorDestinationAction: "गंतव्य की पुष्टि", conductorTicketAction: "टिकट मार्गदर्शन", conductorFareAction: "किराया समझाएँ",
      distanceKm: (distance) => `${distance} किमी`, stopDetails: (mandal, village) => village ? `${mandal} · ${village}` : mandal,
      searchRoutes: "मेरे गंतव्य के लिए बसें खोजें", journeyPrompt: "शुरुआती स्थान और गंतव्य बताएं या लिखें।"
    },
    or: {
      locale: "or-IN", language: "ଓଡ଼ିଆ", title: "AI ଯାତ୍ରା ସହାୟକ",
      intro: "ଯାତ୍ରା, ବସ୍ ଷ୍ଟପ୍ ଏବଂ ଡିଜିଟାଲ୍ ଟ୍ରାଭେଲ୍ ID ପାଇଁ କଥା କହନ୍ତୁ କିମ୍ବା ଟାଇପ୍ କରନ୍ତୁ।",
      languageLabel: "ଭାଷା ବାଛନ୍ତୁ", serviceNotice: "କୌଣସି AI ବ୍ୟାକଏଣ୍ଡ୍ ସଂଯୁକ୍ତ ନୁହେଁ। ଏହି ସହାୟକ ବ୍ରାଉଜର୍ ଭଏସ୍ ଟୁଲ୍ ବ୍ୟବହାର କରେ ଏବଂ SMART MOVE ରେ ଥିବା ଯାଞ୍ଚିତ ପରିବହନ ତଥ୍ୟ ଖୋଜେ। ଅଡିଓ ପ୍ରକ୍ରିୟାକରଣ ବ୍ରାଉଜର୍ ଭଏସ୍ ପ୍ରଦାତା ଉପରେ ନିର୍ଭର କରେ।",
      backDashboard: "ଡ୍ୟାସବୋର୍ଡକୁ ଫେରନ୍ତୁ", conversationLabel: "ଭଏସ୍ ଯାତ୍ରା ସହାୟକ", playbackLabel: "ଭଏସ୍ ପ୍ଲେବ୍ୟାକ୍ ନିୟନ୍ତ୍ରଣ", modeLabel: "ସହାୟତା ମୋଡ୍", passengerMode: "ଯାତ୍ରୀ",
      conductorMode: "କଣ୍ଡକ୍ଟର", assistantLabel: "SMART MOVE ସହାୟକ", youLabel: "ଆପଣ",
      welcome: "ନମସ୍କାର! ଯାଞ୍ଚିତ ଯାତ୍ରା ସୂଚନା ଖୋଜିବାରେ ମୁଁ ସାହାଯ୍ୟ କରିପାରିବି। ଭାଷା ବାଛି କଥା କହନ୍ତୁ କିମ୍ବା ଟାଇପ୍ କରନ୍ତୁ।",
      speakNow: "ମାଇକ୍ରୋଫୋନ୍ ଦବାଇ କଥା କହନ୍ତୁ", recognizedLabel: "ଚିହ୍ନଟ ହୋଇଥିବା କଥା",
      transcriptPlaceholder: "ଆପଣଙ୍କ କଥା ଏଠାରେ ଦେଖାଯିବ।", confirmHeading: "ଆପଣଙ୍କ ଯାତ୍ରା ନିଶ୍ଚିତ କରନ୍ତୁ",
      originLabel: "ଆରମ୍ଭ ସ୍ଥାନ", destinationLabel: "ଗନ୍ତବ୍ୟ", confirmButton: "ନିଶ୍ଚିତ କରି ଖୋଜନ୍ତୁ",
      changeButton: "ବିବରଣୀ ବଦଳାନ୍ତୁ", textLabel: "ଆପଣଙ୍କ ଅନୁରୋଧ ଟାଇପ୍ କରନ୍ତୁ",
      textPlaceholder: "ଉଦାହରଣ: ପାଡେରୁରୁ ଆରାକୁ ଯାତ୍ରା", sendButton: "ପଠାନ୍ତୁ",
      speakResponse: "ଉତ୍ତର ଶୁଣନ୍ତୁ", repeat: "ପୁଣି ଶୁଣନ୍ତୁ", stop: "କଥା ବନ୍ଦ କରନ୍ତୁ", slowSpeech: "ଧୀରେ କୁହନ୍ତୁ",
      quickHelpEyebrow: "ତୁରନ୍ତ ସହାୟତା", quickHelpTitle: "କେଉଁ ସହାୟତା ଦରକାର?",
      nearbyTitle: "ନିକଟସ୍ଥ ବସ୍ ଷ୍ଟପ୍", locationPrivacy: "ଆପଣ ଚାହିଁଲେ ମାତ୍ର ଅବସ୍ଥାନ ସେୟାର୍ କରନ୍ତୁ। ଏଠାରେ ଯାଞ୍ଚିତ ଷ୍ଟପ୍‌ଗୁଡ଼ିକୁ କ୍ରମରେ ରଖିବା ପାଇଁ ଏହା ବ୍ୟବହୃତ ହେବ।",
      useLocation: "ମୋ ଅବସ୍ଥାନ ବ୍ୟବହାର କରନ୍ତୁ", sourceNote: "ଯାଞ୍ଚିତ ତଥ୍ୟ ଥିଲେ ମାତ୍ର ବସ୍ ଷ୍ଟପ୍, ରୁଟ୍ ଏବଂ GPS ବିବରଣୀ ଦେଖାଯାଏ। ଭଏସ୍ ସହାୟତା ବ୍ରାଉଜର୍ ଉପରେ ନିର୍ଭର କରେ।",
      ready: "ପ୍ରସ୍ତୁତ। କଥା କହନ୍ତୁ କିମ୍ବା ଅନୁରୋଧ ଟାଇପ୍ କରନ୍ତୁ।", listening: "ଶୁଣୁଛି। ଏବେ କଥା କହନ୍ତୁ।",
      unsupported: "ଏହି ବ୍ରାଉଜର୍‌ରେ ଭଏସ୍ ଚିହ୍ନଟ ନାହିଁ। ତଳେ ଅନୁରୋଧ ଟାଇପ୍ କରନ୍ତୁ।",
      recognitionError: "ଭଏସ୍ ଚିହ୍ନଟ ଆରମ୍ଭ ହୋଇପାରିଲା ନାହିଁ। ମାଇକ୍ରୋଫୋନ୍ ଅନୁମତି ଯାଞ୍ଚ କରନ୍ତୁ କିମ୍ବା ଟାଇପ୍ କରନ୍ତୁ।",
      speechError: "ଏହି ବ୍ରାଉଜର୍‌ରେ ଉତ୍ତର ଶୁଣିବା ଉପଲବ୍ଧ ନାହିଁ। ଲିଖିତ ଉତ୍ତର ରହିବ।",
      noText: "ପ୍ରଥମେ ଅନୁରୋଧ କହନ୍ତୁ କିମ୍ବା ଟାଇପ୍ କରନ୍ତୁ।", journeyNeed: "ଦୟାକରି ଆରମ୍ଭ ସ୍ଥାନ ଏବଂ ଗନ୍ତବ୍ୟ ଦୁହିଁଟି କୁହନ୍ତୁ। ଉଦାହରଣ: ପାଡେରୁରୁ ଆରାକୁ।",
      confirmJourney: (origin, destination) => `${origin} ରୁ ${destination} ଯାତ୍ରା ବୋଲି ମୁଁ ବୁଝିଲି। ଖୋଜିବା ପୂର୍ବରୁ ଏହି ସ୍ଥାନଗୁଡ଼ିକୁ ନିଶ୍ଚିତ କରନ୍ତୁ।`,
      changedJourney: "ଯାତ୍ରା ବିବରଣୀ ଲେଖି ପୁଣି ପଠାନ୍ତୁ।",
      routesFound: (count) => `ଏହି ଯାତ୍ରା ସହ ମେଳ ଥିବା ଯାଞ୍ଚିତ ରୁଟ୍ ${count} ମିଳିଲା।`,
      noRoutes: "ଏହି ଯାତ୍ରା ପାଇଁ ଯାଞ୍ଚିତ ରୁଟ୍ ସୂଚନା ଏଯାଏଁ ନାହିଁ। ଯାଞ୍ଚିତ ତଥ୍ୟ ଯୋଡ଼ାଗଲେ SMART MOVE ଏଠାରେ ଦେଖାଇବ।",
      routeHelp: "ଯାଞ୍ଚିତ ରୁଟ୍ ତଥ୍ୟ ଖୋଜିବାକୁ ଆରମ୍ଭ ସ୍ଥାନ ଏବଂ ଗନ୍ତବ୍ୟ କୁହନ୍ତୁ। ରୁଟ୍ ଏକ୍ସପ୍ଲୋରର୍ ମଧ୍ୟ ଖୋଲିପାରିବେ।",
      nearbyNeedLocation: "ନିକଟସ୍ଥ ଯାଞ୍ଚିତ ବସ୍ ଷ୍ଟପ୍ ଖୋଜିବାକୁ “ମୋ ଅବସ୍ଥାନ ବ୍ୟବହାର କରନ୍ତୁ” ବାଛି ବ୍ରାଉଜର୍‌ରେ ଅନୁମତି ଦିଅନ୍ତୁ। ମୁଁ ନିଜେ ଅନୁମତି ମାଗିବି ନାହିଁ।",
      locationUnsupported: "ଏହି ବ୍ରାଉଜର୍‌ରେ ଅବସ୍ଥାନ ସହାୟତା ନାହିଁ। ଯାତ୍ରୀ ଡ୍ୟାସବୋର୍ଡରେ ଯାଞ୍ଚିତ ଷ୍ଟପ୍ ଦେଖନ୍ତୁ।",
      locationDenied: "ଅବସ୍ଥାନ ସେୟାର୍ ହୋଇନାହିଁ। ବ୍ରାଉଜର୍ ସେଟିଂରେ ଅନୁମତି ଦିଅନ୍ତୁ କିମ୍ବା ଡ୍ୟାସବୋର୍ଡରେ ଷ୍ଟପ୍ ଦେଖନ୍ତୁ।",
      locationError: "ଆପଣଙ୍କ ଅବସ୍ଥାନ ଜଣାପଡ଼ିଲା ନାହିଁ। ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ କିମ୍ବା ଡ୍ୟାସବୋର୍ଡ ଦେଖନ୍ତୁ।",
      locationReady: "ଯାଞ୍ଚିତ ଷ୍ଟପ୍‌ଗୁଡ଼ିକୁ କ୍ରମରେ ରଖିବା ପାଇଁ ଏହି ପୃଷ୍ଠାରେ ଆପଣଙ୍କ ଅବସ୍ଥାନ ବ୍ୟବହୃତ ହେଉଛି। ଏହା SMART MOVE ବ୍ୟାକଏଣ୍ଡକୁ ପଠାଯାଏ ନାହିଁ।",
      noStops: "ଯାଞ୍ଚିତ ବସ୍ ଷ୍ଟପ୍ ଅବସ୍ଥାନ ଏଯାଏଁ ନାହିଁ, ତେଣୁ ନିକଟସ୍ଥ ଷ୍ଟପ୍ ଚିହ୍ନଟ କରିପାରିବି ନାହିଁ।",
      nearbyResults: (count) => `ଲୋଡ୍ ହୋଇଥିବା ତଥ୍ୟରେ ଏଗୁଡ଼ିକ ଆପଣଙ୍କ ନିକଟତମ ${count} ଯାଞ୍ଚିତ ବସ୍ ଷ୍ଟପ୍।`,
      boardingMissing: "ବାଛିଥିବା ରୁଟ୍ କିମ୍ବା ବୋର୍ଡିଂ ଷ୍ଟପ୍ ନାହିଁ। ପ୍ରଥମେ ଯାତ୍ରୀ ଡ୍ୟାସବୋର୍ଡରେ ରୁଟ୍ ଏବଂ ଷ୍ଟପ୍ ବାଛନ୍ତୁ।",
      boardingFound: (stop) => `ଆପଣଙ୍କ ବୋର୍ଡିଂ ଷ୍ଟପ୍ ${stop}। ଯାତ୍ରା ପୂର୍ବରୁ ଷ୍ଟପ୍ ନାମ ଯାଞ୍ଚ କରନ୍ତୁ।`,
      nextStopMissing: "ବାଛିଥିବା ରୁଟ୍ କିମ୍ବା ଅନୁମୋଦିତ ଟ୍ରାକିଂ ତଥ୍ୟ ନାହିଁ, ତେଣୁ ପରବର୍ତ୍ତୀ ଷ୍ଟପ୍ କହିପାରିବି ନାହିଁ।",
      nextStopFound: (stop) => `ଲୋଡ୍ ହୋଇଥିବା ସର୍ବଶେଷ ରୁଟ୍ ତଥ୍ୟରେ ${stop} ପରବର୍ତ୍ତୀ ଷ୍ଟପ୍। ଓହ୍ଲାଇବା ପୂର୍ବରୁ ବସ୍ ଡିସପ୍ଲେ କିମ୍ବା କଣ୍ଡକ୍ଟରଙ୍କୁ ପଚାରନ୍ତୁ।`,
      travelId: "ଆପଣଙ୍କ ଡିଜିଟାଲ୍ ଟ୍ରାଭେଲ୍ ID ଯାତ୍ରା ପ୍ରୋଫାଇଲ୍ ଚିହ୍ନଟ କରିବାରେ ସହାୟତା କରେ। ଯାତ୍ରୀ ଖାତାରେ ଖୋଲି ବିବରଣୀ ଯାଞ୍ଚ କରନ୍ତୁ। ପାସୱାର୍ଡ କିମ୍ବା OTP ସେୟାର୍ କରନ୍ତୁ ନାହିଁ।",
      travelCard: "ଡିଜିଟାଲ୍ ଟ୍ରାଭେଲ୍ IDକୁ ଡିଭାଇସ୍‌ରେ ରଖନ୍ତୁ। ଯାତ୍ରା ସହାୟତା ପାଇଁ ମାଗିଲେ ମାତ୍ର ଦେଖାନ୍ତୁ ଏବଂ ଫୋନ୍ ଓ ଖାତା ସୁରକ୍ଷିତ ରଖନ୍ତୁ।",
      showId: "ଡିଜିଟାଲ୍ ଟ୍ରାଭେଲ୍ ID ଖୋଲି ମାଗିଲେ କଣ୍ଡକ୍ଟରଙ୍କୁ ଦେଖାନ୍ତୁ। ନାମ ଏବଂ ଯାତ୍ରା ବିବରଣୀ ଯାଞ୍ଚ କରନ୍ତୁ; ପାସୱାର୍ଡ କିମ୍ବା OTP କହନ୍ତୁ ନାହିଁ।",
      ticketInfo: "ଅନୁମୋଦିତ ଟିକେଟ୍ ପ୍ରକ୍ରିୟାରେ ରୁଟ୍, ବୋର୍ଡିଂ ସ୍ଥାନ, ଗନ୍ତବ୍ୟ ଏବଂ ଭଡ଼ା ଯାଞ୍ଚ କରନ୍ତୁ। ଏହି ସହାୟକରେ ଟିକେଟ୍ କିମ୍ବା ଭଡ଼ା ବିବରଣୀ ନାହିଁ।",
      travelHelp: "ଯାତ୍ରା ସହାୟତା ପାଇଁ କଣ୍ଡକ୍ଟରଙ୍କୁ ପଚାରନ୍ତୁ କିମ୍ବା SMART MOVEର ଯାଞ୍ଚିତ ରୁଟ୍ ଓ ଷ୍ଟପ୍ ତଥ୍ୟ ଦେଖନ୍ତୁ। ଜରୁରୀ ସ୍ଥିତିରେ ସ୍ଥାନୀୟ ଜରୁରୀ ସେବାକୁ ଯୋଗାଯୋଗ କରନ୍ତୁ।",
      conductorPassenger: "ଯାତ୍ରୀଙ୍କୁ ଡିଜିଟାଲ୍ ଟ୍ରାଭେଲ୍ ID କିମ୍ବା ଟିକେଟ୍ ଦେଖାଇବାକୁ କୁହନ୍ତୁ ଏବଂ ଦେଖାଯାଇଥିବା ବିବରଣୀ ଯାଞ୍ଚ କରନ୍ତୁ। ପାସୱାର୍ଡ କିମ୍ବା OTP ମାଗନ୍ତୁ ନାହିଁ।",
      conductorDestination: "ଟିକେଟ୍ ପୂର୍ବରୁ ଯାତ୍ରୀଙ୍କ ସହ ବୋର୍ଡିଂ ଷ୍ଟପ୍ ଏବଂ ଗନ୍ତବ୍ୟ ନିଶ୍ଚିତ କରନ୍ତୁ। ବିବରଣୀ ପୁଣି କହି ସମ୍ମତି ନିଅନ୍ତୁ।",
      conductorTicket: "ଯାତ୍ରୀ ଏବଂ କଣ୍ଡକ୍ଟର ଯାତ୍ରା ଓ ଭଡ଼ା ନିଶ୍ଚିତ କରିବା ପରେ ଅନୁମୋଦିତ ଟିକେଟ୍ ପ୍ରକ୍ରିୟା ବ୍ୟବହାର କରନ୍ତୁ। ଏହି ସହାୟକ ଟିକେଟ୍ ଜାରି କିମ୍ବା ଅନୁରୋଧ କରେ ନାହିଁ।",
      conductorFare: "ନିଶ୍ଚିତ ରୁଟ୍ ପାଇଁ ଅନୁମୋଦିତ ଭଡ଼ା ତଥ୍ୟ ବ୍ୟାଖ୍ୟା କରନ୍ତୁ। ଏଠାରେ ଯାଞ୍ଚିତ ଭଡ଼ା ତାଲିକା ନାହିଁ, ତେଣୁ ରାଶି ଅନୁମାନ କରନ୍ତୁ ନାହିଁ।",
      conductorSafety: "ଯାତ୍ରୀଙ୍କ ବିବରଣୀ ଗୋପନୀୟ ରଖନ୍ତୁ। ଯାତ୍ରୀ ଏବଂ କଣ୍ଡକ୍ଟର ଗନ୍ତବ୍ୟ ଓ ଭଡ଼ା ନିଶ୍ଚିତ ନକରିବା ପର୍ଯ୍ୟନ୍ତ ଟିକେଟ୍ ଜାରି କରନ୍ତୁ ନାହିଁ।",
      generic: "ଯାତ୍ରା ଖୋଜ, ନିକଟସ୍ଥ ବସ୍ ଷ୍ଟପ୍, ଡିଜିଟାଲ୍ ଟ୍ରାଭେଲ୍ ID ଏବଂ କଣ୍ଡକ୍ଟର ସହାୟତା ବିଷୟରେ ପଚାରନ୍ତୁ।",
      speaking: "ଉତ୍ତର ଶୁଣାଯାଉଛି।", stopped: "କଥା ବନ୍ଦ ହେଲା।", changedMode: "ସହାୟତା ମୋଡ୍ ବଦଳିଲା।",
      searching: "ଲୋଡ୍ ହୋଇଥିବା ଯାଞ୍ଚିତ ପରିବହନ ତଥ୍ୟ ଖୋଜାଯାଉଛି।", searchLink: "ରୁଟ୍ ଖୋଲନ୍ତୁ", verifiedRoute: "ଯାଞ୍ଚିତ ରୁଟ୍", routeLabel: "ରୁଟ୍",
      travelIdLink: "ଡିଜିଟାଲ୍ ଟ୍ରାଭେଲ୍ ID ଖୋଲନ୍ତୁ",
      stopsLink: "ଷ୍ଟପ୍ ଦେଖନ୍ତୁ", distanceLabel: "ଆପଣ ସେୟାର୍ କରିଥିବା ଅବସ୍ଥାନରୁ", passengerJourney: "ଯାତ୍ରା ଖୋଜନ୍ତୁ",
      passengerNearby: "ନିକଟସ୍ଥ ବସ୍ ଷ୍ଟପ୍ ଖୋଜନ୍ତୁ", passengerId: "ଡିଜିଟାଲ୍ ଟ୍ରାଭେଲ୍ ID ବୁଝନ୍ତୁ", passengerRoute: "ବୋର୍ଡିଂ ଏବଂ ପରବର୍ତ୍ତୀ ଷ୍ଟପ୍",
      conductorId: "ଯାତ୍ରୀ ପରିଚୟ", conductorDestinationAction: "ଗନ୍ତବ୍ୟ ନିଶ୍ଚିତ କରନ୍ତୁ", conductorTicketAction: "ଟିକେଟ୍ ସହାୟତା", conductorFareAction: "ଭଡ଼ା ବୁଝାନ୍ତୁ",
      distanceKm: (distance) => `${distance} କି.ମି.`, stopDetails: (mandal, village) => village ? `${mandal} · ${village}` : mandal,
      searchRoutes: "ମୋ ଗନ୍ତବ୍ୟ ପାଇଁ ବସ୍ ଖୋଜନ୍ତୁ", journeyPrompt: "ଆରମ୍ଭ ସ୍ଥାନ ଏବଂ ଗନ୍ତବ୍ୟ କୁହନ୍ତୁ କିମ୍ବା ଟାଇପ୍ କରନ୍ତୁ।"
    }
  };

  const languageSelect = document.getElementById("languageSelect");
  const conversationLog = document.getElementById("conversationLog");
  const recognizedText = document.getElementById("recognizedText");
  const voiceStatus = document.getElementById("voiceStatus");
  const microphoneButton = document.getElementById("microphoneButton");
  const waveform = document.getElementById("waveform");
  const textInput = document.getElementById("textInput");
  const journeyConfirmation = document.getElementById("journeyConfirmation");
  const assistantResults = document.getElementById("assistantResults");
  const quickActions = document.getElementById("quickActions");
  const useLocationButton = document.getElementById("useLocationButton");
  const speechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const languageNames = { en: "English", te: "తెలుగు", hi: "हिन्दी", or: "ଓଡ଼ିଆ" };
  let selectedLanguage = "en";
  let recognition = null;
  let isListening = false;
  let pendingJourney = null;
  let lastResponse = "";
  let userLocation = null;
  let pendingNearbySearch = false;
  let currentMode = "passenger";
  let recognizedTranscript = "";
  const tripContext = getTripContext();

  function getCopy() {
    return copy[selectedLanguage];
  }

  function setStatus(message) {
    voiceStatus.textContent = message;
  }

  function applyLanguage() {
    const text = getCopy();
    document.documentElement.lang = selectedLanguage;
    document.title = `${text.title} | SMART MOVE`;
    document.querySelectorAll("[data-copy]").forEach((element) => {
      const value = text[element.dataset.copy];
      if (typeof value === "string") element.textContent = value;
    });
    document.querySelectorAll("[data-copy-placeholder]").forEach((element) => {
      element.placeholder = text[element.dataset.copyPlaceholder];
    });
    document.querySelectorAll("[data-copy-aria]").forEach((element) => {
      element.setAttribute("aria-label", text[element.dataset.copyAria]);
    });
    document.getElementById("languageIndicator").textContent = `${languageNames[selectedLanguage]} · ${text.locale}`;
    languageSelect.setAttribute("aria-label", text.languageLabel);
    microphoneButton.setAttribute("aria-label", text.speakNow);
    if (!recognizedTranscript) recognizedText.textContent = text.transcriptPlaceholder;
    if (recognition) recognition.lang = text.locale;
    renderQuickActions();
    setStatus(recognition ? text.ready : text.unsupported);
  }

  function addMessage(role, content) {
    const article = document.createElement("article");
    article.className = `chat-message ${role === "user" ? "user-message" : "assistant-message"}`;
    const label = document.createElement("span");
    label.className = "message-label";
    label.textContent = role === "user" ? getCopy().youLabel : getCopy().assistantLabel;
    const paragraph = document.createElement("p");
    paragraph.textContent = content;
    article.append(label, paragraph);
    conversationLog.append(article);
    conversationLog.scrollTop = conversationLog.scrollHeight;
  }

  function respond(message) {
    lastResponse = message;
    addMessage("assistant", message);
    setStatus(getCopy().ready);
  }

  function clearResults() {
    assistantResults.replaceChildren();
    journeyConfirmation.hidden = true;
  }

  function normalizePlace(value) {
    return value
      .toLocaleLowerCase()
      .replace(/[^\p{L}\p{M}\p{N}]+/gu, " ")
      .trim();
  }

  function cleanPlace(value) {
    return value
      .replace(/^[\s,.;:!?-]+|[\s,.;:!?-]+$/gu, "")
      .replace(/^(?:i want to travel|i want|travel|go|from|please|मेरे लिए|मुझे|मैं|ప్రయాణం|నాకు|ଯାତ୍ରା|ମୋତେ)\s+/iu, "")
      .replace(/\s+(?:please|today|tomorrow|to travel|జరగాలి|వెళ్లాలి|చేయాలి|जाना है|जाना चाहता हूं|ଯିବାକୁ ଚାହେଁ)$/iu, "")
      .trim();
  }

  function extractJourney(text) {
    const patterns = [
      /(?:\bfrom\b|\bbetween\b)\s+(.+?)\s+\b(?:to|towards|and)\b\s+(.+?)(?:[?.!,]|$)/iu,
      /(.+?)\s+\bto\b\s+(.+?)(?:[?.!,]|$)/iu,
      /(.+?)\s*(?:నుండి|నుంచి)\s*(.+?)\s*వరకు(?:\s|$|[?.!,])/u,
      /(.+?)\s*(?:నుండి|నుంచి)\s*(.+?)\s+కు(?:\s|$|[?.!,])/u,
      /(.+?)\s*से\s*(.+?)\s*(?:तक|की ओर)(?:\s|$|[?.!,])/u,
      /(.+)\s*ରୁ\s*(.+?)\s*ପର୍ଯ୍ୟନ୍ତ(?:\s|$|[?.!,])/u,
      /(.+)\s*ରୁ\s*(.+)\s*କୁ(?:\s|$|[?.!,])/u
    ];
    for (const pattern of patterns) {
      const match = text.match(pattern);
      if (match) {
        const origin = resolveLocation(cleanPlace(match[1]));
        const destination = resolveLocation(cleanPlace(match[2]));
        if (origin && destination) return { origin, destination };
      }
    }
    return null;
  }

  function resolveLocation(value) {
    const query = normalizePlace(value);
    if (!query) return "";
    const locations = [];
    mandals.forEach((mandal) => {
      locations.push({ name: mandal.name, aliases: mandal.aliases || [] });
      (mandal.busStops || []).forEach((stop) => locations.push({ name: stop.name, aliases: stop.aliases || [] }));
    });
    const exact = locations.find((location) =>
      [location.name, ...location.aliases].some((alias) => normalizePlace(alias) === query)
    );
    if (exact) return exact.name;
    const partial = locations.filter((location) =>
      [location.name, ...location.aliases].some((alias) => {
        const normalized = normalizePlace(alias);
        return query.length > 2 && (normalized.startsWith(query) || query.startsWith(normalized));
      })
    );
    if (partial.length === 1) return partial[0].name;
    const knownWords = [...query.matchAll(/[\p{L}\p{N}]+/gu)].map((match) => match[0]);
    return knownWords.map((word) => word.charAt(0).toLocaleUpperCase() + word.slice(1)).join(" ");
  }

  function includesAny(text, terms) {
    const lower = text.toLocaleLowerCase();
    return terms.some((term) => lower.includes(term.toLocaleLowerCase()));
  }

  function intentTerms() {
    const english = {
      nearby: ["nearby", "nearest", "bus stop", "bus stand"],
      next: ["next stop", "upcoming stop"],
      boarding: ["boarding stop", "where do i board", "where is my boarding"],
      travelId: ["digital travel id", "travel id", "travel card", "ticket", "conductor", "travel assistance"],
      routeSearch: ["bus available", "buses available", "find buses", "bus route", "routes"],
      journeyHelp: ["how can i reach", "how do i reach", "how to reach", "get to my destination"],
      destination: ["destination"],
      conductorId: ["passenger identification", "passenger id", "identify passenger"],
      conductorDestination: ["confirm destination", "destination confirmation"],
      conductorTicket: ["ticket generation", "generate ticket", "issue ticket", "make a ticket"],
      conductorFare: ["fare explanation", "explain fare", "fare", "price"]
    };
    const combine = (localized) => Object.fromEntries(
      Object.keys(english).map((key) => [key, [...localized[key], ...english[key]]])
    );
    if (selectedLanguage === "te") {
      return combine({
        nearby: ["సమీప", "దగ్గర", "బస్ స్టాప్", "బస్సు స్టాప్"],
        next: ["తదుపరి స్టాప్", "తర్వాతి స్టాప్", "తదుపరి బస్"],
        boarding: ["ఎక్కే స్టాప్", "బోర్డింగ్ స్టాప్", "ఎక్కడ ఎక్కాలి"],
        travelId: ["డిజిటల్ ట్రావెల్", "ట్రావెల్ id", "ప్రయాణ కార్డు", "టికెట్", "కండక్టర్"],
        routeSearch: ["బస్సులు", "బస్ రూట్", "గమ్యానికి బస్సు", "రూట్లు"],
        journeyHelp: ["ఎలా చేరాలి", "ఎలా వెళ్లాలి", "గమ్యాన్ని చేరుకోవడం"],
        destination: ["గమ్యం"],
        conductorId: ["ప్రయాణికుడి గుర్తింపు", "గుర్తింపు పత్రం", "id చూపు"],
        conductorDestination: ["గమ్యం నిర్ధారించ", "గమ్యాన్ని నిర్ధారించ"],
        conductorTicket: ["టికెట్ జారీ", "టికెట్ తయారు", "టికెట్ ఇవ్వ"],
        conductorFare: ["ఛార్జీ", "కిరాయి", "ధర"]
      });
    }
    if (selectedLanguage === "hi") {
      return combine({
        nearby: ["नज़दीक", "पास में", "बस स्टॉप", "बस अड्डा"],
        next: ["अगला स्टॉप", "अगला पड़ाव"],
        boarding: ["बोर्डिंग स्टॉप", "कहाँ चढ़", "चढ़ने का स्टॉप"],
        travelId: ["डिजिटल ट्रैवल", "ट्रैवल आईडी", "यात्रा कार्ड", "टिकट", "कंडक्टर"],
        routeSearch: ["बसें", "बस रूट", "गंतव्य के लिए बस", "रूट"],
        journeyHelp: ["कैसे पहुँच", "कैसे जाऊँ", "गंतव्य तक"],
        destination: ["गंतव्य"],
        conductorId: ["यात्री पहचान", "पहचान पत्र"],
        conductorDestination: ["गंतव्य की पुष्टि", "गंतव्य बताएं"],
        conductorTicket: ["टिकट जारी", "टिकट बनाएं", "टिकट दें"],
        conductorFare: ["किराया", "भाड़ा"]
      });
    }
    if (selectedLanguage === "or") {
      return combine({
        nearby: ["ନିକଟ", "ପାଖରେ", "ବସ୍ ଷ୍ଟପ୍", "ବସ୍ ଷ୍ଟାଣ୍ଡ"],
        next: ["ପରବର୍ତ୍ତୀ ଷ୍ଟପ୍", "ଆଗାମୀ ଷ୍ଟପ୍"],
        boarding: ["ବୋର୍ଡିଂ ଷ୍ଟପ୍", "କେଉଁଠି ଚଢ଼ିବି"],
        travelId: ["ଡିଜିଟାଲ୍ ଟ୍ରାଭେଲ୍", "ଟ୍ରାଭେଲ୍ ID", "ଯାତ୍ରା କାର୍ଡ", "ଟିକେଟ୍", "କଣ୍ଡକ୍ଟର"],
        routeSearch: ["ବସ୍", "ବସ୍ ରୁଟ୍", "ଗନ୍ତବ୍ୟ ପାଇଁ ବସ୍", "ରୁଟ୍"],
        journeyHelp: ["କିପରି ପହଞ୍ଚିବି", "କିପରି ଯିବି", "ଗନ୍ତବ୍ୟ"],
        destination: ["ଗନ୍ତବ୍ୟ"],
        conductorId: ["ଯାତ୍ରୀ ପରିଚୟ", "ପରିଚୟ ପତ୍ର"],
        conductorDestination: ["ଗନ୍ତବ୍ୟ ନିଶ୍ଚିତ", "ଗନ୍ତବ୍ୟ କୁହନ୍ତୁ"],
        conductorTicket: ["ଟିକେଟ୍ ଜାରି", "ଟିକେଟ୍ ତିଆରି", "ଟିକେଟ୍ ଦିଅ"],
        conductorFare: ["ଭଡ଼ା", "ଦେୟ"]
      });
    }
    return english;
  }

  function getConductorIntent(text) {
    const terms = intentTerms();
    if (includesAny(text, terms.conductorId)) return "conductorPassenger";
    if (includesAny(text, terms.conductorDestination)) return "conductorDestination";
    if (includesAny(text, terms.conductorTicket)) return "conductorTicket";
    if (includesAny(text, terms.conductorFare)) return "conductorFare";
    return "conductorSafety";
  }

  function handleRequest(rawText) {
    const text = rawText.trim();
    if (!text) {
      setStatus(getCopy().noText);
      return;
    }
    recognizedTranscript = text;
    recognizedText.textContent = text;
    addMessage("user", text);
    clearResults();
    pendingJourney = null;
    const terms = intentTerms();
    if (currentMode === "conductor") {
      respond(getCopy()[getConductorIntent(text)]);
      return;
    }
    const journey = extractJourney(text);
    if (journey) {
      showJourneyConfirmation(journey);
      return;
    }
    if (includesAny(text, terms.nearby)) {
      findNearbyStops();
      return;
    }
    if (includesAny(text, terms.boarding)) {
      answerBoardingStop();
      return;
    }
    if (includesAny(text, terms.next)) {
      answerNextStop();
      return;
    }
    if (includesAny(text, terms.routeSearch)) {
      respond(getCopy().journeyNeed);
      return;
    }
    if (includesAny(text, terms.journeyHelp) || includesAny(text, terms.destination)) {
      respond(getCopy().routeHelp);
      addDashboardLink(getCopy().searchLink);
      return;
    }
    if (includesAny(text, terms.travelId)) {
      respond(getTravelIdResponse(text));
      return;
    }
    respond(getCopy().generic);
  }

  function showJourneyConfirmation(journey) {
    pendingJourney = journey;
    document.getElementById("journeyOrigin").textContent = journey.origin;
    document.getElementById("journeyDestination").textContent = journey.destination;
    journeyConfirmation.hidden = false;
    respond(getCopy().confirmJourney(journey.origin, journey.destination));
  }

  function getTravelIdResponse(text) {
    const lower = text.toLocaleLowerCase();
    if (includesAny(text, ["ticket", "టికెట్", "टिकट"])) return getCopy().ticketInfo;
    if (includesAny(text, ["show", "conductor", "చూప", "కండక్టర్", "दिख", "कंडक्टर", "ଦେଖା", "କଣ୍ଡକ୍ଟର"])) return getCopy().showId;
    if (includesAny(text, ["card", "కార్డు", "కార్డ్", "कार्ड", "କାର୍ଡ"])) return getCopy().travelCard;
    if (lower.includes("help") || lower.includes("assistance")) return getCopy().travelHelp;
    return getCopy().travelId;
  }

  function getTripContext() {
    const params = new URLSearchParams(window.location.search);
    const mandal = mandals.find((item) => item.id === params.get("mandal"));
    const route = mandal?.routes?.find((item) => item.id === params.get("route")) || null;
    const routeStops = Array.isArray(route?.stops) ? route.stops : [];
    const boardingStop = mandal?.busStops?.find((stop) => stop.id === params.get("stop"))
      || routeStops.find((stop) => stop.id === params.get("stop"))
      || null;
    return { mandal, route, routeStops, boardingStop };
  }

  function answerBoardingStop() {
    if (!tripContext.boardingStop) {
      respond(getCopy().boardingMissing);
      return;
    }
    respond(getCopy().boardingFound(tripContext.boardingStop.name));
  }

  function answerNextStop() {
    const tracking = tripContext.route?.tracking;
    const nextStopId = tracking?.nextStopId || tracking?.nextStop?.id;
    const nextStop = tripContext.routeStops.find((stop) => stop.id === nextStopId);
    const stopName = nextStop?.name
      || (typeof tracking?.nextStop === "string" ? tracking.nextStop : tracking?.nextStop?.name)
      || tracking?.nextStopName;
    if (!tripContext.route || !stopName) {
      respond(getCopy().nextStopMissing);
      return;
    }
    respond(getCopy().nextStopFound(stopName));
  }

  function routeEndpoints(route) {
    const stops = Array.isArray(route.stops) ? route.stops : [];
    return {
      origin: route.startingPoint || route.startPoint || stops[0]?.name || "",
      destination: route.destination || stops[stops.length - 1]?.name || ""
    };
  }

  function placeMatches(location, value) {
    const first = normalizePlace(location);
    const second = normalizePlace(value);
    return Boolean(first && second && (first === second || first.startsWith(second) || second.startsWith(first)));
  }

  function findMatchingRoutes(journey) {
    const matches = [];
    mandals.forEach((mandal) => {
      (mandal.routes || []).forEach((route) => {
        const endpoints = routeEndpoints(route);
        const stopNames = (route.stops || []).map((stop) => stop.name);
        const routeNames = [endpoints.origin, endpoints.destination, ...stopNames];
        if (routeNames.some((name) => placeMatches(name, journey.origin))
          && routeNames.some((name) => placeMatches(name, journey.destination))) {
          matches.push({ mandal, route, endpoints });
        }
      });
    });
    return matches;
  }

  function renderRouteResults(matches) {
    assistantResults.replaceChildren();
    matches.forEach(({ mandal, route, endpoints }) => {
      const card = document.createElement("article");
      card.className = "result-card";
      const information = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = route.name || (route.routeNumber ? `${getCopy().routeLabel} ${route.routeNumber}` : getCopy().verifiedRoute);
      const description = document.createElement("span");
      description.textContent = `${mandal.name} · ${endpoints.origin || "—"} → ${endpoints.destination || "—"}`;
      information.append(title, description);
      const link = document.createElement("a");
      link.href = `passenger-dashboard.html#mandal/${encodeURIComponent(mandal.id)}/routes`;
      link.textContent = getCopy().searchLink;
      card.append(information, link);
      assistantResults.append(card);
    });
  }

  function confirmJourney() {
    if (!pendingJourney) return;
    const journey = pendingJourney;
    pendingJourney = null;
    journeyConfirmation.hidden = true;
    setStatus(getCopy().searching);
    const matches = findMatchingRoutes(journey);
    renderRouteResults(matches);
    if (matches.length) respond(getCopy().routesFound(matches.length));
    else respond(getCopy().noRoutes);
    if (!matches.length) addDashboardLink(getCopy().searchLink);
  }

  function addDashboardLink(label) {
    const card = document.createElement("article");
    card.className = "result-card";
    const text = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = getCopy().journeyPrompt;
    const description = document.createElement("span");
    description.textContent = getCopy().routeHelp;
    text.append(title, description);
    const link = document.createElement("a");
    link.href = "passenger-dashboard.html";
    link.textContent = label;
    card.append(text, link);
    assistantResults.append(card);
  }

  function hasCoordinates(stop) {
    return Number.isFinite(stop.latitude) && Number.isFinite(stop.longitude);
  }

  function distanceKm(first, second) {
    const radians = (degrees) => degrees * Math.PI / 180;
    const latitudeDelta = radians(second.latitude - first.latitude);
    const longitudeDelta = radians(second.longitude - first.longitude);
    const firstLatitude = radians(first.latitude);
    const secondLatitude = radians(second.latitude);
    const haversine = Math.sin(latitudeDelta / 2) ** 2
      + Math.cos(firstLatitude) * Math.cos(secondLatitude) * Math.sin(longitudeDelta / 2) ** 2;
    return 6371 * 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));
  }

  function findNearbyStops() {
    if (!userLocation) {
      pendingNearbySearch = true;
      respond(getCopy().nearbyNeedLocation);
      return;
    }
    const stops = [];
    mandals.forEach((mandal) => {
      (mandal.busStops || []).forEach((stop) => {
        if (hasCoordinates(stop)) stops.push({ mandal, stop, distance: distanceKm(userLocation, stop) });
      });
    });
    stops.sort((first, second) => first.distance - second.distance);
    const nearest = stops.slice(0, 5);
    if (!nearest.length) {
      respond(getCopy().noStops);
      return;
    }
    respond(getCopy().nearbyResults(nearest.length));
    renderNearbyResults(nearest);
  }

  function renderNearbyResults(stops) {
    assistantResults.replaceChildren();
    stops.forEach(({ mandal, stop, distance }) => {
      const card = document.createElement("article");
      card.className = "result-card";
      const information = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = stop.name;
      const detail = document.createElement("span");
      detail.textContent = `${getCopy().stopDetails(mandal.name, stop.village || "")} · ${getCopy().distanceKm(distance.toFixed(1))}`;
      information.append(title, detail);
      const link = document.createElement("a");
      link.href = `passenger-dashboard.html#mandal/${encodeURIComponent(mandal.id)}`;
      link.textContent = getCopy().stopsLink;
      card.append(information, link);
      assistantResults.append(card);
    });
  }

  function renderQuickActions() {
    const text = getCopy();
    const actions = currentMode === "passenger"
      ? [
          [text.passengerJourney, "journey"],
          [text.passengerNearby, "nearby"],
          [text.passengerId, "id"],
          [text.passengerRoute, "route"]
        ]
      : [
          [text.conductorId, "conductorPassenger"],
          [text.conductorDestinationAction, "conductorDestination"],
          [text.conductorTicketAction, "conductorTicket"],
          [text.conductorFareAction, "conductorFare"]
        ];
    quickActions.replaceChildren();
    actions.forEach(([label, intent]) => {
      const button = document.createElement("button");
      button.className = "quick-action";
      button.type = "button";
      button.dataset.intent = intent;
      const title = document.createElement("span");
      title.textContent = label;
      const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      icon.setAttribute("viewBox", "0 0 24 24");
      icon.setAttribute("aria-hidden", "true");
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", "M5 12h14m-6-6 6 6-6 6");
      icon.append(path);
      button.append(title, icon);
      quickActions.append(button);
    });
  }

  function answerQuickAction(intent) {
    clearResults();
    if (intent === "journey") {
      respond(getCopy().journeyNeed);
    } else if (intent === "nearby") {
      findNearbyStops();
    } else if (intent === "id") {
      respond(getCopy().travelId);
    } else if (intent === "route") {
      if (tripContext.boardingStop) respond(getCopy().boardingFound(tripContext.boardingStop.name));
      else if (tripContext.route?.tracking?.nextStopName) respond(getCopy().nextStopFound(tripContext.route.tracking.nextStopName));
      else respond(getCopy().boardingMissing);
    } else {
      respond(getCopy()[intent] || getCopy().conductorSafety);
    }
  }

  function setListening(listening) {
    isListening = listening;
    document.body.classList.toggle("is-listening", listening);
    microphoneButton.setAttribute("aria-pressed", String(listening));
  }

  function stopSpeech() {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    setStatus(getCopy().stopped);
  }

  function speakLastResponse() {
    if (!lastResponse) {
      setStatus(getCopy().noText);
      return;
    }
    if (!window.SpeechSynthesisUtterance || !window.speechSynthesis) {
      setStatus(getCopy().speechError);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(lastResponse);
    utterance.lang = getCopy().locale;
    utterance.rate = document.getElementById("slowSpeech").checked ? 0.78 : 1;
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find((voice) => voice.lang.toLocaleLowerCase() === getCopy().locale.toLocaleLowerCase())
      || voices.find((voice) => voice.lang.toLocaleLowerCase().startsWith(selectedLanguage));
    if (preferredVoice) utterance.voice = preferredVoice;
    utterance.onstart = () => setStatus(getCopy().speaking);
    utterance.onend = () => setStatus(getCopy().ready);
    utterance.onerror = () => setStatus(getCopy().speechError);
    window.speechSynthesis.speak(utterance);
  }

  function initializeRecognition() {
    if (!speechRecognition) {
      microphoneButton.disabled = true;
      setStatus(getCopy().unsupported);
      return;
    }
    recognition = new speechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    recognition.lang = getCopy().locale;
    recognition.onstart = () => {
      setListening(true);
      setStatus(getCopy().listening);
    };
    recognition.onresult = (event) => {
      let interim = "";
      let finalText = "";
      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        const result = event.results[index];
        if (result.isFinal) finalText += result[0].transcript;
        else interim += result[0].transcript;
      }
      if (interim) recognizedText.textContent = interim;
      if (finalText.trim()) handleRequest(finalText.trim());
    };
    recognition.onerror = (event) => {
      const localizedError = event.error === "not-allowed" || event.error === "service-not-allowed"
        ? getCopy().recognitionError
        : event.error === "no-speech"
          ? getCopy().noText
          : getCopy().recognitionError;
      setStatus(localizedError);
    };
    recognition.onend = () => {
      setListening(false);
      if (!voiceStatus.textContent || voiceStatus.textContent === getCopy().listening) setStatus(getCopy().ready);
    };
  }

  function requestLocation() {
    if (!navigator.geolocation) {
      pendingNearbySearch = false;
      respond(getCopy().locationUnsupported);
      return;
    }
    useLocationButton.disabled = true;
    setStatus(getCopy().nearbyNeedLocation);
    try {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          userLocation = { latitude: position.coords.latitude, longitude: position.coords.longitude };
          useLocationButton.disabled = false;
          setStatus(getCopy().locationReady);
          if (pendingNearbySearch) {
            pendingNearbySearch = false;
            findNearbyStops();
          } else {
            respond(getCopy().locationReady);
          }
        },
        (error) => {
          useLocationButton.disabled = false;
          pendingNearbySearch = false;
          const message = error.code === 1 ? getCopy().locationDenied : getCopy().locationError;
          respond(message);
        },
        { enableHighAccuracy: false, timeout: 10000, maximumAge: 60000 }
      );
    } catch (error) {
      useLocationButton.disabled = false;
      pendingNearbySearch = false;
      respond(getCopy().locationError);
    }
  }

  languageSelect.addEventListener("change", () => {
    if (isListening && recognition) recognition.stop();
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    selectedLanguage = languageSelect.value;
    applyLanguage();
  });

  document.querySelectorAll('input[name="assistantMode"]').forEach((input) => {
    input.addEventListener("change", () => {
      currentMode = input.value;
      renderQuickActions();
      setStatus(getCopy().changedMode);
    });
  });

  microphoneButton.addEventListener("click", () => {
    if (!recognition) {
      setStatus(getCopy().unsupported);
      return;
    }
    if (isListening) {
      recognition.stop();
      setListening(false);
      setStatus(getCopy().ready);
      return;
    }
    recognizedTranscript = "";
    recognizedText.textContent = "";
    try {
      recognition.lang = getCopy().locale;
      recognition.start();
    } catch (error) {
      setListening(false);
      setStatus(getCopy().recognitionError);
    }
  });

  document.getElementById("textInputForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const request = textInput.value.trim();
    if (!request) {
      setStatus(getCopy().noText);
      textInput.focus();
      return;
    }
    textInput.value = "";
    handleRequest(request);
  });

  document.getElementById("confirmJourneyButton").addEventListener("click", confirmJourney);
  document.getElementById("changeJourneyButton").addEventListener("click", () => {
    pendingJourney = null;
    journeyConfirmation.hidden = true;
    textInput.value = "";
    textInput.focus();
    respond(getCopy().changedJourney);
  });
  document.getElementById("speakResponseButton").addEventListener("click", speakLastResponse);
  document.getElementById("repeatButton").addEventListener("click", speakLastResponse);
  document.getElementById("stopSpeakingButton").addEventListener("click", stopSpeech);
  useLocationButton.addEventListener("click", requestLocation);
  quickActions.addEventListener("click", (event) => {
    const button = event.target.closest("[data-intent]");
    if (button) answerQuickAction(button.dataset.intent);
  });

  initializeRecognition();
  applyLanguage();
});
