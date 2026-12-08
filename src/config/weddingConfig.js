/**
 * स्नेहा एवं उत्कर्ष के शुभ विवाह आमंत्रण की संपूर्ण हिन्दी विन्यास फ़ाइल।
 * रंग संयोजन: गुलाबी (Pink), फ़िरोज़ी नीला (Turquoise Blue) एवं हरा (Emerald Green)।
 */
export const weddingConfig = {
  couple: {
    bride: 'स्नेहा',
    groom: 'उत्कर्ष जी',
    groomFullName: 'उत्कर्ष जी बागरेचा',
    groomQualification: 'एफ.आई.ए., क्वालिफाइड एक्चुअरी · आई.एफ.ओ.ए. लंदन',
    monogramLeft: 'स्ने',
    monogramRight: 'उ',
    coverEyebrow: 'शुभ विवाह आमंत्रण',
    coverNamesLine: 'स्नेहा एवं उत्कर्ष जी',
    coverDateLines: [
      'पाणिग्रहण - १० फरवरी २०२७',
      'प्रीतिभोज - ९ फरवरी २०२७',
    ],
    coverSubtitle: 'मांगलिक परिणयोत्सव एवं परिधान निर्देशिका',
    openCtaLabel: '✦ आमंत्रण खोलें ✦',
    scrollHint: 'नीचे स्क्रॉल करें ↓',
    tourPlayLabel: 'यात्रा चलाएं',
    tourPauseLabel: 'रोकें',
  },

  navkarMantra: {
    heading: 'नवकार मंत्र',
    lines: [
      'णमो अरिहंताणं',
      'णमो सिद्धाणं',
      'णमो आयरियाणं',
      'णमो उवज्झायाणं',
      'णमो लोए सव्व साहुणं',
      'एसो पंच णमोकारो, सव्व पाव प्पणासणो ।',
      'मंगलाणं च सव्वेसिं, पढमं हवइ मंगलम ॥',
    ],
  },

  weddingTargetIso: '2027-02-08T09:00:00+05:30',

  audio: {
    src: '/audio/theme.mp4',
    title: 'मधुर संगीत',
  },

  divyaAashish: {
    heading: 'दिव्य आशीष',
    lines: [
      'स्व. सुगनी बाई लिखमीचंदजी',
      'सूरज बाई स्व. इंदरचंदजी',
      'मंजू बाई स्व. चैनराजजी के आशीर्वाद से',
    ],
  },

  parentsInvite: {
    brideParents: 'श्रीमती मंजू बाई एवं स्व. चैनराजजी बांठिया',
    inviteLine: 'सस्नेह आमंत्रित करते हैं अपनी सुपुत्री',
    brideGrandparents: 'पौत्री : स्व. लिखमीचंदजी एवं सुगनी बाई बांठिया',
    connectorWord: 'एवं',
    groomParents: 'सुपुत्र : श्रीमती कांता देवी एवं श्री ललितजी जिनानी',
    groomGrandparents: 'पौत्र : श्रीमती बादामी देवी एवं स्व. श्री सुमेरमलजी जिनानी',
    closingBlessing:
      'के पावन परिणयोत्सव पर अपनी स्नेहमयी उपस्थिति एवं आशीर्वाद प्रदान कर हमें अनुगृहीत करें।',
  },

  countdown: {
    eyebrow: 'शुभ तिथियां सुरक्षित रखें',
    title: 'शुभ घड़ी की प्रतीक्षा',
    subtitle: 'मांगलिक उत्सव के शुभारंभ तक हर पल की मधुर प्रतीक्षा',
    labels: {
      days: 'दिन',
      hours: 'घंटे',
      minutes: 'मिनट',
      seconds: 'सेकंड',
    },
    backgroundImage: '/assets/countdown_scene.jpg',
    highlights: [
      { label: '८ फर · प्रातः ९:०० बजे', name: 'पाठ बिठाई' },
      { label: '८ फर · सायं ७:०० बजे', name: 'संगीत संध्या' },
      { label: '९ फर · रात्रि ८:०० बजे', name: 'भव्य रिसेप्शन' },
      { label: '१० फर · प्रातः ९:०० बजे', name: 'शुभ फेरे' },
    ],
  },

  attireHeading: 'परिधान सुझाव',
  womenLabel: 'महिलाएं',
  menLabel: 'पुरुष',

  events: [
    {
      id: 'paath-bithaai',
      sceneType: 'paath-ref',
      cardMode: 'open-arch',
      eyebrow: 'मांगलिक शुभारंभ',
      title: 'पाठ बिठाई',
      dateDisplay: 'सोमवार, ८ फरवरी २०२७',
      timeDisplay: 'प्रातः ९:०० बजे',
      subtitle: 'हमारे विवाह उत्सव का पावन एवं मांगलिक शुभारंभ।',
      summaryShort: '८ फर · प्रातः ९:०० बजे',
      backgroundImage: '/assets/paath_scene.jpg',
      hasAnimatedCouple: false,
      dressCode: {
        swatches: ['#e65c8d', '#1ca8b5', '#2b996f', '#89dfe0'],
        women: 'सुरुचिपूर्ण साड़ी, लहंगा सेट या पारंपरिक सूट',
        men: 'पारंपरिक कुर्ता-पायजामा या बंदगला',
      },
    },
    {
      id: 'sangeet',
      sceneType: 'ballroom',
      cardMode: 'panel-turquoise',
      eyebrow: 'संगीत एवं नृत्य रात्रि',
      title: 'संगीत संध्या',
      dateDisplay: 'सोमवार, ८ फरवरी २०२७',
      timeDisplay: 'सायं ७:०० बजे',
      subtitle: 'आइए, सुर और ताल के संग झूम उठें!',
      summaryShort: '८ फर · सायं ७:०० बजे',
      backgroundImage: '/assets/sangeet_scene.jpg',
      hasAnimatedCouple: false,
      dressCode: {
        swatches: ['#f27ca7', '#26c4ce', '#35b482', '#dff8f6'],
        women: 'रंग-बिरंगे लहंगे, साड़ी या इंडो-वेस्टर्न परिधान',
        men: 'कुर्ता सेट, इंडो-वेस्टर्न या बंदगला',
      },
    },
    {
      id: 'reception',
      sceneType: 'emerald',
      cardMode: 'panel-emerald',
      eyebrow: 'भव्य स्वागत समारोह',
      title: 'रिसेप्शन',
      dateDisplay: 'मंगलवार, ९ फरवरी २०२७',
      timeDisplay: 'रात्रि ८:०० बजे',
      subtitle: 'स्नेह, सत्कार और उत्सव की एक यादगार शाम।',
      summaryShort: '९ फर · रात्रि ८:०० बजे',
      backgroundImage: '/assets/reception_scene.jpg',
      hasAnimatedCouple: false,
      dressCode: {
        swatches: ['#157566', '#ec6f9d', '#2ab8c4', '#f7eef2'],
        women: 'भव्य लहंगे, साड़ी या गाउन',
        men: 'शेरवानी, बंदगला या औपचारिक सूट',
      },
    },
    {
      id: 'phera',
      sceneType: 'mandap',
      cardMode: 'open-arch',
      eyebrow: 'पावन सप्तपदी एवं फेरे',
      title: 'शुभ फेरे',
      dateDisplay: 'बुधवार, १० फरवरी २०२७',
      timeDisplay: 'प्रातः ९:०० बजे',
      subtitle: 'सात फेरों के पावन वचनों के साक्षी बनें।',
      summaryShort: '१० फर · प्रातः ९:०० बजे',
      backgroundImage: '/assets/phera_scene.jpg',
      hasAnimatedCouple: false,
      dressCode: {
        swatches: ['#eb6c99', '#24b4be', '#2d9d73', '#a6e9e8'],
        women: 'पारंपरिक साड़ी या लहंगा',
        men: 'शेरवानी, धोती-कुर्ता या पारंपरिक परिधान',
      },
    },
  ],

  mapPage: {
    eyebrow: 'विवाह स्थल एवं दिशा-निर्देश',
    title: 'सपरिवार पधारें',
    subtitle: 'गूगल मैप्स में मार्ग देखने के लिए नीचे दिए मानचित्र पर क्लिक करें',
    venueBadge: 'विवाह स्थल',
    venueName: 'शुभ विवाह समारोह स्थल',
    openCta: 'मैप्स में खोलें',
    url: 'https://maps.app.goo.gl/EQ54AA9V2izvk5raA?g_st=iwb',
    backgroundImage: '/assets/map_scene.jpg',
  },

  closing: {
    eyebrow: 'स्नेह एवं आत्मीयता सहित',
    warmNote: 'आपके शुभागमन की प्रतीक्षा रहेगी!',
    familyHeading: 'बांठिया एवं जिनानी परिवार',
    signOffNames: 'स्नेहा एवं उत्कर्ष जी',
    peeharPaksha: {
      label: 'पीहर पक्ष :',
      names:
        'मनोहरलालजी, गौतमचंदजी, केवलचंदजी, सी. सुरेशचंदजी, कमलचंदजी, रमेशचंदजी, निर्मलचंदजी, दिलीपजी, अजितजी, रणजीतजी, अमितजी एवं समस्त बांठिया परिवार (मरुधर में बीजाजी का गुडा) मागड़ी रोड, बेंगलूरु',
    },
    blessingsNote: 'केवल आपका स्नेह और आशीर्वाद',
    replayCta: '✦ पुनः मुख्य पृष्ठ देखें ✦',
  },

  credit: {
    prefix: 'E-Invite by',
    handle: '@the_creativeedge.in',
    url: 'https://www.instagram.com/the_creativeedge.in/',
  },
};
