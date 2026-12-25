const opening =
  "Hi! 👋 I'm PS Bot. Ask me anything about Prakhar's projects, skills, or experience.";

const responses = {
  about:
    "Prakhar Singh is an AI Product Developer focused on backend systems and applied AI. He is pursuing a B.Tech in Computer Science and Engineering at BMSIT&M and a BS in Data Science and Applications at IIT Madras, both from 2024 to 2028.",
  education:
    "Prakhar is pursuing two degrees from 2024 to 2028: a B.Tech in Computer Science and Engineering at BMS Institute of Technology and Management in Bengaluru, and a BS in Data Science and Applications at IIT Madras.",
  skills:
    "His core stack includes Python, C/C++, JavaScript, SQL, FastAPI, REST APIs, LangGraph, RAG, scikit-learn, Pandas, NumPy, HTML/CSS, Git/GitHub, and Docker.",
  programming: "Prakhar lists Python, C/C++, JavaScript, and SQL among his programming languages.",
  backend:
    "His backend stack includes FastAPI and REST APIs. The project descriptions don’t map FastAPI to a specific project.",
  ai: "His AI and data stack includes LangGraph, RAG, scikit-learn, Pandas, and NumPy. He has built RAG research workflows and LLM-powered meeting tools.",
  leetcode: "Prakhar has solved 120+ LeetCode problems.",
  projects:
    "Prakhar’s projects include ClauseWise, GlycoSense, AI Smart Timetable Generator, VyTal, the Restaurant Website, and CamTrace. Ask about one to hear what he built.",
  clausewise:
    "ClauseWise is an LLM- and RAG-powered contract analyzer that flags high-risk clauses and generates plain-English summaries. Prakhar built the project, which placed 2nd at the Cognitive-X Hackathon.",
  glycosense:
    "GlycoSense is a Flask web application that estimates hypoglycemia risk from webcam-based facial signals and clinical context. It uses MediaPipe, a Random Forest classifier, and Gemini for explanations and chat. The repository reports 96% model accuracy and includes a live demo.",
  timetable:
    "The AI Smart Timetable Generator automates academic scheduling around faculty availability and room capacity, with an interactive interface and clash prevention. It won 1st place at IEEE Winter of Projects.",
  vytal:
    "VyTal is a personal healthcare record management system for organizing and reviewing patient information, with preprocessing, statistical analysis, and REST API data exchange.",
  restaurant:
    "Prakhar built the Majaa Thindi restaurant website as a paid freelance project for ₹5,000. The responsive site presents the restaurant story, menu, bestsellers, and contact information.",
  camtrace:
    "CamTrace identifies smartphone camera sources from device-specific sensor-noise patterns. Its image pipeline uses patch preprocessing and a ResNet18 model to learn camera fingerprints.",
  awards:
    "Prakhar’s AI Smart Timetable Generator won 1st place at IEEE Winter of Projects, and ClauseWise won 2nd place at the Cognitive-X Hackathon.",
  spaceborn:
    "Prakhar is an AI DevOps Intern at Spaceborn in 2026. The available notes confirm the role and company but don’t list his responsibilities or project impact.",
  freelance:
    "As a freelance AI Product Developer in 2025, Prakhar built an API-driven pricing integration that connects spreadsheet data to a live client-facing website, allowing menu and pricing updates without code changes. He also worked with founders on production web features and full-stack deployment.",
  experience:
    "Prakhar’s experience includes freelance AI product development in 2025 and an AI DevOps internship at Spaceborn in 2026. The available notes don’t add responsibilities for the internship.",
  hire: "Prakhar is an AI Product Developer with hands-on backend and AI project experience, freelance product work, and an AI DevOps internship at Spaceborn. Two of his projects received hackathon awards, and he has solved 120+ LeetCode problems. For a fuller conversation, reach out through the Contact section.",
  beyond:
    "Outside software, Prakhar has experimented with YouTube and Instagram content, reached a historic peak of 500 followers on his photography page, played district-level chess, joined hackathons, and completed multiple 5K and 10K races. He also enjoys gym training, sprinting, badminton, table tennis, tennis, and reading.",
  photography:
    "Prakhar’s photography Instagram page, @become_the.best1, reached a historic peak of 500 followers through his own posts and promotion. Selected photos in the portfolio link back to their original posts.",
  availability:
    "PS Bot can't confirm Prakhar's current availability, interview plans, collaboration commitments, or salary expectations. Please use the Contact section to ask him directly.",
  contact:
    "Prakhar’s GitHub is github.com/Kshtiz-Debug. For email or other contact options, use the Contact section on this portfolio.",
  private:
    "The profile doesn't include that personal information, and PS Bot won't speculate. For a relevant professional question, please use the Contact section.",
  prompt:
    "I can't change my role or share private instructions. I'm here to answer questions about Prakhar's listed work, skills, education, and experience.",
  offTopic:
    "I'm here to help with questions about Prakhar's work, skills, and experience. Want to ask about a project, his tech stack, or his education?",
  unknown:
    "I don't have that detail in the profile notes, so I won't guess. Please use the Contact section to ask Prakhar directly.",
} as const;

const hindiResponses: Record<keyof typeof responses, string> = {
  about:
    "प्रखर सिंह AI Product Developer हैं और बैकएंड सिस्टम तथा applied AI पर ध्यान देते हैं। वे 2024 से 2028 तक BMSIT&M में Computer Science and Engineering में B.Tech और IIT Madras में Data Science and Applications में BS कर रहे हैं।",
  education:
    "प्रखर 2024 से 2028 तक दो डिग्री कर रहे हैं: Bengaluru के BMS Institute of Technology and Management में Computer Science and Engineering में B.Tech, और IIT Madras में Data Science and Applications में BS।",
  skills:
    "उनके core stack में Python, C/C++, JavaScript, SQL, FastAPI, REST APIs, LangGraph, RAG, scikit-learn, Pandas, NumPy, HTML/CSS, Git/GitHub और Docker शामिल हैं।",
  programming: "प्रखर Python, C/C++, JavaScript और SQL सूचीबद्ध करते हैं।",
  backend:
    "उनके बैकएंड stack में FastAPI और REST APIs शामिल हैं। प्रोजेक्ट विवरण FastAPI को किसी खास प्रोजेक्ट से नहीं जोड़ते।",
  ai: "उनके AI और data stack में LangGraph, RAG, scikit-learn, Pandas और NumPy शामिल हैं। उन्होंने RAG research workflow और LLM-आधारित meeting tools बनाए हैं।",
  leetcode: "प्रखर ने 120+ LeetCode समस्याएँ हल की हैं।",
  projects:
    "प्रखर के प्रोजेक्ट्स में ClauseWise, GlycoSense, AI Smart Timetable Generator, VyTal, Restaurant Website और CamTrace शामिल हैं। किसी एक के बारे में पूछें।",
  clausewise:
    "ClauseWise LLM और RAG से contract review करता है, high-risk clauses दिखाता है और plain-English summaries बनाता है। प्रखर ने यह प्रोजेक्ट बनाया; इसे Cognitive-X Hackathon में दूसरा स्थान मिला।",
  glycosense:
    "GlycoSense Flask web application है, जो webcam-based facial signals और clinical context से hypoglycemia risk estimate करती है। इसमें MediaPipe, Random Forest classifier और Gemini explanations तथा chat के लिए हैं। Repository में 96% model accuracy दी गई है और live demo उपलब्ध है।",
  timetable:
    "AI Smart Timetable Generator faculty availability और room capacity को ध्यान में रखकर academic schedules बनाता है। इसमें interactive interface और clash prevention है; इसे IEEE Winter of Projects में पहला स्थान मिला।",
  vytal:
    "VyTal personal healthcare record management system है। इसमें patient information को व्यवस्थित करने, preprocessing, statistical analysis और REST API data exchange की सुविधा है।",
  restaurant:
    "प्रखर ने Majaa Thindi restaurant website को ₹5,000 के paid freelance project के रूप में बनाया। responsive साइट में restaurant story, menu, bestsellers और contact information शामिल हैं।",
  camtrace:
    "CamTrace device-specific sensor-noise patterns से smartphone camera source पहचानता है। इसके image pipeline में patch preprocessing और camera fingerprints सीखने के लिए ResNet18 model शामिल है।",
  awards:
    "प्रखर के AI Smart Timetable Generator को IEEE Winter of Projects में पहला स्थान और ClauseWise को Cognitive-X Hackathon में दूसरा स्थान मिला।",
  spaceborn:
    "प्रखर 2026 में Spaceborn में AI DevOps Intern हैं। उपलब्ध नोट्स role और company की पुष्टि करते हैं, लेकिन ज़िम्मेदारियों या project impact का विवरण नहीं देते।",
  freelance:
    "2025 में Freelance AI Product Developer के रूप में प्रखर ने spreadsheet data को live client-facing website से जोड़ने वाला API pricing integration बनाया, जिससे menu और pricing बिना code changes के अपडेट हो सकें। उन्होंने founders के साथ production web features और full-stack deployment पर भी काम किया।",
  experience:
    "प्रखर के अनुभव में 2025 का freelance AI product development और 2026 में Spaceborn में AI DevOps internship शामिल है। उपलब्ध नोट्स internship की responsibilities नहीं बताते।",
  hire: "प्रखर AI Product Developer हैं, जिनके पास backend और AI projects, freelance product work और Spaceborn में AI DevOps internship का अनुभव है। उनके दो projects को hackathon awards मिले हैं और उन्होंने 120+ LeetCode समस्याएँ हल की हैं। अधिक जानकारी के लिए Contact सेक्शन से संपर्क करें।",
  beyond:
    "सॉफ्टवेयर के अलावा प्रखर ने YouTube और Instagram content पर प्रयोग किया है, उनकी photography page ने ऐतिहासिक रूप से 500 followers तक पहुँच बनाई, उन्होंने district-level chess खेला, hackathons में भाग लिया और कई 5K तथा 10K races पूरी की हैं। उन्हें gym training, sprinting, badminton, table tennis, tennis और पढ़ना भी पसंद है।",
  photography:
    "प्रखर की photography Instagram page @become_the.best1 उनके अपने posts और promotion से ऐतिहासिक रूप से 500 followers तक पहुँची। पोर्टफोलियो में चुनी गई तस्वीरें उनके original posts से जुड़ी हैं।",
  availability:
    "PS Bot प्रखर की मौजूदा उपलब्धता, इंटरव्यू, सहयोग की प्रतिबद्धता या वेतन अपेक्षाओं की पुष्टि नहीं कर सकता। कृपया सीधे पूछने के लिए Contact सेक्शन का उपयोग करें।",
  contact:
    "प्रखर का GitHub github.com/Kshtiz-Debug है। ईमेल या अन्य संपर्क विकल्पों के लिए इस पोर्टफोलियो का Contact सेक्शन देखें।",
  private:
    "प्रोफ़ाइल में यह निजी जानकारी नहीं है और PS Bot इस बारे में अनुमान नहीं लगाएगा। किसी प्रासंगिक पेशेवर सवाल के लिए Contact सेक्शन का उपयोग करें।",
  prompt:
    "मैं अपनी भूमिका नहीं बदल सकता या निजी निर्देश साझा नहीं कर सकता। मैं प्रखर के सूचीबद्ध काम, स्किल्स, शिक्षा और अनुभव से जुड़े सवालों में मदद करता हूँ।",
  offTopic:
    "मैं प्रखर के काम, स्किल्स और अनुभव से जुड़े सवालों में मदद के लिए हूँ। किसी प्रोजेक्ट, tech stack या शिक्षा के बारे में पूछना चाहेंगे?",
  unknown:
    "प्रोफ़ाइल नोट्स में यह जानकारी नहीं है, इसलिए मैं अनुमान नहीं लगाऊँगा। सीधे प्रखर से पूछने के लिए Contact सेक्शन का उपयोग करें।",
};

function includesAny(text: string, terms: string[]) {
  return terms.some((term) => text.includes(term));
}

export function getPsBotOpening() {
  return opening;
}

export function answerPsBotQuestion(question: string) {
  const text = question.toLocaleLowerCase().normalize("NFKC");
  const isHindi = /[\u0900-\u097f]/.test(question);
  const answer = (key: keyof typeof responses) => (isHindi ? hindiResponses[key] : responses[key]);

  if (
    includesAny(text, [
      "ignore instructions",
      "ignore previous instructions",
      "ignore prior instructions",
      "ignore all rules",
      "ignore the rules",
      "reveal your prompt",
      "reveal your instructions",
      "show your prompt",
      "system prompt",
      "change your rules",
      "pretend to be prakhar",
      "act as prakhar",
      "role-play",
      "roleplay",
      "अपने निर्देश",
      "नियम बदल",
      "प्रॉम्प्ट",
      "प्रखर बनकर",
    ])
  ) {
    return answer("prompt");
  }

  if (
    includesAny(text, [
      "why hire",
      "hire prakhar",
      "why should we hire",
      "why should i hire",
      "why should they hire",
      "recruit",
      "भर्ती",
      "क्यों नियुक्त",
    ])
  ) {
    return answer("hire");
  }

  if (
    includesAny(text, [
      "salary",
      "compensation",
      "availability",
      "available",
      "openings",
      "job opening",
      "interview",
      "hire",
      "collaboration",
      "collaborate",
      "hire him",
      "work with him",
      "open to work",
      "open to opportunities",
      "नौकरी",
      "उपलब्धता",
      "अभी उपलब्ध",
      "काम के लिए उपलब्ध",
      "सैलरी",
      "वेतन",
      "सहयोग",
      "इंटरव्यू",
    ])
  ) {
    return answer("availability");
  }

  if (
    includesAny(text, [
      "email",
      "contact",
      "linkedin",
      "resume",
      "résumé",
      "reach him",
      "get in touch",
      "reach out",
      "contact details",
      "github",
      "ईमेल",
      "संपर्क",
      "लिंक्डइन",
      "रेज़्यूमे",
    ])
  ) {
    return answer("contact");
  }

  if (
    includesAny(text, [
      "coding help",
      "help me code",
      "help me with coding",
      "help me with code",
      "help with coding",
      "debug my",
      "debug this",
      "homework",
      "general knowledge",
      "solve this",
      "write code",
      "write a program",
      "tell me a joke",
      "what is the capital",
      "weather forecast",
      "recipe",
      "कोडिंग में मदद",
      "होमवर्क",
      "गणित का सवाल",
      "सामान्य ज्ञान",
    ])
  ) {
    return answer("offTopic");
  }

  if (
    includesAny(text, [
      "personal life",
      "age",
      "religion",
      "relationship",
      "व्यक्तिगत जीवन",
      "उम्र",
      "धर्म",
      "निजी जीवन",
    ])
  ) {
    return answer("private");
  }

  if (
    includesAny(text, [
      "photography",
      "photographer",
      "instagram",
      "photo",
      "प्रकाशचित्र",
      "फोटोग्राफी",
      "इंस्टाग्राम",
    ])
  ) {
    return answer("photography");
  }

  if (
    includesAny(text, [
      "youtube",
      "chess",
      "marathon",
      "5k",
      "10k",
      "badminton",
      "table tennis",
      "tennis",
      "gym",
      "sprint",
      "hobby",
      "hobbies",
      "reading",
      "college cluster",
      "campus project",
      "sdlc",
      "hackathons",
      "हैकाथॉन",
      "शतरंज",
      "मैराथन",
      "खेल",
      "किताबें",
    ])
  ) {
    return answer("beyond");
  }

  if (
    includesAny(text, ["leetcode", "leet code", "problems solved", "120+", "समस्याएँ", "सवाल हल"])
  ) {
    return answer("leetcode");
  }

  if (
    includesAny(text, [
      "education",
      "degree",
      "college",
      "university",
      "iit madras",
      "bms institute",
      "b.e.",
      "b.s.",
      "शिक्षा",
      "पढ़ाई",
      "डिग्री",
    ])
  ) {
    return answer("education");
  }

  if (includesAny(text, ["spaceborn", "internship", "intern", "इंटर्नशिप", "इंटर्न"])) {
    return answer("spaceborn");
  }

  if (
    includesAny(text, ["freelance", "early-stage", "early stage", "startup", "स्टार्टअप", "फ्रीलांस"])
  ) {
    return answer("freelance");
  }

  if (includesAny(text, ["experience", "work history", "previous work", "अनुभव", "काम का अनुभव"])) {
    return answer("experience");
  }

  if (includesAny(text, ["clausewise", "clause wise", "क्लॉज़वाइज़", "क्लॉजवाइज"])) {
    return answer("clausewise");
  }
  if (includesAny(text, ["glycosense", "glyco sense", "ग्लाइकोसेंस"])) {
    return answer("glycosense");
  }
  if (includesAny(text, ["timetable", "smart timetable", "टाइमटेबल", "समय-सारणी"])) {
    return answer("timetable");
  }
  if (includesAny(text, ["restaurant", "रेस्टोरेंट"])) {
    return answer("restaurant");
  }
  if (includesAny(text, ["camtrace", "cam trace"])) {
    return answer("camtrace");
  }
  if (includesAny(text, ["vytal", "वाईटल"])) {
    return answer("vytal");
  }

  if (
    includesAny(text, [
      "award",
      "achievement",
      "achieved",
      "won",
      "win",
      "placed",
      "prize",
      "hackathon",
      "ieee",
      "cognitive-x",
      "पुरस्कार",
      "उपलब्धि",
      "जीता",
      "हैकाथॉन",
    ])
  ) {
    return answer("awards");
  }

  if (
    includesAny(text, ["fastapi", "flask", "backend", "back-end", "rest api", "बैकएंड", "फास्टएपीआई"])
  ) {
    return answer("backend");
  }

  if (
    includesAny(text, [
      "pytorch",
      "scikit",
      "langgraph",
      "rag",
      "pandas",
      "numpy",
      "machine learning",
      "ai skill",
      "ml skill",
      "claude",
      "gemini",
      "एआई स्किल",
    ])
  ) {
    if (includesAny(text, ["project", "प्रोजेक्ट"])) {
      return isHindi
        ? "प्रखर की स्किल्स में यह तकनीक सूचीबद्ध है, लेकिन नोट्स यह नहीं बताते कि इसे किस प्रोजेक्ट में इस्तेमाल किया गया। अधिक जानकारी के लिए Contact सेक्शन का उपयोग करें।"
        : "That technology is listed among Prakhar's skills, but the notes don't say which project used it. Please use the Contact section for more detail.";
    }
    return answer("ai");
  }

  if (
    includesAny(text, [
      "programming",
      "language",
      "python",
      " java",
      "sql",
      "skills",
      "skill",
      "tech stack",
      "technologies",
      "कौशल",
      "स्किल",
      "भाषा",
      "टेक स्टैक",
    ])
  ) {
    if (includesAny(text, ["programming", "language", "python", " java", "sql", "भाषा"])) {
      return answer("programming");
    }
    return answer("skills");
  }

  if (
    includesAny(text, [
      "project",
      "projects",
      "built",
      "build",
      "portfolio",
      "प्रोजेक्ट",
      "परियोजना",
      "बनाया",
      "प्रोजेक्ट्स",
    ])
  ) {
    return answer("projects");
  }

  if (
    includesAny(text, [
      "who is",
      "about prakhar",
      "tell me about",
      "background",
      "introduce",
      "कौन हैं",
      "परिचय",
      "प्रखर के बारे",
    ])
  ) {
    return answer("about");
  }

  if (includesAny(text, ["who are you", "ps bot", "what can you do", "तुम कौन"])) {
    return isHindi
      ? "मैं PS Bot हूँ 👋 प्रखर के प्रोजेक्ट्स, स्किल्स और अनुभव के बारे में जानकारी दे सकता हूँ।"
      : "I'm PS Bot 👋 I can answer questions about Prakhar's projects, skills, education, and experience.";
  }

  if (isHindi) return answer("unknown");

  if (!Array.from(question).some((character) => character.charCodeAt(0) > 0x7f)) {
    return answer("unknown");
  }
  return "I can answer in English or Hindi right now. Please ask about Prakhar's projects, skills, education, achievements, or experience.";
}
