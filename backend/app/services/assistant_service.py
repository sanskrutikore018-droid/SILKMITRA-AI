"""
SILKMITRA AI — Dedicated Sericulture AI Assistant Service
Answers farmer natural language questions with verified Central Silk Board (CSB) & CSRTI Mysuru guidance.
Follows the 8-step protocol:
  1. Understand intent & entities
  2. Identify domain topic
  3. Retrieve official scientific information
  4. Plain-language answer for farmers
  5. Biological / agronomic 'Why' explanation
  6. Actionable next steps
  7. Official source citation (CSB Pamphlets / CSRTI Bulletins)
  8. Expert consultation boundary
Full multilingual support for English (en), Hindi (hi), Kannada (kn), and Marathi (mr).
"""
import re
import logging
from typing import Dict, Any, Optional, List
from app.schemas import AssistantChatResponse
from app.services.knowledge_service import load_knowledge_base, get_topic_by_id

logger = logging.getLogger("silkmitra-assistant")

# Intent definitions with multilingual pattern keywords
INTENT_PATTERNS = [
    {
        "intent_id": "yellow_leaves",
        "topic_id": "pathology_leaf_spot",
        "keywords": [
            "yellow", "yellowing", "pila", "peela", "haladi", "halad",
            "chlorosis", "chlorotic", "peele patte", "haladi ele", "halad pane",
            "पीले पत्ते", "पीला", "पीले", "पिवळी पाने", "पिवळे", "पिवळी", "हळद", "ಹಳದಿ", "ಹಳದಿ ಎಲೆ"
        ],
        "category": "Mulberry Pathology & Nutrition",
        "title": {
            "en": "Mulberry Leaf Yellowing (Chlorosis)",
            "hi": "शहतूत के पत्तों का पीला पड़ना (क्लोरोसिस)",
            "kn": "ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಗಳು ಹಳದಿಯಾಗುವುದು (ಕ್ಲೋರೋಸಿಸ್)",
            "mr": "तुतीच्या पानांचा पिवळेपणा (क्लोरोसिस)"
        },
        "answer": {
            "en": "Mulberry leaves turn yellow primarily due to nitrogen or iron deficiency, waterlogging around roots, or fungal infections like Leaf Rust and Cercospora. Yellow leaves lose crude protein and moisture, making them harmful for silkworm digestion.",
            "hi": "शहतूत के पत्ते मुख्य रूप से नाइट्रोजन या लोहे की कमी, जड़ों में पानी भरने या लीफ रस्ट और सर्कोस्पोरा फंगल संक्रमण के कारण पीले पड़ते हैं। पीले पत्तों में प्रोटीन कम हो जाता है और वे रेशमकीटों के पाचन के लिए हानिकारक होते हैं।",
            "kn": "ಸಾರಜನಕ ಅಥವಾ ಕಬ್ಬಿಣದ ಕೊರತೆ, ಬೇರುಗಳಲ್ಲಿ ನೀರು ನಿಲ್ಲುವುದು ಅಥವಾ ಎಲೆ ತುಕ್ಕು ಮತ್ತು ಸರ್ಕೋಸ್ಪೊರಾ ಶಿಲೀಂಧ್ರ ರೋಗದಿಂದ ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಗಳು ಹಳದಿಯಾಗುತ್ತವೆ. ಹಳದಿ ಎಲೆಗಳಲ್ಲಿ ಪ್ರೋಟೀನ್ ಕಡಿಮೆಯಾಗಿ ರೇಷ್ಮೆಹುಳುಗಳಿಗೆ ಹಾನಿಕಾರಕವಾಗುತ್ತದೆ.",
            "mr": "तुतीची पाने प्रामुख्याने नायट्रोजन किंवा लोहाची कमतरता, मुळांमध्ये पाणी साचणे किंवा तांबेरा आणि सर्कोस्पोरा बुरशीजन्य रोगांमुळे पिवळी पडतात. पिवळ्या पानांमध्ये प्रथिने कमी होतात आणि ती रेशीम कीटकांच्या पचनासाठी हानिकारक असतात."
        },
        "why": {
            "en": "Chlorophyll synthesis is blocked when roots suffocate from stagnant water or when fungal hyphae destroy mesophyll cells. Silkworms fed chlorotic leaves suffer from malnutrition and digestive flacherie.",
            "hi": "जब जड़ों में पानी भर जाता है या फंगस पत्तियों की कोशिकाओं को नष्ट कर देता है, तो क्लोरोफिल नहीं बन पाता। ऐसे पत्ते खाने से रेशमकीटों को कुपोषण और फ्लेचरी (पाचन रोग) हो जाता है।",
            "kn": "ಬೇರುಗಳಲ್ಲಿ ನೀರು ನಿಂತಾಗ ಅಥವಾ ಶಿಲೀಂಧ್ರವು ಎಲೆಯ ಜೀವಕೋಶಗಳನ್ನು ನಾಶಪಡಿಸಿದಾಗ ಕ್ಲೋರೊಫಿಲ್ ಕಡಿಮೆಯಾಗುತ್ತದೆ. ಇಂತಹ ಎಲೆಗಳನ್ನು ತಿಂದ ಹುಳುಗಳು ಪೌಷ್ಟಿಕಾಂಶದ ಕೊರತೆ ಮತ್ತು ಜೀರ್ಣಾಂಗ ಕಾಯಿಲೆಗಳಿಗೆ ತುತ್ತಾಗುತ್ತವೆ.",
            "mr": "जेव्हा मुळांमध्ये पाणी साचते किंवा बुरशी पानांच्या पेशी नष्ट करते तेव्हा हरितद्रव्य तयार होत नाही. अशी पाने खाल्ल्याने रेशीम कीटकांना कुपोषण आणि पचनाचे आजार होतात."
        },
        "steps": {
            "en": [
                "Inspect plantation drainage; ensure no standing water around mulberry stems.",
                "Do not feed heavily yellowed leaves to young chawki or late-age worms.",
                "Apply 0.5% Urea foliar spray or compost enriched with zinc and iron sulfate.",
                "If brown pustules or spots are present under yellow areas, check for Leaf Rust or Cercospora."
            ],
            "hi": [
                "खेत की जल निकासी जांचें; शहतूत के तनों के पास पानी जमा न होने दें।",
                "पीले पत्तों को चावकी या बड़े रेशमकीटों को बिल्कुल न खिलाएं।",
                "0.5% यूरिया का छिड़काव करें या जिंक और फेरस सल्फेट युक्त खाद दें।",
                "यदि पीले भाग के नीचे भूरे दाने या धब्बे दिखें, तो यह लीफ रस्ट या लीफ स्पॉट हो सकता है।"
            ],
            "kn": [
                "ತೋಟದ ನೀರು ಬಸಿದುಹೋಗುವಂತೆ ನೋಡಿಕೊಳ್ಳಿ; ಬುಡದಲ್ಲಿ ನೀರು ನಿಲ್ಲಬಾರದು.",
                "ಹಳದಿಯಾದ ಎಲೆಗಳನ್ನು ಚಾಕಿ ಅಥವಾ ದೊಡ್ಡ ರೇಷ್ಮೆಹುಳುಗಳಿಗೆ ತಿನ್ನಿಸಬೇಡಿ.",
                "0.5% ಯೂರಿಯಾ ಸಿಂಪಡಣೆ ಮಾಡಿ ಅಥವಾ ಜಿಂಕ್ ಮತ್ತು ಕಬ್ಬಿನಾಂಶವಿರುವ ಗೊಬ್ಬರ ನೀಡಿ.",
                "ಹಳದಿ ಭಾಗದ ಕೆಳಗೆ ಕಂದು ಚುಕ್ಕೆಗಳಿದ್ದರೆ, ಎಲೆ ತುಕ್ಕು ಅಥವಾ ಎಲೆ ಚುಕ್ಕೆ ರೋಗವಿರಬಹುದು."
            ],
            "mr": [
                "बागेतील पाण्याचा निचरा तपासा; खोडाभोवती पाणी साचू देऊ नका.",
                "पिवळी पडलेली पाने चावकी किंवा मोठ्या अळ्यांना खाऊ घालू नका.",
                "0.5% युरिया फवारा किंवा झिंक व फेरस सल्फेटयुक्त खत द्या.",
                "पिवळ्या भागाखाली तपकिरी डाग किंवा फोड आढळल्यास तांबेरा किंवा करपा रोग असू शकतो."
            ]
        },
        "sources": [
            "Central Silk Board (CSB) Handbook of Sericulture Technologies (2014), Nutrient Deficiency Management",
            "CSRTI Mysuru Technical Bulletin on Mulberry Nutrition and Physiology (2019)"
        ],
        "csb_ref": "CSB/CSRTI-M/NUT-PHY/2019/04",
        "expert_needed": False,
        "expert_reason": None
    },
    {
        "intent_id": "dfl_capacity_calc",
        "topic_id": "rearing_late_age_feed_space",
        "keywords": [
            "how many dfl", "dfl calculate", "100 kg", "leaf quantity", "capacity",
            "kitne dfl", "dfl sankhya", "dfl huchhavane", "kiti dfl", "leaf to dfl"
        ],
        "category": "Rearing Capacity & Planning",
        "title": {
            "en": "Silkworm Rearing Capacity (DFL Calculation)",
            "hi": "रेशमकीट पालन क्षमता (डीएफएल गणना)",
            "kn": "ರೇಷ್ಮೆಹುಳು ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯ (ಡಿಎಫ್‌ಎಲ್ ಲೆಕ್ಕಾಚಾರ)",
            "mr": "रेशीम कीटक संगोपन क्षमता (डीएफएल गणना)"
        },
        "answer": {
            "en": "According to Central Silk Board standards, 100 kg of fresh mulberry leaves can support approximately 8 to 9 DFLs under Shoot Rearing (11.5 kg/DFL for Crossbreed), or 10 DFLs under Tray Leaf Plucking (10.0 kg/DFL). For 100 DFLs of Crossbreed silkworms, you require 1,150 kg of shoots and 450 sq ft of bed space.",
            "hi": "केंद्रीय रेशम बोर्ड के मानकों के अनुसार, 100 किलोग्राम शहतूत के पत्तों से शूट रियरिंग में लगभग 8 से 9 डीएफएल (11.5 किग्रा/डीएफएल) या ट्रे रियरिंग में 10 डीएफएल पाले जा सकते हैं। 100 डीएफएल क्रॉसक्रीट के लिए 1,150 किग्रा पत्तियां और 450 वर्ग फुट जगह चाहिए।",
            "kn": "ಕೇಂದ್ರ ರೇಷ್ಮೆ ಮಂಡಳಿ ಮಾನದಂಡದ ಪ್ರಕಾರ, 100 ಕೆಜಿ ಹಸಿರೆಲೆಯಿಂದ ಕಡ್ಡಿ ಸಾಕಣೆಯಲ್ಲಿ ಸುಮಾರು 8 ರಿಂದ 9 ಡಿಎಫ್‌ಎಲ್ (ಕ್ರಾಸ್‌ಬ್ರೀಡ್‌ಗೆ 11.5 ಕೆಜಿ/ಡಿಎಫ್‌ಎಲ್) ಅಥವಾ ತಟ್ಟೆ ಸಾಕಣೆಯಲ್ಲಿ 10 ಡಿಎಫ್‌ಎಲ್ ಸಾಕಬಹುದು. 100 ಡಿಎಫ್‌ಎಲ್‌ಗೆ 1,150 ಕೆಜಿ ಕಡ್ಡಿ ಎಲೆ ಮತ್ತು 450 ಚದರ ಅಡಿ ಸ್ಥಳ ಬೇಕಾಗುತ್ತದೆ.",
            "mr": "केंद्रीय रेशीम मंडळाच्या मानकांनुसार, 100 किलो ताज्या तुतीच्या पानांवर फांदी पद्धतीमध्ये सुमारे 8 ते 9 डीएफएल (क्रॉसब्रीडसाठी 11.5 किलो/डीएफएल) किंवा ट्रे पद्धतीत 10 डीएफएल संगोपन करता येते. 100 डीएफएलसाठी 1,150 किलो पाने आणि 450 चौ.फूट जागा लागते."
        },
        "why": {
            "en": "Silkworm growth is exponential: young chawki worms consume only 4% of total food, while 5th instar larvae consume 70% in just 6-8 days. Underestimating late-age feed needs leads to starving larvae during peak silk gland development.",
            "hi": "रेशमकीटों की भूख तेजी से बढ़ती है: चावकी कीड़ा केवल 4% पत्तियां खाता है, जबकि 5वें चरण का कीड़ा केवल 6-8 दिनों में 70% पत्तियां खा जाता है। यदि पत्तियां कम पड़ जाएं तो कोकून की गुणवत्ता गिर जाती है।",
            "kn": "ರೇಷ್ಮೆಹುಳುಗಳ ಆಹಾರ ಬಳಕೆ ವೇಗವಾಗಿ ಹೆಚ್ಚುತ್ತದೆ: ಚಾಕಿ ಹುಳುಗಳು ಕೇವಲ 4% ತಿಂದರೆ, 5ನೇ ಹಂತದ ಹುಳುಗಳು 6-8 ದಿನಗಳಲ್ಲಿ 70% ಎಲೆ ತಿನ್ನುತ್ತವೆ. ಕೊನೆಯ ಹಂತದಲ್ಲಿ ಎಲೆ ಕೊರತೆಯಾದರೆ ಗೂಡಿನ ಇಳುವರಿ ಕುಸಿಯುತ್ತದೆ.",
            "mr": "रेशीम कीटकांची वाढ झपाट्याने होते: लहान चावकी अळ्या फक्त 4% पाने खातात, तर 5 व्या अवस्थेतील अळ्या अवघ्या 6-8 दिवसांत 70% पाने खाऊन संपवतात. शेवटच्या टप्प्यात पाने कमी पडल्यास कोशांची प्रत खालावते."
        },
        "steps": {
            "en": [
                "Measure your available leaf supply before brushing eggs.",
                "Allocate 11.5 kg per DFL for Crossbreed (PM x CSR2) or 13.5 kg per DFL for Bivoltine (CSR2 x CSR4) shoot rearing.",
                "Ensure at least 4.5 sq ft of shelf space per DFL at peak 5th instar.",
                "Reserve 87% of your total leaf harvest for the 4th and 5th instars."
            ],
            "hi": [
                "अंडे ब्रश करने से पहले अपनी कुल पत्तियों की मात्रा का सटीक अनुमान लगाएं।",
                "क्रॉसब्रीड के लिए 11.5 किग्रा/डीएफएल और बाइवोल्टाइन के लिए 13.5 किग्रा/डीएफएल शूट रियरिंग की व्यवस्था रखें।",
                "5वें चरण में प्रति डीएफएल कम से कम 4.5 वर्ग फुट रियरिंग बेड स्पेस सुनिश्चित करें।",
                "कुल पत्तियों का 87% हिस्सा चौथे और पांचवें चरण के लिए बचाकर रखें।"
            ],
            "kn": [
                "ಮೊಟ್ಟೆ ಸಾಕಣೆಗೆ ಮುನ್ನ ತೋಟದಲ್ಲಿ ಲಭ್ಯವಿರುವ ಎಲೆಯ ಪ್ರಮಾಣವನ್ನು ಅಂದಾಜಿಸಿ.",
                "ಕ್ರಾಸ್‌ಬ್ರೀಡ್‌ಗೆ ಪ್ರತಿ ಡಿಎಫ್‌ಎಲ್‌ಗೆ 11.5 ಕೆಜಿ ಮತ್ತು ಬೈವೋಲ್ಟೈನ್‌ಗೆ 13.5 ಕೆಜಿ ಕಡ್ಡಿ ಎಲೆ ನಿಗದಿಪಡಿಸಿ.",
                "5ನೇ ಹಂತದಲ್ಲಿ ಪ್ರತಿ ಡಿಎಫ್‌ಎಲ್‌ಗೆ ಕನಿಷ್ಠ 4.5 ಚದರ ಅಡಿ ತಟ್ಟೆ ಜಾಗವನ್ನು ಒದಗಿಸಿ.",
                "ಒಟ್ಟು ಎಲೆಯ ಶೇಕಡಾ 87 ರಷ್ಟನ್ನು 4 ಮತ್ತು 5 ನೇ ಹಂತಕ್ಕೆ ಕಾಯ್ದಿರಿಸಿ."
            ],
            "mr": [
                "अंडी उबवण्यापूर्वी उपलब्ध पाल्याचे अचूक मोजमाप करा.",
                "क्रॉसब्रीडसाठी प्रति डीएफएल 11.5 किलो आणि बायव्होल्टाइनसाठी 13.5 किलो फांदी पाल्याचे नियोजन करा.",
                "5 व्या अवस्थेत प्रति डीएफएल किमान 4.5 चौ.फूट संगोपन जागा उपलब्ध ठेवा.",
                "एकूण पाल्यापैकी 87% पाला चौथ्या आणि पाचव्या अवस्थेसाठी राखून ठेवा."
            ]
        },
        "sources": [
            "CSRTI Mysuru Technical Bulletin No. 12: Shoot Rearing Technology for Improved Silkworm Hybrids (2019)",
            "Central Silk Board Silkworm Rearing Technology Manual (2005)"
        ],
        "csb_ref": "CSB/CSRTI-M/TECH-BULL/2019/12",
        "expert_needed": False,
        "expert_reason": None
    },
    {
        "intent_id": "chawki_temperature",
        "topic_id": "rearing_chawki_management",
        "keywords": [
            "chawki temperature", "chawki temp", "chawki rearing", "young worms",
            "chawki taapman", "chawki ushnata", "chawki tapman", "1st instar",
            "चावकी तापमान", "चावकी", "ಚಾಕಿ", "ಚಾಕಿ ತಾಪಮಾನ"
        ],
        "category": "Silkworm Rearing Practices",
        "title": {
            "en": "Chawki (Young Age) Temperature and Humidity",
            "hi": "चावकी (शुरुआती कीट) तापमान एवं आर्द्रता",
            "kn": "ಚಾಕಿ (ಬಾಲಾವಸ್ಥೆ) ತಾಪಮಾನ ಮತ್ತು ತೇವಾಂಶ",
            "mr": "चावकी (लहान अळी) तापमान आणि आर्द्रता"
        },
        "answer": {
            "en": "The optimal temperature for chawki (1st and 2nd instar) silkworm rearing is 26°C to 28°C with a relative humidity of 80% to 85%. Chawki worms have thin, delicate skin and dehydrate rapidly if humidity drops below 75%.",
            "hi": "चावकी (पहले और दूसरे चरण) रेशमकीट पालन के लिए आदर्श तापमान 26°C से 28°C और सापेक्ष आर्द्रता 80% से 85% है। चावकी कीड़ों की त्वचा बहुत नाजुक होती है और 75% से कम नमी होने पर वे सूखने लगते हैं।",
            "kn": "ಚಾಕಿ (1 ಮತ್ತು 2 ನೇ ಹಂತ) ರೇಷ್ಮೆಹುಳು ಸಾಕಣೆಗೆ ಸೂಕ್ತ ತಾಪಮಾನ 26°C ರಿಂದ 28°C ಮತ್ತು ಸಾಪೇಕ್ಷ ತೇವಾಂಶ 80% ರಿಂದ 85% ಆಗಿರುತ್ತದೆ. ತೇವಾಂಶ 75% ಕ್ಕಿಂತ ಕಡಿಮೆಯಾದರೆ ಮರಿ ಹುಳುಗಳು ನಿರ್ಜಲೀಕರಣಗೊಳ್ಳುತ್ತವೆ.",
            "mr": "चावकी (पहिली व दुसरी अवस्था) रेशीम कीटक संगोपनासाठी आदर्श तापमान 26°C ते 28°C आणि हवेतील आर्द्रता 80% ते 85% असणे आवश्यक आहे. आर्द्रता 75% पेक्षा कमी झाल्यास लहान अळ्या सुकतात."
        },
        "why": {
            "en": "Chawki worms have a high surface-area-to-volume ratio and high metabolic rate. Elevated humidity maintains leaf succulence and prevents body moisture loss, ensuring uniform molting and high survival.",
            "hi": "छोटे कीड़ों के शरीर की सतह अधिक होने से पानी जल्दी उड़ता है। उच्च आर्द्रता पत्तियों को मुलायम रखती है और कीड़ों के एक समान मोल्टिंग (केंचुल बदलने) में मदद करती है।",
            "kn": "ಚಾಕಿ ಹುಳುಗಳ ಮೈಭಾಗ ತೆಳುವಾಗಿದ್ದು ತೇವಾಂಶ ಬೇಗನೆ ಆವಿಯಾಗುತ್ತದೆ. ಹೆಚ್ಚಿನ ತೇವಾಂಶವು ಎಲೆಗಳನ್ನು ತಾಜಾವಾಗಿಟ್ಟು, ಹುಳುಗಳು ಏಕರೂಪವಾಗಿ ಪೊರೆ ಕಳಚಲು (ಮೋಲ್ಟಿಂಗ್) ಸಹಕರಿಸುತ್ತದೆ.",
            "mr": "लहान अळ्यांचे शरीर नाजूक असल्याने त्यातील पाणी लवकर उडून जाते. पुरेशी आर्द्रता पाला मऊ ठेवते आणि अळ्यांची कात टाकण्याची प्रक्रिया एकाच वेळी सुरळीत पार पाडते."
        },
        "steps": {
            "en": [
                "Maintain room temperature at 26-28°C using charcoal heaters with chimneys in winter or roof wet gunny bags in summer.",
                "Cover rearing beds with paraffin wax paper to conserve moisture.",
                "Place wet foam rubber strips (dipped in clean water) around bed borders.",
                "Feed succulent, chopped apical leaves (leaves 3-5 from the shoot apex) 3-4 times daily."
            ],
            "hi": [
                "कमरे का तापमान 26-28°C रखें; सर्दियों में हीटर और गर्मियों में गीली बोरियों का उपयोग करें।",
                "नमी बनाए रखने के लिए बेड को पैराफिन वैक्स पेपर से ढकें।",
                "बेड के चारों ओर गीले फोम या स्पंज के टुकड़े रखें।",
                "शाखा के ऊपरी भाग की कोमल पत्तियां (3 से 5वीं पत्ती) बारीक काटकर दिन में 3-4 बार खिलाएं।"
            ],
            "kn": [
                "ಕೋಣೆಯ ತಾಪಮಾನವನ್ನು 26-28°C ನಲ್ಲಿ ಕಾಪಾಡಿಕೊಳ್ಳಿ; ಚಳಿಗಾಲದಲ್ಲಿ ಶಾಖ ನೀಡಿ ಮತ್ತು ಬೇಸಿಗೆಯಲ್ಲಿ ತಂಪಾಗಿರಿಸಿ.",
                "ತೇವಾಂಶ ಉಳಿಸಲು ತಟ್ಟೆಯ ಮೇಲೆ ಪ್ಯಾರಾಫಿನ್ ಮೇಣದ ಕಾಗದವನ್ನು ಹೊದಿಸಿ.",
                "ಹಾಸಿನ ಅಂಚಿನಲ್ಲಿ ನೀರಿನಲ್ಲಿ ನೆನೆಸಿದ ಸ್ಪಾಂಜ್ ಪಟ್ಟಿಗಳನ್ನು ಇರಿಸಿ.",
                "ಕೊಂಬೆಯ ತುದಿಯ ಎಳೆಯ ಎಲೆಗಳನ್ನು (3 ರಿಂದ 5 ನೇ ಎಲೆ) ಸಣ್ಣದಾಗಿ ಕತ್ತರಿಸಿ ದಿನಕ್ಕೆ 3-4 ಬಾರಿ ತಿನ್ನಿಸಿ."
            ],
            "mr": [
                "खोलीचे तापमान 26-28°C ठेवा; हिवाळ्यात शेकोटी/हीटर वापरा आणि उन्हाळ्यात छतावर ओली पोती टाका.",
                "ओलावा टिकवण्यासाठी अळ्यांच्या पात्रावर पॅराफिन वॅक्स पेपर झाका.",
                "पात्राच्या बाजूला पाण्यात भिजवलेल्या स्पंजच्या पट्ट्या ठेवा.",
                "फांदीच्या शेंड्याकडील कोवळी पाने (3 री ते 5 वी पाने) बारीक चिरून दिवसातून 3-4 वेळा खायला द्या."
            ]
        },
        "sources": [
            "Central Silk Board Standard Operating Procedure for Commercial Chawki Centers (2022)",
            "CSRTI Mysuru Chawki Rearing Center Manual (2017)"
        ],
        "csb_ref": "CSB/CRC-SOP/2022/01",
        "expert_needed": False,
        "expert_reason": None
    },
    {
        "intent_id": "feeding_problems",
        "topic_id": "disease_bed_disinfection",
        "keywords": [
            "not eating", "not feeding", "sluggish", "slow eating", "worms dying",
            "keede nahi kha rahe", "kha nahi rahe", "hula tinnuttilla", "keede khat nahit", "anorexia"
        ],
        "category": "Silkworm Pathology & Health",
        "title": {
            "en": "Why Silkworms Stop Feeding",
            "hi": "रेशमकीट भोजन क्यों बंद कर देते हैं?",
            "kn": "ರೇಷ್ಮೆಹುಳುಗಳು ಎಲೆ ತಿನ್ನುವುದನ್ನು ಏಕೆ ನಿಲ್ಲಿಸುತ್ತವೆ?",
            "mr": "रेशीम कीटक खाणे का थांबवतात?"
        },
        "answer": {
            "en": "Silkworms stop feeding for two main reasons: (1) Normal Molting Settlement (larvae raise their heads, stay motionless, and shed skin for 24 hours); or (2) Adverse Environmental Stress / Disease (suboptimal temperature <22°C or >30°C, wilted or pesticide-contaminated leaves, or early Flacherie/Grasserie infection).",
            "hi": "रेशमकीटों द्वारा खाना बंद करने के दो मुख्य कारण होते हैं: (1) केंचुल बदलना (मोल्टिंग) — कीड़ा सिर उठाकर 24 घंटे शांत रहता है; अथवा (2) पर्यावरणीय तनाव या बीमारी — अत्यधिक ठंड (<22°C), गर्मी (>30°C), बासी या कीटनाशक वाली पत्तियां, या फ्लेचरी/ग्रासरी रोग।",
            "kn": "ಹುಳುಗಳು ಎಲೆ ತಿನ್ನದಿರಲು ಎರಡು ಮುಖ್ಯ ಕಾರಣಗಳಿವೆ: (1) ಪೊರೆ ಕಳಚುವಿಕೆ (ಮೋಲ್ಟಿಂಗ್) — ಹುಳುಗಳು ತಲೆ ಎತ್ತಿ 24 ಗಂಟೆ ನಿಶ್ಚಲವಾಗಿರುತ್ತವೆ; ಅಥವಾ (2) ತಾಪಮಾನದ ತೊಂದರೆ/ರೋಗ — ಅತಿಯಾದ ಚಳಿ (<22°C) ಅಥವಾ ಸೆಕೆ (>30°C), ಬಾಡಿದ ಅಥವಾ ಕೀಟನಾಶಕ ಸಿಂಪಡಿಸಿದ ಎಲೆಗಳು, ಇಲ್ಲವೇ ಫ್ಲಾಚರಿ/ಗ್ರಾಸರಿ ರೋಗ.",
            "mr": "अळ्या खाणे बंद करण्याची दोन मुख्य कारणे असतात: (1) कात टाकणे (मोल्टिंग) — अळी मान वर करून 24 तास शांत राहते; किंवा (2) वातावरणातील ताण अथवा रोग — अतिथंडी (<22°C), अतिउष्णता (>30°C), सुकलेला अथवा कीटकनाशकयुक्त पाला, किंवा फ्लेचरी/ग्रासरी आजार."
        },
        "why": {
            "en": "During molt, feeding ceases while new cuticle forms. Outside of molt, poor leaf moisture makes leaves physically unpalatable, and toxic residues or enteric bacteria paralyze gut motility.",
            "hi": "मोल्ट के समय नई त्वचा बनने तक भोजन बंद रहता है। यदि मोल्ट नहीं है, तो सूखे पत्तों या कीटनाशक के अंश से आंतों का काम रुक जाता है।",
            "kn": "ಪೊರೆ ಕಳಚುವಾಗ ಹೊಸ ಚರ್ಮ ಬೆಳೆಯುವವರೆಗೆ ಹುಳುಗಳು ತಿನ್ನುವುದಿಲ್ಲ. ಮೋಲ್ಟ್ ಇಲ್ಲದಿದ್ದರೂ ತಿನ್ನದಿದ್ದರೆ, ಕೀಟನಾಶಕದ ಅಂಶ ಅಥವಾ ಒಣ ಎಲೆಗಳಿಂದ ಕರುಳಿನ ತೊಂದರೆಯಾಗಿರಬಹುದು.",
            "mr": "कात टाकताना नवीन त्वचा तयार होईपर्यंत अळी खात नाही. जर कात टाकण्याची वेळ नसेल, तर सुकलेला पाला किंवा कीटकनाशकाचा अंश यामुळे पोटाचे विकार होतात."
        },
        "steps": {
            "en": [
                "Check larval posture: If head is raised and body is glossy/motionless, worms are molting — STOP feeding and keep bed dry.",
                "Check bed temperature (optimal: 24-26°C in late age) and relative humidity (70-75%).",
                "Never feed leaves recently harvested from fields sprayed with chemicals without observing CSB safe periods (5-7 days Carbendazim; 10 days Mancozeb; 10-14+ days systemic agrochemicals).",
                "If larvae show black spots, fluid leakage, or hanging posture, immediately remove dead worms and dust bed with Vijetha or slaked lime."
            ],
            "hi": [
                "कीड़ों की मुद्रा देखें: यदि सिर उठा है और वे शांत हैं, तो वे केंचुल (मोल्ट) पर हैं — पत्तियां देना तुरंत बंद करें और बेड सूखा रखें।",
                "कमरे का तापमान (24-26°C) और आर्द्रता (70-75%) जांचें।",
                "हाल ही में रासायनिक छिड़काव किए गए खेत की पत्तियां CSB सुरक्षित प्रतीक्षा अवधि (कार्बेन्डाजिम 5-7 दिन; मैंकोजेब 10 दिन; अन्य कीटनाशक 10-14+ दिन) से पहले न खिलाएं।",
                "यदि कीड़ों से पानी टपक रहा हो या वे काले पड़ रहे हों, तो बीमार कीड़ों को हटाकर विजेता या बुझा हुआ चूना छिड़कें।"
            ],
            "kn": [
                "ಹುಳುಗಳ ಭಂಗಿ ನೋಡಿ: ತಲೆ ಎತ್ತಿ ಶಾಂತವಾಗಿದ್ದರೆ ಅವು ಪೊರೆ ಕಳಚುತ್ತಿವೆ (ಮೋಲ್ಟ್) — ತಕ್ಷಣ ಮೇವು ನಿಲ್ಲಿಸಿ ಮತ್ತು ಹಾಸನ್ನು ಒಣಗಿಸಿ.",
                "ಕೋಣೆಯ ಉಷ್ಣತೆ (24-26°C) ಮತ್ತು ತೇವಾಂಶವನ್ನು (70-75%) ಪರೀಕ್ಷಿಸಿ.",
                "ರಾಸಾಯನಿಕ ಸಿಂಪಡಿಸಿದ ತೋಟದ ಎಲೆಯನ್ನು CSB ಸುರಕ್ಷಿತ ಅವಧಿ (ಕಾರ್ಬೆಂಡಾಜಿಮ್ 5-7 ದಿನ; ಮ್ಯಾಂಕೋಜೆಬ್ 10 ದಿನ; ಕೀಟನಾಶಕ 10-14+ ದಿನ) ಮುಗಿಯುವವರೆಗೆ ತಿನ್ನಿಸಬೇಡಿ.",
                "ಹುಳುಗಳು ಕಪ್ಪಾಗಿ ನೀರು ಸುರಿಸುತ್ತಿದ್ದರೆ, ರೋಗಪೀಡಿತ ಹುಳುಗಳನ್ನು ತೆಗೆದು ವಿಜೇತಾ ಅಥವಾ ಸುಣ್ಣದ ಪುಡಿ ಧೂಳೀಕರಿಸಿ."
            ],
            "mr": [
                "अळ्यांची स्थिती तपासा: मान वर करून शांत बसल्या असल्यास त्या कात टाकत आहेत — चारा देणे थांबवा आणि पात्र कोरडे ठेवा.",
                "खोलीचे तापमान (24-26°C) आणि आर्द्रता (70-75%) तपासा.",
                "रासायनिक फवारणी केलेल्या बागेतील पाने CSB सुरक्षित कालावधी (कार्बेन्डाझिम 5-7 दिवस; मॅनकोझेब 10 दिवस; इतर कीटकनाशके 10-14+ दिवस) पूर्ण झाल्याशिवाय अजिबात खाऊ घालू नका.",
                "अळ्यांमधून पाणी गळत असल्यास किंवा त्या काळ्या पडल्यास आजारी अळ्या नष्ट करा आणि विजेथा किंवा चुन्याची पावडर टाका."
            ]
        },
        "sources": [
            "CSRTI Mysuru Bulletin on Silkworm Disease Management and Hygiene (2021)",
            "Central Silk Board Silkworm Pathology Handbook (2018)"
        ],
        "csb_ref": "CSB/DISINFECT/2021/05",
        "expert_needed": True,
        "expert_reason": "If larvae exhibit swelling, foul odor, or melting (Grasserie/Flacherie), urgent quarantine and SEO consultation is required."
    },
    {
        "intent_id": "cocoon_harvesting",
        "topic_id": "harvesting_spinning_cocooning",
        "keywords": [
            "harvest cocoons", "when harvest", "cocoon picking", "chandrike", "spinning",
            "cocoon kab todna", "cocoon nikalna", "gudu koylina", "kosh todne", "chandrike harvest"
        ],
        "category": "Cocoon Quality & Post-Cocoon Processing",
        "title": {
            "en": "Cocoon Harvesting & Mountage Management",
            "hi": "कोकून तोड़ाई एवं चंद्रिके प्रबंधन",
            "kn": "ಗೂಡು ಕಟಾವು ಮತ್ತು ಚಂದ್ರಿಕೆ ನಿರ್ವಹಣೆ",
            "mr": "कोश काढणी आणि चंद्रिके व्यवस्थापन"
        },
        "answer": {
            "en": "Cocoons should be harvested on the 5th day after mounting for Multivoltine Crossbreeds (PM x CSR2) and on the 6th day for Bivoltine Hybrids (CSR2 x CSR4). Premature harvesting damages the tender pupa, causing brown fluid stains that ruin silk reelability.",
            "hi": "कोकून की तोड़ाई क्रॉसब्रीड (PM x CSR2) के लिए माउंटिंग के 5वें दिन और बाइवोल्टाइन (CSR2 x CSR4) के लिए 6वें दिन की जानी चाहिए। समय से पहले तोड़ने से अंदर का प्यूपा फट जाता है और दाग लगने से रेशम का धागा खराब हो जाता है।",
            "kn": "ಕ್ರಾಸ್‌ಬ್ರೀಡ್ ಗೂಡುಗಳನ್ನು ಚಂದ್ರಿಕೆಗೆ ಬಿಟ್ಟ 5 ನೇ ದಿನ ಮತ್ತು ಬೈವೋಲ್ಟೈನ್ ಗೂಡುಗಳನ್ನು 6 ನೇ ದಿನ ಕಟಾವು ಮಾಡಬೇಕು. ಬೇಗ ಕಟಾವು ಮಾಡಿದರೆ ಒಳಗೆ ಕೋಶಾವಸ್ಥೆಯಲ್ಲಿರುವ ಪ್ಯೂಪಾ ಒಡೆದು ರಸ ಸೋರಿ ಗೂಡುಗಳು ಕಲೆಯಾಗುತ್ತವೆ.",
            "mr": "क्रॉसब्रीड (PM x CSR2) साठी चंद्रिकेवर चढवल्यानंतर 5 व्या दिवशी आणि बायव्होल्टाइन (CSR2 x CSR4) साठी 6 व्या दिवशी कोशांची काढणी करावी. लवकर काढल्यास आतील कोष फुटून डाग पडतात आणि धागा तुटतो."
        },
        "why": {
            "en": "Silkworms spin silk for 48-72 hours and then transform into pupae. By day 5 (or 6 in Bivoltine), the pupal skin hardens from cream to brown, ensuring safe transport and high market price.",
            "hi": "कीड़ा 48-72 घंटे धागा बनाता है और फिर प्यूपा में बदलता है। 5वें-6वें दिन तक प्यूपा की त्वचा सख्त और भूरी हो जाती है, जिससे परिवहन में नुकसान नहीं होता।",
            "kn": "ಹುಳುಗಳು 2-3 ದಿನ ಗೂಡು ಕಟ್ಟಿ ನಂತರ ಕೋಶಾವಸ್ಥೆಗೆ ತಲುಪುತ್ತವೆ. 5-6 ನೇ ದಿನಕ್ಕೆ ಪ್ಯೂಪಾದ ಚರ್ಮ ಗಟ್ಟಿಯಾಗಿ ಕಂದು ಬಣ್ಣಕ್ಕೆ ತಿರುಗುತ್ತದೆ, ಇದರಿಂದ ಮಾರುಕಟ್ಟೆಗೆ ಸಾಗಿಸಲು ಅನುಕೂಲವಾಗುತ್ತದೆ.",
            "mr": "अळी 2-3 दिवस कोष विणते आणि नंतर प्युपामध्ये रूपांतरित होते. 5 व्या किंवा 6 व्या दिवसापर्यंत प्युपाची त्वचा टणक आणि तपकिरी बनते, ज्यामुळे वाहतुकीत नुकसान होत नाही."
        },
        "steps": {
            "en": [
                "Verify pupation before bulk harvest: Cut open 2-3 sample cocoons; pupal skin must be amber-brown and firm.",
                "Harvest cocoons gently from Chandrike or plastic rotary mountages without crushing.",
                "Sort out double cocoons, stained cocoons, pierced cocoons, and flimsy malformed cocoons.",
                "Defloss cocoons to remove loose outer floche before transporting in aerated plastic crates to the silk market."
            ],
            "hi": [
                "कटाई से पहले 2-3 कोकून काटकर देखें: अंदर का प्यूपा भूरा और सख्त होना चाहिए।",
                "चंद्रिके या रोटरी माउंटेज से कोकूनों को हल्के हाथों से बिना दबाए उतारें।",
                "डबल कोकून, दाग लगे कोकून और कटे-फटे कोकूनों को अलग छांट लें।",
                "बाजार ले जाने से पहले कोकून के ऊपर की ढीली रुई (डीफ्लोसिंग) हटा दें और हवादार क्रेट्स में रखें।"
            ],
            "kn": [
                "ಕಟಾವಿಗೆ ಮುನ್ನ 2-3 ಗೂಡುಗಳನ್ನು ಕತ್ತರಿಸಿ ನೋಡಿ: ಒಳಗಿನ ಪ್ಯೂಪಾ ಗಟ್ಟಿಯಾಗಿ ಕಂದು ಬಣ್ಣಕ್ಕೆ ತಿರುಗಿರಬೇಕು.",
                "ಚಂದ್ರಿಕೆಯಿಂದ ಗೂಡುಗಳನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಬಿಡಿಸಿ, ಹಿಸುಕದಂತೆ ಸಂಗ್ರಹಿಸಿ.",
                "ಜೋಡಿ ಗೂಡುಗಳು, ಕಲೆಯಾದ ಗೂಡುಗಳು ಮತ್ತು ತೆಳುವಾದ ಗೂಡುಗಳನ್ನು ಪ್ರತ್ಯೇಕಿಸಿ.",
                "ಮಾರುಕಟ್ಟೆಗೆ ಒಯ್ಯುವ ಮುನ್ನ ಗೂಡಿನ ಮೇಲಿನ ಹತ್ತಿಯನ್ನು (ಫ್ಲಾಸ್) ತೆಗೆದು ಗಾಳಿಯಾಡುವ ಕ್ರೇಟ್‌ಗಳಲ್ಲಿ ತುಂಬಿ."
            ],
            "mr": [
                "काढणीपूर्वी 2-3 कोष कापून खात्री करा: आतील प्युपा घट्ट व तपकिरी झालेला असावा.",
                "चंद्रिकेवरून किंवा रोटरी माउंटवरून अलगदपणे कोष काढा.",
                "दुहेरी कोष, डागाळलेले कोष आणि पातळ कोष वेगळे करा.",
                "बाजारात नेण्यापूर्वी कोशांवरील सैल धागे (डीफ्लोसिंग) काढून टाका आणि हवेशीर क्रेट्समध्ये भरा."
            ]
        },
        "sources": [
            "Central Silk Board Post-Cocoon Technology Handbook (2020)",
            "CSRTI Mysuru Manual on Cocoon Harvesting and Market Quality (2018)"
        ],
        "csb_ref": "CSB/POST-COCOON/2020/03",
        "expert_needed": False,
        "expert_reason": None
    },
    {
        "intent_id": "tukra_disease",
        "topic_id": "pest_tukra_mealybug",
        "keywords": [
            "tukra", "mealybug", "curled leaves", "curling", "apical curl",
            "tukra rog", "tukra bimari", "tukra roga", "curled leaf"
        ],
        "category": "Insect Pests & Vector Symptoms",
        "title": {
            "en": "Tukra Disease (Mulberry Mealybug Infestation)",
            "hi": "टुकड़ा रोग (शहतूत मिलीबग का प्रकोप)",
            "kn": "ತುಕ್ರಾ ರೋಗ (ಹಿಪ್ಪುನೇರಳೆ ಹಿಟ್ಟುತಿಗಣೆ ಬಾಧೆ)",
            "mr": "तुकडा रोग (तुतीवरील पिठ्या ढेकूण)"
        },
        "answer": {
            "en": "Tukra is caused by the toxic saliva of the pink mealybug (Maconellicoccus hirsutus), NOT a foliar fungal disease. The bugs feed on tender apical shoot tips, causing severe leaf curling, dark green wrinkling, and stunted shoot rosette growth.",
            "hi": "टुकड़ा रोग फंगस से नहीं, बल्कि गुलाबी मिलीबग (पिंक मिलीबग) की जहरीली लार से होता है। यह कीट शाखा के ऊपरी कोमल भागों का रस चूसता है, जिससे पत्तियां मुड़ जाती हैं, गहरी हरी व मोटी हो जाती हैं और पौधों की बढ़वार रुक जाती है।",
            "kn": "ತುಕ್ರಾ ರೋಗವು ಶಿಲೀಂಧ್ರದಿಂದ ಬರುವುದಿಲ್ಲ, ಬದಲಿಗೆ ಗುಲಾಬಿ ಹಿಟ್ಟುತಿಗಣೆಯ (ಮೀಲಿಬಗ್) ವಿಷಕಾರಿ ಲಾಲಾರಸದಿಂದ ಉಂಟಾಗುತ್ತದೆ. ಕೀಟಗಳು ಕುಡಿಯ ರಸ ಹೀರುವುದರಿಂದ ಎಲೆಗಳು ಸುರುಟಿಕೊಳ್ಳುತ್ತವೆ ಮತ್ತು ದಪ್ಪವಾಗಿ ಬೆಳವಣಿಗೆ ಕುಂಠಿತವಾಗುತ್ತದೆ.",
            "mr": "तुकडा रोग बुरशीमुळे नाही, तर गुलाबी पिठ्या ढेकणाच्या (मिलीबग) विषारी लाळेमुळे होतो. हा कीटक शेंड्याकडील कोवळ्या भागातील रस शोषतो, ज्यामुळे पाने आकसतात, गडद हिरवी व जाड होतात आणि झाडाची वाढ खुंटते."
        },
        "why": {
            "en": "Salivary phytotoxins induce extreme tissue hypertrophy. Tukra leaves suffer from drastically reduced moisture, proteins, and sugars, severely lowering cocoon shell ratios and increasing larval mortality if fed to silkworms.",
            "hi": "कीट की लार पत्तियों के ऊतकों को विकृत कर देती है। टुकड़ा प्रभावित पत्तियों में प्रोटीन और नमी बहुत कम हो जाती है, जिसे खाने से रेशमकीट कमजोर हो जाते हैं और कोकून छोटा बनता है।",
            "kn": "ಕೀಟದ ವಿಷವು ಎಲೆಗಳ ಜೀವಕೋಶಗಳನ್ನು ವಿರೂಪಗೊಳಿಸುತ್ತದೆ. ತುಕ್ರಾ ಪೀಡಿತ ಎಲೆಗಳಲ್ಲಿ ತೇವಾಂಶ ಮತ್ತು ಪ್ರೋಟೀನ್ ಕಡಿಮೆಯಾಗುವುದರಿಂದ ಇವುಗಳನ್ನು ತಿಂದ ಹುಳುಗಳು ಕಳಪೆ ಗೂಡು ಕಟ್ಟುತ್ತವೆ.",
            "mr": "किडीची विषारी लाळ पानांच्या पेशींची अवाजवी वाढ करते. तुकडा झालेल्या पाल्यात ओलावा आणि प्रथिनांचे प्रमाण घटते, ज्यामुळे रेशीम कोष हलके बनतात."
        },
        "steps": {
            "en": [
                "Clip off infested curled shoot tops and collect them in polythene bags, then burn them immediately.",
                "Spray 0.05% Dichlorvos (DDVP 76% EC) with 0.5% soap solution to penetrate the mealybug's waxy coating.",
                "Adhere to a strict 7-day safe waiting period before harvesting leaves for silkworms.",
                "Release biological biocontrol predators: Cryptolaemus montrouzieri or Scymnus coccivora ladybird beetles at 250 pairs/acre."
            ],
            "hi": [
                "प्रभावित मुड़ी हुई शाखाओं के सिरों को काटकर पॉलीथीन बैग में इकट्ठा करें और तुरंत जला दें।",
                "0.05% डाइक्लोरवोस (DDVP 76% EC) में 0.5% साबुन का घोल मिलाकर छिड़काव करें ताकि कीड़े का मोम जैसा कवच घुल सके।",
                "छिड़काव के बाद कम से कम 7 दिनों तक पत्तियां रेशमकीटों को न खिलाएं।",
                "जैविक नियंत्रण के लिए लेडीबर्ड बीटल (क्रिप्टोलेमस या साइम्नस) 250 जोड़े प्रति एकड़ छोड़ें।"
            ],
            "kn": [
                "ರೋಗಪೀಡಿತ ಸುರುಟಿದ ಕುಡಿಗಳನ್ನು ಕತ್ತರಿಸಿ ಪಾಲಿಥಿನ್ ಚೀಲದಲ್ಲಿ ತುಂಬಿ ತಕ್ಷಣ ಸುಟ್ಟುಹಾಕಿ.",
                "0.05% ಡೈಕ್ಲೋರ್ವಾಸ್ (DDVP) ಔಷಧಿಗೆ 0.5% ಸೋಪ್ ಪುಡಿ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ (ತಿಗಣೆಯ ಮೇಣದ ಕವಚ ಕರಗಿಸಲು).",
                "ಔಷಧಿ ಸಿಂಪಡಿಸಿದ ನಂತರ ಕನಿಷ್ಠ 7 ದಿನಗಳವರೆಗೆ ಎಲೆಯನ್ನು ರೇಷ್ಮೆಹುಳುಗಳಿಗೆ ಕೀಳಬೇಡಿ.",
                "ಜೈವಿಕ ನಿಯಂತ್ರಣಕ್ಕಾಗಿ ಲೇಡಿಬರ್ಡ್ ದುಂಬಿಗಳನ್ನು (ಕ್ರಿಪ್ಟೋಲೇಮಸ್) ಎಕರೆಗೆ 250 ಜೋಡಿಗಳಂತೆ ತೋಟಕ್ಕೆ ಬಿಡಿ."
            ],
            "mr": [
                "तुकडा लागलेले शेंडे कापून प्लास्टिक पिशवीत गोळा करा आणि त्वरित जाळून नष्ट करा.",
                "0.05% डायक्लोरव्हॉस (DDVP) मध्ये 0.5% साबणाचे पाणी मिसळून फवारणी करा जेणेकरून किडीचे मेणासारखे आवरण विरघळेल.",
                "फवारणीनंतर किमान 7 दिवस पाने अळ्यांना खाऊ घालू नका (सुरक्षित कालावधी).",
                "जैविक नियंत्रणासाठी लेडीबर्ड भुंगेरे (क्रिप्टोलेमस) प्रति एकरी 250 जोड्या बागेत सोडा."
            ]
        },
        "sources": [
            "Central Silk Board Technical Advisory Note: Management of Tukra Mealybug in Mulberry (2021)",
            "CSRTI Berhampore IPM Bulletin on Sucking Pests (2018)"
        ],
        "csb_ref": "CSB/PEST-ADV/2021/02",
        "expert_needed": True,
        "expert_reason": "Severe mealybug infestations spread rapidly across adjacent farms; notify your local SEO for community biocontrol release."
    },
    {
        "intent_id": "leaf_rust",
        "topic_id": "pathology_leaf_rust",
        "keywords": [
            "leaf rust", "rust", "rust prevention", "brown pustules", "orange spots",
            "gerua", "rust rog", "tukku roga", "tambera", "moricola rust",
            "गेरुआ", "तांबेरा", "ಎಲೆ ತುಕ್ಕು", "ತುಕ್ಕು ರೋಗ"
        ],
        "category": "Mulberry Pathology",
        "title": {
            "en": "Mulberry Leaf Rust (Cerotelium fici) Prevention & Management",
            "hi": "शहतूत का लीफ रस्ट (गेरुआ रोग) रोकथाम एवं उपचार",
            "kn": "ಹಿಪ್ಪುನೇರಳೆ ಎಲೆ ತುಕ್ಕು ರೋಗ ತಡೆಗಟ್ಟುವಿಕೆ ಮತ್ತು ನಿರ್ವಹಣೆ",
            "mr": "तुतीवरील तांबेरा रोग नियंत्रण आणि व्यवस्थापन"
        },
        "answer": {
            "en": "Mulberry Leaf Rust is caused by the fungus Cerotelium fici, presenting as tiny pinhead-sized brownish-yellow pustules on the lower leaf surface during winter and post-monsoon months. Rust-affected leaves lose moisture rapidly and have elevated tannins that harm silkworm digestion.",
            "hi": "शहतूत का लीफ रस्ट (गेरुआ रोग) सेरोटेलियम फाइसी फंगस के कारण होता है। इसमें पत्तियों की निचली सतह पर छोटे पीले-भूरे रंग के दाने (पस्ट्यूल्स) बन जाते हैं। इससे पत्तियां सूख जाती हैं और कीड़ों के लिए अनुपयुक्त हो जाती हैं।",
            "kn": "ಎಲೆ ತುಕ್ಕು ರೋಗವು ಸೆರೋಟೇಲಿಯಂ ಫೈಸಿ ಎಂಬ ಶಿಲೀಂಧ್ರದಿಂದ ಬರುತ್ತದೆ. ಚಳಿಗಾಲದಲ್ಲಿ ಎಲೆಯ ಕೆಳಭಾಗದಲ್ಲಿ ಸಣ್ಣ ಕಂದು-ಹಳದಿ ಬಣ್ಣದ ಗುಳ್ಳೆಗಳು ಉಂಟಾಗುತ್ತವೆ. ಇದರಿಂದ ಎಲೆಯ ಸತ್ವ ಕಡಿಮೆಯಾಗಿ ರೇಷ್ಮೆಹುಳುಗಳಿಗೆ ಹಾನಿಯಾಗುತ್ತದೆ.",
            "mr": "तांबेरा रोग सेरोटेलियम फायसी या बुरशीमुळे होतो. हिवाळ्यात पानांच्या खालच्या बाजूवर बारीक पिवळसर-तपकिरी फोड येतात. अशी पाने लवकर सुकतात आणि अळ्यांच्या पचनास बाधक ठरतात."
        },
        "why": {
            "en": "The fungus erupts through the lower foliar epidermis, rupturing the cuticle and causing severe transpiration water loss. Leaves lose up to 35% moisture and protein drops drastically.",
            "hi": "फंगस पत्ती की निचली सतह को फाड़कर बाहर निकलता है, जिससे पत्ती की नमी 35% तक उड़ जाती है और प्रोटीन खत्म हो जाता है।",
            "kn": "ಶಿಲೀಂಧ್ರವು ಎಲೆಯ ಕೆಳಭಾಗದ ಚರ್ಮವನ್ನು ಒಡೆದು ಹೊರಬರುವುದರಿಂದ ಎಲೆಯ ತೇವಾಂಶ 35% ರಷ್ಟು ಆವಿಯಾಗುತ್ತದೆ ಮತ್ತು ಪೋಷಕಾಂಶಗಳು ನಾಶವಾಗುತ್ತವೆ.",
            "mr": "बुरशी पानांच्या खालच्या त्वचेला भेदून बाहेर पडते, ज्यामुळे पाल्यातील पाण्याचा अंश 35% पर्यंत घटतो आणि प्रथिने नष्ट होतात."
        },
        "steps": {
            "en": [
                "Prune heavily infected lower branches and destroy fallen dried debris.",
                "Spray 0.1-0.2% Carbendazim (Bavistin; waiting period: 5-7 days) or 0.2% Mancozeb (Dithane M-45 @ 2g/L; waiting period: 10 days) on both leaf surfaces.",
                "Observe strict chemical-specific safe waiting periods before harvesting foliage for silkworms (5-7 days for Carbendazim; 10 days for Mancozeb).",
                "Avoid overcrowding branches by widening plant spacing for good sunlight penetration."
            ],
            "hi": [
                "रोगग्रस्त निचली शाखाओं की छंटाई करें और गिरे हुए सूखे पत्तों को जला दें।",
                "0.1-0.2% कार्बेन्डाजिम (बाविस्टिन; प्रतीक्षा अवधि 5-7 दिन) या 0.2% मैंकोजेब (डायथेन एम-45; प्रतीक्षा अवधि 10 दिन) का दोनों सतहों पर छिड़काव करें।",
                "दवा अनुसार सुरक्षित प्रतीक्षा अवधि (कार्बेन्डाजिम 5-7 दिन, मैंकोजेब 10 दिन) का कड़ाई से पालन करने के बाद ही पत्तियां खिलाएं।",
                "पौधों के बीच पर्याप्त दूरी रखें ताकि धूप और हवा अच्छी तरह लग सके।"
            ],
            "kn": [
                "ಹೆಚ್ಚು ರೋಗಪೀಡಿತ ಕೆಳ ಕೊಂಬೆಗಳನ್ನು ಕತ್ತರಿಸಿ ಮತ್ತು ಉದುರಿದ ಎಲೆಗಳನ್ನು ಸುಟ್ಟುಹಾಕಿ.",
                "0.1-0.2% ಕಾರ್ಬೆಂಡಾಜಿಮ್ (ಬಾವಿಸ್ಟಿನ್; ಕಾಯುವ ಅವಧಿ 5-7 ದಿನ) ಅಥವಾ 0.2% ಮ್ಯಾಂಕೋಜೆಬ್ (ಕಾಯುವ ಅವಧಿ 10 ದಿನ) ಎಲೆಯ ಎರಡೂ ಬದಿಗೆ ಸಿಂಪಡಿಸಿ.",
                "ರಾಸಾಯನಿಕಕ್ಕೆ ತಕ್ಕ ಸುರಕ್ಷಿತ ಅವಧಿ (ಕಾರ್ಬೆಂಡಾಜಿಮ್ 5-7 ದಿನ, ಮ್ಯಾಂಕೋಜೆಬ್ 10 ದಿನ) ಮುಗಿದ ನಂತರವೇ ಎಲೆ ಕೀಳಬೇಕು.",
                "ಸೂರ್ಯನ ಬೆಳಕು ಚೆನ್ನಾಗಿ ಬೀಳುವಂತೆ ಗಿಡಗಳ ನಡುವೆ ಸರಿಯಾದ ಅಂತರವನ್ನು ಕಾಪಾಡಿಕೊಳ್ಳಿ."
            ],
            "mr": [
                "रोगाने ग्रस्त खालच्या फांद्यांची छाटणी करा आणि गळून पडलेला पाला जाळून टाका.",
                "0.1-0.2% कार्बेन्डाझिम (बाविस्टिन; सुरक्षित काळ 5-7 दिवस) किंवा 0.2% मॅनकोझेब (सुरक्षित काळ 10 दिवस) दोन्ही बाजूंवर फवारा.",
                "फवारलेल्या रसायनानुसार सुरक्षित कालावधी (कार्बेन्डाझिम 5-7 दिवस, मॅनकोझेब 10 दिवस) पाळूनच पाने अळ्यांना द्या.",
                "सूर्यप्रकाश आणि हवा खेळती राहण्यासाठी तुतीच्या ओळींमध्ये योग्य अंतर ठेवा."
            ]
        },
        "sources": [
            "Central Silk Board (CSB) Pamphlet No. 42: Foliar Diseases of Mulberry and their Management",
            "CSRTI Mysuru Technical Bulletin on Mulberry Pathology (2018)"
        ],
        "csb_ref": "CSB/CSRTI-M/EXT-PUB/2018/03",
        "expert_needed": False,
        "expert_reason": None
    },
    {
        "intent_id": "low_humidity",
        "topic_id": "rearing_chawki_management",
        "keywords": [
            "low humidity", "humidity is low", "humidity low", "dry air", "leaves wilting",
            "dry humidity", "kam aardrata", "sukha tapman", "kam tewansha", "khami tewansha",
            "humidity", "dry season", "wilting"
        ],
        "category": "Microclimate & Environmental Management",
        "title": {
            "en": "Managing Low Humidity in the Silkworm Rearing Room",
            "hi": "रेशमकीट पालन कक्ष में कम आर्द्रता (सूखापन) का प्रबंधन",
            "kn": "ರೇಷ್ಮೆಹುಳು ಸಾಕಣೆ ಕೋಣೆಯಲ್ಲಿ ಕಡಿಮೆ ತೇವಾಂಶ ನಿರ್ವಹಣೆ",
            "mr": "रेशीम कीटक संगोपन गृहातील कमी आर्द्रता व्यवस्थापन"
        },
        "answer": {
            "en": "When ambient humidity drops below 60%, harvested mulberry leaves lose water rapidly, causing larvae to ingest dry, unpalatable fiber that leads to indigestion. In chawki rearing, maintain 80-85% RH; in late age, maintain 70-75% RH.",
            "hi": "जब आर्द्रता 60% से कम हो जाती है, तो शहतूत के पत्ते बहुत तेजी से सूखते हैं। सूखे पत्ते खाने से कीड़ों को अपच और कमजोरी हो जाती है। चावकी के लिए 80-85% और बड़े कीड़ों के लिए 70-75% आर्द्रता रखें।",
            "kn": "ಹವೆಯ ತೇವಾಂಶ 60% ಕ್ಕಿಂತ ಕಡಿಮೆಯಾದಾಗ ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಗಳು ಬೇಗನೆ ಬಾಡುತ್ತವೆ. ಒಣ ಎಲೆ ತಿಂದ ಹುಳುಗಳಿಗೆ ಜೀರ್ಣಕ್ರಿಯೆ ತೊಂದರೆಯಾಗುತ್ತದೆ. ಚಾಕಿಗೆ 80-85% ಮತ್ತು ದೊಡ್ಡ ಹುಳುಗಳಿಗೆ 70-75% ತೇವಾಂಶ ಅತ್ಯಗತ್ಯ.",
            "mr": "हवेतील आर्द्रता 60% पेक्षा कमी झाल्यास तुतीची पाने वेगाने सुकतात. सुकलेली पाने खाल्ल्याने अळ्यांना अपचन होते. चावकीसाठी 80-85% आणि मोठ्या अळ्यांसाठी 70-75% आर्द्रता राखणे गरजेचे आहे."
        },
        "why": {
            "en": "Mulberry leaves have high stomatal density and lose moisture through transpiration unless surrounding air is humid. Low humidity desiccates leaf protein and sugars, causing silkworm starvation.",
            "hi": "पत्तियों में सूक्ष्म छिद्र होते हैं जिनसे नमी उड़ जाती है। कम नमी होने पर पत्ती के पोषक तत्व नष्ट हो जाते हैं और कीड़ों की वृद्धि रुक जाती है।",
            "kn": "ಎಲೆಗಳಲ್ಲಿರುವ ಸೂಕ್ಷ್ಮ ರಂಧ್ರಗಳ ಮೂಲಕ ತೇವಾಂಶ ಬೇಗನೆ ಹೊರಹೋಗುತ್ತದೆ. ಗಾಳಿಯಲ್ಲಿ ತೇವಾಂಶ ಕಡಿಮೆಯಾದರೆ ಎಲೆಯ ಪೌಷ್ಟಿಕಾಂಶ ನಶಿಸಿ ಹುಳುಗಳ ಬೆಳವಣಿಗೆ ಕುಂಠಿತವಾಗುತ್ತದೆ.",
            "mr": "पानांमधील सूक्ष्म छिद्रांमधून ओलावा लवकर उडून जातो. कोरड्या हवेत पाल्यातील पोषक घटक कमी होतात आणि अळ्यांची वाढ थांबते."
        },
        "steps": {
            "en": [
                "Hang wet gunny bags on doors and windows to cool and humidify incoming air.",
                "Sprinkle clean water on the rearing house floor (or maintain wet sand channels).",
                "Cover chawki rearing beds with paraffin wax paper and place wet foam strips along bed edges.",
                "Harvest leaves early in the morning (before 8 AM) and store under wet gunny cloth.",
                "Increase daily feeding frequency from 3 to 4 feeds with smaller portions."
            ],
            "hi": [
                "दरवाजों और खिड़कियों पर गीली बोरियां लटकाएं ताकि ठंडी और नम हवा अंदर आ सके।",
                "कमरे के फर्श पर पानी का छिड़काव करें या किनारे रेत डालकर उसे गीला रखें।",
                "चावकी बेड को पैराफिन पेपर से ढकें और किनारों पर गीला स्पंज रखें।",
                "पत्तियां सुबह 8 बजे से पहले तोड़ें और गीली बोरी से ढककर रखें।",
                "दिन में 3 के बजाय 4 बार थोड़ा-थोड़ा ताजा भोजन दें।"
            ],
            "kn": [
                "ಕಿಟಕಿ ಮತ್ತು ಬಾಗಿಲುಗಳಿಗೆ ಒದ್ದೆಯಾದ ಗೋಣಿಚೀಲಗಳನ್ನು ನೇತುಹಾಕಿ ತಂಪಾದ ತೇವಾಂಶಯುತ ಗಾಳಿ ಬರುವಂತೆ ಮಾಡಿ.",
                "ಕೋಣೆಯ ನೆಲದ ಮೇಲೆ ನೀರು ಚಿಮುಕಿಸಿ ಅಥವಾ ಮರಳಿನ ಕಾಲುವೆಗಳನ್ನು ಒದ್ದೆಯಾಗಿಡಿ.",
                "ಚಾಕಿ ತಟ್ಟೆಗಳ ಮೇಲೆ ಪ್ಯಾರಾಫಿನ್ ಮೇಣದ ಕಾಗದ ಹೊದಿಸಿ ಮತ್ತು ಒದ್ದೆ ಸ್ಪಾಂಜ್ ಇಡಿ.",
                "ಬೆಳಿಗ್ಗೆ 8 ಗಂಟೆಯ ಒಳಗೆ ಎಲೆ ಕಟಾವು ಮಾಡಿ ಒದ್ದೆ ಗೋಣಿಚೀಲದಿಂದ ಮುಚ್ಚಿಡಿ.",
                "ದಿನಕ್ಕೆ 3 ರ ಬದಲು 4 ಬಾರಿ ತಾಜಾ ಎಲೆಯನ್ನು ಅಲ್ಪ ಪ್ರಮಾಣದಲ್ಲಿ ತಿನ್ನಿಸಿ."
            ],
            "mr": [
                "खिडक्या व दरवाजांवर ओली पोती टांगा जेणेकरून थंड व दमट हवा आत येईल.",
                "खोलीच्या जमिनीवर पाणी शिंपडा किंवा वाळू टाकून ती सतत ओली ठेवा.",
                "चावकी पात्रांवर पॅराफिन पेपर झाका आणि कडेला ओला स्पंज ठेवा.",
                "पाला सकाळी 8 च्या आधी तोडा आणि ओल्या गोणपाटाखाली साठवा.",
                "दिवसातून 3 ऐवजी 4 वेळा थोडा थोडा ताजा पाला खाऊ घाला."
            ]
        },
        "sources": [
            "Central Silk Board Guidelines for Microclimate Regulation in Tropical Rearing Houses (2021)",
            "CSRTI Mysuru Manual on Silkworm Rearing Environment Management (2019)"
        ],
        "csb_ref": "CSB/MICROCLIM/2021/08",
        "expert_needed": False,
        "expert_reason": None
    }
]

def find_best_intent(query_text: str) -> Optional[Dict[str, Any]]:
    """Matches farmer query to intent based on keyword density and regex patterns."""
    text_clean = query_text.lower().strip()
    
    best_match = None
    best_score = 0
    
    for intent in INTENT_PATTERNS:
        score = 0
        for kw in intent["keywords"]:
            kw_clean = kw.lower().strip()
            if not kw_clean:
                continue
            if " " in kw_clean:
                if kw_clean in text_clean:
                    score += 3
            else:
                # Check for direct substring match
                if kw_clean in text_clean:
                    score += 1.5
                    
        if score > best_score:
            best_score = score
            best_match = intent
            
    if best_score >= 1.0:
        return best_match
    return None

CATEGORY_TRANSLATIONS = {
    "Mulberry Pathology & Nutrition": {
        "hi": "शहतूत रोग एवं पोषण",
        "kn": "ಹಿಪ್ಪುನೇರಳೆ ರೋಗ ಮತ್ತು ಪೋಷಣೆ",
        "mr": "तुती रोग व पोषण"
    },
    "Rearing Capacity & Planning": {
        "hi": "पालन क्षमता एवं योजना",
        "kn": "ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯ ಮತ್ತು ಯೋಜನೆ",
        "mr": "संगोपन क्षमता व नियोजन"
    },
    "Silkworm Rearing Practices": {
        "hi": "रेशमकीट पालन पद्धतियाँ",
        "kn": "ರೇಷ್ಮೆಹುಳು ಸಾಕಣೆ ಪದ್ಧತಿಗಳು",
        "mr": "रेशीम कीटक संगोपन पद्धती"
    },
    "Silkworm Pathology & Health": {
        "hi": "रेशमकीट रोग एवं स्वास्थ्य",
        "kn": "ರೇಷ್ಮೆಹುಳು ರೋಗ ಮತ್ತು ಆರೋಗ್ಯ",
        "mr": "रेशीम कीटक रोग व आरोग्य"
    },
    "Cocoon Quality & Post-Cocoon Processing": {
        "hi": "कोकून गुणवत्ता एवं प्रसंस्करण",
        "kn": "ಗೂಡು ಗುಣಮಟ್ಟ ಮತ್ತು ಸಂಸ್ಕರಣೆ",
        "mr": "कोष गुणवत्ता व प्रक्रिया"
    },
    "Insect Pests & Vector Symptoms": {
        "hi": "कीट प्रकोप एवं लक्षण",
        "kn": "ಕೀಟ ಬಾಧೆ ಮತ್ತು ಲಕ್ಷಣಗಳು",
        "mr": "कीड प्रादुर्भाव व लक्षणे"
    },
    "Mulberry Pathology": {
        "hi": "शहतूत रोग विज्ञान",
        "kn": "ಹಿಪ್ಪುನೇರಳೆ ರೋಗಶಾಸ್ತ್ರ",
        "mr": "तुती रोगशास्त्र"
    },
    "Microclimate & Environmental Management": {
        "hi": "सूक्ष्म-जलवायु एवं पर्यावरण प्रबंधन",
        "kn": "ಸೂಕ್ಷ್ಮ ಹವಾಮಾನ ನಿರ್ವಹಣೆ",
        "mr": "सूक्ष्म हवामान व पर्यावरण व्यवस्थापन"
    },
    "General Sericulture": {
        "hi": "सामान्य रेशमकीट पालन",
        "kn": "ಸಾಮಾನ್ಯ ರೇಷ್ಮೆ ಕೃಷಿ",
        "mr": "सामान्य रेशीम शेती"
    }
}

EXPERT_REASON_TRANSLATIONS = {
    "If larvae exhibit swelling, foul odor, or melting (Grasserie/Flacherie), urgent quarantine and SEO consultation is required.": {
        "hi": "यदि कीड़ों में सूजन, दुर्गंध या गलने (ग्रासरी/फ्लेचरी) के लक्षण दिखें, तो तत्काल अलगाव और रेशम विस्तार अधिकारी (SEO) से परामर्श आवश्यक है।",
        "kn": "ಹುಳುಗಳಲ್ಲಿ ಊತ, ದುರ್ವಾಸನೆ ಅಥವಾ ಕರಗುವಿಕೆ (ಗ್ರಾಸ್ಸೇರಿ/ಫ್ಲಾಚೇರಿ) ಕಂಡುಬಂದರೆ ತಕ್ಷಣ ಪ್ರತ್ಯೇಕಿಸಿ ಮತ್ತು SEO ಸಲಹೆ ಪಡೆಯಿರಿ.",
        "mr": "अळ्यांमध्ये सूज, दुर्गंधी किंवा वितळणे (ग्रासरी/फ्लेचरी) दिसल्यास त्वरित विलगीकरण आणि SEO सल्ला आवश्यक आहे."
    },
    "Severe mealybug infestations spread rapidly across adjacent farms; notify your local SEO for community biocontrol release.": {
        "hi": "मिलीबग का गंभीर प्रकोप आसपास के खेतों में तेजी से फैलता है; सामुदायिक जैविक नियंत्रण के लिए अपने स्थानीय SEO को सूचित करें।",
        "kn": "ತೀವ್ರ ಹಿಟ್ಟುತಿಗಣೆ ಬಾಧೆ ಅಕ್ಕಪಕ್ಕದ ತೋಟಗಳಿಗೆ ವೇಗವಾಗಿ ಹರಡುತ್ತದೆ; ಜೈವಿಕ ನಿಯಂತ್ರಣಕ್ಕಾಗಿ ನಿಮ್ಮ ಸ್ಥಳೀಯ SEO ಗೆ ತಿಳಿಸಿ.",
        "mr": "पिठ्या ढेकणाचा तीव्र प्रादुर्भाव शेजारच्या शेतांत वेगाने पसरतो; सामूहिक जैविक नियंत्रणासाठी स्थानिक SEO ला कळवा."
    }
}

DISCLAIMERS = {
    "en": "Guidance strictly adheres to Central Silk Board (CSB) and CSRTI Mysuru validated publications.",
    "hi": "यह मार्गदर्शन केंद्रीय रेशम बोर्ड (CSB) और CSRTI मैसूरु के सत्यापित प्रकाशनों पर आधारित है।",
    "kn": "ಈ ಮಾರ್ಗದರ್ಶನವು ಕೇಂದ್ರ ರೇಷ್ಮೆ ಮಂಡಳಿ (CSB) ಮತ್ತು CSRTI ಮೈಸೂರು ಪ್ರಮಾಣೀಕೃತ ಪ್ರಕಟಣೆಗಳನ್ನು ಅನುಸರಿಸುತ್ತದೆ.",
    "mr": "हे मार्गदर्शन केंद्रीय रेशीम मंडळ (CSB) आणि CSRTI म्हैसूरच्या प्रमाणित प्रकाशनांवर आधारित आहे."
}


def answer_farmer_question(
    message: str,
    language: str = "en",
    farm_context: Optional[Dict[str, Any]] = None
) -> AssistantChatResponse:
    """
    Core entrypoint for Sericulture AI Assistant.
    Provides complete 8-step structured answer in the requested language.
    """
    lang = language.lower().strip() if language and language.lower().strip() in ["en", "hi", "kn", "mr"] else "en"
    matched_intent = find_best_intent(message)
    
    if matched_intent:
        title = matched_intent["title"].get(lang, matched_intent["title"]["en"])
        answer = matched_intent["answer"].get(lang, matched_intent["answer"]["en"])
        why = matched_intent["why"].get(lang, matched_intent["why"]["en"])
        steps = list(matched_intent["steps"].get(lang, matched_intent["steps"]["en"]))
        raw_cat = matched_intent["category"]
        category = raw_cat if lang == "en" else CATEGORY_TRANSLATIONS.get(raw_cat, {}).get(lang, raw_cat)
        sources = list(matched_intent["sources"])
        csb_ref = matched_intent["csb_ref"]
        expert_needed = matched_intent["expert_needed"]
        raw_exp = matched_intent["expert_reason"]
        expert_reason = (
            raw_exp if (lang == "en" or not raw_exp)
            else EXPERT_REASON_TRANSLATIONS.get(raw_exp, {}).get(lang, raw_exp)
        )
        
        # If active farm context is provided, enrich the practical steps
        if farm_context:
            leaf_cond = farm_context.get("leaf_condition")
            if leaf_cond and "healthy" not in leaf_cond.lower():
                extra_note = {
                    "en": f"Active farm note: Your uploaded leaf was diagnosed with {leaf_cond}. Treat this batch with priority.",
                    "hi": f"खेत सूचना: आपकी जांची गई पत्ती में {leaf_cond} पाया गया है। इस बैच का विशेष ध्यान रखें।",
                    "kn": f"ಗಮನಿಸಿ: ನಿಮ್ಮ ಎಲೆ ತಪಾಸಣೆಯಲ್ಲಿ {leaf_cond} ಕಂಡುಬಂದಿದೆ. ಈ ಬೆಳೆಗೆ ಆದ್ಯತೆ ನೀಡಿ.",
                    "mr": f"विशेष सूचना: आपल्या तपासणीत पाल्यामध्ये {leaf_cond} आढळले आहे. याकडे प्राधान्याने लक्ष द्या."
                }
                steps.insert(0, extra_note.get(lang, extra_note["en"]))
                
        return AssistantChatResponse(
            success=True,
            answer=answer,
            topic=title,
            category=category,
            why_explanation=why,
            practical_steps=steps,
            official_sources=sources,
            csb_reference=csb_ref,
            requires_expert_consultation=expert_needed,
            expert_trigger_reason=expert_reason,
            disclaimer=DISCLAIMERS.get(lang, DISCLAIMERS["en"])
        )
        
    # Fallback: Search knowledge base dynamically
    kb_items = load_knowledge_base()
    words = [w for w in re.split(r'\W+', message.lower()) if len(w) > 3]
    for item in kb_items:
        for w in words:
            if w in item.title.lower() or w in item.summary.lower():
                kb_cat = item.category if lang == "en" else CATEGORY_TRANSLATIONS.get(item.category, {}).get(lang, item.category)
                return AssistantChatResponse(
                    success=True,
                    answer=f"{item.title}: {item.summary}",
                    topic=item.title,
                    category=kb_cat,
                    why_explanation=item.scientific_rationale,
                    practical_steps=[item.recommended_practice],
                    official_sources=item.official_sources,
                    csb_reference=item.csb_bulletin_reference,
                    requires_expert_consultation=False,
                    expert_trigger_reason=None,
                    disclaimer=DISCLAIMERS.get(lang, DISCLAIMERS["en"])
                )
                
    # Unknown inquiry fallback
    fallback_msgs = {
        "en": "I could not find a verified Central Silk Board bulletin matching your exact query. Please ask about mulberry leaf yellowing, DFL capacity, chawki temperature, feeding issues, cocoon harvest, Tukra disease, leaf rust, or low humidity.",
        "hi": "मुझे आपके प्रश्न से मेल खाता कोई सत्यापित केंद्रीय रेशम बोर्ड बुलेटिन नहीं मिला। कृपया शहतूत के पत्तों के पीलेपन, डीएफएल क्षमता, चावकी तापमान, भोजन की समस्याओं, कोकून तोड़ाई, टुकड़ा रोग, लीफ रस्ट या कम नमी के बारे में पूछें।",
        "kn": "ನಿಮ್ಮ ಪ್ರಶ್ನೆಗೆ ಹೊಂದಿಕೆಯಾಗುವ ಅಧಿಕೃತ ಕೇಂದ್ರ ರೇಷ್ಮೆ ಮಂಡಳಿಯ ಮಾಹಿತಿ ಕಂಡುಬಂದಿಲ್ಲ. ದಯವಿಟ್ಟು ಎಲೆ ಹಳದಿಯಾಗುವುದು, ಡಿಎಫ್‌ಎಲ್ ಸಾಮರ್ಥ್ಯ, ಚಾಕಿ ತಾಪಮಾನ, ಗೂಡು ಕಟಾವು, ತುಕ್ರಾ ರೋಗ, ಎಲೆ ತುಕ್ಕು ಅಥವಾ ಕಡಿಮೆ ತೇವಾಂಶದ ಬಗ್ಗೆ ಕೇಳಿ.",
        "mr": "आपल्या प्रश्नाशी जुळणारे केंद्रीय रेशीम मंडळाचे अधिकृत बुलेटिन सापडले नाही. कृपया पानांचा पिवळेपणा, डीएफएल क्षमता, चावकी तापमान, कीटकांचे खाणे, कोश काढणी, तुकडा रोग, तांबेरा किंवा कमी आर्द्रतेबद्दल विचारा."
    }
    fallback_topics = {
        "en": "General Sericulture Guidance",
        "hi": "सामान्य रेशमकीट पालन मार्गदर्शन",
        "kn": "ಸಾಮಾನ್ಯ ರೇಷ್ಮೆ ಕೃಷಿ ಮಾರ್ಗದರ್ಶನ",
        "mr": "सामान्य रेशीम शेती मार्गदर्शन"
    }
    fallback_whys = {
        "en": "SILKMITRA AI strictly restricts agricultural guidance to verified Central Silk Board and CSRTI Mysuru literature to prevent misleading recommendations.",
        "hi": "भ्रामक सलाह से बचने के लिए सिल्कमित्र AI केवल केंद्रीय रेशम बोर्ड और CSRTI मैसूरु के सत्यापित साहित्य तक ही कृषि मार्गदर्शन सीमित रखता है।",
        "kn": "ತಪ್ಪು ಮಾಹಿತಿ ತಡೆಯಲು ಸಿಲ್ಕ್‌ಮಿತ್ರ AI ಕೇವಲ ಕೇಂದ್ರ ರೇಷ್ಮೆ ಮಂಡಳಿ ಮತ್ತು CSRTI ಮೈಸೂರು ಪ್ರಮಾಣಿತ ಮಾಹಿತಿಯನ್ನು ಮಾತ್ರ ನೀಡುತ್ತದೆ.",
        "mr": "चुकीचा सल्ला टाळण्यासाठी सिल्कमित्र AI केवळ केंद्रीय रेशीम मंडळ आणि CSRTI म्हैसूरच्या प्रमाणित साहित्यानुसारच मार्गदर्शन करते."
    }
    fallback_steps = {
        "en": [
            "Rephrase your question focusing on specific symptoms, rearing instars, or climate conditions.",
            "Consult your nearest Sericulture Extension Officer (SEO) or Krishi Vigyan Kendra (KVK) for unlisted topics."
        ],
        "hi": [
            "कृपया विशिष्ट लक्षणों, पालन चरणों या जलवायु स्थितियों के बारे में अपना प्रश्न पुनः पूछें।",
            "अन्य विषयों के लिए अपने नजदीकी रेशम विस्तार अधिकारी (SEO) या कृषि विज्ञान केंद्र (KVK) से संपर्क करें।"
        ],
        "kn": [
            "ದಯವಿಟ್ಟು ನಿರ್ದಿಷ್ಟ ರೋಗಲಕ್ಷಣಗಳು, ಸಾಕಣೆ ಹಂತಗಳು ಅಥವಾ ಹವಾಮಾನದ ಕುರಿತು ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಕೇಳಿ.",
            "ಇತರ ವಿಷಯಗಳಿಗಾಗಿ ನಿಮ್ಮ ಹತ್ತಿರದ ರೇಷ್ಮೆ ವಿಸ್ತರಣಾಧಿಕಾರಿ (SEO) ಅಥವಾ ಕೃಷಿ ವಿಜ್ಞಾನ ಕೇಂದ್ರವನ್ನು (KVK) ಸಂಪರ್ಕಿಸಿ."
        ],
        "mr": [
            "कृपया विशिष्ट लक्षणे, संगोपनाची अवस्था किंवा हवामानावर लक्ष केंद्रित करून आपला प्रश्न पुन्हा विचारा.",
            "इतर विषयांसाठी आपल्या जवळच्या रेशीम विस्तार अधिकाऱ्याशी (SEO) किंवा कृषी विज्ञान केंद्राशी (KVK) संपर्क साधा."
        ]
    }
    fallback_expert = {
        "en": "Unverified inquiry topic requires human agronomic expert advice.",
        "hi": "असत्यापित विषय के लिए कृषि विशेषज्ञ की सलाह आवश्यक है।",
        "kn": "ಈ ವಿಷಯಕ್ಕೆ ಕೃಷಿ ತಜ್ಞರ ನೇರ ಸಲಹೆಯ ಅಗತ್ಯವಿದೆ.",
        "mr": "अप्रमाणित विषयासाठी कृषी तज्ञांचा सल्ला आवश्यक आहे."
    }
    
    return AssistantChatResponse(
        success=False,
        answer=fallback_msgs.get(lang, fallback_msgs["en"]),
        topic=fallback_topics.get(lang, fallback_topics["en"]),
        category=CATEGORY_TRANSLATIONS["General Sericulture"].get(lang, "General Sericulture") if lang != "en" else "General Sericulture",
        why_explanation=fallback_whys.get(lang, fallback_whys["en"]),
        practical_steps=fallback_steps.get(lang, fallback_steps["en"]),
        official_sources=["Central Silk Board (CSB) Sericulture Extension Library"],
        csb_reference=None,
        requires_expert_consultation=True,
        expert_trigger_reason=fallback_expert.get(lang, fallback_expert["en"]),
        disclaimer=DISCLAIMERS.get(lang, DISCLAIMERS["en"])
    )
