export type Language = 'gu' | 'hi' | 'en';

export type ThemeId = 'royal' | 'peacock' | 'gulab';

export interface LocalizedText {
  gu: string;
  hi: string;
  en: string;
}

export interface ThemePalette {
  id: ThemeId;
  name: LocalizedText;
  primary: string;      // Main dark/rich background & headings accent
  primaryDeep: string;  // Deeper shade for envelopes & shadows
  secondary: string;    // Secondary accent (marigold / indigo / sage)
  accent: string;       // Gold / foil / trim
  accentLight: string;  // Soft champagne/highlight gold
  surface: string;      // Card / paper background
  surfaceAlt: string;   // Slightly warmer paper band
  ink: string;          // Main body text color
  inkMuted: string;     // Subtle secondary text
  onPrimary: string;    // Text on primary surfaces
}

export interface WeddingFunction {
  id: string;
  name: LocalizedText;
  dateISO: string;      // YYYY-MM-DD
  startTime: string;    // HH:MM (24h IST)
  endTime: string;      // HH:MM (24h IST)
  displayDate: LocalizedText;
  displayTime: LocalizedText;
  venueArea: LocalizedText;
  dressCode: LocalizedText;
  dressColors: string[];
}

export interface StoryItem {
  year: string;
  title: LocalizedText;
  description: LocalizedText;
  image: string;
}

export interface HotelInfo {
  name: LocalizedText;
  distance: LocalizedText;
  note: LocalizedText;
  mapUrl: string;
}

export interface FamilyContact {
  name: LocalizedText;
  relation: LocalizedText;
  phone: string;
}

export interface WeddingConfig {
  activeTheme: ThemeId;
  defaultLanguage: Language;
  timeZone: string;
  couple: {
    groomFirst: string;
    brideFirst: string;
    groomFull: LocalizedText;
    brideFull: LocalizedText;
    groomParents: LocalizedText;
    brideParents: LocalizedText;
    groomInitial: string;
    brideInitial: string;
    initialsGu: string;
    hashtag: string;
    groomPhoto: string;
    bridePhoto: string;
    heroPhoto: string;
  };
  date: {
    weddingDateISO: string; // e.g. '2027-02-14T10:30:00+05:30'
    dayLabel: LocalizedText;
    dateDisplay: LocalizedText;
    monthYear: LocalizedText;
    timeDisplay: LocalizedText;
    muhuratNote: LocalizedText;
    rsvpDeadline: LocalizedText;
  };
  venue: {
    name: LocalizedText;
    address: LocalizedText;
    city: LocalizedText;
    lat: number;
    lng: number;
    mapEmbedUrl: string;
    parkingNote: LocalizedText;
    airportDistance: LocalizedText;
    stationDistance: LocalizedText;
    hotels: HotelInfo[];
  };
  functions: WeddingFunction[];
  story: StoryItem[];
  contacts: {
    rsvpWhatsapp: string; // digits with country code, e.g. '910000000000'
    rsvpWhatsappDisplay: string;
    families: FamilyContact[];
  };
  studio: {
    showCredit: boolean;
    name: string;
    tagline: string;
    logo: string;
    whatsapp: string;
    instagramHandle: string;
  };
  audio: {
    enabled: boolean;
    bgMusicUrl?: string;       // Optional royalty-free mp3 path
    shehnaiNoteUrl?: string;   // Optional short shehnai mp3 path
    parentsVoiceUrl?: string;  // Optional parents voice message mp3
  };
  flags: {
    sampleRibbon: boolean;
    showGanesh: boolean;
    showLanguageSwitcher: boolean;
    enableScratchCard: boolean;
    enablePetals: boolean;
    enableVibration: boolean;
    enableShagunQr: boolean;
    enableLiveStream: boolean;
    enablePostWedding: boolean;
  };
  links: {
    googlePhotosAlbum: string;
    appsScriptUrl: string;
    liveStreamUrl: string;
  };
  seo: {
    siteUrl: string; // e.g. https://aarav-ananya.netlify.app
    ogTitle: string;
    ogDescription: string;
    ogImage: string;
  };
  shagun: {
    upiId: string;
    payeeName: string;
  };
  gallery: {
    src: string;
    alt: LocalizedText;
    caption: LocalizedText;
  }[];
  sampleBlessings: {
    id: string;
    name: LocalizedText;
    message: LocalizedText;
  }[];
  ui: {
    shloka: LocalizedText;
    tapToOpen: LocalizedText;
    envelopeSubtitle: LocalizedText;
    withBlessings: LocalizedText;
    inviteLine: LocalizedText;
    weddingHeading: LocalizedText;
    scratchTitle: LocalizedText;
    scratchHint: LocalizedText;
    scratchButton: LocalizedText;
    scratchRevealedLabel: LocalizedText;
    scratchDoneNote: LocalizedText;
    replayPetals: LocalizedText;
    scrollHint: LocalizedText;
    sampleLabel: LocalizedText;
    soundOn: LocalizedText;
    soundOff: LocalizedText;
    themeLabel: LocalizedText;
    // Phase 2 labels
    countdownTitle: LocalizedText;
    countdownSubtitle: LocalizedText;
    countdownDays: LocalizedText;
    countdownHours: LocalizedText;
    countdownMinutes: LocalizedText;
    countdownSeconds: LocalizedText;
    countdownToday: LocalizedText;
    familiesTitle: LocalizedText;
    groomSideLabel: LocalizedText;
    brideSideLabel: LocalizedText;
    parentsVoiceTitle: LocalizedText;
    parentsVoiceEmpty: LocalizedText;
    storyTitle: LocalizedText;
    storySubtitle: LocalizedText;
    functionsTitle: LocalizedText;
    functionsSubtitle: LocalizedText;
    addAllCalendar: LocalizedText;
    googleCalendarBtn: LocalizedText;
    icsDownloadBtn: LocalizedText;
    directionsBtn: LocalizedText;
    dressCodeLabel: LocalizedText;
    venueTitle: LocalizedText;
    openInMapsBtn: LocalizedText;
    travelTitle: LocalizedText;
    hotelsTitle: LocalizedText;
    // Phase 3 labels
    rsvpTitle: LocalizedText;
    rsvpSubtitle: LocalizedText;
    rsvpNameLabel: LocalizedText;
    rsvpNamePlaceholder: LocalizedText;
    rsvpPhoneLabel: LocalizedText;
    rsvpPhonePlaceholder: LocalizedText;
    rsvpAttendingLabel: LocalizedText;
    rsvpYes: LocalizedText;
    rsvpNo: LocalizedText;
    rsvpAdults: LocalizedText;
    rsvpChildren: LocalizedText;
    rsvpFunctionsLabel: LocalizedText;
    rsvpFoodLabel: LocalizedText;
    rsvpFoodVeg: LocalizedText;
    rsvpFoodJain: LocalizedText;
    rsvpFoodOther: LocalizedText;
    rsvpMessageLabel: LocalizedText;
    rsvpMessagePlaceholder: LocalizedText;
    rsvpSubmitBtn: LocalizedText;
    rsvpSuccessTitle: LocalizedText;
    rsvpSuccessBody: LocalizedText;
    rsvpValidationError: LocalizedText;
    blessingsTitle: LocalizedText;
    blessingsSubtitle: LocalizedText;
    blessingsNote: LocalizedText;
    blessingsEmpty: LocalizedText;
    // Phase 4 labels
    galleryTitle: LocalizedText;
    gallerySubtitle: LocalizedText;
    sharePhotosTitle: LocalizedText;
    sharePhotosBody: LocalizedText;
    sharePhotosBtn: LocalizedText;
    shagunTitle: LocalizedText;
    shagunBody: LocalizedText;
    liveStreamBtn: LocalizedText;
    pinnedDirectionsBtn: LocalizedText;
    postWeddingTitle: LocalizedText;
    postWeddingBody: LocalizedText;
    postWeddingAlbumBtn: LocalizedText;
    footerContactsTitle: LocalizedText;
    shareInviteBtn: LocalizedText;
    linkCopiedNote: LocalizedText;
    madeByLabel: LocalizedText;
    wantOneCta: LocalizedText;
    openLinkMaker: LocalizedText;
    closeGallery: LocalizedText;
  };
}
