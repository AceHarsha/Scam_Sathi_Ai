export type Language = "en" | "hi";

export interface Dictionary {
  brand: {
    name: string;
    tagline: string;
    subtagline: string;
  };
  nav: {
    home: string;
    analyze: string;
    history: string;
    about: string;
    emergencyPill: string;
  };
  hero: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    analyzeButton: string;
    learnMoreButton: string;
    guarantees: {
      privacy: string;
      privacySub: string;
      multimodal: string;
      multimodalSub: string;
      zeroTracking: string;
      zeroTrackingSub: string;
      officialDraft: string;
      officialDraftSub: string;
    };
  };
  sampleScenarios: {
    title: string;
    subtitle: string;
    clickToTry: string;
    items: {
      kyc: { label: string; tag: string; desc: string };
      job: { label: string; tag: string; desc: string };
      qr: { label: string; tag: string; desc: string };
      seminar: { label: string; tag: string; desc: string };
      ambiguous: { label: string; tag: string; desc: string };
    };
  };
  form: {
    title: string;
    subtitle: string;
    tabText: string;
    tabImage: string;
    textPlaceholder: string;
    charCount: string;
    uploadTitle: string;
    uploadHint: string;
    fileSelected: string;
    removeFile: string;
    contextLabel: string;
    contextPlaceholder: string;
    moneySentLabel: string;
    moneySentWarning: string;
    credentialsSharedLabel: string;
    languageLabel: string;
    privacyConsent: string;
    privacyConsentNotice: string;
    submitButton: string;
    submittingButton: string;
    estimatedWait: string;
    errors: {
      emptyInput: string;
      fileTooLarge: string;
      invalidFileType: string;
      apiMissing: string;
    };
  };
  results: {
    title: string;
    concernLevels: {
      HIGH_CONCERN: { title: string; desc: string };
      NEEDS_REVIEW: { title: string; desc: string };
      INSUFFICIENT_EVIDENCE: { title: string; desc: string };
    };
    evidenceQuality: string;
    caseType: string;
    detectedSignals: string;
    noSignals: string;
    evidenceQuote: string;
    uncertaintiesTitle: string;
    immediateActionsTitle: string;
    followUpActionsTitle: string;
    draftTitle: string;
    draftSubtitle: string;
    copyReport: string;
    copied: string;
    saveToHistory: string;
    saved: string;
    downloadJson: string;
    printPdf: string;
    analyzeAnother: string;
  };
  emergency: {
    title: string;
    helpline1930: string;
    helplineDesc: string;
    portalLink: string;
    portalDesc: string;
    disclaimer: string;
  };
}

export const translations: Record<Language, Dictionary> = {
  en: {
    brand: {
      name: "ScamSathi AI",
      tagline: "India's Digital Scam Awareness & Incident-Prep Assistant",
      subtagline: "From suspicious message to safer next steps with evidence-grounded AI analysis.",
    },
    nav: {
      home: "Home",
      analyze: "Analyze Message",
      history: "Saved Reports",
      about: "About & Safety",
      emergencyPill: "Emergency: Dial 1930",
    },
    hero: {
      badge: "National Cyber Safety Companion",
      title: "Received a Suspicious Message, Link, or Call?",
      titleHighlight: "Spot Red Flags Before You Pay.",
      subtitle:
        "ScamSathi analyzes suspicious SMS, WhatsApp forwards, fake job offers, and payment requests using multimodal Gemini AI — providing evidence-grounded explanations and official 1930 / cybercrime.gov.in reporting templates.",
      analyzeButton: "Analyze a Message Now",
      learnMoreButton: "Explore Safety Rules",
      guarantees: {
        privacy: "100% Privacy-Preserving",
        privacySub: "Screenshots kept in memory only; never stored on servers.",
        multimodal: "Multimodal Gemini AI",
        multimodalSub: "Reads screenshot evidence and pasted text with deep contextual understanding.",
        zeroTracking: "Zero URL Following",
        zeroTrackingSub: "Suspicious links are never clicked or previewed by our servers.",
        officialDraft: "Incident Draft Prep",
        officialDraftSub: "Auto-formats incident summaries for official 1930 & cybercrime.gov.in reports.",
      },
    },
    sampleScenarios: {
      title: "Try Common Suspicious Scenarios",
      subtitle: "Click any safe sample to load it into the analyzer instantly.",
      clickToTry: "Click to test",
      items: {
        kyc: {
          label: "Bank / KYC Threat",
          tag: "High Urgency",
          desc: "Sample: 'Your bank account will be blocked in 15 mins. Update KYC urgently at https://account-verify.example now.'",
        },
        job: {
          label: "Fake Work-From-Home Job",
          tag: "Advance Fee",
          desc: "Sample: 'Congratulations! Earn Rs 5,000/day remote review work. Pay registration fee of Rs 999 to recruiter to activate.'",
        },
        qr: {
          label: "UPI PIN Refund Trap",
          tag: "Payment Reversal",
          desc: "Sample: 'Scan this QR code and enter your UPI PIN to claim your Rs 2,500 marketplace refund.'",
        },
        seminar: {
          label: "College Seminar Notice",
          tag: "Benign Check",
          desc: "Sample: 'Reminder: College workshop begins at 10 AM on Friday in Hall B. Please bring student ID card.'",
        },
        ambiguous: {
          label: "Vague Contact Message",
          tag: "Insufficient Evidence",
          desc: "Sample: 'Hi, please call me when you are free today.'",
        },
      },
    },
    form: {
      title: "Analyze Suspicious Evidence",
      subtitle: "Upload a screenshot or paste message text. ScamSathi will analyze the red flags safely.",
      tabText: "Paste Message Text",
      tabImage: "Upload Screenshot",
      textPlaceholder: "Paste the complete suspicious SMS, WhatsApp message, email, or URL text here...",
      charCount: "characters",
      uploadTitle: "Drop screenshot here, or click to browse",
      uploadHint: "Supports PNG, JPEG, or WebP up to 4 MB. Image is processed securely in memory and discarded.",
      fileSelected: "Selected file",
      removeFile: "Remove image",
      contextLabel: "Where did you receive this? (Optional Context)",
      contextPlaceholder: "e.g., Received on WhatsApp from an unknown number with +92 code, claiming to be electricity department...",
      moneySentLabel: "I have already transferred money or shared sensitive credentials (PIN/OTP/Card)",
      moneySentWarning: "Emergency protocol will prioritize urgent bank freeze guidance and national cyber helpline 1930.",
      credentialsSharedLabel: "I entered my banking password or UPI PIN",
      languageLabel: "Analysis Output Language",
      privacyConsent: "I understand that submitted text and images are sent securely to the AI provider for real-time safety analysis.",
      privacyConsentNotice: "ScamSathi does not visit links, does not store screenshots, and redacts sensitive numbers.",
      submitButton: "Analyze Red Flags Safely",
      submittingButton: "AI Examining Evidence...",
      estimatedWait: "Estimated time: 3 - 6 seconds. Multimodal security reasoning in progress...",
      errors: {
        emptyInput: "Please provide either message text or upload a screenshot to analyze.",
        fileTooLarge: "File exceeds 4 MB maximum limit. Please choose a smaller image.",
        invalidFileType: "Only PNG, JPEG, and WebP image formats are supported.",
        apiMissing: "Gemini API key is not configured. Please see setup instructions.",
      },
    },
    results: {
      title: "Safety Analysis Results",
      concernLevels: {
        HIGH_CONCERN: {
          title: "HIGH CONCERN DETECTED",
          desc: "Multiple high-risk deception signals, urgency indicators, or payment manipulation tactics identified.",
        },
        NEEDS_REVIEW: {
          title: "NEEDS CAUTIOUS REVIEW",
          desc: "Unusual patterns or unverified claims found. Exercise extreme caution and verify through official channels.",
        },
        INSUFFICIENT_EVIDENCE: {
          title: "INSUFFICIENT EVIDENCE",
          desc: "Not enough information to identify malicious patterns. Note: This does NOT guarantee the message is safe.",
        },
      },
      evidenceQuality: "Evidence Readability",
      caseType: "Identified Category",
      detectedSignals: "Evidence-Grounded Red Flags",
      noSignals: "No specific deception flags identified in this excerpt.",
      evidenceQuote: "Exact Evidence Excerpt",
      uncertaintiesTitle: "Uncertainties & Limitations",
      immediateActionsTitle: "Immediate Action Required",
      followUpActionsTitle: "Recommended Follow-up Steps",
      draftTitle: "User-Reviewed Incident Report Draft",
      draftSubtitle: "Prepared for official cybercrime.gov.in reporting. Personal credentials redacted.",
      copyReport: "Copy Incident Report",
      copied: "Copied to Clipboard!",
      saveToHistory: "Save to Local History",
      saved: "Saved Locally!",
      downloadJson: "Download JSON",
      printPdf: "Print / Save PDF",
      analyzeAnother: "Analyze Another Message",
    },
    emergency: {
      title: "Official Indian Cybercrime & Banking Helplines",
      helpline1930: "National Helpline: 1930",
      helplineDesc: "Toll-free emergency helpline for reporting financial cyber fraud. Call within golden hours.",
      portalLink: "Official Portal: cybercrime.gov.in",
      portalDesc: "Official Indian Ministry of Home Affairs citizen cybercrime reporting portal.",
      disclaimer:
        "Disclaimer: ScamSathi AI is an educational awareness and incident-preparation tool developed independently. It is NOT an official government application, does not submit automatic reports, and cannot verify sender identity.",
    },
  },
  hi: {
    brand: {
      name: "स्कैमसाथी AI",
      tagline: "भारत का डिजिटल धोखाधड़ी जागरूकता और सहायता साथी",
      subtagline: "संदिग्ध संदेश से लेकर सुरक्षित कदम तक, वास्तविक AI विश्लेषण के साथ।",
    },
    nav: {
      home: "होम",
      analyze: "संदेश जांचें",
      history: "सहेजी गई रिपोर्ट",
      about: "हमारे बारे में",
      emergencyPill: "आपातकालीन: 1930 डायल करें",
    },
    hero: {
      badge: "राष्ट्रीय साइबर सुरक्षा साथी",
      title: "क्या आपको कोई संदिग्ध मैसेज, लिंक या कॉल आया है?",
      titleHighlight: "भुगतान करने से पहले खतरे को पहचानें।",
      subtitle:
        "स्कैमसाथी संदिग्ध एसएमएस, व्हाट्सएप फॉरवर्ड, फर्जी नौकरी के ऑफर और यूपीआई अनुरोधों का जेमिनी एआई द्वारा विश्लेषण करता है — स्पष्ट हिंदी और अंग्रेजी में सबूत-आधारित व्याख्या और 1930 रिपोर्टिंग ड्राफ्ट प्रदान करता है।",
      analyzeButton: "संदेश की जांच करें",
      learnMoreButton: "सुरक्षा नियम जानें",
      guarantees: {
        privacy: "100% गोपनीयता सुरक्षा",
        privacySub: "स्क्रीनशॉट केवल मेमोरी में प्रोसेस होते हैं; सर्वर पर सेव नहीं होते।",
        multimodal: "मल्टीमॉडल जेमिनी AI",
        multimodalSub: "स्क्रीनशॉट और टेक्स्ट दोनों को समझकर सटीक चेतावनी देता है।",
        zeroTracking: "जीरो लिंक ट्रैकिंग",
        zeroTrackingSub: "संदिग्ध लिंक को हमारे सर्वर कभी क्लिक या प्रीव्यू नहीं करते।",
        officialDraft: "आधिकारिक ड्राफ्ट तैयारी",
        officialDraftSub: "1930 और cybercrime.gov.in पर रिपोर्ट के लिए तैयार ड्राफ्ट।",
      },
    },
    sampleScenarios: {
      title: "सामान्य संदिग्ध उदाहरण आज़माएं",
      subtitle: "परीक्षण के लिए किसी भी सुरक्षित उदाहरण पर क्लिक करें।",
      clickToTry: "जांचने के लिए क्लिक करें",
      items: {
        kyc: {
          label: "बैंक / केवाईसी धमकी",
          tag: "अति आवश्यक",
          desc: "उदाहरण: 'आपका बैंक खाता 15 मिनट में बंद हो जाएगा। तुरंत https://account-verify.example पर जाकर केवाईसी अपडेट करें।'",
        },
        job: {
          label: "घर बैठे नौकरी का झांसा",
          tag: "पंजीकरण शुल्क",
          desc: "उदाहरण: 'बधाई हो! घर बैठे समीक्षा करके रोज 5,000 कमाएं। सक्रिय करने के लिए रिक्रूटर को 999 रुपये रजिस्ट्रेशन फीस दें।'",
        },
        qr: {
          label: "यूपीआई पिन रिफंड जाल",
          tag: "भुगतान का धोखा",
          desc: "उदाहरण: '2,500 रुपये का रिफंड पाने के लिए इस क्यूआर कोड को स्कैन करें और अपना यूपीआई पिन दर्ज करें।'",
        },
        seminar: {
          label: "कॉलेज सेमिनार नोटिस",
          tag: "सामान्य संदेश",
          desc: "उदाहरण: 'सूचना: कॉलेज कार्यशाला शुक्रवार सुबह 10 बजे हॉल बी में शुरू होगी। कृपया अपना आईडी कार्ड साथ लाएं।'",
        },
        ambiguous: {
          label: "अस्पष्ट संदेश",
          tag: "अपर्याप्त सबूत",
          desc: "उदाहरण: 'नमस्ते, जब आप फ्री हों तो कृपया मुझे कॉल करें।'",
        },
      },
    },
    form: {
      title: "संदिग्ध सामग्री की जांच करें",
      subtitle: "स्क्रीनशॉट अपलोड करें या संदेश का टेक्स्ट पेस्ट करें। स्कैमसाथी सुरक्षित रूप से विश्लेषण करेगा।",
      tabText: "संदेश का टेक्स्ट पेस्ट करें",
      tabImage: "स्क्रीनशॉट अपलोड करें",
      textPlaceholder: "पूरा संदिग्ध एसएमएस, व्हाट्सएप संदेश, ईमेल या लिंक यहाँ पेस्ट करें...",
      charCount: "अक्षर",
      uploadTitle: "स्क्रीनशॉट यहाँ छोड़ें, या फ़ाइल चुनें",
      uploadHint: "PNG, JPEG, या WebP समर्थित (अधिकतम 4 MB)। इमेज केवल मेमोरी में प्रोसेस होती है।",
      fileSelected: "चुनी गई फ़ाइल",
      removeFile: "हटाएं",
      contextLabel: "यह संदेश आपको कहाँ मिला? (वैकल्पिक संदर्भ)",
      contextPlaceholder: "उदा: अज्ञात विदेशी नंबर से व्हाट्सएप पर आया, बिजली विभाग होने का दावा कर रहा है...",
      moneySentLabel: "मैंने पैसे भेज दिए हैं या संवेदनशील जानकारी (पिन/ओटीपी/पासवर्ड) साझा कर दी है",
      moneySentWarning: "आपातकालीन प्रक्रिया बैंक खाता फ्रीज करने और 1930 हेल्पलाइन को प्राथमिकता देगी।",
      credentialsSharedLabel: "मैंने अपना यूपीआई पिन या पासवर्ड दर्ज किया है",
      languageLabel: "विश्लेषण की भाषा",
      privacyConsent: "मैं समझता/समझती हूँ कि सुरक्षा विश्लेषण के लिए डेटा AI सेवा प्रदाता को सुरक्षित रूप से भेजा जाता है।",
      privacyConsentNotice: "स्कैमसाथी लिंक नहीं खोलता, स्क्रीनशॉट स्टोर नहीं करता, और पासवर्ड/ओटीपी छिपा देता है।",
      submitButton: "संदेश की सुरक्षित जांच करें",
      submittingButton: "AI सबूतों की जांच कर रहा है...",
      estimatedWait: "अनुमानित समय: 3 - 6 सेकंड। मल्टीमॉडल विश्लेषण जारी है...",
      errors: {
        emptyInput: "कृपया जांच के लिए संदेश का टेक्स्ट पेस्ट करें या स्क्रीनशॉट अपलोड करें।",
        fileTooLarge: "फ़ाइल 4 MB की सीमा से अधिक है। कृपया छोटी इमेज चुनें।",
        invalidFileType: "केवल PNG, JPEG और WebP इमेज समर्थित हैं।",
        apiMissing: "जेमिनी एपीआई कुंजी सेट नहीं है। कृपया सेटअप निर्देश देखें।",
      },
    },
    results: {
      title: "सुरक्षा विश्लेषण परिणाम",
      concernLevels: {
        HIGH_CONCERN: {
          title: "गंभीर चिंता / संभावित धोखा",
          desc: "उच्च जोखिम वाले धोखे, दबाव, या भुगतान हेरफेर के स्पष्ट संकेत पाए गए हैं।",
        },
        NEEDS_REVIEW: {
          title: "सावधानीपूर्वक समीक्षा आवश्यक",
          desc: "असामान्य पैटर्न या असत्यापित दावे पाए गए हैं। आधिकारिक माध्यमों से ही पुष्टि करें।",
        },
        INSUFFICIENT_EVIDENCE: {
          title: "अपर्याप्त साक्ष्य",
          desc: "धोखे की पुष्टि के लिए पर्याप्त जानकारी नहीं है। ध्यान दें: इसका मतलब यह नहीं है कि यह संदेश पूरी तरह सुरक्षित है।",
        },
      },
      evidenceQuality: "साक्ष्य की स्पष्टता",
      caseType: "धोखाधड़ी का प्रकार",
      detectedSignals: "पहचाने गए खतरे के संकेत (सबूत सहित)",
      noSignals: "इस सामग्री में कोई स्पष्ट खतरे का संकेत नहीं मिला।",
      evidenceQuote: "सामग्री से लिया गया सटीक उद्धरण",
      uncertaintiesTitle: "अनिश्चितताएं और सीमाएं",
      immediateActionsTitle: "तुरंत करने योग्य कदम",
      followUpActionsTitle: "आगे की अनुशंसित कार्रवाई",
      draftTitle: "आधिकारिक रिपोर्टिंग के लिए ड्राफ्ट",
      draftSubtitle: "cybercrime.gov.in पर रिपोर्ट के लिए तैयार सारांश। व्यक्तिगत गोपनीय जानकारी हटा दी गई है।",
      copyReport: "रिपोर्ट कॉपी करें",
      copied: "कॉपी हो गया!",
      saveToHistory: "डिवाइस पर सहेजें",
      saved: "सहेजा गया!",
      downloadJson: "JSON डाउनलोड करें",
      printPdf: "प्रिंट / PDF सहेजें",
      analyzeAnother: "अन्य संदेश जांचें",
    },
    emergency: {
      title: "आधिकारिक भारतीय साइबर अपराध एवं बैंकिंग हेल्पलाइन",
      helpline1930: "राष्ट्रीय हेल्पलाइन: 1930",
      helplineDesc: "वित्तीय साइबर धोखाधड़ी की तत्काल रिपोर्टिंग के लिए टोल-फ्री हेल्पलाइन। 'गोल्डन आवर' में कॉल करें।",
      portalLink: "आधिकारिक पोर्टल: cybercrime.gov.in",
      portalDesc: "भारत सरकार के गृह मंत्रालय का आधिकारिक नागरिक साइबर अपराध रिपोर्टिंग पोर्टल।",
      disclaimer:
        "अस्वीकरण: स्कैमसाथी AI एक स्वतंत्र शैक्षिक जागरूकता और सहायता टूल है। यह कोई आधिकारिक सरकारी ऐप नहीं है और सीधे पुलिस में रिपोर्ट दर्ज नहीं करता है।",
    },
  },
};
