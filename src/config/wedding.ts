import type { ThemeId, ThemePalette, WeddingConfig } from '../types/wedding';

export const THEMES: Record<ThemeId, ThemePalette> = {
  royal: {
    id: 'royal',
    name: { gu: 'રોયલ મરૂન', hi: 'रॉयल मरून', en: 'Royal Maroon' },
    primary: '#5C0E1F',
    primaryDeep: '#3D0814',
    secondary: '#F2A007',
    accent: '#C9A44C',
    accentLight: '#E8CF8E',
    surface: '#FFF4EE',
    surfaceAlt: '#FBE8DE',
    ink: '#2F151A',
    inkMuted: '#6D434B',
    onPrimary: '#FFF4EE',
  },
  peacock: {
    id: 'peacock',
    name: { gu: 'પીકોક ટીલ', hi: 'पीकॉक टील', en: 'Peacock Teal' },
    primary: '#0B4F5C',
    primaryDeep: '#07353E',
    secondary: '#14213D',
    accent: '#D9B55B',
    accentLight: '#EFE0B2',
    surface: '#F7F3EA',
    surfaceAlt: '#ECE5D6',
    ink: '#14213D',
    inkMuted: '#425563',
    onPrimary: '#F7F3EA',
  },
  gulab: {
    id: 'gulab',
    name: { gu: 'ગુલાબ', hi: 'गुलाब', en: 'Gulab' },
    primary: '#A8245A',
    primaryDeep: '#76163E',
    secondary: '#6F8A63',
    accent: '#C9A44C',
    accentLight: '#EED9A4',
    surface: '#FFF6F4',
    surfaceAlt: '#F6D5D0',
    ink: '#243528',
    inkMuted: '#5B454C',
    onPrimary: '#FFF6F4',
  },
};

/**
 * SINGLE SOURCE OF TRUTH — All client-specific data, dates, text, photos,
 * theme selection, and feature toggles live here.
 * To reuse this template for a new client, only edit this file.
 */
export const WEDDING_CONFIG: WeddingConfig = {
  activeTheme: 'royal',
  defaultLanguage: 'gu',
  timeZone: 'Asia/Kolkata',

  couple: {
    groomFirst: 'Aarav',
    brideFirst: 'Ananya',
    groomFull: {
      gu: 'ચિ. આરવ શર્મા',
      hi: 'चि. आरव शर्मा',
      en: 'Aarav Sharma',
    },
    brideFull: {
      gu: 'ચિ. સૌ. અનન્યા પટેલ',
      hi: 'चि. सौ. अनन्या पटेल',
      en: 'Ananya Patel',
    },
    groomParents: {
      gu: 'શ્રી રાજેશભાઈ અને શ્રીમતી સુનીતાબેન શર્માના સુપુત્ર',
      hi: 'श्री राजेश एवं श्रीमती सुनीता शर्मा के सुपुत्र',
      en: 'Son of Mr. Rajesh and Mrs. Sunita Sharma',
    },
    brideParents: {
      gu: 'શ્રી મહેશભાઈ અને શ્રીમતી કવિતાબેન પટેલની સુપુત્રી',
      hi: 'श्री महेश एवं श्रीमती कविता पटेल की सुपुत्री',
      en: 'Daughter of Mr. Mahesh and Mrs. Kavita Patel',
    },
    groomInitial: 'A',
    brideInitial: 'A',
    initialsGu: 'આ · અ',
    hashtag: '#AaravWedsAnanya',
    groomPhoto: './images/groom.webp',
    bridePhoto: './images/bride.webp',
    heroPhoto: './images/bride.webp',
  },

  date: {
    weddingDateISO: '2027-02-14T10:30:00+05:30',
    dayLabel: {
      gu: 'રવિવાર · મહા સુદ ૮',
      hi: 'रविवार · माघ शुक्ल ८',
      en: 'Sunday · Auspicious Muhurat',
    },
    dateDisplay: {
      gu: '૧૪ ફેબ્રુઆરી ૨૦૨૭',
      hi: '१४ फ़रवरी २०२७',
      en: '14 February 2027',
    },
    monthYear: {
      gu: 'ફેબ્રુઆરી ૨૦૨૭',
      hi: 'फ़रवरी २०२७',
      en: 'February 2027',
    },
    timeDisplay: {
      gu: 'સવારે ૧૦:૩૦ થી બપોરે ૨:૦૦',
      hi: 'प्रातः १०:३० से दोपहर २:००',
      en: '10:30 AM – 2:00 PM',
    },
    muhuratNote: {
      gu: 'મંડપ લૉન · ધ લૉટસ પેલેસ રિસોર્ટ, ઉદયપુર',
      hi: 'मंडप लॉन · द लोटस पैलेस रिज़ॉर्ट, उदयपुर',
      en: 'Mandap Lawn · The Lotus Palace Resort, Udaipur',
    },
    rsvpDeadline: {
      gu: '૩૧ જાન્યુઆરી ૨૦૨૭',
      hi: '३१ जनवरी २०२७',
      en: '31 January 2027',
    },
  },

  venue: {
    name: {
      gu: 'ધ લૉટસ પેલેસ રિસોર્ટ',
      hi: 'द लोटस पैलेस रिज़ॉर्ट',
      en: 'The Lotus Palace Resort',
    },
    address: {
      gu: 'લેક રોડ, ઉદયપુર, રાજસ્થાન',
      hi: 'लेक रोड, उदयपुर, राजस्थान',
      en: 'Lake Road, Udaipur, Rajasthan',
    },
    city: {
      gu: 'ઉદયપુર',
      hi: 'उदयपुर',
      en: 'Udaipur',
    },
    lat: 24.5854,
    lng: 73.7125,
    mapEmbedUrl:
      'https://maps.google.com/maps?q=24.5854,73.7125&z=14&output=embed',
    parkingNote: {
      gu: 'રિસોર્ટમાં વિનામૂલ્યે વેલેટ પાર્કિંગની સુવિધા ઉપલબ્ધ છે.',
      hi: 'रिज़ॉर्ट में निःशुल्क वैलेट पार्किंग की सुविधा उपलब्ध है।',
      en: 'Complimentary valet parking is available at the resort.',
    },
    airportDistance: {
      gu: 'મહારાણા પ્રતાપ એરપોર્ટથી ૨૨ કિમી',
      hi: 'महाराणा प्रताप एयरपोर्ट से २२ किमी',
      en: '22 km from Maharana Pratap Airport',
    },
    stationDistance: {
      gu: 'ઉદયપુર સિટી રેલવે સ્ટેશનથી ૪ કિમી',
      hi: 'उदयपुर सिटी रेलवे स्टेशन से ४ किमी',
      en: '4 km from Udaipur City Railway Station',
    },
    hotels: [
      {
        name: {
          gu: 'લેકવ્યૂ હેરિટેજ હોટલ',
          hi: 'लेकव्यू हेरिटेज होटल',
          en: 'Lakeview Heritage Hotel',
        },
        distance: {
          gu: '૧.૫ કિમી દૂર',
          hi: '१.५ किमी दूर',
          en: '1.5 km away',
        },
        note: {
          gu: 'મહેમાનો માટે ખાસ ડિસ્કાઉન્ટ ઉપલબ્ધ',
          hi: 'अतिथियों के लिए विशेष छूट उपलब्ध',
          en: 'Special group rate for wedding guests',
        },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=24.5854,73.7125',
      },
      {
        name: {
          gu: 'રાજવાડા કોર્ટયાર્ડ ઇન',
          hi: 'रजवाड़ा कोर्टयार्ड इन',
          en: 'Rajwada Courtyard Inn',
        },
        distance: {
          gu: '૨.૮ કિમી દૂર',
          hi: '२.८ किमी दूर',
          en: '2.8 km away',
        },
        note: {
          gu: 'રિસોર્ટ સુધી શટલ સેવા ઉપલબ્ધ',
          hi: 'रिज़ॉर्ट तक शटल सेवा उपलब्ध',
          en: 'Shuttle service available to the resort',
        },
        mapUrl: 'https://www.google.com/maps/search/?api=1&query=24.5854,73.7125',
      },
    ],
  },

  functions: [
    {
      id: 'mehendi',
      name: { gu: 'મહેંદી', hi: 'मेहंदी', en: 'Mehendi' },
      dateISO: '2027-02-12',
      startTime: '16:00',
      endTime: '19:00',
      displayDate: { gu: 'શુક્રવાર, ૧૨ ફેબ્રુઆરી', hi: 'शुक्रवार, १२ फ़रवरी', en: 'Fri, 12 Feb 2027' },
      displayTime: { gu: 'સાંજે ૪:૦૦ થી ૭:૦૦', hi: 'शाम ४:०० से ७:००', en: '4:00 PM – 7:00 PM' },
      venueArea: { gu: 'ગાર્ડન લૉન', hi: 'गार्डन लॉन', en: 'Garden Lawn' },
      dressCode: { gu: 'લીલો રંગ (Green)', hi: 'हरा रंग (Green)', en: 'Green' },
      dressColors: ['#1F6B43', '#4E9A61', '#A6C88A'],
    },
    {
      id: 'haldi',
      name: { gu: 'હલ્દી', hi: 'हल्दी', en: 'Haldi' },
      dateISO: '2027-02-13',
      startTime: '10:00',
      endTime: '13:00',
      displayDate: { gu: 'શનિવાર, ૧૩ ફેબ્રુઆરી', hi: 'शनिवार, १३ फ़रवरी', en: 'Sat, 13 Feb 2027' },
      displayTime: { gu: 'સવારે ૧૦:૦૦ થી ૧:૦૦', hi: 'सुबह १०:०० से १:००', en: '10:00 AM – 1:00 PM' },
      venueArea: { gu: 'પૂલસાઇડ', hi: 'पूलसाइड', en: 'Poolside' },
      dressCode: { gu: 'પીળો રંગ (Yellow)', hi: 'पीला रंग (Yellow)', en: 'Yellow' },
      dressColors: ['#F2A007', '#F9C74F', '#FFE599'],
    },
    {
      id: 'sangeet',
      name: { gu: 'સંગીત', hi: 'संगीत', en: 'Sangeet' },
      dateISO: '2027-02-13',
      startTime: '19:00',
      endTime: '23:00',
      displayDate: { gu: 'શનિવાર, ૧૩ ફેબ્રુઆરી', hi: 'शनिवार, १३ फ़रवरी', en: 'Sat, 13 Feb 2027' },
      displayTime: { gu: 'રાત્રે ૭:૦૦ થી ૧૧:૦૦', hi: 'शाम ७:०० से रात ११:००', en: '7:00 PM – 11:00 PM' },
      venueArea: { gu: 'ગ્રાન્ડ બૉલરૂમ', hi: 'ग्रैंड बॉलरूम', en: 'Grand Ballroom' },
      dressCode: { gu: 'રોયલ બ્લુ (Royal Blue)', hi: 'रॉयल ब्लू (Royal Blue)', en: 'Royal Blue' },
      dressColors: ['#14213D', '#1E40AF', '#C9A44C'],
    },
    {
      id: 'wedding',
      name: { gu: 'શુભ વિવાહ', hi: 'शुभ विवाह', en: 'Wedding' },
      dateISO: '2027-02-14',
      startTime: '10:30',
      endTime: '14:00',
      displayDate: { gu: 'રવિવાર, ૧૪ ફેબ્રુઆરી', hi: 'रविवार, १४ फ़रवरी', en: 'Sun, 14 Feb 2027' },
      displayTime: { gu: 'સવારે ૧૦:૩૦ થી ૨:૦૦', hi: 'प्रातः १०:३० से २:००', en: '10:30 AM – 2:00 PM' },
      venueArea: { gu: 'મંડપ લૉન', hi: 'मंडप लॉन', en: 'Mandap Lawn' },
      dressCode: { gu: 'લાલ અને સોનેરી (Red & Gold)', hi: 'लाल और सुनहरा (Red & Gold)', en: 'Red & Gold' },
      dressColors: ['#8B1E2E', '#C9A44C', '#F2A007'],
    },
    {
      id: 'reception',
      name: { gu: 'રિસેપ્શન', hi: 'रिसेप्शन', en: 'Reception' },
      dateISO: '2027-02-14',
      startTime: '19:30',
      endTime: '23:00',
      displayDate: { gu: 'રવિવાર, ૧૪ ફેબ્રુઆરી', hi: 'रविवार, १४ फ़रवरी', en: 'Sun, 14 Feb 2027' },
      displayTime: { gu: 'સાંજે ૭:૩૦ થી ૧૧:૦૦', hi: 'शाम ७:३० से रात ११:००', en: '7:30 PM – 11:00 PM' },
      venueArea: { gu: 'ક્રિસ્ટલ હૉલ', hi: 'क्रिस्टल हॉल', en: 'Crystal Hall' },
      dressCode: { gu: 'પેસ્ટલ ફોર્મલ્સ (Pastels)', hi: 'पेस्टल फॉर्मल्स (Pastels)', en: 'Pastel Formals' },
      dressColors: ['#F2C6CE', '#C9DCCB', '#E9DFD3'],
    },
  ],

  story: [
    {
      year: '2021',
      title: { gu: 'કોલેજમાં પ્રથમ મુલાકાત', hi: 'कॉलेज में पहली मुलाक़ात', en: 'Met at College' },
      description: {
        gu: 'એક સામાન્ય મિત્રતા ધીમે ધીમે જીવનભરના સાથમાં ફેરવાઈ ગઈ.',
        hi: 'एक साधारण दोस्ती धीरे-धीरे जीवन भर के साथ में बदल गई।',
        en: 'A chance introduction on campus turned into endless conversations over chai.',
      },
      image: './images/groom.webp',
    },
    {
      year: '2023',
      title: { gu: 'પ્રથમ યાદગાર પ્રવાસ', hi: 'पहली यादगार यात्रा', en: 'Our First Trip' },
      description: {
        gu: 'પહાડોની વાદીઓમાં સાથે વિતાવેલા એ દિવસો ક્યારેય ભૂલી શકાશે નહીં.',
        hi: 'पहाड़ों की वादियों में साथ बिताए वे दिन हमेशा याद रहेंगे।',
        en: 'Our first road trip together taught us we make the best travel partners.',
      },
      image: './images/bride.webp',
    },
    {
      year: '2025',
      title: { gu: 'લેક પિછોલા ખાતે પ્રપોઝલ', hi: 'लेक पिछोला पर प्रपोज़ल', en: 'Proposal at Lake Pichola' },
      description: {
        gu: 'સૂર્યાસ્તના સોનેરી અજવાળામાં આરવે અનન્યાને જીવનભરનો સાથ માંગ્યો.',
        hi: 'सूर्यास्त की सुनहरी रोशनी में आरव ने अनन्या से जीवन भर का साथ माँगा।',
        en: 'Beneath the golden sunset over Lake Pichola, she said yes.',
      },
      image: './images/groom.webp',
    },
    {
      year: '2027',
      title: { gu: 'અમારો શુભ વિવાહ', hi: 'हमारा शुभ विवाह', en: 'The Wedding' },
      description: {
        gu: 'હવે આપ સૌના આશીર્વાદ સાથે નવા જીવનની મંગળ શરૂઆત કરી રહ્યા છીએ.',
        hi: 'अब आप सभी के आशीर्वाद के साथ नए जीवन की मंगल शुरुआत।',
        en: 'Beginning forever surrounded by our families and loved ones in Udaipur.',
      },
      image: './images/bride.webp',
    },
  ],

  contacts: {
    rsvpWhatsapp: '910000000000',
    rsvpWhatsappDisplay: '+91 00000 00000',
    families: [
      {
        name: { gu: 'શ્રી રાજેશભાઈ શર્મા', hi: 'श्री राजेश शर्मा', en: 'Mr. Rajesh Sharma' },
        relation: { gu: 'વરરાજાના પિતા', hi: 'वर के पिता', en: "Groom's Father" },
        phone: '+910000000001',
      },
      {
        name: { gu: 'શ્રી મહેશભાઈ પટેલ', hi: 'श्री महेश पटेल', en: 'Mr. Mahesh Patel' },
        relation: { gu: 'કન્યાના પિતા', hi: 'वधु के पिता', en: "Bride's Father" },
        phone: '+910000000002',
      },
    ],
  },

  studio: {
    showCredit: true,
    name: 'VIVAH',
    tagline: 'WEDDING STORIES',
    logo: './images/vivah-logo.webp',
    whatsapp: '910000000000',
    instagramHandle: '@vivah',
  },

  audio: {
    enabled: true,
    // Leave empty to use built-in gentle Web Audio API tanpura & shehnai notes
    // (zero network cost, royalty-free, unlocked instantly on envelope tap).
    bgMusicUrl: '',
    shehnaiNoteUrl: '',
    parentsVoiceUrl: '',
  },

  flags: {
    sampleRibbon: true,
    showGanesh: true,
    showLanguageSwitcher: true,
    enableScratchCard: true,
    enablePetals: true,
    enableVibration: true,
    enableShagunQr: false,
    enableLiveStream: false,
    enablePostWedding: false,
  },

  links: {
    googlePhotosAlbum: 'https://photos.google.com/',
    appsScriptUrl: '',
    liveStreamUrl: '',
  },

  seo: {
    siteUrl: 'https://harshilsodha.github.io/vivah-invite',
    ogTitle: 'આરવ અને અનન્યા | શુભ વિવાહ · 12–14 Feb 2027',
    ogDescription: 'The Lotus Palace Resort, Udaipur — આપનું હાર્દિક સ્વાગત છે. #AaravWedsAnanya',
    ogImage: './images/og-preview.jpg',
  },

  shagun: {
    upiId: 'example@upi',
    payeeName: 'Aarav and Ananya',
  },

  gallery: [
    {
      src: './images/groom.webp',
      alt: { gu: 'આરવ શર્મા', hi: 'आरव शर्मा', en: 'Aarav Sharma' },
      caption: { gu: 'ચિ. આરવ · શુભ વિવાહ', hi: 'चि. आरव · शुभ विवाह', en: 'Aarav · Udaipur 2027' },
    },
    {
      src: './images/bride.webp',
      alt: { gu: 'અનન્યા પટેલ', hi: 'अनन्या पटेल', en: 'Ananya Patel' },
      caption: { gu: 'ચિ. સૌ. અનન્યા · શુભ વિવાહ', hi: 'चि. सौ. अनन्या · शुभ विवाह', en: 'Ananya · Udaipur 2027' },
    },
    {
      src: './images/og-preview.webp',
      alt: { gu: 'આરવ અને અનન્યા નિમંત્રણ', hi: 'आरव और अनन्या निमंत्रण', en: 'Aarav & Ananya Invitation' },
      caption: { gu: 'આરવ અને અનન્યા · #AaravWedsAnanya', hi: 'आरव और अनन्या · #AaravWedsAnanya', en: 'Save the Date · 12–14 Feb 2027' },
    },
  ],

  sampleBlessings: [
    {
      id: 'b1',
      name: {
        gu: 'મહેતા પરિવાર, અમદાવાદ',
        hi: 'मेहता परिवार, अहमदाबाद',
        en: 'Mehta Family, Ahmedabad',
      },
      message: {
        gu: 'આરવ અને અનન્યાને લગ્નની ખૂબ ખૂબ શુભેચ્છાઓ! આપનું દાંપત્ય જીવન હંમેશા સુખ, શાંતિ અને પ્રેમથી ભરેલું રહે.',
        hi: 'आरव और अनन्या को विवाह की हार्दिक शुभकामनाएँ! आपका दांपत्य जीवन सदा सुख, शांति और प्रेम से भरा रहे।',
        en: 'Warmest wishes to Aarav and Ananya! May your life together always be filled with joy, peace, and love.',
      },
    },
    {
      id: 'b2',
      name: {
        gu: 'શ્રી અને શ્રીમતી જોશી',
        hi: 'श्री एवं श्रीमती जोशी',
        en: 'Mr. & Mrs. Joshi',
      },
      message: {
        gu: 'ભગવાન શ્રી ગણેશ આપ બંને પર સદા કૃપા વરસાવે. ઉદયપુરમાં આપ સૌને મળવાની ખૂબ આતુરતા છે!',
        hi: 'भगवान श्री गणेश आप दोनों पर सदा कृपा बनाए रखें। उदयपुर में आप सभी से मिलने का बेसब्री से इंतज़ार है!',
        en: 'May Lord Ganesh bless your union always. We cannot wait to celebrate with everyone in Udaipur!',
      },
    },
  ],

  ui: {
    shloka: {
      gu: '॥ શ્રી ગણેશાય નમઃ ॥',
      hi: '॥ श्री गणेशाय नमः ॥',
      en: '|| Shree Ganeshay Namah ||',
    },
    tapToOpen: {
      gu: 'ખોલવા માટે ટૅપ કરો',
      hi: 'खोलने के लिए टैप करें',
      en: 'Tap to open',
    },
    envelopeSubtitle: {
      gu: 'શુભ વિવાહ નિમંત્રણ',
      hi: 'शुभ विवाह निमंत्रण',
      en: 'Wedding Invitation',
    },
    withBlessings: {
      gu: 'અમારા પરિવારોના આશીર્વાદ સાથે',
      hi: 'हमारे परिवारों के आशीर्वाद के साथ',
      en: 'With the blessings of our families',
    },
    inviteLine: {
      gu: 'આપની સ્નેહભરી ઉપસ્થિતિ માટે હાર્દિક નિમંત્રણ',
      hi: 'आपकी स्नेहिल उपस्थिति हेतु सादर आमंत्रण',
      en: 'We joyfully invite you to celebrate the union of',
    },
    weddingHeading: {
      gu: 'શુભ વિવાહ',
      hi: 'शुभ विवाह',
      en: 'Shubh Vivah',
    },
    scratchTitle: {
      gu: 'શુભ તારીખ જાણો',
      hi: 'शुभ तिथि जानें',
      en: 'Reveal the Date',
    },
    scratchHint: {
      gu: 'તારીખ જોવા માટે સોનેરી પટ્ટી પર આંગળી ઘસો',
      hi: 'तिथि देखने के लिए सुनहरी पट्टी पर उँगली घिसें',
      en: 'Scratch the gold foil to reveal our wedding date',
    },
    scratchButton: {
      gu: 'તારીખ જોવા ટૅપ કરો',
      hi: 'तिथि देखने के लिए टैप करें',
      en: 'Tap to reveal',
    },
    scratchRevealedLabel: {
      gu: 'તારીખ સાચવી રાખજો',
      hi: 'तिथि याद रखिएगा',
      en: 'Save the Date',
    },
    scratchDoneNote: {
      gu: 'આપનું ઉદયપુરમાં હાર્દિક સ્વાગત છે',
      hi: 'उदयपुर में आपका हार्दिक स्वागत है',
      en: 'We cannot wait to welcome you to Udaipur',
    },
    replayPetals: {
      gu: 'ફૂલોની વર્ષા ફરી જુઓ',
      hi: 'पुष्प वर्षा फिर देखें',
      en: 'Shower petals again',
    },
    scrollHint: {
      gu: 'નીચે સ્ક્રોલ કરો',
      hi: 'नीचे स्क्रॉल करें',
      en: 'Scroll down',
    },
    sampleLabel: {
      gu: 'નમૂનો',
      hi: 'नमूना',
      en: 'SAMPLE',
    },
    soundOn: {
      gu: 'સંગીત બંધ કરો',
      hi: 'संगीत बंद करें',
      en: 'Mute music',
    },
    soundOff: {
      gu: 'સંગીત ચાલુ કરો',
      hi: 'संगीत चालू करें',
      en: 'Play music',
    },
    themeLabel: {
      gu: 'થીમ',
      hi: 'थीम',
      en: 'Theme',
    },
    countdownTitle: {
      gu: 'શુભ ઘડીની પ્રતીક્ષા',
      hi: 'शुभ घड़ी की प्रतीक्षा',
      en: 'Counting Down to Forever',
    },
    countdownSubtitle: {
      gu: 'આપ સૌની ઉપસ્થિતિની આતુરતાથી રાહ જોઈ રહ્યા છીએ',
      hi: 'आप सभी की उपस्थिति की बेसब्री से प्रतीक्षा है',
      en: 'Until we celebrate together in Udaipur',
    },
    countdownDays: { gu: 'દિવસ', hi: 'दिन', en: 'Days' },
    countdownHours: { gu: 'કલાક', hi: 'घंटे', en: 'Hours' },
    countdownMinutes: { gu: 'મિનિટ', hi: 'मिनट', en: 'Minutes' },
    countdownSeconds: { gu: 'સેકન્ડ', hi: 'सेकंड', en: 'Seconds' },
    countdownToday: {
      gu: 'આજ એ શુભ દિવસ છે! આપનું હાર્દિક સ્વાગત છે.',
      hi: 'आज वह शुभ दिन है! आपका हार्दिक स्वागत है।',
      en: 'Today is the day! Welcome to the celebration.',
    },
    familiesTitle: {
      gu: 'બંને પરિવારો',
      hi: 'दोनों परिवार',
      en: 'With Blessings Of Both Families',
    },
    groomSideLabel: {
      gu: 'વરરાજાનો પરિવાર',
      hi: 'वर पक्ष',
      en: "Groom's Family",
    },
    brideSideLabel: {
      gu: 'કન્યાનો પરિવાર',
      hi: 'वधु पक्ष',
      en: "Bride's Family",
    },
    parentsVoiceTitle: {
      gu: 'માતા-પિતાનો સ્નેહસભર સંદેશ',
      hi: 'माता-पिता का स्नेहपूर्ण संदेश',
      en: 'A Voice Note From Our Parents',
    },
    parentsVoiceEmpty: {
      gu: 'ઓડિયો સંદેશ wedding.ts માં ઉમેરી શકાય છે.',
      hi: 'ऑडियो संदेश wedding.ts में जोड़ा जा सकता है।',
      en: 'Optional audio message can be linked in wedding.ts.',
    },
    storyTitle: {
      gu: 'અમારી સુંદર વાર્તા',
      hi: 'हमारी खूबसूरत कहानी',
      en: 'Our Story',
    },
    storySubtitle: {
      gu: 'એક મુલાકાતથી જીવનભરના સાથ સુધીની સફર',
      hi: 'एक मुलाक़ात से जीवन भर के साथ तक का सफ़र',
      en: 'From college corridors to the lakes of Udaipur',
    },
    functionsTitle: {
      gu: 'મંગળ પ્રસંગો',
      hi: 'मांगलिक कार्यक्रम',
      en: 'Wedding Celebrations',
    },
    functionsSubtitle: {
      gu: 'દરેક પ્રસંગમાં આપની હાજરી અમારો આનંદ વધારશે',
      hi: 'हर कार्यक्रम में आपकी उपस्थिति हमारा आनंद बढ़ाएगी',
      en: 'Save the dates and dress in the celebration palette',
    },
    addAllCalendar: {
      gu: 'બધા પ્રસંગો કેલેન્ડરમાં ઉમેરો',
      hi: 'सभी कार्यक्रम कैलेंडर में जोड़ें',
      en: 'Add All to Calendar',
    },
    googleCalendarBtn: {
      gu: 'Google કેલેન્ડર',
      hi: 'Google कैलेंडर',
      en: 'Google Calendar',
    },
    icsDownloadBtn: {
      gu: 'iPhone / .ics',
      hi: 'iPhone / .ics',
      en: 'iPhone / .ics',
    },
    directionsBtn: {
      gu: 'રસ્તો જુઓ',
      hi: 'दिशा-निर्देश',
      en: 'Get Directions',
    },
    dressCodeLabel: {
      gu: 'પહેરવેશ (Dress Code)',
      hi: 'परिधान (Dress Code)',
      en: 'Dress Code',
    },
    venueTitle: {
      gu: 'લગ્ન સ્થળ અને મુસાફરી',
      hi: 'विवाह स्थल और यात्रा',
      en: 'Venue & Travel',
    },
    openInMapsBtn: {
      gu: 'Google Maps માં ખોલો',
      hi: 'Google Maps में खोलें',
      en: 'Open in Google Maps',
    },
    travelTitle: {
      gu: 'પહોંચવાની માહિતી',
      hi: 'पहुँचने की जानकारी',
      en: 'Getting There',
    },
    hotelsTitle: {
      gu: 'રહેવાની વ્યવસ્થા (હોટલ)',
      hi: 'ठहरने की व्यवस्था (होटल)',
      en: 'Nearby Stay Options',
    },
    rsvpTitle: {
      gu: 'આપની ઉપસ્થિતિ જણાવો (RSVP)',
      hi: 'अपनी उपस्थिति की पुष्टि करें (RSVP)',
      en: 'Kindly Respond (RSVP)',
    },
    rsvpSubtitle: {
      gu: 'કૃપા કરીને ૩૧ જાન્યુઆરી ૨૦૨૭ સુધીમાં આપનો જવાબ મોકલો',
      hi: 'कृपया ३१ जनवरी २०२७ तक अपना उत्तर भेजें',
      en: 'Please reply by 31 January 2027',
    },
    rsvpNameLabel: {
      gu: 'આપનું / પરિવારનું નામ',
      hi: 'आपका / परिवार का नाम',
      en: 'Your / Family Name',
    },
    rsvpNamePlaceholder: {
      gu: 'દા.ત. મહેતા પરિવાર',
      hi: 'उदा. मेहता परिवार',
      en: 'e.g. Mehta Family',
    },
    rsvpPhoneLabel: {
      gu: 'મોબાઇલ નંબર',
      hi: 'मोबाइल नंबर',
      en: 'Mobile Number',
    },
    rsvpPhonePlaceholder: {
      gu: '98765 43210',
      hi: '98765 43210',
      en: '98765 43210',
    },
    rsvpAttendingLabel: {
      gu: 'શું આપ પધારી રહ્યા છો?',
      hi: 'क्या आप पधार रहे हैं?',
      en: 'Will you join us?',
    },
    rsvpYes: {
      gu: 'હા, આનંદથી આવીશું',
      hi: 'हाँ, सपरिवार अवश्य आएँगे',
      en: 'Yes, with joy',
    },
    rsvpNo: {
      gu: 'માફ કરશો, આવી શકીશું નહીં',
      hi: 'क्षमा करें, नहीं आ पाएँगे',
      en: "Sorry, can't make it",
    },
    rsvpAdults: { gu: 'વડીલો', hi: 'वयस्क', en: 'Adults' },
    rsvpChildren: { gu: 'બાળકો', hi: 'बच्चे', en: 'Children' },
    rsvpFunctionsLabel: {
      gu: 'કયા પ્રસંગોમાં હાજર રહેશો?',
      hi: 'किन कार्यक्रमों में शामिल होंगे?',
      en: 'Which functions will you attend?',
    },
    rsvpFoodLabel: {
      gu: 'ભોજન પસંદગી',
      hi: 'भोजन प्राथमिकता',
      en: 'Food Preference',
    },
    rsvpFoodVeg: { gu: 'શાકાહારી (Veg)', hi: 'शाकाहारी (Veg)', en: 'Veg' },
    rsvpFoodJain: { gu: 'જૈન (Jain)', hi: 'जैन (Jain)', en: 'Jain' },
    rsvpFoodOther: { gu: 'અન્ય (Other)', hi: 'अन्य (Other)', en: 'Other' },
    rsvpMessageLabel: {
      gu: 'શુભેચ્છા / આશીર્વાદ સંદેશ (વૈકલ્પિક)',
      hi: 'शुभकामना / आशीर्वाद संदेश (वैकल्पिक)',
      en: 'Blessings / Message (optional)',
    },
    rsvpMessagePlaceholder: {
      gu: 'વર-કન્યા માટે આપનો સ્નેહસભર સંદેશ લખો...',
      hi: 'वर-वधु के लिए अपना स्नेहपूर्ण संदेश लिखें...',
      en: 'Write a warm note for the couple...',
    },
    rsvpSubmitBtn: {
      gu: 'WhatsApp પર RSVP મોકલો',
      hi: 'WhatsApp पर RSVP भेजें',
      en: 'Send RSVP on WhatsApp',
    },
    rsvpSuccessTitle: {
      gu: 'આભાર! આપનો જવાબ નોંધાઈ ગયો છે.',
      hi: 'धन्यवाद! आपका उत्तर दर्ज हो गया है।',
      en: 'Thank you! Your RSVP has been recorded.',
    },
    rsvpSuccessBody: {
      gu: 'WhatsApp ખુલી ગયું હશે — કૃપા કરીને ત્યાં સંદેશ Send કરો. ફરી મોકલવાથી જૂની વિગત અપડેટ થઈ જશે.',
      hi: 'WhatsApp खुल गया होगा — कृपया वहाँ संदेश Send करें। दोबारा भेजने पर पुरानी जानकारी अपडेट हो जाएगी।',
      en: 'WhatsApp should open with your message ready to send. Sending again from the same number updates your entry.',
    },
    rsvpValidationError: {
      gu: 'કૃપા કરીને આપનું નામ અને માન્ય મોબાઇલ નંબર દાખલ કરો.',
      hi: 'कृपया अपना नाम और सही मोबाइल नंबर दर्ज करें।',
      en: 'Please enter your name and a valid mobile number.',
    },
    blessingsTitle: {
      gu: 'આશીર્વાદ દીવાલ',
      hi: 'आशीर्वाद दीवार',
      en: 'Blessings Wall',
    },
    blessingsSubtitle: {
      gu: 'વડીલો અને સ્નેહીજનોના શુભ આશીર્વાદ',
      hi: 'बड़ों और स्नेहीजनों के शुभ आशीर्वाद',
      en: 'Warm wishes from family and friends',
    },
    blessingsNote: {
      gu: 'ઉપર RSVP ફોર્મમાં આપનો સંદેશ લખશો તો પરિવારની મંજૂરી બાદ અહીં દેખાશે.',
      hi: 'ऊपर RSVP फ़ॉर्म में संदेश लिखें — परिवार की मंज़ूरी के बाद वह यहाँ दिखेगा।',
      en: 'Messages shared in RSVP appear here once approved by the family.',
    },
    blessingsEmpty: {
      gu: 'પહેલા શુભ આશીર્વાદ આપ આપો!',
      hi: 'पहले शुभ आशीर्वाद आप दें!',
      en: 'Be the first to send your blessings!',
    },
    galleryTitle: {
      gu: 'યાદગાર તસવીરો',
      hi: 'यादगार तस्वीरें',
      en: 'Moments & Gallery',
    },
    gallerySubtitle: {
      gu: 'મોટી તસવીર જોવા કોઈપણ ફોટો પર ટૅપ કરો',
      hi: 'बड़ी तस्वीर देखने के लिए किसी भी फ़ोटो पर टैप करें',
      en: 'Tap any photo to view full screen and swipe',
    },
    sharePhotosTitle: {
      gu: 'તમારી તસવીરો શેર કરો',
      hi: 'अपनी तस्वीरें साझा करें',
      en: 'Share Your Photos',
    },
    sharePhotosBody: {
      gu: 'લગ્નમાં પાડેલા ફોટા અમારા Google Photos આલ્બમમાં ઉમેરવા નીચેનો QR કોડ સ્કેન કરો અથવા બટન દબાવો.',
      hi: 'शादी में ली गई फ़ोटो हमारे Google Photos एल्बम में जोड़ने के लिए QR कोड स्कैन करें या बटन दबाएँ।',
      en: 'Scan this QR code (great for printed venue cards!) or tap below to add your photos to our shared album.',
    },
    sharePhotosBtn: {
      gu: 'Google Photos આલ્બમ ખોલો',
      hi: 'Google Photos एल्बम खोलें',
      en: 'Open Shared Album',
    },
    shagunTitle: {
      gu: 'શુભ શગુન (વૈકલ્પિક)',
      hi: 'शुभ शगुन (वैकल्पिक)',
      en: 'Blessings & Shagun (Optional)',
    },
    shagunBody: {
      gu: 'આપની હાજરી જ અમારા માટે સૌથી મોટી ભેટ છે. છતાં આપની ઈચ્છા હોય તો UPI દ્વારા શગુન મોકલી શકો છો.',
      hi: 'आपकी उपस्थिति ही हमारा सबसे बड़ा उपहार है। फिर भी स्वेच्छा से UPI द्वारा शगुन भेज सकते हैं।',
      en: 'Your presence is the greatest gift. If you wish to bless the couple from afar, you may use the UPI QR below.',
    },
    liveStreamBtn: {
      gu: 'લાઇવ લગ્ન જુઓ',
      hi: 'लाइव विवाह देखें',
      en: 'Watch Live Stream',
    },
    pinnedDirectionsBtn: {
      gu: 'રસ્તો જુઓ',
      hi: 'दिशा-निर्देश',
      en: 'Directions',
    },
    postWeddingTitle: {
      gu: 'હૃદયપૂર્વક આભાર',
      hi: 'हृदय से धन्यवाद',
      en: 'With Heartfelt Gratitude',
    },
    postWeddingBody: {
      gu: 'અમારા લગ્નને યાદગાર બનાવવા બદલ આપ સૌનો ખૂબ ખૂબ આભાર! હવે લગ્નની તસવીરો આલ્બમમાં જોઈ શકો છો.',
      hi: 'हमारे विवाह को यादगार बनाने के लिए आप सभी का धन्यवाद! अब विवाह की तस्वीरें एल्बम में देखें।',
      en: 'Thank you for making our celebration unforgettable. Relive the memories in our photo album below.',
    },
    postWeddingAlbumBtn: {
      gu: 'લગ્નનું આલ્બમ જુઓ',
      hi: 'विवाह एल्बम देखें',
      en: 'View Wedding Album',
    },
    footerContactsTitle: {
      gu: 'કોઈપણ મદદ માટે સંપર્ક કરો',
      hi: 'किसी भी सहायता हेतु संपर्क करें',
      en: 'Family Contacts',
    },
    shareInviteBtn: {
      gu: 'આમંત્રણ શેર કરો',
      hi: 'निमंत्रण साझा करें',
      en: 'Share Invitation',
    },
    linkCopiedNote: {
      gu: 'લિંક કૉપી થઈ ગઈ છે!',
      hi: 'लिंक कॉपी हो गया है!',
      en: 'Invitation link copied!',
    },
    madeByLabel: {
      gu: 'Made by',
      hi: 'Made by',
      en: 'Made by',
    },
    wantOneCta: {
      gu: 'તમારે પણ આવું કાર્ડ બનાવવું છે? WhatsApp કરો',
      hi: 'क्या आप भी ऐसा कार्ड बनवाना चाहते हैं? WhatsApp करें',
      en: 'Want one for your family? WhatsApp us',
    },
    openLinkMaker: {
      gu: 'મહેમાન લિંક-મેકર ખોલો',
      hi: 'अतिथि लिंक-मेकर खोलें',
      en: 'Open Guest Link-Maker',
    },
    closeGallery: {
      gu: 'બંધ કરો',
      hi: 'बंद करें',
      en: 'Close',
    },
  },
};
