/**
 * SILKMITRA AI — Backend Response Localization Engine
 * Transparently translates backend messages, observations, climate advisories,
 * and agronomic explanations into Hindi, Kannada, and Marathi while preserving
 * all numeric measurements, scientific units, and agronomic precision.
 */

// Weather condition translations (case-insensitive lookup)
const WEATHER_CONDITIONS = {
  'clear': { hi: 'साफ़ मौसम', kn: 'ಸ್ವಚ್ಛ ಹವಾಮಾನ', mr: 'निरभ्र हवामान' },
  'clear sky': { hi: 'साफ़ आसमान', kn: 'ಸ್ವಚ್ಛ ಆಕಾಶ', mr: 'निरभ्र आकाश' },
  'sunny': { hi: 'धूप खिली हुई', kn: 'ಬಿಸಿಲಿನ ವಾತಾವರಣ', mr: 'सूर्यप्रकाश' },
  'mainly clear': { hi: 'मुख्यतः साफ़', kn: 'ಪ್ರಮುಖವಾಗಿ ಸ್ಪಷ್ಟ', mr: 'बहुतांशी स्वच्छ' },
  'partly cloudy': { hi: 'आंशिक रूप से बादल', kn: 'ಭಾಗಶಃ ಮೋಡ ಕವಿದ', mr: 'अंशतः ढगाळ' },
  'overcast': { hi: 'घने बादल', kn: 'ದಟ್ಟ ಮೋಡ ಕವಿದಿದೆ', mr: 'ढगाळ वातावरण' },
  'fog': { hi: 'कोहरा / धुंध', kn: 'ದಟ್ಟ ಮಂಜು', mr: 'धुके' },
  'depositing rime fog': { hi: 'घना कोहरा', kn: 'ದಟ್ಟ ಹಿಮ ಮಂಜು', mr: 'दाट धुके' },
  'rain': { hi: 'बारिश', kn: 'ಮಳೆ', mr: 'पाऊस' },
  'drizzle': { hi: 'हल्की बूंदाबांदी', kn: 'ತುಂತುರು ಮಳೆ', mr: 'रिमझिम पाऊस' },
  'light drizzle': { hi: 'हल्की बूंदाबांदी', kn: 'ತುಂತುರು ಮಳೆ', mr: 'रिमझिम पाऊस' },
  'moderate drizzle': { hi: 'मध्यम बूंदाबांदी', kn: 'ಮಧ್ಯಮ ತುಂತುರು ಮಳೆ', mr: 'मध्यम रिमझिम' },
  'dense drizzle': { hi: 'घनी बूंदाबांदी', kn: 'ದಟ್ಟ ತುಂತುರು ಮಳೆ', mr: 'दाट रिमझिम' },
  'slight rain': { hi: 'हल्की बारिश', kn: 'ಹಗುರ ಮಳೆ', mr: 'हलका पाऊस' },
  'moderate rain': { hi: 'मध्यम बारिश', kn: 'ಮಧ್ಯಮ ಮಳೆ', mr: 'मध्यम पाऊस' },
  'heavy rain': { hi: 'भारी बारिश', kn: 'ಭಾರಿ ಮಳೆ', mr: 'मुसळधार पाऊस' },
  'showers': { hi: 'वर्षा की बौछारें', kn: 'ಮಳೆಯ ಸಿಂಚನ', mr: 'पावसाच्या सरी' },
  'slight rain showers': { hi: 'हल्की वर्षा की बौछारें', kn: 'ಹಗುರ ಮಳೆಯ ಸಿಂಚನ', mr: 'पावसाच्या हलक्या सरी' },
  'moderate rain showers': { hi: 'मध्यम वर्षा की बौछारें', kn: 'ಮಧ್ಯಮ ಮಳೆಯ ಸಿಂಚನ', mr: 'पावसाच्या मध्यम सरी' },
  'violent rain showers': { hi: 'तेज मूसलाधार बौछारें', kn: 'ತೀವ್ರ ಮಳೆಯ ಸಿಂಚನ', mr: 'मुसळधार सरी' },
  'thunderstorm': { hi: 'गरज के साथ बारिश', kn: 'ಗುಡುಗು ಸಹಿತ ಮಳೆ', mr: 'वादळी पाऊस' },
  'clear foliage': { hi: 'अनुकूल पर्णसमूह', kn: 'ಅನುಕೂಲಕರ ಎಲೆಗಳು', mr: 'अनुकूल पाने' }
};

// Known exact string mappings
const EXACT_MAPPINGS = {
  // Rearing suitability status
  'Optimal': { hi: 'अनुकूल', kn: 'ಅತ್ಯುತ್ತಮ', mr: 'उत्कृष्ट' },
  'Suboptimal': { hi: 'मध्यम अनुकूल', kn: 'ಮಧ್ಯಮ', mr: 'मध्यम अनुकूल' },
  'Challenging': { hi: 'प्रतिकूल / तनावपूर्ण', kn: 'ಸವಾಲಿನ ಪರಿಸ್ಥಿತಿ', mr: 'आव्हानात्मक / ताणतणाव' },
  'Optimal Microclimate': { hi: 'अनुकूल सूक्ष्म-जलवायु', kn: 'ಅತ್ಯುತ್ತಮ ಸೂಕ್ಷ್ಮ ಹವಾಮಾನ', mr: 'अनुकूल सूक्ष्म हवामान' },
  'Suboptimal Microclimate': { hi: 'मध्यम सूक्ष्म-जलवायु', kn: 'ಮಧ್ಯಮ ಸೂಕ್ಷ್ಮ ಹವಾಮಾನ', mr: 'मध्यम सूक्ष्म हवामान' },
  'Thermal / Humidity Stress': { hi: 'तापमान / आर्द्रता तनाव', kn: 'ತಾಪಮಾನ / ತೇವಾಂಶದ ಒತ್ತಡ', mr: 'तापमान / आर्द्रता ताण' },

  // Disease Detection Classes & Pathogens
  'Healthy': { hi: 'स्वस्थ पत्ता (रोगमुक्त)', kn: 'ಆರೋಗ್ಯಕರ ಎಲೆ (ರೋಗಮುಕ್ತ)', mr: 'निरोगी पान (रोगमुक्त)' },
  'Leaf Rust': { hi: 'पत्ती का रतुआ रोग (Leaf Rust)', kn: 'ಎಲೆ ತುಕ್ಕು ರೋಗ (Leaf Rust)', mr: 'पानावरील तांबेरा रोग (Leaf Rust)' },
  'Leaf Spot': { hi: 'पत्ती का धब्बा रोग (Leaf Spot)', kn: 'ಎಲೆ ಚುक्के ರೋಗ (Leaf Spot)', mr: 'पानावरील ठिपके रोग (Leaf Spot)' },
  'Cerotelium fici': { hi: 'सेरोटेलियम फाइकी (Cerotelium fici)', kn: 'ಸೆರೋಟೆಲಿಯಮ್ ಫೈಸಿ (Cerotelium fici)', mr: 'सेरोटेलियम फायसी (Cerotelium fici)' },
  'Cercospora moricola': { hi: 'सर्कोस्पोरा मोरीकोला (Cercospora moricola)', kn: 'ಸರ್ಕೋಸ್ಪೊರಾ ಮೊರಿಕೋಲಾ (Cercospora moricola)', mr: 'सर्कोस्पोरा मोरीकोला (Cercospora moricola)' },
  'Healthy Mulberry Foliage': { hi: 'स्वस्थ शहतूत पर्णसमूह', kn: 'ಆರೋಗ್ಯಕರ ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಗಳು', mr: 'निरोगी तुती पर्णसंभार' },
  'Leaf Rust (Cerotelium fici)': { hi: 'पत्ती का रतुआ रोग (Cerotelium fici)', kn: 'ಎಲೆ ತುಕ್ಕು ರೋಗ (Cerotelium fici)', mr: 'पानावरील तांबेरा रोग (Cerotelium fici)' },
  'Cercospora Leaf Spot (Cercospora moricola)': { hi: 'सर्कोस्पोरा पत्ती धब्बा रोग (Cercospora moricola)', kn: 'ಸರ್ಕೋಸ್ಪೊರಾ ಎಲೆ ಚುಕ್ಕೆ ರೋಗ (Cercospora moricola)', mr: 'सर्कोस्पोरा पानावरील ठिपके रोग (Cercospora moricola)' },

  // Feeding & Treatment Advisories
  'Safe for feeding to silkworms across all instars (chawki and late age). Maintain regular irrigation and weed management.': {
    hi: 'रेशमकीटों को सभी चरणों (चाकी और बाद की आयु) में खिलाने के लिए पूर्णतः सुरक्षित। नियमित सिंचाई और खरपतवार नियंत्रण बनाए रखें।',
    kn: 'ರೇಷ್ಮೆ ಹುಳುಗಳಿಗೆ ಎಲ್ಲಾ ಹಂತಗಳಲ್ಲಿಯೂ (ಚಾಕಿ ಮತ್ತು ದೊಡ್ಡ ಹುಳುಗಳು) ಆಹಾರವಾಗಿ ನೀಡಲು ಸಂಪೂರ್ಣ ಸುರಕ್ಷಿತ. ನಿಯಮಿತ ನೀರಾವರಿ ನಿರ್ವಹಿಸಿ.',
    mr: 'रेशीम कीटकांना सर्व टप्प्यांवर (चाकी आणि मोठी अवस्था) खाऊ घालण्यासाठी पूर्णपणे सुरक्षित. नियमित पाणी व्यवस्थापन ठेवा.'
  },
  'Do NOT feed rusted leaves to 1st-4th instar silkworms (causes digestive distress and poor silk shell ratio). Spray 0.2% Carbendazim (Bavistin) or 0.2% Mancozeb. Observe 10-14 days safe withholding period before feeding.': {
    hi: '1 से 4 चरण के रेशमकीटों को रतुआ ग्रस्त पत्तियां बिल्कुल न खिलाएं (पाचन रोग और कमजोर कोकून शेल का खतरा)। 0.2% कार्बेन्डाजिम (बाविस्टिन) या 0.2% मैंकोजेब का छिड़काव करें। पत्ते खिलाने से पहले 10-14 दिनों की प्रतीक्षा अवधि अवश्य रखें।',
    kn: '1 ರಿಂದ 4 ನೇ ಹಂತದ ರೇಷ್ಮೆ ಹುಳುಗಳಿಗೆ ತುಕ್ಕು ರೋಗದ ಎಲೆಗಳನ್ನು ನೀಡಬೇಡಿ (ಜೀರ್ಣಾಂಗ ತೊಂದರೆ ಮತ್ತು ಕಳಪೆ ಗೂಡಿನ ಕವಚಕ್ಕೆ ಕಾರಣವಾಗುತ್ತದೆ). 0.2% ಕಾರ್ಬೆಂಡಾಜಿಮ್ (ಬಾವಿಸ್ಟಿನ್) ಅಥವಾ 0.2% ಮ್ಯಾಂಕೋಜೆಬ್ ಸಿಂಪಡಿಸಿ. ಕೀಟಗಳಿಗೆ ಎಲೆ ನೀಡುವ ಮುನ್ನ 10-14 ದಿನಗಳ ಕಡ್ಡಾಯ ವಿಶ್ರಾಂತಿ ಅವಧಿ ಪಾಲಿಸಿ.',
    mr: '1 ते 4 टप्प्यातील अळ्यांना तांबेरा झालेली पाने खाऊ घालू नका (पचनाचे आजार व कोशाचे कमी उत्पादन होते). 0.2% कार्बेन्डाझिम (बाविस्टिन) किंवा 0.2% मॅनकोझेब फवारा. पाला खाऊ घालण्यापूर्वी 10-14 दिवसांचा प्रतीक्षा काळ पाळा.'
  },
  'Remove heavily spotted lower leaves. Spray 0.1% Carbendazim (Bavistin) solution on both upper and lower leaf surfaces. Observe 10 days safe withholding period before feeding to larvae.': {
    hi: 'अधिक धब्बेदार निचली पत्तियों को तोड़कर नष्ट करें। पत्तियों की दोनों सतहों पर 0.1% कार्बेन्डाजिम (बाविस्टिन) का छिड़काव करें। रेशमकीटों को खिलाने से पहले 10 दिनों की सुरक्षित प्रतीक्षा अवधि रखें।',
    kn: 'ಹೆಚ್ಚು ಚುಕ್ಕೆಗಳಿರುವ ಕೆಳಗಿನ ಎಲೆಗಳನ್ನು ತೆಗೆದುಹಾಕಿ. ಎಲೆಯ ಎರಡೂ ಬದಿಗಳಲ್ಲಿ 0.1% ಕಾರ್ಬೆಂಡಾಜಿಮ್ (ಬಾವಿಸ್ಟಿನ್) ದ್ರಾವಣ ಸಿಂಪಡಿಸಿ. ಹುಳುಗಳಿಗೆ ತಿನ್ನಿಸುವ ಮುನ್ನ 10 ದಿನಗಳ ಕಡ್ಡಾಯ ವಿಶ್ರಾಂತಿ ಅವಧಿ ಅನುಸರಿಸಿ.',
    mr: 'जास्त ठिपके असलेली खालची पाने तोडून नष्ट करा. पानाच्या दोन्ही बाजूंवर 0.1% कार्बेन्डाझिम (बाविस्टिन) द्रावण फवारा. अळ्यांना खाऊ घालण्यापूर्वी 10 दिवसांचा प्रतीक्षा काळ पाळा.'
  },
  'FEEDING SAFETY: Foliage reflects healthy chlorophyll structure; approved for silkworm rearing.': {
    hi: 'आहार सुरक्षा: पत्तियों में स्वस्थ क्लोरोफिल संरचना पाई गई; रेशमकीट पालन हेतु अनुमोदित।',
    kn: 'ಆಹಾರ ಸುರಕ್ಷತೆ: ಎಲೆಗಳಲ್ಲಿ ಆರೋಗ್ಯಕರ ಕ್ಲೋರೊಫಿಲ್ ಸಂರಚನೆ ಕಂಡುಬಂದಿದೆ; ರೇಷ್ಮೆ ಹುಳು ಸಾಕಣೆಗೆ ಅನುಮೋದಿಸಲಾಗಿದೆ.',
    mr: 'आहार सुरक्षितता: पानांमध्ये निरोगी हरितद्रव्य रचना आढळली; रेशीम कीटक संगोपनासाठी मंजूर.'
  },

  // Provider Status
  'Connected to live weather provider': {
    hi: 'सजीव मौसम प्रदाता से जुड़ा हुआ',
    kn: 'ನೇರ ಹವಾಮಾನ ಪೂರೈಕೆದಾರರಿಗೆ ಸಂಪರ್ಕಗೊಂಡಿದೆ',
    mr: 'थेट हवामान प्रदात्याशी जोडलेले'
  },
  'Live meteorological data successfully retrieved.': {
    hi: 'सजीव मौसम संबंधी डेटा सफलतापूर्वक प्राप्त हुआ।',
    kn: 'ಹವಾಮಾನ ಮಾಹಿತಿಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಪಡೆಯಲಾಗಿದೆ.',
    mr: 'हवामान डेटा यशस्वीरीत्या प्राप्त झाला.'
  },
  'Live climate data is currently unavailable. Using standard district approximations.': {
    hi: 'सजीव मौसम डेटा वर्तमान में अनुपलब्ध है। मानक ज़िला अनुमानों का उपयोग किया जा रहा है।',
    kn: 'ನೇರ ಹವಾಮಾನ ಮಾಹಿತಿ ಪ್ರಸ್ತುತ ಲಭ್ಯವಿಲ್ಲ. ಸಾಮಾನ್ಯ ಜಿಲ್ಲಾ ಅಂದಾಜುಗಳನ್ನು ಬಳಸಲಾಗುತ್ತಿದೆ.',
    mr: 'थेट हवामान डेटा सध्या उपलब्ध नाही. मानक जिल्हा अंदाजांचा वापर केला जात आहे.'
  },

  // Climate evaluations (General)
  'Temperature data missing': {
    hi: 'तापमान डेटा अनुपलब्ध',
    kn: 'ತಾಪಮಾನದ ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ',
    mr: 'तापमान डेटा उपलब्ध नाही'
  },
  'Humidity data missing': {
    hi: 'आर्द्रता डेटा अनुपलब्ध',
    kn: 'ತೇವಾಂಶದ ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ',
    mr: 'आर्द्रता डेटा उपलब्ध नाही'
  },
  'Cannot evaluate climate suitability without temperature and humidity readings.': {
    hi: 'तापमान और आर्द्रता के बिना जलवायु उपयुक्तता का आकलन नहीं किया जा सकता।',
    kn: 'ತಾಪಮಾನ ಮತ್ತು ತೇವಾಂಶದ ವಿವರಗಳಿಲ್ಲದೆ ಹವಾಮಾನ ಸೂಕ್ತತೆಯನ್ನು ಅಳೆಯಲಾಗುವುದಿಲ್ಲ.',
    mr: 'तापमान व आर्द्रतेशिवाय हवामान अनुकूलतेचे मूल्यांकन करता येत नाही.'
  },

  // Climate Advisories from climate_service.py
  'Current microclimate is highly favorable for silkworm rearing and cocoon formation.': {
    hi: 'वर्तमान सूक्ष्म-जलवायु रेशमकीट पालन और उत्तम कोकून निर्माण के लिए अत्यंत अनुकूल है।',
    kn: 'ಪ್ರಸ್ತುತ ಸೂಕ್ಷ್ಮ ಹವಾಮಾನವು ರೇಷ್ಮೆ ಹುಳು ಸಾಕಣೆ ಮತ್ತು ಗೂಡು ಕಟ್ಟುವಿಕೆಗೆ ಅತ್ಯಂತ ಅನುಕೂಲಕರವಾಗಿದೆ.',
    mr: 'सध्याचे सूक्ष्म हवामान रेशीम कीटक संगोपन आणि दर्जेदार कोष निर्मितीसाठी अतिशय अनुकूल आहे.'
  },
  'Maintain room temperature near 25°C using controlled ventilation or gentle charcoal heater/blower if temperature drops further.': {
    hi: 'नियंत्रित वेंटिलेशन या ठंड में हल्की आंच/हीटर का उपयोग करके कमरे का तापमान 25°C के करीब बनाए रखें।',
    kn: 'ಉತ್ತಮ ಗಾಳಿ ಬೆಳಕಿನ ವ್ಯವಸ್ಥೆ ಮೂಲಕ ಅಥವಾ ಚಳಿಯಿದ್ದರೆ ಕೋಣೆಯ ಉಷ್ಣಾಂಶವನ್ನು 25°C ಗೆ ಹತ್ತಿರವಾಗಿರಿಸಿ.',
    mr: 'हवेशीर खोली ठेवून किंवा थंडी असल्यास हलक्या शेकोटीने खोलीचे तापमान 25°C जवळ ठेवा.'
  },
  'Maintain room temperature near 25°C using controlled ventilation or gentle charcoal heating if cold.': {
    hi: 'नियंत्रित वेंटिलेशन या ठंड में हल्की आंच का उपयोग करके कमरे का तापमान 25°C के करीब बनाए रखें।',
    kn: 'ಉತ್ತಮ ಗಾಳಿ ಬೆಳಕಿನ ವ್ಯವಸ್ಥೆ ಮೂಲಕ ಅಥವಾ ಚಳಿಯಿದ್ದರೆ ಕೋಣೆಯ ಉಷ್ಣಾಂಶವನ್ನು 25°C ಗೆ ಹತ್ತಿರವಾಗಿರಿಸಿ.',
    mr: 'हवेशीर खोली ठेवून किंवा थंडी असल्यास हलक्या शेकोटीने खोलीचे तापमान 25°C जवळ ठेवा.'
  },
  'Install room heaters or electric brooders to prevent prolonged rearing duration and poor cocooning.': {
    hi: 'पालन अवधि बढ़ने और कमजोर कोकून से बचने के लिए कमरे में हीटर या ब्रूडर की व्यवस्था करें।',
    kn: 'ಸಾಕಣೆ ಅವಧಿ ಹೆಚ್ಚಾಗುವುದನ್ನು ಮತ್ತು ಕಳಪೆ ಗೂಡು ರಚನೆಯನ್ನು ತಪ್ಪಿಸಲು ರೂಮ್ ಹೀಟರ್‌ಗಳನ್ನು ಬಳಸಿ.',
    mr: 'संगोपन कालावधी लांबणे व कमजोर कोष टाळण्यासाठी खोलीत रूम हीटरची व्यवस्था करा.'
  },
  'Install room heaters or electric brooders to prevent prolonged rearing duration and poor cocoon build.': {
    hi: 'पालन अवधि बढ़ने और कमजोर कोकून से बचने के लिए कमरे में हीटर या ब्रूडर की व्यवस्था करें।',
    kn: 'ಸಾಕಣೆ ಅವಧಿ ಹೆಚ್ಚಾಗುವುದನ್ನು ಮತ್ತು ಕಳಪೆ ಗೂಡು ರಚನೆಯನ್ನು ತಪ್ಪಿಸಲು ರೂಮ್ ಹೀಟರ್‌ಗಳನ್ನು ಬಳಸಿ.',
    mr: 'संगोपन कालावधी लांबणे व कमजोर कोष टाळण्यासाठी खोलीत रूम हीटरची व्यवस्था करा.'
  },
  'Enhance cross-ventilation, hang moist gunny bags on windows, and avoid feeding during peak afternoon heat.': {
    hi: 'खिड़कियों पर गीली बोरी लटकाएं, कमरे में हवा का संचार बढ़ाएं और दोपहर की तेज गर्मी में पत्ता खिलाने से बचें।',
    kn: 'ಕಿಟಕಿಗಳಿಗೆ ಒದ್ದೆಯಾದ ಗೋಣಿಚೀಲಗಳನ್ನು ನೇತುಹಾಕಿ, ಗಾಳಿಯಾಡುವಂತೆ ಮಾಡಿ ಮತ್ತು ಮಧ್ಯಾಹ್ನದ ಬಿಸಿಲಿನಲ್ಲಿ ಆಹಾರ ನೀಡುವುದನ್ನು ತಪ್ಪಿಸಿ.',
    mr: 'खिडक्यांवर ओली गोणपाटाची पोती लावा, हवा खेळती ठेवा आणि दुपारच्या कडक उन्हात पाला टाकणे टाळा.'
  },
  'URGENT: Implement immediate cooling measures, water spraying on roof/sides, and ensure thin larval bed spacing.': {
    hi: 'अति आवश्यक: छत और दीवारों पर पानी का छिड़काव करें, कूलिंग उपाय करें और ट्रे में कीड़ों को पतला फैलाएं।',
    kn: 'ತುರ್ತು ಕ್ರಮ: ಛಾವಣಿ/ಗೋಡೆಗಳ ಮೇಲೆ ನೀರು ಸಿಂಪಡಿಸಿ, ತಂಪಾಗಿಸುವ ಕ್ರಮಗಳನ್ನು ಕೈಗೊಳ್ಳಿ ಮತ್ತು ಹುಳುಗಳನ್ನು ತೆಳುವಾಗಿ ಹರಡಿ.',
    mr: 'तातडीचे: छतावर व भिंतींवर पाणी फवारा, थंडावा निर्माण करा आणि ट्रेमध्ये अळ्या पातळ पसरवा.'
  },
  'URGENT: Implement immediate cooling measures, water spraying on roof/sides, and ensure continuous air circulation.': {
    hi: 'अति आवश्यक: छत और दीवारों पर पानी का छिड़काव करें, कूलिंग उपाय करें और लगातार हवा का बहाव सुनिश्चित करें।',
    kn: 'ತುರ್ತು ಕ್ರಮ: ಛಾವಣಿ/ಗೋಡೆಗಳ ಮೇಲೆ ನೀರು ಸಿಂಪಡಿಸಿ, ತಂಪಾಗಿಸುವ ಕ್ರಮಗಳನ್ನು ಕೈಗೊಳ್ಳಿ ಮತ್ತು ನಿರಂತರ ಗಾಳಿಯಾಡಿಸಿ.',
    mr: 'तातडीचे: छतावर व भिंतींवर पाणी फवारा, थंडावा निर्माण करा आणि सतत हवा खेळती राहू द्या.'
  },
  'Spread wet gunny cloth on rearing trays and sprinkle clean water on room floors to raise humidity above 70%.': {
    hi: 'आर्द्रता 70% से ऊपर लाने के लिए ट्रे के आसपास गीली बोरी रखें और कमरे के फर्श पर साफ पानी का छिड़काव करें।',
    kn: 'ತೇವಾಂಶವನ್ನು 70% ಕ್ಕಿಂತ ಹೆಚ್ಚಿಸಲು ಸಾಕಣೆ ಟ್ರೇಗಳ ಬಳಿ ಒದ್ದೆ ಗೋಣಿಚೀಲ ಹರಡಿ ಮತ್ತು ನೆಲದ ಮೇಲೆ ನೀರು ಚಿಮುಕಿಸಿ.',
    mr: 'ओलावा 70% पेक्षा जास्त करण्यासाठी ट्रेभोवती ओले गोणपाट ठेवा आणि खोलीच्या जमिनीवर स्वच्छ पाणी शिंपडा.'
  },
  'Spread wet gunny cloth on rearing trays and sprinkle clean water on room floors to raise humidity.': {
    hi: 'नमी बढ़ाने के लिए ट्रे के आसपास गीली बोरी रखें और कमरे के फर्श पर साफ पानी का छिड़काव करें।',
    kn: 'ತೇವಾಂಶ ಹೆಚ್ಚಿಸಲು ಸಾಕಣೆ ಟ್ರೇಗಳ ಬಳಿ ಒದ್ದೆ ಗೋಣಿಚೀಲ ಹರಡಿ ಮತ್ತು ಕೋಣೆಯ ನೆಲದ ಮೇಲೆ ನೀರು ಚಿಮುಕಿಸಿ.',
    mr: 'ओलावा वाढवण्यासाठी ट्रेभोवती ओले गोणपाट ठेवा आणि खोलीच्या जमिनीवर स्वच्छ पाणी शिंपडा.'
  },
  'Cover chawki rearing beds with paraffin paper to retain leaf freshness.': {
    hi: 'पत्तियों की नमी और ताजगी बनाए रखने के लिए चाकी कीट शय्या को पैराफिन पेपर से ढकें।',
    kn: 'ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಗಳ ತಾಜಾತನ ಉಳಿಸಿಕೊಳ್ಳಲು ಚಾಕಿ ಸಾಕಣೆ ಹಾಸಿಗೆಗಳನ್ನು ಪ್ಯಾರಾಫಿನ್ ಕಾಗದದಿಂದ ಮುಚ್ಚಿ.',
    mr: 'पानांचा टवटवीतपणा टिकवण्यासाठी चाकी संगोपन बेडवर मेणबत्ती/पॅराफिन कागद झाका.'
  },
  'Apply bed disinfectants (lime powder / Vijetha) during molting and improve ventilation to lower tray humidity.': {
    hi: 'मोल्टिंग (त्वचा बदलने) के समय चूना पाउडर या विजेता कीटाणुनाशक छिड़कें और ट्रे की नमी कम करने के लिए वेंटिलेशन सुधारें।',
    kn: 'ಹುಳುಗಳು ಪೊರೆ ಕಳಚುವಾಗ ಸುಣ್ಣದ ಪುಡಿ / ವಿಜೇತಾ ಪುಡಿಯನ್ನು ಸಿಂಪಡಿಸಿ ಮತ್ತು ಟ್ರೇ ತೇವಾಂಶ ತಗ್ಗಿಸಲು ಗಾಳಿ ಬೆಳಕು ಹೆಚ್ಚಿಸಿ.',
    mr: 'कात टाकताना चुना पावडर किंवा विजेता जंतुनाशक वापरा आणि ट्रेमधील ओलावा कमी करण्यासाठी हवा खेळती ठेवा.'
  },
  'Climate conditions are within acceptable rearing thresholds.': {
    hi: 'जलवायु परिस्थितियां स्वीकार्य रेशमकीट पालन मानकों के भीतर हैं।',
    kn: 'ಹವಾಮಾನ ಪರಿಸ್ಥಿತಿಗಳು ಸ್ವೀಕಾರಾರ್ಹ ಸಾಕಣೆ ಮಿತಿಯೊಳಗೆ ಇವೆ.',
    mr: 'हवामान परिस्थिती स्वीकार्य संगोपन मर्यादेत आहे.'
  },

  // Limitations
  'DEMO MODE: Image processing is available, but a validated disease-classification model is not connected.': {
    hi: 'डेमो मोड: छवि विश्लेषण उपलब्ध है, लेकिन रोग-पहचान मॉडल अभी कनेक्ट नहीं है।',
    kn: 'ಡೆಮೊ ಮೋಡ್: ಚಿತ್ರ ವಿಶ್ಲೇಷಣೆ ಲಭ್ಯವಿದೆ, ಆದರೆ ರೋಗ ಪತ್ತೆ ಮಾದರಿ ಇನ್ನೂ ಜೋಡಿಸಲ್ಪಟ್ಟಿಲ್ಲ.',
    mr: 'डेमो मोड: प्रतिमा विश्लेषण उपलब्ध आहे, पण रोग-निदान मॉडेल अद्याप जोडलेले नाही.'
  },
  'DEMO MODE — Basic image processing is available, but a validated disease-classification model is not connected.': {
    hi: 'डेमो मोड — बुनियादी छवि विश्लेषण उपलब्ध है, लेकिन रोग-पहचान मॉडल अभी कनेक्ट नहीं है।',
    kn: 'ಡೆಮೊ ಮೋಡ್ — ಪ್ರಾಥಮಿಕ ಚಿತ್ರ ವಿಶ್ಲೇಷಣೆ ಲಭ್ಯವಿದೆ, ಆದರೆ ರೋಗ ಪತ್ತೆ ಮಾದರಿ ಇನ್ನೂ ಜೋಡಿಸಲ್ಪಟ್ಟಿಲ್ಲ.',
    mr: 'डेमो मोड — मूलभूत प्रतिमा विश्लेषण उपलब्ध आहे, पण रोग-निदान मॉडेल अद्याप जोडलेले नाही.'
  },
  'Successfully processed visual features': {
    hi: 'दृश्य विशेषताओं का सफलतापूर्वक विश्लेषण किया गया',
    kn: 'ದೃಶ್ಯ ಗುಣಲಕ್ಷಣಗಳನ್ನು ಯಶಸ್ವಿಯಾಗಿ ವಿಶ್ಲೇಷಿಸಲಾಗಿದೆ',
    mr: 'दृश्य वैशिष्ट्यांचे यशस्वीरीत्या विश्लेषण केले गेले'
  },
  'Color metrics and hue ratios alone cannot diagnose specific microbial or fungal pathogens without a validated agricultural model.': {
    hi: 'केवल रंग अनुपात और सूचकांक से बिना सत्यापित कृषि मॉडल के जीवाणु या कवक रोग का सटीक निदान नहीं हो सकता।',
    kn: 'ಕೇವಲ ಬಣ್ಣದ ಅಳತೆಗಳಿಂದ ಕೃಷಿ ಮಾದರಿಯಿಲ್ಲದೆ ನಿರ್ದಿಷ್ಟ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಅಥವಾ ಶಿಲೀಂಧ್ರ ರೋಗಗಳನ್ನು ದೃಢಪಡಿಸಲಾಗುವುದಿಲ್ಲ.',
    mr: 'केवळ रंगाच्या प्रमाणावरून कृषी मॉडेलशिवाय विशिष्ट जिवाणू किंवा बुरशीजन्य रोगांचे अचूक निदान करता येत नाही.'
  },
  'Total leaf mass (kg), moisture retention (%), and farm rearing capacity cannot be determined from a single 2D photograph.': {
    hi: 'एक तस्वीर से कुल पत्ती वजन (kg), नमी (%) और पूरी पालन क्षमता निर्धारित नहीं हो सकती।',
    kn: 'ಕೇವಲ ಒಂದೇ ಛಾಯಾಚಿತ್ರದಿಂದ ಒಟ್ಟು ಎಲೆ ತೂಕ (kg), ತೇವಾಂಶ (%) ಮತ್ತು ಪೂರ್ಣ ಸಾಕಣೆ ಸಾಮರ್ಥ್ಯವನ್ನು ನಿರ್ಧರಿಸಲಾಗುವುದಿಲ್ಲ.',
    mr: 'एका 2D छायाचित्रावरून एकूण पाल्याचे वजन (kg), ओलावा (%) आणि संगोपन क्षमता ठरवता येत नाही.'
  },
  'DEMO GUIDANCE: Recommendations use standard Indian Central Silk Board sericulture guidelines.': {
    hi: 'मार्गदर्शन सूचना: यह सिफारिशें केंद्रीय रेशम बोर्ड (CSB) के मानक वैज्ञानिक दिशानिर्देशों पर आधारित हैं।',
    kn: 'ಮಾರ್ಗದರ್ಶನ ಸೂಚನೆ: ಶಿಫಾರಸುಗಳು ಭಾರತೀಯ ಕೇಂದ್ರೀಯ ರೇಷ್ಮೆ ಮಂಡಳಿ (CSB) ಯ ಮಾನದಂಡಗಳನ್ನಾಧರಿಸಿವೆ.',
    mr: 'मार्गदर्शन सूचना: या शिफारशी केंद्रीय रेशीम मंडळाच्या (CSB) मानक मार्गदर्शक तत्त्वांवर आधारित आहेत.'
  },
  'On-farm yields may vary according to mulberry variety (e.g. V1, S36, Kanva-2) and farm irrigation frequency.': {
    hi: 'शहतूत की किस्म (जैसे V1, S36, कण्व-2) और सिंचाई के अनुसार वास्तविक उपज में अंतर आ सकता है।',
    kn: 'ಹಿಪ್ಪುನೇರಳೆ ತಳಿ (ಉದಾ. V1, S36, ಕಣ್ವ-2) ಮತ್ತು ನೀರಾವರಿಗೆ ಅನುಗುಣವಾಗಿ ನೈಜ ಇಳುವರಿ ಬದಲಾಗಬಹುದು.',
    mr: 'तुतीच्या जातीनुसार (उदा. V1, S36, कण्व-2) आणि पाण्याच्या पाळीनुसार प्रत्यक्ष उत्पादनात फरक पडू शकतो.'
  },
  'Always confirm with your local Sericulture Extension Officer before procuring commercial layings.': {
    hi: 'व्यावसायिक रेशम अंडे (DFLs) खरीदने से पहले हमेशा अपने स्थानीय रेशम विस्तार अधिकारी (SEO) से पुष्टि करें।',
    kn: 'ವಾಣಿಜ್ಯಿಕ ಮೊಟ್ಟೆಗಳನ್ನು (DFLs) ಖರೀದಿಸುವ ಮುನ್ನ ಯಾವಾಗಲೂ ನಿಮ್ಮ ಸ್ಥಳೀಯ ರೇಷ್ಮೆ ವಿಸ್ತರಣಾಧಿಕಾರಿಗಳಿಂದ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
    mr: 'व्यावसायिक रेशीम अंडी (DFLs) खरेदी करण्यापूर्वी नेहमी स्थानिक रेशीम विस्तार अधिकाऱ्यांचा सल्ला घ्या.'
  },
  'Model is trained on benchmark parameters and provides decision support approximations.': {
    hi: 'मॉडल बेंचमार्क मापदंडों पर प्रशिक्षित है और निर्णय समर्थन अनुमान प्रदान करता है।',
    kn: 'ಮಾದರಿಯನ್ನು ಬೆಂಚ್‌ಮಾರ್ಕ್ ನಿಯತಾಂಕಗಳ ಮೇಲೆ ತರಬೇತಿಗೊಳಿಸಲಾಗಿದೆ ಮತ್ತು ನಿರ್ಧಾರ ಬೆಂಬಲ ಅಂದಾಜುಗಳನ್ನು ನೀಡುತ್ತದೆ.',
    mr: 'मॉडेल बेंचमार्क निकषांवर प्रशिक्षित आहे आणि निर्णय साहाय्य अंदाज प्रदान करते.'
  },

  // Missing Information
  'Available fresh mulberry leaf quantity (kg) for the 25-30 day rearing cycle.': {
    hi: '25-30 दिन के पालन चक्र के लिए उपलब्ध ताज़ा शहतूत पत्ती की मात्रा (kg)।',
    kn: '25-30 ದಿನಗಳ ಸಾಕಣೆ ಅವಧಿಗೆ ಲಭ್ಯವಿರುವ ತಾಜಾ ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಗಳ ಪ್ರಮಾಣ (kg).',
    mr: '25-30 दिवसांच्या संगोपन कालावधीसाठी उपलब्ध ताज्या तुतीच्या पाल्याचे प्रमाण (kg).'
  },
  'Total rearing bed floor / tray space (sq ft).': {
    hi: 'कुल रेशमकीट पालन बेड / ट्रे का क्षेत्रफल (वर्ग फुट / sq ft)।',
    kn: 'ಒಟ್ಟು ಸಾಕಣೆ ಹಾಸಿಗೆ / ಟ್ರೇಗಳ ವಿಸ್ತೀರ್ಣ (ಚದರ ಅಡಿ / sq ft).',
    mr: 'एकूण संगोपन बेड / ट्रे ची जागा (चौरस फूट / sq ft).'
  },
  'Rearing room temperature (°C) or local farm climate.': {
    hi: 'पालन कक्ष का तापमान (°C) अथवा स्थानीय कृषि जलवायु।',
    kn: 'ಸಾಕಣೆ ಕೋಣೆಯ ತಾಪಮಾನ (°C) ಅಥವಾ ಸ್ಥಳೀಯ ಹವಾಮಾನ ಮಾಹಿತಿ.',
    mr: 'संगोपन खोलीचे तापमान (°C) किंवा स्थानिक हवामान.'
  },
  'Rearing bed space (sq ft) was not specified; capacity is calculated assuming adequate tray space.': {
    hi: 'ट्रे क्षेत्रफल (वर्ग फुट) नहीं दिया गया; क्षमता पर्याप्त जगह मानकर आंकी गई है।',
    kn: 'ಸಾಕಣೆ ಟ್ರೇ ವಿಸ್ತೀರ್ಣವನ್ನು ನಮೂದಿಸಿಲ್ಲ; ಸಾಕಾಗುವಷ್ಟು ಜಾಗವಿದೆ ಎಂದು ಪರಿಗಣಿಸಿ ಲೆಕ್ಕಹಾಕಲಾಗಿದೆ.',
    mr: 'ट्रेची जागा (sq ft) नमूद केलेली नाही; पुरेशी जागा गृहीत धरून क्षमता काढण्यात आली आहे.'
  },

  // Recommendation Status
  'Personalized Guidance Generated (Sericulture Rule-Based Model)': {
    hi: 'व्यक्तिगत पालन मार्गदर्शन तैयार (केंद्रीय रेशम बोर्ड नियम आधारित मॉडल)',
    kn: 'ವೈಯಕ್ತಿಕ ಸಾಕಣೆ ಮಾರ್ಗದರ್ಶನ ಸಿದ್ಧವಾಗಿದೆ (ನಿಯಮ-ಆಧಾರಿತ ಕೃಷಿ ಮಾದರಿ)',
    mr: 'वैयक्तिक संगोपन मार्गदर्शन तयार (केंद्रीय रेशीम मंडळ नियमांवर आधारित)'
  },
  'Insufficient Data for Personalized Rearing Guidance': {
    hi: 'मार्गदर्शन हेतु अपर्याप्त डेटा',
    kn: 'ಮಾರ್ಗದರ್ಶನಕ್ಕಾಗಿ ಅಪೂರ್ಣ ಮಾಹಿತಿ',
    mr: 'मार्गदर्शनासाठी अपुरा डेटा'
  },
  'Please provide at least your estimated available mulberry leaf quantity (kg).': {
    hi: 'कृपया कम से कम उपलब्ध ताज़ा शहतूत पत्ती की मात्रा (kg) दर्ज करें।',
    kn: 'ದಯವಿಟ್ಟು ಲಭ್ಯವಿರುವ ಅಂದಾಜು ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಯ ತೂಕವನ್ನು (kg) ನಮೂದಿಸಿ.',
    mr: 'कृपया उपलब्ध असलेल्या ताज्या पाल्याचे अंदाजे वजन (kg) प्रविष्ट करा.'
  },

  // Bottlenecks
  'Essential farm inputs are missing': {
    hi: 'महत्वपूर्ण कृषि इनपुट की कमी',
    kn: 'ಪ್ರಮುಖ ಕೃಷಿ ವಿವರಗಳು ಲಭ್ಯವಿಲ್ಲ',
    mr: 'महत्त्वाच्या शेती माहितीचा अभाव'
  },
  'Rearing Bed Space (Overcrowding Risk)': {
    hi: 'पालन ट्रे की सीमित जगह (भीड़/दबाव का खतरा)',
    kn: 'ಸಾಕಣೆ ಟ್ರೇ ಸ್ಥಳದ ಮಿತಿ (ದಟ್ಟಣೆಯ ಅಪಾಯ)',
    mr: 'संगोपन ट्रे ची मर्यादित जागा (गर्दीचा धोका)'
  },
  'Mulberry Leaf Availability': {
    hi: 'शहतूत पत्ती की उपलब्धता सीमा',
    kn: 'ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಗಳ ಲಭ್ಯತೆಯ ಮಿತಿ',
    mr: 'तुती पाल्याची उपलब्धता मर्यादा'
  },

  // Yield prediction
  'Trained Demonstration Model (Central Silk Board Benchmark)': {
    hi: 'प्रशिक्षित मॉडल (केंद्रीय रेशम बोर्ड बेंचमार्क)',
    kn: 'ತರಬೇತಿ ಪಡೆದ ಮಾದರಿ (ಕೇಂದ್ರೀಯ ರೇಷ್ಮೆ ಮಂಡಳಿ ಬೆಂಚ್‌ಮಾರ್ಕ್)',
    mr: 'प्रशिक्षित मॉडेल (केंद्रीय रेशीम मंडळ बेंचमार्क)'
  },
  'Random Forest Regressor': {
    hi: 'रैंडम फ़ॉरेस्ट रिग्रेसर (ML)',
    kn: 'ರಾಂಡಮ್ ಫಾರೆಸ್ಟ್ ರಿಗ್ರೆಸರ್ (ML)',
    mr: 'ರँಡಮ್ ಫಾರೆಸ್ಟ್ ರಿಗ್ರೆಸರ್ (ML)'
  },
  'kg fresh green cocoons': {
    hi: 'किलो ताज़ा हरे कोकून',
    kn: 'ಕೆಜಿ ತಾಜಾ ಹಸಿರು ಗೂಡುಗಳು',
    mr: 'किलो ताजे हिरवे रेशीम कोष'
  },
  'DEMO MODEL — This estimate uses sample data and has not been validated on real sericulture farms.': {
    hi: 'डेमो मॉडल — यह अनुमान नमूना डेटा पर आधारित है और वास्तविक रेशम फार्मों पर मान्य नहीं है।',
    kn: 'ಡೆಮೊ ಮಾದರಿ — ಈ ಅಂದಾಜು ಮಾದರಿ ದತ್ತಾಂಶವನ್ನು ಆಧರಿಸಿದೆ ಮತ್ತು ನೈಜ ಕೃಷಿ ಭೂಮಿಯಲ್ಲಿ ಪರೀಕ್ಷಿಸಲ್ಪಟ್ಟಿಲ್ಲ.',
    mr: 'डेमो मॉडेल — हा अंदाज नमुना डेटावर आधारित असून प्रत्यक्ष रेशीम शेतांवर प्रमाणित नाही.'
  },
  'DEMO MODEL — This estimate uses sample data and has not been validated for real-world sericulture decisions.': {
    hi: 'डेमो मॉडल — यह अनुमान नमूना डेटा पर आधारित है और वास्तविक रेशम निर्णयों के लिए प्रमाणित नहीं है।',
    kn: 'ಡೆಮೊ ಮಾದರಿ — ಈ ಅಂದಾಜು ಮಾದರಿ ದತ್ತಾಂಶವನ್ನು ಆಧರಿಸಿದೆ ಮತ್ತು ನೈಜ ನಿರ್ಧಾರಗಳಿಗೆ ಪರೀಕ್ಷಿಸಲ್ಪಟ್ಟಿಲ್ಲ.',
    mr: 'डेमो मॉडेल — हा अंदाज नमुना डेटावर आधारित असून प्रत्यक्ष निर्णयांसाठी प्रमाणित नाही.'
  },

  // Leaf Analysis
  'Excess Green Index (ExG) is positive, indicating vigorous green leaf reflectance.': {
    hi: 'एक्सेस ग्रीन इंडेक्स (ExG) सकारात्मक है, जो पत्ती में स्वस्थ व गहरे हरे रंग को दर्शाता है।',
    kn: 'ಎಕ್ಸೆಸ್ ಗ್ರೀನ್ ಇಂಡೆಕ್ಸ್ (ExG) ಸಕಾರಾತ್ಮಕವಾಗಿದ್ದು, ಎಲೆಯಲ್ಲಿನ ಆರೋಗ್ಯಕರ ಹಸಿರು ಬಣ್ಣವನ್ನು ಸೂಚಿಸುತ್ತದೆ.',
    mr: 'अॅक्सेस ग्रीन इंडेक्स (ExG) पॉझिटिव्ह आहे, जे पानाचा उत्तम हिरवेगारपणा दर्शवते.'
  },
  'Excess Green Index is low or neutral, suggesting chlorosis, desiccation, or notable non-leaf background.': {
    hi: 'एक्सेस ग्रीन इंडेक्स कम या तटस्थ है, जो पत्ती में पीलापन, सूखापन या गैर-पत्ती पृष्ठभूमि दर्शाता है।',
    kn: 'ಎಕ್ಸೆಸ್ ಗ್ರೀನ್ ಇಂಡೆಕ್ಸ್ ಕಡಿಮೆಯಿದ್ದು, ಎಲೆಯಲ್ಲಿ ಹಳದಿ ಬಣ್ಣ, ಒಣಗುವಿಕೆ ಅಥವಾ ಹಿನ್ನೆಲೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ.',
    mr: 'अॅक्सेस ग्रीन इंडेक्स कमी किंवा तटस्थ आहे, जे पानावरील पिवळेपणा किंवा सुकलेपण दर्शवते.'
  },
  'A reliable sericulture rearing plan cannot be generated without knowing available leaf biomass.': {
    hi: 'उपलब्ध शहतूत पत्ती की जानकारी के बिना विश्वसनीय पालन योजना नहीं बनाई जा सकती।',
    kn: 'ಲಭ್ಯವಿರುವ ಎಲೆಯ ಪ್ರಮಾಣವಿಲ್ಲದೆ ವಿಶ್ವಾಸಾರ್ಹ ರೇಷ್ಮೆ ಕೃಷಿ ಯೋಜನೆಯನ್ನು ರೂಪಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.',
    mr: 'उपलब्ध तुती पाल्याच्या प्रमाणाशिवाय खात्रीशीर संगोपन योजना तयार करणे अशक्य आहे.'
  },
  'Silkworm larvae consume approximately 85% of their total lifelong leaf intake during the 5th instar alone.': {
    hi: 'रेशमकीट अपने जीवनकाल के कुल पत्ती भोजन का लगभग 85% केवल 5वें चरण (अंतिम सप्ताह) में खाते हैं।',
    kn: 'ರೇಷ್ಮೆ ಹುಳುಗಳು ತಮ್ಮ ಜೀವಿತಾವಧಿಯ ಒಟ್ಟು ಆಹಾರದ ಸುಮಾರು 85% ಎಲೆಗಳನ್ನು 5ನೇ ಹಂತದಲ್ಲೇ ಸೇವಿಸುತ್ತವೆ.',
    mr: 'रेशीम कीटक आपल्या संपूर्ण आयुष्यातील पाल्याच्या सुमारे 85% पाला एकट्या 5 व्या अवस्थेत खातात.'
  },
  'Underfeeding due to leaf shortage causes flacherie disease, non-spinning larvae, and crop failure.': {
    hi: 'पत्तियों की कमी से कुपोषण के कारण फ्लेचरी रोग होता है, कीड़े कोकून नहीं बना पाते और फसल नष्ट हो जाती है।',
    kn: 'ಆಹಾರದ ಕೊರತೆಯಿಂದ ಫ್ಲಾಚರಿ ರೋಗ ಹರಡುತ್ತದೆ, ಹುಳುಗಳು ಗೂಡು ಕಟ್ಟುವುದಿಲ್ಲ ಮತ್ತು ಬೆಳೆ ನಷ್ಟವಾಗುತ್ತದೆ.',
    mr: 'पाल्याच्या कमतरतेमुळे कीटकांना फ्लेचरी रोग होतो, ते कोष बांधत नाहीत आणि पिकाचे प्रचंड नुकसान होते.'
  },

  // Breed names translation helper
  'Crossbreed (PM x CSR2)': {
    hi: 'क्रॉसब्रीड (PM x CSR2)',
    kn: 'ಮಿಶ್ರತಳಿ (ಪಿಎಂ x ಸಿಎಸ್ಆರ್2)',
    mr: 'क्रॉसब्रीड (PM x CSR2)'
  },
  'Bivoltine (CSR2 x CSR4)': {
    hi: 'बायवोल्टाइन (CSR2 x CSR4)',
    kn: 'ಬೈವೋಲ್ಟೈನ್ (ಸಿಎಸ್ಆರ್2 x ಸಿಎಸ್ಆರ್4)',
    mr: 'बायव्होल्टाइन (CSR2 x CSR4)'
  },
  'Multivoltine (Pure Mysore)': {
    hi: 'मल्टीवोल्टाइन (प्योर मैसूर)',
    kn: 'ಮಲ್ಟಿವೋಲ್ಟೈನ್ (ಪ್ಯೂರ್ ಮೈಸೂರು)',
    mr: 'मल्टीव्होल्टाइन (प्युअर म्हैसूर)'
  }
};

/**
 * Localizes a single string using exact matching or parameterized regex matching
 */
export function localizeBackendText(text, lang) {
  if (!text || typeof text !== 'string') return text;
  if (!lang || lang === 'en') return text;

  const trimmed = text.trim();

  // 1. Check exact match
  if (EXACT_MAPPINGS[trimmed] && EXACT_MAPPINGS[trimmed][lang]) {
    return EXACT_MAPPINGS[trimmed][lang];
  }

  // 2. Weather condition (case-insensitive)
  const lowerCondition = trimmed.toLowerCase();
  if (WEATHER_CONDITIONS[lowerCondition] && WEATHER_CONDITIONS[lowerCondition][lang]) {
    return WEATHER_CONDITIONS[lowerCondition][lang];
  }

  // 3. Compound string handling (e.g. "; " joined notes)
  if (trimmed.includes('; ')) {
    const parts = trimmed.split('; ');
    return parts.map((p) => localizeBackendText(p, lang)).join('; ');
  }

  // 4. Dynamic Regex Matches with number preservation:

  // Observation: High chlorophyll green surface coverage (X%)
  let m = trimmed.match(/High chlorophyll green surface coverage \((\d+(?:\.\d+)?%)\)\. The sample predominantly reflects healthy vegetative wavelengths\./i);
  if (m) {
    const pct = m[1];
    if (lang === 'hi') return `उच्च क्लोरोफिल हरा कवरेज (${pct})। पत्ती में स्वस्थ वानस्पतिक तरंगदैर्ध्य की प्रधानता है।`;
    if (lang === 'kn') return `ಹೆಚ್ಚಿನ ಕ್ಲೋರೊಫಿಲ್ ಹಸಿರು ವಿಸ್ತೀರ್ಣ (${pct}). ಎಲೆಯು ಆರೋಗ್ಯಕರ ಹಸಿರು ವರ್ಣವನ್ನು ಪ್ರತಿಬಿಂಬಿಸುತ್ತದೆ.`;
    if (lang === 'mr') return `उत्तम क्लोरोफिल हिरवे कव्हरेज (${pct}). पानामध्ये निरोगी वनस्पती लहरींचे प्रमाण उत्तम आहे.`;
  }

  // Observation: Moderate green surface coverage (X%). Substantial presence of non-green hues (Y%) detected.
  m = trimmed.match(/Moderate green surface coverage \((\d+(?:\.\d+)?%)\)\. Substantial presence of non-green hues \((\d+(?:\.\d+)?%)\) detected\./i);
  if (m) {
    const [_, gPct, ngPct] = m;
    if (lang === 'hi') return `मध्यम हरा कवरेज (${gPct})। पत्ती में गैर-हरे रंग (${ngPct}) की उल्लेखनीय उपस्थिति दर्ज की गई।`;
    if (lang === 'kn') return `ಮಧ್ಯಮ ಹಸಿರು ವಿಸ್ತೀರ್ಣ (${gPct}). ಎಲೆಯಲ್ಲಿ ಇತರ ಬಣ್ಣಗಳ ಅಂಶ (${ngPct}) ಗಮನಾರ್ಹವಾಗಿದೆ.`;
    if (lang === 'mr') return `मध्यम हिरवे कव्हरेज (${gPct}). पानावर इतर छटांचे प्रमाण (${ngPct}) आढळून आले.`;
  }

  // Observation: Low green coverage (X%). Strong presence of yellow, brown, or background pixels (Y%).
  m = trimmed.match(/Low green coverage \((\d+(?:\.\d+)?%)\)\. Strong presence of yellow, brown, or background pixels \((\d+(?:\.\d+)?%)\)\./i);
  if (m) {
    const [_, gPct, ngPct] = m;
    if (lang === 'hi') return `कम हरा कवरेज (${gPct})। पत्ती में पीले, भूरे या पृष्ठभूमि पिक्सल (${ngPct}) की अधिकता है।`;
    if (lang === 'kn') return `ಕಡಿಮೆ ಹಸಿರು ವಿಸ್ತೀರ್ಣ (${gPct}). ಹಳದಿ, ಕಂದು ಅಥವಾ ಹಿನ್ನೆಲೆಯ ಅಂಶ (${ngPct}) ಹೆಚ್ಚಾಗಿದೆ.`;
    if (lang === 'mr') return `कमी हिरवे कव्हरेज (${gPct}). पिवळे, तपकिरी किंवा इतर भाग (${ngPct}) अधिक आहे.`;
  }

  // Observation: Average color balance
  m = trimmed.match(/Average color balance: R=(\d+(?:\.\d+)?), G=(\d+(?:\.\d+)?), B=(\d+(?:\.\d+)?) with HSV Hue center at (\d+(?:\.\d+)?)[°度]?\./i);
  if (m) {
    const [_, r, g, b, h] = m;
    if (lang === 'hi') return `औसत वर्ण संतुलन: R=${r}, G=${g}, B=${b} तथा HSV रंग कोण ${h}° पर केंद्रित।`;
    if (lang === 'kn') return `ಸರಾಸರಿ ಬಣ್ಣ ಸಮತೋಲನ: R=${r}, G=${g}, B=${b} ಮತ್ತು HSV ಬಣ್ಣದ ಕೋನ ${h}°.`;
    if (lang === 'mr') return `सरासरी रंग संतुलन: R=${r}, G=${g}, B=${b} आणि HSV रंग केंद्र ${h}° वर.`;
  }

  // Temperature evaluations from climate_service.py:
  // 1. optimal rearing range (23°C - 28°C)
  m = trimmed.match(/([\d.]+)°C is within the optimal rearing range \(23°C - 28°C\)\./i);
  if (m) {
    const temp = m[1];
    if (lang === 'hi') return `${temp}°C रेशमकीट पालन के लिए आदर्श सीमा (23°C - 28°C) के भीतर है।`;
    if (lang === 'kn') return `${temp}°C ರೇಷ್ಮೆ ಹುಳು ಸಾಕಣೆಯ ಸೂಕ್ತ ಮಿತಿಯಲ್ಲಿದೆ (23°C - 28°C).`;
    if (lang === 'mr') return `${temp}°C रेशीम कीटक संगोपनासाठी आदर्श मर्यादेत (23°C - 28°C) आहे.`;
  }

  // 2. slightly cool
  m = trimmed.match(/([\d.]+)°C is slightly cool\. Silkworm feeding activity may slow\./i);
  if (m) {
    const temp = m[1];
    if (lang === 'hi') return `${temp}°C थोड़ा ठंडा है। रेशमकीटों की भोजन गतिविधि धीमी हो सकती है।`;
    if (lang === 'kn') return `${temp}°C ಸ್ವಲ್ಪ ತಂಪಾಗಿದೆ. ರೇಷ್ಮೆ ಹುಳುಗಳ ಆಹಾರ ಸೇವನೆ ನಿಧಾನವಾಗಬಹುದು.`;
    if (lang === 'mr') return `${temp}°C थोडे थंड आहे. अळ्यांचा पाला खाण्याचा वेग मंदावू शकतो.`;
  }

  // 3. significantly below optimal threshold
  m = trimmed.match(/([\d.]+)°C is significantly below optimal threshold\. Larval growth will be retarded\./i);
  if (m) {
    const temp = m[1];
    if (lang === 'hi') return `${temp}°C आदर्श सीमा से काफी कम है। रेशमकीटों की वृद्धि रुक सकती है।`;
    if (lang === 'kn') return `${temp}°C ಸಾಮಾನ್ಯಕ್ಕಿಂತ ತೀರಾ ಕಡಿಮೆಯಿದೆ. ಹುಳುಗಳ ಬೆಳವಣಿಗೆ ಕುಂಠಿತಗೊಳ್ಳಬಹುದು.`;
    if (lang === 'mr') return `${temp}°C आदर्श मर्यादेपेक्षा खूपच कमी आहे. अळ्यांची वाढ खुंटू शकते.`;
  }

  // 4. elevated
  m = trimmed.match(/([\d.]+)°C is elevated\. Thermal stress may begin to affect late-age larvae\./i);
  if (m) {
    const temp = m[1];
    if (lang === 'hi') return `${temp}°C अधिक है। बड़े कीड़ों पर गर्मी का तनाव पड़ सकता है।`;
    if (lang === 'kn') return `${temp}°C ಹೆಚ್ಚಾಗಿದೆ. ದೊಡ್ಡ ಹುಳುಗಳ ಮೇಲೆ ಉಷ್ಣತೆಯ ಒತ್ತಡ ಉಂಟಾಗಬಹುದು.`;
    if (lang === 'mr') return `${temp}°C जास्त आहे. मोठ्या अळ्यांवर उष्णतेचा ताण येऊ शकतो.`;
  }

  // 5. critical threshold
  m = trimmed.match(/([\d.]+)°C exceeds critical threshold \(31°C\+\)\. High risk of flacherie \/ grasserie diseases\./i);
  if (m) {
    const temp = m[1];
    if (lang === 'hi') return `${temp}°C संकट सीमा (31°C+) से अधिक है। फ्लेचरी व ग्रासरी रोगों का अत्यधिक जोखिम है।`;
    if (lang === 'kn') return `${temp}°C ಗಂಭೀರ ಮಿತಿಯನ್ನು (31°C+) ಮೀರಿದೆ. ಫ್ಲಾಚರಿ ಮತ್ತು ಗ್ರಾಸರಿ ರೋಗಗಳ ಹೆಚ್ಚಿನ ಅಪಾಯವಿದೆ.`;
    if (lang === 'mr') return `${temp}°C धोकादायक मर्यादेपेक्षा (31°C+) जास्त आहे. फ्लेचरी व ग्रासरी रोगांची मोठी भीती आहे.`;
  }

  // Humidity evaluations from climate_service.py:
  // 1. ideal humidity
  m = trimmed.match(/([\d.]+)% RH is ideal for silkworm rearing \(preserves leaf moisture and supports healthy molting\)\./i);
  if (m) {
    const hum = m[1];
    if (lang === 'hi') return `${hum}% RH रेशमकीट पालन हेतु आदर्श है (पत्तियों की ताजगी व मोल्टिंग में सहायक)।`;
    if (lang === 'kn') return `${hum}% RH ರೇಷ್ಮೆ ಸಾಕಣೆಗೆ ಸೂಕ್ತವಾಗಿದೆ (ಎಲೆಯ ತೇವಾಂಶ ಉಳಿಸಿ, ಪೊರೆ ಕಳಚಲು ಸಹಕಾರಿ).`;
    if (lang === 'mr') return `${hum}% RH रेशीम संगोपनासाठी आदर्श आहे (पानांमधील ओलावा टिकून राहतो व कात टाकण्यास मदत होते).`;
  }

  // 2. too dry
  m = trimmed.match(/([\d.]+)% RH is too dry\. Mulberry leaves will wither and dry out within 1-2 hours\./i);
  if (m) {
    const hum = m[1];
    if (lang === 'hi') return `${hum}% RH बहुत सूखा है। शहतूत के पत्ते 1-2 घंटे में सूखकर मुरझा जाएंगे।`;
    if (lang === 'kn') return `${hum}% RH ತೀರಾ ಒಣಗಿದೆ. ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಗಳು 1-2 ಗಂಟೆಗಳಲ್ಲಿ ಒಣಗಿ ಬಾಡುತ್ತವೆ.`;
    if (lang === 'mr') return `${hum}% RH अतिशय कोरडे आहे. तुतीची पाने 1-2 तासांत कोमेजून सुकतील.`;
  }

  // 3. marginally dry
  m = trimmed.match(/([\d.]+)% RH is marginally dry for chawki \(young age\) rearing, though acceptable for 5th instar\./i);
  if (m) {
    const hum = m[1];
    if (lang === 'hi') return `${hum}% RH चाकी (छोटे कीड़ों) के लिए कुछ सूखा है, हालांकि 5वें चरण के लिए स्वीकार्य है।`;
    if (lang === 'kn') return `${hum}% RH ಚಾಕಿ ಸಾಕಣೆಗೆ ಕೊಂಚ ಒಣಗಿದೆ, ಆದರೆ 5ನೇ ಹಂತದ ಹುಳುಗಳಿಗೆ ಸರಿಹೊಂದುತ್ತದೆ.`;
    if (lang === 'mr') return `${hum}% RH चाकी अळ्यांसाठी थोडे कोरडे आहे, तरीही 5 व्या टप्प्यासाठी चालू शकते.`;
  }

  // 4. excessively high
  m = trimmed.match(/([\d.]+)% RH is excessively high \(>85%\)\. Damp beds encourage pathogenic fungal and bacterial proliferation\./i);
  if (m) {
    const hum = m[1];
    if (lang === 'hi') return `${hum}% RH अत्यधिक अधिक है (>85%)। नम ट्रे में फफूंद व जीवाणु जनित रोगों का फैलाव होता है।`;
    if (lang === 'kn') return `${hum}% RH ಅತಿಯಾಗಿ ಹೆಚ್ಚಾಗಿದೆ (>85%). ಒದ್ದೆ ಟ್ರೇಗಳಲ್ಲಿ ಶಿಲೀಂಧ್ರ ಹಾಗೂ ಬ್ಯಾಕ್ಟೀರಿಯಾ ರೋಗಗಳು ಹರಡುತ್ತವೆ.`;
    if (lang === 'mr') return `${hum}% RH खूपच जास्त आहे (>85%)। दमट ट्रेमध्ये बुरशी व जिवाणूजन्य रोगांचा प्रादुर्भाव वाढतो.`;
  }

  // Why Step: Leaf Biomass
  m = trimmed.match(/Leaf Biomass: With (\d+(?:\.\d+)?) kg of fresh mulberry leaves, and a standard feed requirement of ([\d.]+) kg per DFL across 5 instars, leaf allowance supports up to (\d+) DFLs\./i);
  if (m) {
    const [_, leafKg, reqKg, dfls] = m;
    if (lang === 'hi') return `पत्ती बायोमास: ${leafKg} किलो ताज़ा शहतूत पत्तियों और 5 चरणों में प्रति DFL ${reqKg} किलो की मानक आवश्यकता के आधार पर, यह पत्ती ${dfls} DFLs तक पालन का समर्थन करती है।`;
    if (lang === 'kn') return `ಎಲೆಯ ಪ್ರಮಾಣ: ${leafKg} ಕೆಜಿ ತಾಜಾ ಹಿಪ್ಪುನೇರಳೆ ಎಲೆಗಳು ಮತ್ತು 5 ಹಂತಗಳಲ್ಲಿ ಪ್ರತಿ ಡಿಎಫ್‌ಎಲ್‌ಗೆ ${reqKg} ಕೆಜಿ ಅಗತ್ಯವಿರುವುದರಿಂದ, ಈ ಎಲೆಯು ${dfls} DFLs ಸಾಕಣೆಗೆ ಸಾಕಾಗುತ್ತದೆ.`;
    if (lang === 'mr') return `पाला बायोमास: ${leafKg} किलो ताज्या पाल्यासह आणि 5 टप्प्यांत प्रति DFL ${reqKg} किलोच्या गरजेनुसार, हा पाला ${dfls} DFLs संगोपनास पुरेसा आहे.`;
  }

  // Why Step: Bed Space specified
  m = trimmed.match(/Bed Space: With (\d+(?:\.\d+)?) sq ft of rearing tray floor space, and ([\d.]+) sq ft required per DFL in late age \(5th instar\), your tray capacity supports up to (\d+) DFLs\./i);
  if (m) {
    const [_, space, reqSpace, dfls] = m;
    if (lang === 'hi') return `ट्रे क्षेत्रफल: ${space} वर्ग फुट ट्रे स्थान और 5वें चरण में प्रति DFL ${reqSpace} वर्ग फुट की आवश्यकता के अनुसार, ट्रे क्षमता ${dfls} DFLs का समर्थन करती है।`;
    if (lang === 'kn') return `ಸಾಕಣೆ ಜಾಗ: ${space} ಚದರ ಅಡಿ ಟ್ರೇ ವಿಸ್ತೀರ್ಣ ಮತ್ತು 5ನೇ ಹಂತದಲ್ಲಿ ಪ್ರತಿ ಡಿಎಫ್‌ಎಲ್‌ಗೆ ${reqSpace} ಚದರ ಅಡಿ ಅಗತ್ಯವಿರುವುದರಿಂದ, ನಿಮ್ಮ ಟ್ರೇ ಸಾಮರ್ಥ್ಯವು ${dfls} DFLs ಗೆ ಸೂಕ್ತವಾಗಿದೆ.`;
    if (lang === 'mr') return `ट्रे जागा: ${space} चौरस फूट ट्रे जागा आणि 5 व्या टप्प्यात प्रति DFL ${reqSpace} चौ. फुटांच्या गरजेनुसार, ट्रे क्षमता ${dfls} DFLs पर्यंत आधार देते.`;
  }

  // Why Step: Bed Space NOT specified
  m = trimmed.match(/Bed Space: Not specified\. To rear (\d+) DFLs safely, you will need approximately (\d+(?:\.\d+)?) sq ft of clean rearing trays during the 5th instar\./i);
  if (m) {
    const [_, dfls, neededSpace] = m;
    if (lang === 'hi') return `ट्रे क्षेत्रफल: निर्दिष्ट नहीं। ${dfls} DFLs को सुरक्षित पालने के लिए 5वें चरण में लगभग ${neededSpace} वर्ग फुट स्वच्छ ट्रे स्थान की आवश्यकता होगी।`;
    if (lang === 'kn') return `ಸಾಕಣೆ ಜಾಗ: ನಮೂದಿಸಿಲ್ಲ. ${dfls} DFLs ಹುಳುಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಸಾಕಲು 5ನೇ ಹಂತದಲ್ಲಿ ಸುಮಾರು ${neededSpace} ಚದರ ಅಡಿ ಸ್ವಚ್ಛ ಟ್ರೇ ಜಾಗ ಬೇಕಾಗುತ್ತದೆ.`;
    if (lang === 'mr') return `ट्रे जागा: नमूद केलेली नाही. ${dfls} DFLs सुरक्षितपणे वाढवण्यासाठी 5 व्या टप्प्यात सुमारे ${neededSpace} चौ. फूट स्वच्छ ट्रेची जागा लागेल.`;
  }

  // Why Step: Bottleneck rearing space
  m = trimmed.match(/Bottleneck Analysis: Your rearing space \((\d+(?:\.\d+)?) sq ft\) is the limiting constraint\. Overcrowding silkworms leads to microclimate overheating, injury, and grasserie disease\./i);
  if (m) {
    const space = m[1];
    if (lang === 'hi') return `बाधा विश्लेषण: आपका ट्रे स्थान (${space} वर्ग फुट) मुख्य सीमा है। कीड़ों में अत्यधिक भीड़ से गर्मी, चोट और ग्रासरी रोग का खतरा रहता है।`;
    if (lang === 'kn') return `ವಿಶ್ಲೇಷಣೆ: ನಿಮ್ಮ ಸಾಕಣೆ ಸ್ಥಳವು (${space} ಚದರ ಅಡಿ) ಮುಖ್ಯ ಮಿತಿಯಾಗಿದೆ. ಹುಳುಗಳ ದಟ್ಟಣೆಯು ಉಷ್ಣತೆ, ಗಾಯ ಮತ್ತು ಗ್ರಾಸರಿ ರೋಗಕ್ಕೆ ಕಾರಣವಾಗುತ್ತದೆ.`;
    if (lang === 'mr') return `अडथळा विश्लेषण: तुमची ट्रेची जागा (${space} चौ. फूट) मुख्य मर्यादा आहे. अळ्यांच्या गर्दीमुळे उष्णता, इजा आणि ग्रासरी रोगाचा धोका उद्भवतो.`;
  }

  // Why Step: Bottleneck leaf quantity
  m = trimmed.match(/Bottleneck Analysis: Leaf quantity \((\d+(?:\.\d+)?) kg\) is the limiting factor\. Your tray space could accommodate more, but leaf supplies must not be stretched thin\./i);
  if (m) {
    const leaf = m[1];
    if (lang === 'hi') return `बाधा विश्लेषण: पत्ती की मात्रा (${leaf} किलो) मुख्य सीमित कारक है। आपके पास जगह अधिक है, लेकिन पत्ती कम होने से कीड़ों को भूखा न रखें।`;
    if (lang === 'kn') return `ವಿಶ್ಲೇಷಣೆ: ಎಲೆಯ ಪ್ರಮಾಣವು (${leaf} ಕೆಜಿ) ಸೀಮಿತಗೊಳಿಸುವ ಅಂಶವಾಗಿದೆ. ಜಾಗವಿದ್ದರೂ, ಎಲೆಗಳ ಕೊರತೆಯಾಗದಂತೆ ಎಚ್ಚರ ವಹಿಸಬೇಕು.`;
    if (lang === 'mr') return `अडथळा विश्लेषण: पाल्याचे प्रमाण (${leaf} किलो) मर्यादा घालणारा घटक आहे. ट्रेमध्ये जागा जास्त असली तरी पाला कमी पडू देऊ नये.`;
  }

  // Why Step: Thermal Stress Adjustment
  m = trimmed.match(/Thermal Stress Adjustment: Ambient temperature ([\d.]+)°C requires lower rearing density and extra ventilation\./i);
  if (m) {
    const temp = m[1];
    if (lang === 'hi') return `तापमान समायोजन: परिवेशी तापमान ${temp}°C के कारण ट्रे में कीड़ों का घनत्व कम रखें और हवा का प्रवाह बढ़ाएं।`;
    if (lang === 'kn') return `ತಾಪಮಾನ ಹೊಂದಾಣಿಕೆ: ಸುತ್ತಲಿನ ಉಷ್ಣಾಂಶ ${temp}°C ಇರುವುದರಿಂದ ಹುಳುಗಳ ದಟ್ಟಣೆ ಕಡಿಮೆ ಮಾಡಿ ಗಾಳಿಯಾಡುವಂತೆ ನೋಡಿಕೊಳ್ಳಿ.`;
    if (lang === 'mr') return `तापमान समायोजन: सभोवतालचे तापमान ${temp}°C असल्याने कीटकांची घनता कमी ठेवा व हवा खेळती ठेवा.`;
  }

  // Suggested Action: Limit your rearing to X DFLs, or expand tray bed racks by Y sq ft
  m = trimmed.match(/Limit your rearing to (\d+) DFLs, or expand tray bed racks by (\d+(?:\.\d+)?) sq ft to utilize your excess leaf\./i);
  if (m) {
    const [_, dfls, extraSpace] = m;
    if (lang === 'hi') return `अपना पालन ${dfls} DFLs तक सीमित रखें, अथवा अतिरिक्त पत्ती का उपयोग करने के लिए ट्रे क्षेत्र में ${extraSpace} वर्ग फुट की वृद्धि करें।`;
    if (lang === 'kn') return `ನಿಮ್ಮ ಸಾಕಣೆಯನ್ನು ${dfls} DFLs ಗೆ ಸೀಮಿತಗೊಳಿಸಿ, ಅಥವಾ ಹೆಚ್ಚುವರಿ ಎಲೆಯನ್ನು ಬಳಸಲು ಟ್ರೇ ಜಾಗವನ್ನು ${extraSpace} ಚದರ ಅಡಿ ವಿಸ್ತರಿಸಿ.`;
    if (lang === 'mr') return `आपले संगोपन ${dfls} DFLs पर्यंत मर्यादित ठेवा, किंवा जास्त पाला वापरण्यासाठी ट्रेची जागा ${extraSpace} चौ. फुटांनी वाढवा.`;
  }

  // Suggested Action: Procure X DFLs (Breed). Your Y sq ft tray space has comfortable margin.
  // Using greedy matching to correctly capture breeds with embedded parentheses e.g. "Crossbreed (PM x CSR2)"
  m = trimmed.match(/^Procure\s+(\d+)\s+DFLs\s+\((.+)\)\.\s+Your\s+([\d.]+)\s+sq\s+ft\s+tray\s+space\s+has\s+comfortable\s+margin\.?$/i);
  if (m) {
    const [_, dfls, breed, space] = m;
    const localizedBreed = EXACT_MAPPINGS[breed]?.[lang] || breed;
    if (lang === 'hi') return `${dfls} DFLs (${localizedBreed}) प्राप्त करें। आपके पास ${space} वर्ग फुट ट्रे की पर्याप्त जगह है।`;
    if (lang === 'kn') return `${dfls} DFLs (${localizedBreed}) ಪಡೆದುಕೊಳ್ಳಿ. ನಿಮ್ಮ ${space} ಚದರ ಅಡಿ ಟ್ರೇ ಜಾಗವು ಆರಾಮದಾಯಕವಾಗಿದೆ.`;
    if (lang === 'mr') return `${dfls} DFLs (${localizedBreed}) खरेदी करा. तुमच्या ${space} चौ. फूट जागेत भरपूर वाव आहे.`;
  }

  // Suggested Action: Procure up to X DFLs (Breed). Ensure at least Y sq ft tray space
  m = trimmed.match(/^Procure\s+up\s+to\s+(\d+)\s+DFLs\s+\((.+)\)\.\s+Ensure\s+at\s+least\s+([\d.]+)\s+sq\s+ft\s+tray\s+space\s+is\s+prepared\s+before\s+the\s+4th\s+instar\.?$/i);
  if (m) {
    const [_, dfls, breed, space] = m;
    const localizedBreed = EXACT_MAPPINGS[breed]?.[lang] || breed;
    if (lang === 'hi') return `अधिकतम ${dfls} DFLs (${localizedBreed}) प्राप्त करें। सुनिश्चित करें कि चौथे चरण से पहले कम से कम ${space} वर्ग फुट ट्रे तैयार हो।`;
    if (lang === 'kn') return `ಗರಿಷ್ಠ ${dfls} DFLs (${localizedBreed}) ಪಡೆಯಿರಿ. 4ನೇ ಹಂತದ ಮೊದಲು ಕನಿಷ್ಠ ${space} ಚದರ ಅಡಿ ಟ್ರೇ ಜಾಗ ಸಿದ್ಧವಾಗಿರುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.`;
    if (lang === 'mr') return `कमाल ${dfls} DFLs (${localizedBreed}) मिळवा. चौथ्या टप्प्यापूर्वी किमान ${space} चौ. फूट ट्रेची जागा तयार ठेवा.`;
  }

  // Climate Advisory: High temperature alert
  m = trimmed.match(/High temperature \(([\d.]+)°C\) alert: Reduced recommendation by ~15% to prevent bed heat buildup and flacherie\./i);
  if (m) {
    const temp = m[1];
    if (lang === 'hi') return `उच्च तापमान (${temp}°C) चेतावनी: ट्रे में गर्मी और फ्लेचरी बीमारी रोकने हेतु सिफारिश में ~15% की कमी की गई है।`;
    if (lang === 'kn') return `ಹೆಚ್ಚಿನ ತಾಪಮಾನ (${temp}°C) ಎಚ್ಚರಿಕೆ: ಬಿಸಿಲಿನ ತಾಪ ಮತ್ತು ಫ್ಲಾಚರಿ ರೋಗ ತಡೆಯಲು ಶಿಫಾರಸನ್ನು ~15% ರಷ್ಟು ಕಡಿಮೆ ಮಾಡಲಾಗಿದೆ.`;
    if (lang === 'mr') return `जास्त तापमान (${temp}°C) चेतावणी: ट्रेमधील उष्णता व फ्लेचरी रोग टाळण्यासाठी शिफारशीत ~15% कपात केली आहे.`;
  }

  // Climate Advisory: Cool temperature
  m = trimmed.match(/Cool temperature \(([\d.]+)°C\): Rearing duration will extend by 3-5 days\. Ensure leaf supply lasts longer\./i);
  if (m) {
    const temp = m[1];
    if (lang === 'hi') return `ठंडा तापमान (${temp}°C): पालन चक्र 3-5 दिन लंबा हो सकता है। सुनिश्चित करें कि पत्ती की आपूर्ति अधिक दिनों तक चले।`;
    if (lang === 'kn') return `ಕಡಿಮೆ ತಾಪಮಾನ (${temp}°C): ಸಾಕಣೆ ಅವಧಿ 3-5 ದಿನ ಹೆಚ್ಚಾಗಬಹುದು. ಎಲೆಗಳ ಪೂರೈಕೆ ದೀರ್ಘಕಾಲ ಇರುವಂತೆ ನೋಡಿಕೊಳ್ಳಿ.`;
    if (lang === 'mr') return `कमी तापमान (${temp}°C): संगोपन कालावधी 3-5 दिवसांनी वाढू शकतो. पाल्याचा पुरवठा जास्त दिवस पुरेल याची खात्री करा.`;
  }

  // Climate Advisory: Low humidity
  m = trimmed.match(/Low humidity \(([\d.]+)%\): Leaves will dry out fast\. Feed chopped leaves under paraffin paper in early instars\./i);
  if (m) {
    const hum = m[1];
    if (lang === 'hi') return `कम आर्द्रता (${hum}%): पत्ते जल्दी सूखेंगे। शुरुआती चरणों में कटे हुए पत्तों को पैराफिन पेपर के नीचे खिलाएं।`;
    if (lang === 'kn') return `ಕಡಿಮೆ ತೇವಾಂಶ (${hum}%): ಎಲೆಗಳು ಬೇಗನೆ ಒಣಗುತ್ತವೆ. ಆರಂಭಿಕ ಹಂತಗಳಲ್ಲಿ ಕತ್ತರಿಸಿದ ಎಲೆಗಳನ್ನು ಪ್ಯಾರಾಫಿನ್ ಕಾಗದದ ಕೆಳಗೆ ನೀಡಿ.`;
    if (lang === 'mr') return `कमी आर्द्रता (${hum}%): पाने लवकर सुकतील. सुरुवातीच्या टप्प्यात कापलेला पाला पॅराफिन कागदाखाली खायला द्या.`;
  }

  // Diagnostic Detection: DIAGNOSTIC DETECTION: Class (Pathogen) identified with X% confidence.
  m = trimmed.match(/^DIAGNOSTIC DETECTION:\s*(.+?)\s*\((.+?)\)\s*identified with\s*([\d.]+)%\s*confidence\.?$/i);
  if (m) {
    const [_, cls, pathogen, conf] = m;
    const locCls = EXACT_MAPPINGS[cls]?.[lang] || cls;
    const locPathogen = EXACT_MAPPINGS[pathogen]?.[lang] || pathogen;
    if (lang === 'hi') return `रोग निदान पहचान: ${locCls} (${locPathogen}) को ${conf}% सटीकता के साथ पहचाना गया।`;
    if (lang === 'kn') return `ರೋಗ ಪತ್ತೆ ಗುರುತಿಸುವಿಕೆ: ${locCls} (${locPathogen}) ಅನ್ನು ${conf}% ನಿಖರತೆಯೊಂದಿಗೆ ಗುರುತಿಸಲಾಗಿದೆ.`;
    if (lang === 'mr') return `रोग निदान ओळख: ${locCls} (${locPathogen}) ची ${conf}% अचूकतेने ओळख झाली.`;
  }

  // Feeding Advisory: FEEDING ADVISORY: ...
  m = trimmed.match(/^FEEDING ADVISORY:\s*(.+)$/i);
  if (m) {
    const adv = m[1].trim();
    const locAdv = EXACT_MAPPINGS[adv]?.[lang] || adv;
    if (lang === 'hi') return `आहार सलाह: ${locAdv}`;
    if (lang === 'kn') return `ಆಹಾರ ಸಲಹೆ: ${locAdv}`;
    if (lang === 'mr') return `आहार सल्ला: ${locAdv}`;
  }

  // Active Diagnostic Mode
  m = trimmed.match(/^ACTIVE DIAGNOSTIC MODE — 48-D SVM Classifier \(97\.2% Benchmark Accuracy\)\.\s*Diagnosed:\s*(.+?)\.?$/i);
  if (m) {
    const diag = m[1].trim();
    const locDiag = EXACT_MAPPINGS[diag]?.[lang] || diag;
    if (lang === 'hi') return `सक्रिय निदान मोड — 48-डी एसवीएम क्लासिफायर (97.2% बेंचमार्क सटीकता)। निदान: ${locDiag}`;
    if (lang === 'kn') return `ಸಕ್ರಿಯ ರೋಗ ಪತ್ತೆ ಮೋಡ್ — 48-D SVM ಮಾದರಿ (97.2% ನಿಖರತೆ). ರೋಗ ಪತ್ತೆ: ${locDiag}`;
    if (lang === 'mr') return `सक्रिय निदान मोड — 48-D SVM मॉडेल (97.2% अचूकता). निदान: ${locDiag}`;
  }

  // Spatial Localization (YOLOv8)
  m = trimmed.match(/^SPATIAL LOCALIZATION \(YOLOv8\):\s*Identified\s+(\d+)\s+candidate\s+foliar\s+lesion\s+region\(s\)\s+\[Dominant pattern:\s*(.+?),\s*peak confidence\s*([\d.]+)%\]\.?$/i);
  if (m) {
    const [_, count, dominant, conf] = m;
    if (lang === 'hi') return `स्थानिक पहचान (YOLOv8): पत्ती पर ${count} संभावित रोगग्रस्त क्षेत्र पहचाने गए [प्रमुख लक्षण: ${dominant}, उच्चतम विश्वास: ${conf}%]।`;
    if (lang === 'kn') return `ಪ್ರಾದೇಶಿಕ ಪತ್ತೆ (YOLOv8): ಎಲೆಯ ಮೇಲೆ ${count} ಸಂಭವನೀಯ ರೋಗದ ಪ್ರದೇಶಗಳು ಪತ್ತೆಯಾಗಿವೆ [ಪ್ರಮುಖ ಮಾದರಿ: ${dominant}, ಗರಿಷ್ಠ ನಿಖರತೆ: ${conf}%].`;
    if (lang === 'mr') return `स्थानिक ओळख (YOLOv8): पानावर ${count} संभाव्य रोगग्रस्त भाग आढळले [प्रमुख लक्षण: ${dominant}, कमाल अचूकता: ${conf}%].`;
  }

  // Spatial Localization (No lesions)
  if (trimmed.includes('No focal lesion clusters detected above confidence threshold')) {
    if (lang === 'hi') return 'स्थानिक पहचान (YOLOv8): कोई केंद्रित घाव या धब्बे नहीं मिले; संपूर्ण पत्ती का 48-डी एसवीएम द्वारा मूल्यांकन किया गया।';
    if (lang === 'kn') return 'ಪ್ರಾದೇಶಿಕ ಪತ್ತೆ (YOLOv8): ಯಾವುದೇ ಪ್ರತ್ಯೇಕ ರೋಗದ ಕಲೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ; ಸಂಪೂರ್ಣ ಎಲೆಯನ್ನು 48-D SVM ಮೂಲಕ ಮೌಲ್ಯಮಾಪನ ಮಾಡಲಾಗಿದೆ.';
    if (lang === 'mr') return 'स्थानिक ओळख (YOLOv8): कोणतेही केंद्रित डाग आढळले नाहीत; संपूर्ण पानाचे 48-D SVM द्वारे मूल्यांकन केले गेले.';
  }

  // Two-Stage ROI Validation
  m = trimmed.match(/^TWO-STAGE ROI VALIDATION:\s*Candidate region\(s\) classified by 48-D SVM\s*->\s*(.+)\.?$/i);
  if (m) {
    const rois = m[1];
    if (lang === 'hi') return `दो-चरणीय क्षेत्र सत्यापन: 48-डी एसवीएम द्वारा वर्गीकृत संभावित क्षेत्र -> ${rois}।`;
    if (lang === 'kn') return `ದ್ವಿ-ಹಂತದ ROI ಮೌಲ್ಯೀಕರಣ: 48-D SVM ನಿಂದ ವರ್ಗೀಕರಿಸಲಾದ ಸಂಭವನೀಯ ಪ್ರದೇಶಗಳು -> ${rois}.`;
    if (lang === 'mr') return `दोन-टप्प्यांची पडताळणी: 48-D SVM द्वारे वर्गीकृत केलेले भाग -> ${rois}.`;
  }

  // Surface Texture (LBP)
  m = trimmed.match(/^SURFACE TEXTURE \(LBP\):\s*(.+?)\s*\(Uniformity:\s*([\d.]+),\s*Roughness:\s*([\d.]+)\)\.?$/i);
  if (m) {
    const [_, interp, uni, rough] = m;
    if (lang === 'hi') return `सतह की बनावट (LBP): ${interp} (एकरूपता: ${uni}, खुरदरापन: ${rough})।`;
    if (lang === 'kn') return `ಮೇಲ್ಮೈ ವಿನ್ಯಾಸ (LBP): ${interp} (ಏಕರೂಪತೆ: ${uni}, ಒರಟುತನ: ${rough}).`;
    if (lang === 'mr') return `पृष्ठभागाची रचना (LBP): ${interp} (एकसारखेपणा: ${uni}, खडबडीतपणा: ${rough}).`;
  }

  // Leaf Morphology
  m = trimmed.match(/^LEAF MORPHOLOGY:\s*(.+?)\s*\(Solidity:\s*([\d.]+),\s*Compactness:\s*([\d.]+)\)\.?$/i);
  if (m) {
    const [_, interp, sol, comp] = m;
    if (lang === 'hi') return `पत्ती की आकृति विज्ञान: ${interp} (दृढ़ता: ${sol}, सघनता: ${comp})।`;
    if (lang === 'kn') return `ಎಲೆಯ ರಚನಾಶಾಸ್ತ್ರ: ${interp} (ದೃಢತೆ: ${sol}, ಸಾಂದ್ರತೆ: ${comp}).`;
    if (lang === 'mr') return `पानाचा आकार व रचना: ${interp} (घनता: ${sol}, सुसंबद्धता: ${comp}).`;
  }

  // Safe fallback: return original text if no match found
  return text;
}

/**
 * Localizes an array of backend strings
 */
export function localizeBackendArray(list, lang) {
  if (!Array.isArray(list)) return [];
  return list.map((item) => localizeBackendText(item, lang));
}
