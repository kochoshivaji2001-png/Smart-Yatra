function createDemoMandal(id, name, aliases, latitude, longitude) {
  const villages = ["A", "B", "C"].map((suffix, index) => ({
    id: `${id}-demo-village-${index + 1}`,
    name: `${name} Demo Village ${suffix}`,
    isDemo: true
  }));
  const stops = villages.map((village, index) => ({
    id: `${id}-demo-stop-${index + 1}`,
    name: `${name} Demo Bus Stop ${index + 1}`,
    village: village.name,
    stopNumber: index + 1,
    latitude: latitude + (index * 0.004),
    longitude: longitude + (index * 0.004),
    isDemo: true
  }));

  return {
    id,
    name,
    aliases,
    villages,
    busStops: stops,
    routes: [{
      id: `${id}-demo-route`,
      name: `${name} Sample Demo Route`,
      routeNumber: "DEMO-01",
      startingPoint: stops[0].name,
      destination: stops[stops.length - 1].name,
      stops,
      pathCoordinates: stops.map((stop) => [stop.latitude, stop.longitude]),
      estimatedDuration: "Not available",
      busType: "Demo route",
      isDemo: true
    }]
  };
}

window.SMART_MOVE_MANDALS = [
  createDemoMandal("ananthagiri", "Ananthagiri", ["అనంతగిరి", "अनंतगिरि", "ଅନନ୍ତଗିରି"], 18.24, 82.99),
  createDemoMandal("araku-valley", "Araku Valley", ["అరకు", "అరకు లోయ", "अराकू", "अराकू घाटी", "ଆରାକୁ", "ଆରାକୁ ଉପତ୍ୟକା"], 18.33, 82.88),
  createDemoMandal("chinthapalli", "Chinthapalli", ["చింతపల్లి", "चिंतापल्ली", "ଚିନ୍ତାପଲ୍ଲୀ"], 17.87, 82.19),
  createDemoMandal("dumbriguda", "Dumbriguda", ["దుంబ్రిగూడ", "डुम्ब्रिगुड़ा", "ଡୁମ୍ବ୍ରିଗୁଡ଼ା"], 18.19, 82.94),
  createDemoMandal("g-madugula", "G. Madugula", ["జి. మాడుగుల", "जी. माडुगुला", "ଜି. ମାଡୁଗୁଲା"], 17.99, 82.53),
  createDemoMandal("gudem-kotha-veedhi", "Gudem Kotha Veedhi", ["గూడెం కొత్తవీధి", "गुडेम कोठा वीधी", "ଗୁଡେମ୍ କୋଥା ଭୀଧି"], 17.97, 81.89),
  createDemoMandal("hukumpeta", "Hukumpeta", ["హుకుంపేట", "हुकुमपेटा", "ହୁକୁମପେଟା"], 18.13, 82.72),
  createDemoMandal("koyyuru", "Koyyuru", ["కొయ్యూరు", "कोय्यूरु", "କୋୟ୍ୟୁରୁ"], 17.56, 82.23),
  createDemoMandal("munchingi-puttu", "Munchingi Puttu", ["ముంచింగిపుట్టు", "मुंचिंगिपुट्टू", "ମୁଞ୍ଚିଙ୍ଗି ପୁଟ୍ଟୁ"], 18.13, 82.65),
  createDemoMandal("paderu", "Paderu", ["పాడేరు", "पाडेरू", "ପାଡେରୁ"], 18.08, 82.67),
  createDemoMandal("peda-bayalu", "Peda Bayalu", ["పెదబయలు", "पेदबयालु", "ପେଦା ବାୟାଲୁ"], 18.18, 82.50)
];
