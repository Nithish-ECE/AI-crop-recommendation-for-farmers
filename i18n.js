/**
 * CROP CARE – i18n Multi-Language Engine
 * Supports all 22 Indian languages
 */

const LANGUAGES = {
  en:   { name: 'English',             dir: 'ltr', font: 'Inter' },
  ta:   { name: 'தமிழ் (Tamil)',        dir: 'ltr', font: 'Noto Sans Tamil' },
  hi:   { name: 'हिन्दी (Hindi)',        dir: 'ltr', font: 'Noto Sans Devanagari' },
  te:   { name: 'తెలుగు (Telugu)',       dir: 'ltr', font: 'Noto Sans Telugu' },
  kn:   { name: 'ಕನ್ನಡ (Kannada)',      dir: 'ltr', font: 'Noto Sans Kannada' },
  ml:   { name: 'മലയാളം (Malayalam)',   dir: 'ltr', font: 'Noto Sans Malayalam' },
  bn:   { name: 'বাংলা (Bengali)',      dir: 'ltr', font: 'Noto Sans Bengali' },
  gu:   { name: 'ગુજરાતી (Gujarati)',   dir: 'ltr', font: 'Noto Sans Gujarati' },
  mr:   { name: 'मराठी (Marathi)',       dir: 'ltr', font: 'Noto Sans Devanagari' },
  pa:   { name: 'ਪੰਜਾਬੀ (Punjabi)',     dir: 'ltr', font: 'Noto Sans Gurmukhi' },
  or:   { name: 'ଓଡ଼ିଆ (Odia)',         dir: 'ltr', font: 'Noto Sans Oriya' },
  as:   { name: 'অসমীয়া (Assamese)',   dir: 'ltr', font: 'Noto Sans Bengali' },
  ur:   { name: 'اردو (Urdu)',          dir: 'rtl', font: 'Noto Nastaliq Urdu' },
  kok:  { name: 'कोंकणी (Konkani)',      dir: 'ltr', font: 'Noto Sans Devanagari' },
  sa:   { name: 'संस्कृत (Sanskrit)',    dir: 'ltr', font: 'Noto Sans Devanagari' },
  mni:  { name: 'মণিপুরী (Manipuri)',   dir: 'ltr', font: 'Noto Sans Bengali' },
  brx:  { name: 'बोडो (Bodo)',          dir: 'ltr', font: 'Noto Sans Devanagari' },
  doi:  { name: 'डोगरी (Dogri)',         dir: 'ltr', font: 'Noto Sans Devanagari' },
  ks:   { name: 'کٲشُر (Kashmiri)',     dir: 'rtl', font: 'Noto Nastaliq Urdu' },
  mai:  { name: 'मैथिली (Maithili)',    dir: 'ltr', font: 'Noto Sans Devanagari' },
  sat:  { name: 'ᱥᱟᱱᱛᱟᱲᱤ (Santali)',   dir: 'ltr', font: 'Noto Sans Ol Chiki' },
  ne:   { name: 'नेपाली (Nepali)',       dir: 'ltr', font: 'Noto Sans Devanagari' },
  sd:   { name: 'سنڌي (Sindhi)',        dir: 'rtl', font: 'Noto Nastaliq Urdu' },
};

/* ─ Translations dictionary ─ */
const TRANSLATIONS = {
  en: {
    // Navigation
    nav_home: 'Home', nav_dashboard: 'Dashboard', nav_crops: 'Crop Rec.',
    nav_fertilizer: 'Fertilizer', nav_disease: 'Disease', nav_schemes: 'Schemes',
    nav_market: 'Market', nav_calendar: 'Calendar', nav_weather: 'Weather',
    nav_experts: 'Experts', nav_login: 'Login', nav_logout: 'Logout',
    nav_register: 'Register',
    // Auth
    login_title: 'Welcome Back', login_sub: 'Sign in to your Crop Care account',
    tab_mobile: 'Mobile OTP', tab_email: 'Email', tab_google: 'Google', tab_guest: 'Guest',
    lbl_mobile: 'Mobile Number', lbl_email: 'Email Address', lbl_password: 'Password',
    lbl_otp: 'Enter OTP', btn_send_otp: 'Send OTP', btn_verify_otp: 'Verify OTP',
    btn_login: 'Login', btn_google: 'Continue with Google', btn_guest: 'Continue as Guest',
    btn_register: 'Create Account', lbl_name: 'Full Name', lbl_age: 'Age',
    lbl_gender: 'Gender', lbl_state: 'State', lbl_district: 'District',
    lbl_village: 'Village / Town', lbl_language: 'Preferred Language',
    reg_title: 'Create Farmer Profile', reg_sub: 'Tell us about yourself',
    // Dashboard
    dash_welcome: 'Welcome to Crop Care', dash_sub: 'Your smart agricultural companion',
    dash_select_state: 'Select Your State', dash_state_ph: '-- Select State --',
    dash_suitable_crops: 'Suitable Crops', dash_season: 'Best Season',
    dash_water: 'Water Requirement', dash_soil: 'Soil Type',
    dash_yield: 'Expected Yield', dash_weather: 'Current Weather',
    dash_rainfall: 'Rainfall Prediction', dash_tips: 'Crop Health Tips',
    // Common
    btn_submit: 'Submit', btn_back: 'Back', btn_next: 'Next',
    btn_view_details: 'View Details', btn_apply: 'Apply Now',
    btn_download: 'Download', btn_search: 'Search', btn_filter: 'Filter',
    lbl_loading: 'Loading...', lbl_no_data: 'No data available',
    lbl_last_updated: 'Last updated', lbl_per_kg: '₹ per kg',
    lbl_per_quintal: '₹ per quintal', lbl_per_ton: '₹ per ton',
    lbl_per_bag: '₹ per bag', lbl_ton_acre: 'Ton/Acre',
    lbl_litre_acre: 'Litres/Acre', lbl_kg_acre: 'Kg/Acre',
    // Crop Recommendation
    crop_title: 'Crop Recommendation', crop_sub: 'Find the best crop for your land',
    lbl_soil: 'Soil Type', lbl_season: 'Season',
    crop_result_title: 'Recommended Crops',
    lbl_alt_crops: 'Alternative Crops', lbl_expected_yield: 'Expected Yield',
    lbl_duration: 'Growing Duration', lbl_profit: 'Profit Estimation',
    lbl_water_req: 'Water Requirement', lbl_seed_qty: 'Seed Quantity',
    lbl_weeks: 'weeks', lbl_days: 'days',
    // Fertilizer
    fert_title: 'Fertilizer Recommendation', fert_sub: 'Optimal nutrients for your crop',
    tab_organic: 'Organic', tab_inorganic: 'Inorganic',
    lbl_qty_acre: 'Qty/Acre', lbl_method: 'Application Method',
    lbl_timing: 'Best Timing', lbl_current_yield: 'Current Yield',
    lbl_recommended: 'Recommended Practice', lbl_increase: 'Increase',
    // Disease
    disease_title: 'Disease Detection', disease_sub: 'Upload an image to diagnose your crop',
    lbl_upload_img: 'Upload Crop Image', lbl_drag_drop: 'Drag & drop or click to upload',
    lbl_supported: 'Supports JPG, PNG, WEBP (max 10MB)',
    lbl_analyzing: 'Analyzing image...', lbl_crop_name: 'Crop Name',
    lbl_disease_name: 'Disease Name', lbl_confidence: 'Confidence',
    lbl_symptoms: 'Symptoms', lbl_cause: 'Cause', lbl_severity: 'Severity',
    tab_organic_treat: 'Organic Treatment', tab_chem_treat: 'Chemical Treatment',
    lbl_prevention: 'Prevention Steps', lbl_nearby_expert: 'Nearby Expert',
    // Schemes
    schemes_title: 'Government Schemes', schemes_sub: 'Farmer welfare programs & subsidies',
    lbl_eligibility: 'Eligibility', lbl_documents: 'Required Documents',
    lbl_benefits: 'Benefits', lbl_last_date: 'Last Date',
    lbl_farmer_cat: 'Farmer Category', lbl_land_holding: 'Land Holding',
    // Market
    market_title: 'Market Price', market_sub: 'Live agricultural commodity prices',
    lbl_market: 'Market / Mandi', lbl_crop: 'Crop',
    lbl_current_price: 'Current Price', lbl_min_price: 'Min Price',
    lbl_max_price: 'Max Price', lbl_avg_price: 'Avg Price',
    lbl_trend: 'Price Trend', lbl_weekly_graph: 'Weekly Graph',
    // Calendar
    cal_title: 'Farming Calendar', cal_sub: 'Complete crop cultivation timeline',
    lbl_week: 'Week', lbl_land_prep: 'Land Preparation',
    lbl_sowing: 'Sowing', lbl_irrigation: 'Irrigation',
    lbl_fertilizer_app: 'Fertilizer Application', lbl_pest_control: 'Pest Control',
    lbl_harvest: 'Harvest', lbl_irr_schedule: 'Irrigation Schedule',
    lbl_fert_schedule: 'Fertilizer Schedule', lbl_pest_schedule: 'Pesticide Schedule',
    // Weather
    weather_title: 'Weather Forecast', weather_sub: 'Real-time weather & farming advisory',
    lbl_temp: 'Temperature', lbl_rainfall: 'Rainfall', lbl_humidity: 'Humidity',
    lbl_wind: 'Wind Speed', lbl_uv: 'UV Index', lbl_7day: '7-Day Forecast',
    lbl_farming_advice: 'Farming Advisory',
    // Experts
    experts_title: 'Agricultural Expert Contacts',
    experts_sub: 'Connect with nearby agricultural support',
    lbl_phone: 'Phone', lbl_email_addr: 'Email', lbl_address: 'Address',
    lbl_working_hours: 'Working Hours', lbl_map: 'Map Location',
    // Seasons
    season_kharif: 'Kharif', season_rabi: 'Rabi', season_zaid: 'Zaid',
    season_aadi: 'Aadi Pattam', season_purattasi: 'Purattasi Pattam',
    season_thai: 'Thai Pattam', season_chithirai: 'Chithirai Pattam',
    // Months
    mon_jan: 'January', mon_feb: 'February', mon_mar: 'March', mon_apr: 'April',
    mon_may: 'May', mon_jun: 'June', mon_jul: 'July', mon_aug: 'August',
    mon_sep: 'September', mon_oct: 'October', mon_nov: 'November', mon_dec: 'December',
    // Days
    day_sun: 'Sunday', day_mon: 'Monday', day_tue: 'Tuesday', day_wed: 'Wednesday',
    day_thu: 'Thursday', day_fri: 'Friday', day_sat: 'Saturday',
    // Units
    unit_kg: 'Kg', unit_ton: 'Ton', unit_litre: 'Litre', unit_acre: 'Acre',
    unit_hectare: 'Hectare', unit_quintal: 'Quintal',
    // Errors
    err_required: 'This field is required', err_invalid_mobile: 'Invalid mobile number',
    err_invalid_email: 'Invalid email address', err_invalid_otp: 'Invalid OTP',
    err_upload_size: 'File too large. Maximum size is 10MB.',
    err_upload_type: 'Invalid file type. Please upload JPG, PNG, or WEBP.',
    // Youth & Crop Varieties
    tab_ai_rec: 'AI Recommendation',
    tab_crop_directory: 'Crop Directory & Varieties',
    lbl_varieties: 'Popular Varieties',
    lbl_youth_friendly: 'Recommended for Youth',
    search_crops: 'Search crops or varieties...',
    filter_all_crops: 'All Crops',
    filter_youth: 'Youth Recommended Only',
    lbl_youth_tips: 'Why this is recommended for young generation',
  },
  ta: {
    nav_home: 'முகப்பு', nav_dashboard: 'டாஷ்போர்டு', nav_crops: 'பயிர் பரிந்துரை',
    nav_fertilizer: 'உரம்', nav_disease: 'நோய் கண்டறிதல்', nav_schemes: 'திட்டங்கள்',
    nav_market: 'சந்தை விலை', nav_calendar: 'விவசாய நாட்காட்டி',
    nav_weather: 'வானிலை', nav_experts: 'நிபுணர்கள்',
    nav_login: 'உள்நுழைவு', nav_logout: 'வெளியேறு', nav_register: 'பதிவு',
    login_title: 'மீண்டும் வரவேற்கிறோம்', login_sub: 'உங்கள் கிராப் கேர் கணக்கில் உள்நுழையவும்',
    tab_mobile: 'மொபைல் OTP', tab_email: 'மின்னஞ்சல்', tab_google: 'கூகுள்', tab_guest: 'விருந்தினர்',
    lbl_mobile: 'மொபைல் எண்', lbl_email: 'மின்னஞ்சல் முகவரி', lbl_password: 'கடவுச்சொல்',
    lbl_otp: 'OTP உள்ளிடவும்', btn_send_otp: 'OTP அனுப்பு', btn_verify_otp: 'OTP சரிபார்',
    btn_login: 'உள்நுழைவு', btn_google: 'கூகுள் மூலம் தொடரவும்', btn_guest: 'விருந்தினராக தொடரவும்',
    btn_register: 'கணக்கு உருவாக்கு', lbl_name: 'முழு பெயர்', lbl_age: 'வயது',
    lbl_gender: 'பாலினம்', lbl_state: 'மாநிலம்', lbl_district: 'மாவட்டம்',
    lbl_village: 'கிராமம் / நகரம்', lbl_language: 'விரும்பிய மொழி',
    reg_title: 'விவசாயி சுயவிவரம் உருவாக்கு', reg_sub: 'உங்களைப் பற்றி சொல்லுங்கள்',
    dash_welcome: 'கிராப் கேருக்கு வரவேற்கிறோம்', dash_sub: 'உங்கள் புத்திசாலி விவசாய துணை',
    dash_select_state: 'உங்கள் மாநிலத்தைத் தேர்ந்தெடுக்கவும்', dash_state_ph: '-- மாநிலம் தேர்ந்தெடு --',
    dash_suitable_crops: 'பொருத்தமான பயிர்கள்', dash_season: 'சிறந்த பருவம்',
    dash_water: 'நீர் தேவை', dash_soil: 'மண் வகை', dash_yield: 'எதிர்பார்க்கப்படும் மகசூல்',
    dash_weather: 'தற்போதைய வானிலை', dash_rainfall: 'மழை முன்னறிவிப்பு', dash_tips: 'பயிர் ஆரோக்கிய குறிப்புகள்',
    btn_submit: 'சமர்ப்பி', btn_back: 'திரும்பு', btn_next: 'அடுத்து',
    btn_view_details: 'விவரங்களை காண', btn_apply: 'இப்போது விண்ணப்பிக்கவும்',
    btn_download: 'பதிவிறக்கம்', btn_search: 'தேடு', btn_filter: 'வடிகட்டு',
    lbl_loading: 'ஏற்றுகிறது...', lbl_no_data: 'தரவு இல்லை',
    lbl_last_updated: 'கடைசியாக புதுப்பிக்கப்பட்டது',
    lbl_per_kg: '₹ கிலோவுக்கு', lbl_per_quintal: '₹ குவிண்டால் ஒன்றுக்கு',
    lbl_per_ton: '₹ டன்னுக்கு', lbl_per_bag: '₹ பையொன்றுக்கு',
    lbl_ton_acre: 'டன்/ஏக்கர்', lbl_litre_acre: 'லிட்டர்/ஏக்கர்', lbl_kg_acre: 'கிலோ/ஏக்கர்',
    crop_title: 'பயிர் பரிந்துரை', crop_sub: 'உங்கள் நிலத்திற்கான சிறந்த பயிரைக் கண்டறியவும்',
    lbl_soil: 'மண் வகை', lbl_season: 'பருவம்', crop_result_title: 'பரிந்துரைக்கப்பட்ட பயிர்கள்',
    lbl_alt_crops: 'மாற்று பயிர்கள்', lbl_expected_yield: 'எதிர்பார்க்கப்படும் மகசூல்',
    lbl_duration: 'வளரும் காலம்', lbl_profit: 'லாப மதிப்பீடு', lbl_water_req: 'நீர் தேவை',
    lbl_seed_qty: 'விதை அளவு', lbl_weeks: 'வாரங்கள்', lbl_days: 'நாட்கள்',
    fert_title: 'உர பரிந்துரை', fert_sub: 'உங்கள் பயிருக்கு உகந்த ஊட்டச்சத்துக்கள்',
    tab_organic: 'இயற்கை உரம்', tab_inorganic: 'செயற்கை உரம்',
    lbl_qty_acre: 'அளவு/ஏக்கர்', lbl_method: 'பயன்படுத்தும் முறை',
    lbl_timing: 'சிறந்த நேரம்', lbl_current_yield: 'தற்போதைய மகசூல்',
    lbl_recommended: 'பரிந்துரைக்கப்பட்ட நடைமுறை', lbl_increase: 'அதிகரிப்பு',
    disease_title: 'நோய் கண்டறிதல்', disease_sub: 'படத்தை பதிவேற்றி பயிரை கண்டறியவும்',
    lbl_upload_img: 'பயிர் படத்தை பதிவேற்றவும்', lbl_drag_drop: 'இழுத்து விடவும் அல்லது கிளிக் செய்யவும்',
    lbl_supported: 'JPG, PNG, WEBP ஆதரிக்கும் (அதிகபட்சம் 10MB)',
    lbl_analyzing: 'படம் ஆய்வு செய்யப்படுகிறது...', lbl_crop_name: 'பயிர் பெயர்',
    lbl_disease_name: 'நோய் பெயர்', lbl_confidence: 'நம்பகத்தன்மை',
    lbl_symptoms: 'அறிகுறிகள்', lbl_cause: 'காரணம்', lbl_severity: 'தீவிரம்',
    tab_organic_treat: 'இயற்கை சிகிச்சை', tab_chem_treat: 'வேதியியல் சிகிச்சை',
    lbl_prevention: 'தடுப்பு நடவடிக்கைகள்', lbl_nearby_expert: 'அருகில் உள்ள நிபுணர்',
    schemes_title: 'அரசு திட்டங்கள்', schemes_sub: 'விவசாயி நலன் திட்டங்கள் மற்றும் மானியங்கள்',
    lbl_eligibility: 'தகுதி', lbl_documents: 'தேவையான ஆவணங்கள்',
    lbl_benefits: 'நன்மைகள்', lbl_last_date: 'கடைசி தேதி',
    lbl_farmer_cat: 'விவசாயி வகை', lbl_land_holding: 'நில உடைமை',
    market_title: 'சந்தை விலை', market_sub: 'நேரலை விவசாய சரக்கு விலைகள்',
    lbl_market: 'சந்தை / மண்டி', lbl_crop: 'பயிர்',
    lbl_current_price: 'தற்போதைய விலை', lbl_min_price: 'குறைந்தபட்ச விலை',
    lbl_max_price: 'அதிகபட்ச விலை', lbl_avg_price: 'சராசரி விலை',
    lbl_trend: 'விலை போக்கு', lbl_weekly_graph: 'வாராந்திர வரைபடம்',
    cal_title: 'விவசாய நாட்காட்டி', cal_sub: 'முழுமையான பயிர் சாகுபடி காலவரிசை',
    lbl_week: 'வாரம்', lbl_land_prep: 'நில தயாரிப்பு', lbl_sowing: 'விதைப்பு',
    lbl_irrigation: 'பாசனம்', lbl_fertilizer_app: 'உர இடுகை', lbl_pest_control: 'பூச்சி மேலாண்மை',
    lbl_harvest: 'அறுவடை', lbl_irr_schedule: 'பாசன அட்டவணை',
    lbl_fert_schedule: 'உர அட்டவணை', lbl_pest_schedule: 'பூச்சிக்கொல்லி அட்டவணை',
    weather_title: 'வானிலை முன்னறிவிப்பு', weather_sub: 'நேரலை வானிலை மற்றும் விவசாய ஆலோசனை',
    lbl_temp: 'வெப்பநிலை', lbl_rainfall: 'மழை', lbl_humidity: 'ஈரப்பதம்',
    lbl_wind: 'காற்று வேகம்', lbl_uv: 'UV குறியீடு', lbl_7day: '7 நாள் முன்னறிவிப்பு',
    lbl_farming_advice: 'விவசாய ஆலோசனை',
    experts_title: 'வேளாண் நிபுணர் தொடர்புகள்', experts_sub: 'அருகில் உள்ள வேளாண் ஆதரவுடன் இணைக்கவும்',
    lbl_phone: 'தொலைபேசி', lbl_email_addr: 'மின்னஞ்சல்', lbl_address: 'முகவரி',
    lbl_working_hours: 'பணி நேரம்', lbl_map: 'வரைபட இடம்',
    season_kharif: 'காரிஃப்', season_rabi: 'ரபி', season_zaid: 'ஜாய்த்',
    season_aadi: 'ஆடி பட்டம்', season_purattasi: 'புரட்டாசி பட்டம்',
    season_thai: 'தை பட்டம்', season_chithirai: 'சித்திரை பட்டம்',
    mon_jan: 'ஜனவரி', mon_feb: 'பிப்ரவரி', mon_mar: 'மார்ச்', mon_apr: 'ஏப்ரல்',
    mon_may: 'மே', mon_jun: 'ஜூன்', mon_jul: 'ஜூலை', mon_aug: 'ஆகஸ்ட்',
    mon_sep: 'செப்டம்பர்', mon_oct: 'அக்டோபர்', mon_nov: 'நவம்பர்', mon_dec: 'டிசம்பர்',
    day_sun: 'ஞாயிறு', day_mon: 'திங்கள்', day_tue: 'செவ்வாய்', day_wed: 'புதன்',
    day_thu: 'வியாழன்', day_fri: 'வெள்ளி', day_sat: 'சனி',
    unit_kg: 'கிலோ', unit_ton: 'டன்', unit_litre: 'லிட்டர்',
    unit_acre: 'ஏக்கர்', unit_hectare: 'ஹெக்டேர்', unit_quintal: 'குவிண்டால்',
    err_required: 'இந்த புலம் தேவை', err_invalid_mobile: 'தவறான மொபைல் எண்',
    err_invalid_email: 'தவறான மின்னஞ்சல் முகவரி', err_invalid_otp: 'தவறான OTP',
    err_upload_size: 'கோப்பு மிகவும் பெரியது. அதிகபட்சம் 10MB.',
    err_upload_type: 'தவறான கோப்பு வகை. JPG, PNG, அல்லது WEBP பதிவேற்றவும்.',
    // Youth & Crop Varieties
    tab_ai_rec: 'AI பரிந்துரை',
    tab_crop_directory: 'பயிர் அடைவு & ரகங்கள்',
    lbl_varieties: 'பிரபலமான ரகங்கள்',
    lbl_youth_friendly: 'இளையோருக்கு உகந்தது',
    search_crops: 'பயிர்கள் அல்லது ரகங்களைத் தேடுங்கள்...',
    filter_all_crops: 'அனைத்து பயிர்கள்',
    filter_youth: 'இளைஞர் பரிந்துரை மட்டும்',
    lbl_youth_tips: 'இளம் தலைமுறையினருக்கு இது ஏன் பரிந்துரைக்கப்படுகிறது',
  },
  hi: {
    nav_home: 'होम', nav_dashboard: 'डैशबोर्ड', nav_crops: 'फसल सुझाव',
    nav_fertilizer: 'खाद', nav_disease: 'रोग पहचान', nav_schemes: 'सरकारी योजनाएं',
    nav_market: 'बाज़ार भाव', nav_calendar: 'कृषि कैलेंडर',
    nav_weather: 'मौसम', nav_experts: 'विशेषज्ञ',
    nav_login: 'लॉगिन', nav_logout: 'लॉगआउट', nav_register: 'पंजीकरण',
    login_title: 'वापस आपका स्वागत है', login_sub: 'अपने क्रॉप केयर खाते में लॉगिन करें',
    tab_mobile: 'मोबाइल OTP', tab_email: 'ईमेल', tab_google: 'गूगल', tab_guest: 'अतिथि',
    lbl_mobile: 'मोबाइल नंबर', lbl_email: 'ईमेल पता', lbl_password: 'पासवर्ड',
    lbl_otp: 'OTP दर्ज करें', btn_send_otp: 'OTP भेजें', btn_verify_otp: 'OTP सत्यापित करें',
    btn_login: 'लॉगिन', btn_google: 'Google से जारी रखें', btn_guest: 'अतिथि के रूप में जारी रखें',
    btn_register: 'खाता बनाएं', lbl_name: 'पूरा नाम', lbl_age: 'आयु',
    lbl_gender: 'लिंग', lbl_state: 'राज्य', lbl_district: 'जिला',
    lbl_village: 'गांव / शहर', lbl_language: 'पसंदीदा भाषा',
    reg_title: 'किसान प्रोफाइल बनाएं', reg_sub: 'अपने बारे में बताएं',
    dash_welcome: 'क्रॉप केयर में आपका स्वागत है', dash_sub: 'आपका स्मार्ट कृषि सहायक',
    dash_select_state: 'अपना राज्य चुनें', dash_state_ph: '-- राज्य चुनें --',
    dash_suitable_crops: 'उपयुक्त फसलें', dash_season: 'सर्वोत्तम मौसम',
    dash_water: 'पानी की आवश्यकता', dash_soil: 'मिट्टी का प्रकार',
    dash_yield: 'अपेक्षित उपज', dash_weather: 'वर्तमान मौसम',
    dash_rainfall: 'वर्षा पूर्वानुमान', dash_tips: 'फसल स्वास्थ्य सुझाव',
    btn_submit: 'सबमिट', btn_back: 'वापस', btn_next: 'आगे',
    btn_view_details: 'विवरण देखें', btn_apply: 'अभी आवेदन करें',
    btn_download: 'डाउनलोड', btn_search: 'खोजें', btn_filter: 'फ़िल्टर',
    lbl_loading: 'लोड हो रहा है...', lbl_no_data: 'कोई डेटा उपलब्ध नहीं',
    lbl_last_updated: 'अंतिम अद्यतन', lbl_per_kg: '₹ प्रति किलो',
    lbl_per_quintal: '₹ प्रति क्विंटल', lbl_per_ton: '₹ प्रति टन', lbl_per_bag: '₹ प्रति बोरी',
    lbl_ton_acre: 'टन/एकड़', lbl_litre_acre: 'लीटर/एकड़', lbl_kg_acre: 'किलो/एकड़',
    crop_title: 'फसल सुझाव', crop_sub: 'अपनी जमीन के लिए सबसे अच्छी फसल खोजें',
    lbl_soil: 'मिट्टी का प्रकार', lbl_season: 'मौसम', crop_result_title: 'अनुशंसित फसलें',
    lbl_alt_crops: 'वैकल्पिक फसलें', lbl_expected_yield: 'अपेक्षित उपज',
    lbl_duration: 'उगाई अवधि', lbl_profit: 'लाभ अनुमान', lbl_water_req: 'पानी की आवश्यकता',
    lbl_seed_qty: 'बीज की मात्रा', lbl_weeks: 'सप्ताह', lbl_days: 'दिन',
    fert_title: 'खाद सुझाव', fert_sub: 'अपनी फसल के लिए उचित पोषक तत्व',
    tab_organic: 'जैविक खाद', tab_inorganic: 'रासायनिक खाद',
    lbl_qty_acre: 'मात्रा/एकड़', lbl_method: 'उपयोग विधि',
    lbl_timing: 'सर्वोत्तम समय', lbl_current_yield: 'वर्तमान उपज',
    lbl_recommended: 'अनुशंसित अभ्यास', lbl_increase: 'वृद्धि',
    disease_title: 'रोग पहचान', disease_sub: 'अपनी फसल की जांच के लिए फोटो अपलोड करें',
    lbl_upload_img: 'फसल की छवि अपलोड करें', lbl_drag_drop: 'खींचें और छोड़ें या क्लिक करें',
    lbl_supported: 'JPG, PNG, WEBP समर्थित (अधिकतम 10MB)',
    lbl_analyzing: 'छवि का विश्लेषण हो रहा है...', lbl_crop_name: 'फसल का नाम',
    lbl_disease_name: 'रोग का नाम', lbl_confidence: 'विश्वसनीयता',
    lbl_symptoms: 'लक्षण', lbl_cause: 'कारण', lbl_severity: 'गंभीरता',
    tab_organic_treat: 'जैविक उपचार', tab_chem_treat: 'रासायनिक उपचार',
    lbl_prevention: 'रोकथाम के उपाय', lbl_nearby_expert: 'निकटतम विशेषज्ञ',
    schemes_title: 'सरकारी योजनाएं', schemes_sub: 'किसान कल्याण कार्यक्रम और सब्सिडी',
    lbl_eligibility: 'पात्रता', lbl_documents: 'आवश्यक दस्तावेज',
    lbl_benefits: 'लाभ', lbl_last_date: 'अंतिम तिथि',
    lbl_farmer_cat: 'किसान वर्ग', lbl_land_holding: 'भूमि जोत',
    market_title: 'बाज़ार भाव', market_sub: 'लाइव कृषि जिंस कीमतें',
    lbl_market: 'मंडी / बाज़ार', lbl_crop: 'फसल',
    lbl_current_price: 'वर्तमान भाव', lbl_min_price: 'न्यूनतम भाव',
    lbl_max_price: 'अधिकतम भाव', lbl_avg_price: 'औसत भाव',
    lbl_trend: 'कीमत प्रवृत्ति', lbl_weekly_graph: 'साप्ताहिक ग्राफ',
    cal_title: 'कृषि कैलेंडर', cal_sub: 'पूर्ण फसल खेती समयरेखा',
    lbl_week: 'सप्ताह', lbl_land_prep: 'भूमि तैयारी', lbl_sowing: 'बुवाई',
    lbl_irrigation: 'सिंचाई', lbl_fertilizer_app: 'खाद का प्रयोग', lbl_pest_control: 'कीट नियंत्रण',
    lbl_harvest: 'कटाई', lbl_irr_schedule: 'सिंचाई अनुसूची',
    lbl_fert_schedule: 'खाद अनुसूची', lbl_pest_schedule: 'कीटनाशक अनुसूची',
    weather_title: 'मौसम पूर्वानुमान', weather_sub: 'लाइव मौसम और कृषि सलाह',
    lbl_temp: 'तापमान', lbl_rainfall: 'वर्षा', lbl_humidity: 'आर्द्रता',
    lbl_wind: 'हवा की गति', lbl_uv: 'UV सूचकांक', lbl_7day: '7 दिन का पूर्वानुमान',
    lbl_farming_advice: 'कृषि सलाह',
    experts_title: 'कृषि विशेषज्ञ संपर्क', experts_sub: 'निकटतम कृषि सहायता से जुड़ें',
    lbl_phone: 'फ़ोन', lbl_email_addr: 'ईमेल', lbl_address: 'पता',
    lbl_working_hours: 'कार्य समय', lbl_map: 'नक्शा स्थान',
    season_kharif: 'खरीफ', season_rabi: 'रबी', season_zaid: 'जायद',
    season_aadi: 'आदि पट्टम', season_purattasi: 'पुरट्टासि पट्टम',
    season_thai: 'थाई पट्टम', season_chithirai: 'चिथिरई पट्टम',
    mon_jan: 'जनवरी', mon_feb: 'फरवरी', mon_mar: 'मार्च', mon_apr: 'अप्रैल',
    mon_may: 'मई', mon_jun: 'जून', mon_jul: 'जुलाई', mon_aug: 'अगस्त',
    mon_sep: 'सितंबर', mon_oct: 'अक्टूबर', mon_nov: 'नवंबर', mon_dec: 'दिसंबर',
    day_sun: 'रविवार', day_mon: 'सोमवार', day_tue: 'मंगलवार', day_wed: 'बुधवार',
    day_thu: 'गुरुवार', day_fri: 'शुक्रवार', day_sat: 'शनिवार',
    unit_kg: 'किलो', unit_ton: 'टन', unit_litre: 'लीटर',
    unit_acre: 'एकड़', unit_hectare: 'हेक्टेयर', unit_quintal: 'क्विंटल',
    err_required: 'यह फ़ील्ड आवश्यक है', err_invalid_mobile: 'अमान्य मोबाइल नंबर',
    err_invalid_email: 'अमान्य ईमेल पता', err_invalid_otp: 'अमान्य OTP',
    err_upload_size: 'फ़ाइल बहुत बड़ी है। अधिकतम आकार 10MB है।',
    err_upload_type: 'अमान्य फ़ाइल प्रकार। JPG, PNG, या WEBP अपलोड करें।',
    // Youth & Crop Varieties
    tab_ai_rec: 'एआई सिफारिश',
    tab_crop_directory: 'फसल निर्देशिका और किस्में',
    lbl_varieties: 'लोकप्रिय किस्में',
    lbl_youth_friendly: 'युवाओं के लिए अनुशंसित',
    search_crops: 'फसलें या किस्में खोजें...',
    filter_all_crops: 'सभी फसलें',
    filter_youth: 'केवल युवाओं के लिए',
    lbl_youth_tips: 'युवा पीढ़ी के लिए यह क्यों अनुशंसित है',
  },
  te: {
    nav_home: 'హోమ్', nav_dashboard: 'డాష్‌బోర్డ్', nav_crops: 'పంట సిఫార్సు',
    nav_fertilizer: 'ఎరువులు', nav_disease: 'వ్యాధి గుర్తింపు', nav_schemes: 'ప్రభుత్వ పథకాలు',
    nav_market: 'మార్కెట్ ధర', nav_calendar: 'వ్యవసాయ క్యాలెండర్',
    nav_weather: 'వాతావరణం', nav_experts: 'నిపుణులు',
    nav_login: 'లాగిన్', nav_logout: 'లాగ్‌అవుట్', nav_register: 'నమోదు',
    login_title: 'తిరిగి స్వాగతం', login_sub: 'మీ క్రాప్ కేర్ ఖాతాలో సైన్ ఇన్ చేయండి',
    tab_mobile: 'మొబైల్ OTP', tab_email: 'ఇమెయిల్', tab_google: 'గూగుల్', tab_guest: 'అతిథి',
    lbl_mobile: 'మొబైల్ నంబర్', lbl_email: 'ఇమెయిల్ చిరునామా', lbl_password: 'పాస్‌వర్డ్',
    lbl_otp: 'OTP నమోదు చేయండి', btn_send_otp: 'OTP పంపండి', btn_verify_otp: 'OTP ధృవీకరించండి',
    btn_login: 'లాగిన్', btn_google: 'Google తో కొనసాగించండి', btn_guest: 'అతిథిగా కొనసాగించండి',
    btn_register: 'ఖాతా సృష్టించండి', lbl_name: 'పూర్తి పేరు', lbl_age: 'వయస్సు',
    lbl_gender: 'లింగం', lbl_state: 'రాష్ట్రం', lbl_district: 'జిల్లా',
    lbl_village: 'గ్రామం / పట్టణం', lbl_language: 'ఇష్టపడే భాష',
    reg_title: 'రైతు ప్రొఫైల్ సృష్టించండి', reg_sub: 'మీ గురించి చెప్పండి',
    dash_welcome: 'క్రాప్ కేర్‌కు స్వాగతం', dash_sub: 'మీ స్మార్ట్ వ్యవసాయ సహాయకుడు',
    dash_select_state: 'మీ రాష్ట్రాన్ని ఎంచుకోండి', dash_state_ph: '-- రాష్ట్రాన్ని ఎంచుకోండి --',
    dash_suitable_crops: 'అనుకూలమైన పంటలు', dash_season: 'ఉత్తమ సీజన్',
    dash_water: 'నీటి అవసరం', dash_soil: 'మట్టి రకం', dash_yield: 'అంచనా దిగుబడి',
    dash_weather: 'ప్రస్తుత వాతావరణం', dash_rainfall: 'వర్షపాత అంచనా', dash_tips: 'పంట ఆరోగ్య చిట్కాలు',
    btn_submit: 'సమర్పించండి', btn_back: 'వెనుకకు', btn_next: 'తదుపరి',
    btn_view_details: 'వివరాలు చూడండి', btn_apply: 'ఇప్పుడు దరఖాస్తు చేయండి',
    btn_download: 'డౌన్‌లోడ్', btn_search: 'వెతకండి', btn_filter: 'వడపోత',
    lbl_loading: 'లోడ్ అవుతోంది...', lbl_no_data: 'డేటా అందుబాటులో లేదు',
    lbl_last_updated: 'చివరిసారి నవీకరించబడింది',
    lbl_per_kg: '₹ కిలోకు', lbl_per_quintal: '₹ క్వింటాల్‌కు',
    lbl_per_ton: '₹ టన్నుకు', lbl_per_bag: '₹ బస్తాకు',
    lbl_ton_acre: 'టన్/ఎకరం', lbl_litre_acre: 'లీటర్/ఎకరం', lbl_kg_acre: 'కిలో/ఎకరం',
    crop_title: 'పంట సిఫార్సు', crop_sub: 'మీ భూమికి అత్యుత్తమ పంటను కనుగొనండి',
    lbl_soil: 'మట్టి రకం', lbl_season: 'సీజన్', crop_result_title: 'సిఫార్సు చేయబడిన పంటలు',
    lbl_alt_crops: 'ప్రత్యామ్నాయ పంటలు', lbl_expected_yield: 'అంచనా దిగుబడి',
    lbl_duration: 'పెరుగుదల వ్యవధి', lbl_profit: 'లాభ అంచనా', lbl_water_req: 'నీటి అవసరం',
    lbl_seed_qty: 'విత్తన పరిమాణం', lbl_weeks: 'వారాలు', lbl_days: 'రోజులు',
    fert_title: 'ఎరువు సిఫార్సు', fert_sub: 'మీ పంటకు సరైన పోషకాలు',
    tab_organic: 'సేంద్రియ ఎరువు', tab_inorganic: 'రసాయనిక ఎరువు',
    lbl_qty_acre: 'పరిమాణం/ఎకరం', lbl_method: 'వాడే పద్ధతి',
    lbl_timing: 'ఉత్తమ సమయం', lbl_current_yield: 'ప్రస్తుత దిగుబడి',
    lbl_recommended: 'సిఫార్సు చేయబడిన పద్ధతి', lbl_increase: 'పెరుగుదల',
    disease_title: 'వ్యాధి గుర్తింపు', disease_sub: 'మీ పంటను పరీక్షించడానికి చిత్రాన్ని అప్‌లోడ్ చేయండి',
    lbl_upload_img: 'పంట చిత్రాన్ని అప్‌లోడ్ చేయండి', lbl_drag_drop: 'లాగి వదలండి లేదా క్లిక్ చేయండి',
    lbl_supported: 'JPG, PNG, WEBP మద్దతు (గరిష్టం 10MB)',
    lbl_analyzing: 'చిత్రాన్ని విశ్లేషిస్తోంది...', lbl_crop_name: 'పంట పేరు',
    lbl_disease_name: 'వ్యాధి పేరు', lbl_confidence: 'విశ్వసనీయత',
    lbl_symptoms: 'లక్షణాలు', lbl_cause: 'కారణం', lbl_severity: 'తీవ్రత',
    tab_organic_treat: 'సేంద్రియ చికిత్స', tab_chem_treat: 'రసాయనిక చికిత్స',
    lbl_prevention: 'నివారణ చర్యలు', lbl_nearby_expert: 'సమీప నిపుణుడు',
    schemes_title: 'ప్రభుత్వ పథకాలు', schemes_sub: 'రైతు సంక్షేమ కార్యక్రమాలు మరియు సబ్సిడీలు',
    lbl_eligibility: 'అర్హత', lbl_documents: 'అవసరమైన పత్రాలు',
    lbl_benefits: 'ప్రయోజనాలు', lbl_last_date: 'చివరి తేదీ',
    lbl_farmer_cat: 'రైతు వర్గం', lbl_land_holding: 'భూమి కలిగి ఉండటం',
    market_title: 'మార్కెట్ ధర', market_sub: 'లైవ్ వ్యవసాయ వస్తు ధరలు',
    lbl_market: 'మార్కెట్ / మండి', lbl_crop: 'పంట',
    lbl_current_price: 'ప్రస్తుత ధర', lbl_min_price: 'కనిష్ట ధర',
    lbl_max_price: 'గరిష్ట ధర', lbl_avg_price: 'సగటు ధర',
    lbl_trend: 'ధర ప్రవృత్తి', lbl_weekly_graph: 'వారపు గ్రాఫ్',
    cal_title: 'వ్యవసాయ క్యాలెండర్', cal_sub: 'పూర్తి పంట సాగు కాల రేఖ',
    lbl_week: 'వారం', lbl_land_prep: 'భూమి తయారీ', lbl_sowing: 'విత్తనం వేయడం',
    lbl_irrigation: 'నీటిపారుదల', lbl_fertilizer_app: 'ఎరువు వేయడం', lbl_pest_control: 'పురుగు నియంత్రణ',
    lbl_harvest: 'పంట కోత', lbl_irr_schedule: 'నీటిపారుదల షెడ్యూల్',
    lbl_fert_schedule: 'ఎరువు షెడ్యూల్', lbl_pest_schedule: 'పురుగుమందు షెడ్యూల్',
    weather_title: 'వాతావరణ అంచనా', weather_sub: 'లైవ్ వాతావరణం మరియు వ్యవసాయ సలహా',
    lbl_temp: 'ఉష్ణోగ్రత', lbl_rainfall: 'వర్షపాతం', lbl_humidity: 'తేమ',
    lbl_wind: 'గాలి వేగం', lbl_uv: 'UV సూచిక', lbl_7day: '7 రోజుల అంచనా',
    lbl_farming_advice: 'వ్యవసాయ సలహా',
    experts_title: 'వ్యవసాయ నిపుణుల పరిచయాలు', experts_sub: 'సమీప వ్యవసాయ సహాయంతో అనుసంధానించండి',
    lbl_phone: 'ఫోన్', lbl_email_addr: 'ఇమెయిల్', lbl_address: 'చిరునామా',
    lbl_working_hours: 'పని గంటలు', lbl_map: 'మ్యాప్ స్థానం',
    season_kharif: 'ఖరీఫ్', season_rabi: 'రబీ', season_zaid: 'జాయిద్',
    season_aadi: 'ఆది పట్టం', season_purattasi: 'పురట్టాసి పట్టం',
    season_thai: 'థాయ్ పట్టం', season_chithirai: 'చిత్తిరై పట్టం',
    mon_jan: 'జనవరి', mon_feb: 'ఫిబ్రవరి', mon_mar: 'మార్చి', mon_apr: 'ఏప్రిల్',
    mon_may: 'మే', mon_jun: 'జూన్', mon_jul: 'జులై', mon_aug: 'ఆగస్టు',
    mon_sep: 'సెప్టెంబర్', mon_oct: 'అక్టోబర్', mon_nov: 'నవంబర్', mon_dec: 'డిసెంబర్',
    day_sun: 'ఆదివారం', day_mon: 'సోమవారం', day_tue: 'మంగళవారం', day_wed: 'బుధవారం',
    day_thu: 'గురువారం', day_fri: 'శుక్రవారం', day_sat: 'శనివారం',
    unit_kg: 'కిలో', unit_ton: 'టన్', unit_litre: 'లీటర్',
    unit_acre: 'ఎకరం', unit_hectare: 'హెక్టారు', unit_quintal: 'క్వింటాల్',
    err_required: 'ఈ ఫీల్డ్ అవసరం', err_invalid_mobile: 'చెల్లని మొబైల్ నంబర్',
    err_invalid_email: 'చెల్లని ఇమెయిల్ చిరునామా', err_invalid_otp: 'చెల్లని OTP',
    err_upload_size: 'ఫైల్ చాలా పెద్దది. గరిష్ట పరిమాణం 10MB.',
    err_upload_type: 'చెల్లని ఫైల్ రకం. JPG, PNG, లేదా WEBP అప్‌లోడ్ చేయండి.',
    // Youth & Crop Varieties
    tab_ai_rec: 'AI సిఫార్సు',
    tab_crop_directory: 'పంట డైరెక్టరీ & రకాలు',
    lbl_varieties: 'ప్రసిద్ధ రకాలు',
    lbl_youth_friendly: 'యువతకు సిఫార్సు చేయబడింది',
    search_crops: 'పంటలు లేదా రకాలను వెతకండి...',
    filter_all_crops: 'అన్ని పంటలు',
    filter_youth: 'యువతకు మాత్రమే',
    lbl_youth_tips: 'యువ తరానికి ఇది ఎందుకు సిఫార్సు చేయబడింది',
  },
};

// Fallback: For other languages not fully translated, use English
const LANG_FALLBACKS = ['kn','ml','bn','gu','mr','pa','or','as','ur','kok','sa','mni','brx','doi','ks','mai','sat','ne','sd'];
LANG_FALLBACKS.forEach(code => {
  if (!TRANSLATIONS[code]) {
    TRANSLATIONS[code] = { ...TRANSLATIONS.en };
  }
});

/* ── i18n Engine ── */
const i18n = {
  currentLang: 'en',

  init() {
    const saved = localStorage.getItem('cc_lang') || 'en';
    this.setLanguage(saved);
  },

  setLanguage(code) {
    if (!TRANSLATIONS[code]) code = 'en';
    this.currentLang = code;
    localStorage.setItem('cc_lang', code);

    const langMeta = LANGUAGES[code];
    document.documentElement.setAttribute('lang', code);
    document.documentElement.setAttribute('dir', langMeta.dir);

    // Load Google Font for the language
    this._loadFont(langMeta.font);

    // Update all elements with data-i18n attribute
    this._applyTranslations();

    // Update placeholders
    this._applyPlaceholders();

    // Dispatch event
    document.dispatchEvent(new CustomEvent('langChange', { detail: { lang: code } }));
  },

  t(key) {
    const dict = TRANSLATIONS[this.currentLang] || TRANSLATIONS.en;
    return dict[key] || TRANSLATIONS.en[key] || key;
  },

  _applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      el.textContent = this.t(key);
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      el.innerHTML = this.t(key);
    });
  },

  _applyPlaceholders() {
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const key = el.getAttribute('data-i18n-ph');
      el.setAttribute('placeholder', this.t(key));
    });
  },

  _loadFont(fontName) {
    const id = 'gfont-' + fontName.replace(/\s+/g, '-');
    if (!document.getElementById(id)) {
      const link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(fontName)}&display=swap`;
      document.head.appendChild(link);
    }
  },

  buildSelect(selectEl, current) {
    selectEl.innerHTML = '';
    Object.entries(LANGUAGES).forEach(([code, meta]) => {
      const opt = document.createElement('option');
      opt.value = code;
      opt.textContent = meta.name;
      if (code === (current || this.currentLang)) opt.selected = true;
      selectEl.appendChild(opt);
    });
  }
};

// Auto-init
document.addEventListener('DOMContentLoaded', () => i18n.init());
