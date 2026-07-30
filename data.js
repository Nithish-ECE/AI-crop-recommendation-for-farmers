/**
 * CROP CARE – Master Data Store
 * All static data: states, crops, fertilizers, diseases, schemes, markets, experts
 */

/* ── Indian States & Union Territories ── */
const INDIAN_STATES = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh',
  'Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka',
  'Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram',
  'Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana',
  'Tripura','Uttar Pradesh','Uttarakhand','West Bengal',
  'Andaman & Nicobar Islands','Chandigarh','Dadra & Nagar Haveli & Daman & Diu',
  'Delhi','Jammu & Kashmir','Ladakh','Lakshadweep','Puducherry'
];

/* ── Districts by State (sample) ── */
const DISTRICTS = {
  'Tamil Nadu': ['Chennai','Coimbatore','Madurai','Salem','Tiruchirappalli','Tirunelveli','Vellore','Erode','Thanjavur','Dindigul','Tirupur','Kancheepuram','Cuddalore','Namakkal','Villupuram'],
  'Karnataka': ['Bengaluru Urban','Mysuru','Mangaluru','Hubballi','Belagavi','Kalaburagi','Davangere','Ballari','Shivamogga','Tumakuru'],
  'Kerala': ['Thiruvananthapuram','Kochi','Kozhikode','Thrissur','Kollam','Alappuzha','Palakkad','Malappuram','Kannur','Kottayam'],
  'Andhra Pradesh': ['Visakhapatnam','Vijayawada','Guntur','Kurnool','Nellore','Rajamahendravaram','Tirupati','Kadapa','Anantapur','Eluru'],
  'Telangana': ['Hyderabad','Warangal','Nizamabad','Karimnagar','Khammam','Ramagundam','Mahabubnagar','Nalgonda','Adilabad','Suryapet'],
  'Maharashtra': ['Mumbai','Pune','Nagpur','Nashik','Aurangabad','Solapur','Amravati','Kolhapur','Nanded','Jalgaon'],
  'Punjab': ['Ludhiana','Amritsar','Jalandhar','Patiala','Bathinda','Mohali','Firozpur','Gurdaspur','Hoshiarpur','Sangrur'],
  'Haryana': ['Faridabad','Gurgaon','Panipat','Ambala','Yamunanagar','Rohtak','Hisar','Karnal','Sonipat','Panchkula'],
  'Uttar Pradesh': ['Lucknow','Kanpur','Agra','Varanasi','Meerut','Allahabad','Ghaziabad','Bareilly','Aligarh','Moradabad'],
  'Rajasthan': ['Jaipur','Jodhpur','Kota','Bikaner','Ajmer','Udaipur','Bhilwara','Alwar','Bharatpur','Sikar'],
  'Gujarat': ['Ahmedabad','Surat','Vadodara','Rajkot','Bhavnagar','Jamnagar','Gandhinagar','Anand','Mehsana','Patan'],
  'Madhya Pradesh': ['Bhopal','Indore','Jabalpur','Gwalior','Ujjain','Rewa','Satna','Dewas','Ratlam','Chhindwara'],
  'West Bengal': ['Kolkata','Asansol','Siliguri','Durgapur','Bardhaman','Malda','Baharampur','Habra','Kharagpur','Shantipur'],
  'Bihar': ['Patna','Gaya','Bhagalpur','Muzaffarpur','Purnia','Darbhanga','Bihar Sharif','Arrah','Begusarai','Katihar'],
  'Odisha': ['Bhubaneswar','Cuttack','Rourkela','Brahmapur','Sambalpur','Puri','Balasore','Bhadrak','Jharsuguda','Koraput'],
};

/* ── Soil Types ── */
const SOIL_TYPES = [
  { id: 'red', label: 'Red Soil', emoji: '🔴', desc: 'Rich in iron, porous, well-drained' },
  { id: 'black', label: 'Black Soil (Regur)', emoji: '⚫', desc: 'Clay-rich, moisture retentive, cotton belt' },
  { id: 'sandy', label: 'Sandy Soil', emoji: '🟡', desc: 'Light, low nutrients, fast-draining' },
  { id: 'clay', label: 'Clay Soil', emoji: '🟤', desc: 'Heavy, slow-draining, high nutrients' },
  { id: 'loamy', label: 'Loamy Soil', emoji: '🌿', desc: 'Ideal mix, best for most crops' },
  { id: 'alluvial', label: 'Alluvial Soil', emoji: '💧', desc: 'Fertile, river plains, excellent crops' },
  { id: 'laterite', label: 'Laterite Soil', emoji: '🧱', desc: 'Found in hills, poor nutrients, acidic' },
  { id: 'saline', label: 'Saline Soil', emoji: '🧂', desc: 'High salt content, coastal areas' },
];

/* ── Seasons ── */
const SEASONS = [
  { id: 'kharif', label: 'Kharif (Jun–Oct)', emoji: '🌧️' },
  { id: 'rabi', label: 'Rabi (Nov–Apr)', emoji: '❄️' },
  { id: 'zaid', label: 'Zaid (Mar–Jun)', emoji: '☀️' },
  { id: 'perennial', label: 'Perennial (Year-round)', emoji: '🌿' },
];

/* ── Crop Database ── */
const CROPS = {
  paddy:      { name: 'Paddy (Rice)', emoji: '🌾', season: ['kharif','rabi'], soil: ['alluvial','clay','loamy'], states: ['Tamil Nadu','West Bengal','Odisha','Punjab','Haryana','Bihar','Uttar Pradesh','Andhra Pradesh','Telangana','Kerala','Karnataka'], yield_range: [4,6], duration_weeks: 18, water: 1200, seed_kg_acre: 20, profit_min: 25000, profit_max: 40000, color: '#22c55e', varieties: ['Basmati 1121', 'IR 64', 'Ponni', 'Swarna', 'Jyoti', 'CR Dhan 307', 'Pusa 44'], youth_recommended: false },
  wheat:      { name: 'Wheat', emoji: '🌾', season: ['rabi'], soil: ['loamy','clay','alluvial'], states: ['Punjab','Haryana','Uttar Pradesh','Madhya Pradesh','Rajasthan','Bihar'], yield_range: [3,5], duration_weeks: 16, water: 450, seed_kg_acre: 40, profit_min: 20000, profit_max: 35000, color: '#f59e0b', varieties: ['HD 2967', 'PBW 343', 'Sonalika', 'Kalyansona', 'DBW 187 (Karan Vandana)', 'Shriram 303'], youth_recommended: false },
  sugarcane:  { name: 'Sugarcane', emoji: '🎋', season: ['kharif','zaid'], soil: ['loamy','alluvial','black'], states: ['Uttar Pradesh','Maharashtra','Tamil Nadu','Karnataka','Andhra Pradesh','Punjab','Haryana'], yield_range: [40,80], duration_weeks: 52, water: 1500, seed_kg_acre: 5000, profit_min: 40000, profit_max: 80000, color: '#84cc16', varieties: ['Co 86032', 'Co 0238', 'CoC 24', 'Co 86027', 'CoS 767'], youth_recommended: false },
  cotton:     { name: 'Cotton', emoji: '🌿', season: ['kharif'], soil: ['black','red','alluvial'], states: ['Maharashtra','Gujarat','Telangana','Andhra Pradesh','Rajasthan','Punjab','Haryana','Madhya Pradesh'], yield_range: [2,4], duration_weeks: 28, water: 700, seed_kg_acre: 4, profit_min: 30000, profit_max: 60000, color: '#f0f9ff', varieties: ['MCU 5', 'Bunny', 'Brahma', 'Suvin', 'H4', 'Shalimar'], youth_recommended: false },
  maize:      { name: 'Maize (Corn)', emoji: '🌽', season: ['kharif','rabi','zaid'], soil: ['loamy','sandy','red'], states: ['Uttar Pradesh','Bihar','Rajasthan','Karnataka','Madhya Pradesh','Tamil Nadu','Telangana','Maharashtra'], yield_range: [3,6], duration_weeks: 12, water: 500, seed_kg_acre: 8, profit_min: 20000, profit_max: 40000, color: '#fde047', varieties: ['Ganga 5', 'Deccan Hybrid', 'Bio 9681', 'Pusa Vivek QPM 9', 'HQPM 1'], youth_recommended: false },
  soybean:    { name: 'Soybean', emoji: '🫘', season: ['kharif'], soil: ['loamy','black','alluvial'], states: ['Madhya Pradesh','Maharashtra','Rajasthan','Chhattisgarh','Uttar Pradesh'], yield_range: [1.5,2.5], duration_weeks: 14, water: 400, seed_kg_acre: 30, profit_min: 15000, profit_max: 28000, color: '#a3e635', varieties: ['JS 335', 'JS 93-05', 'NRC 37', 'JS 20-34', 'Phule Sangam'], youth_recommended: false },
  groundnut:  { name: 'Groundnut', emoji: '🥜', season: ['kharif','rabi'], soil: ['sandy','red','loamy'], states: ['Gujarat','Andhra Pradesh','Tamil Nadu','Rajasthan','Karnataka','Madhya Pradesh'], yield_range: [1.5,3], duration_weeks: 16, water: 400, seed_kg_acre: 50, profit_min: 20000, profit_max: 35000, color: '#c2a769', varieties: ['Kadiri 6', 'TMV 2', 'JL 24 (Phule Pragati)', 'GG 20', 'TG 37A'], youth_recommended: false },
  banana:     { name: 'Banana', emoji: '🍌', season: ['perennial'], soil: ['loamy','alluvial','red'], states: ['Tamil Nadu','Maharashtra','Andhra Pradesh','Gujarat','Karnataka','Madhya Pradesh','Bihar'], yield_range: [20,35], duration_weeks: 52, water: 900, seed_kg_acre: 150, profit_min: 60000, profit_max: 120000, color: '#fbbf24', varieties: ['Grand Naine', 'Robusta', 'Poovan', 'Rasthali', 'Ney Poovan', 'Nendran'], youth_recommended: false },
  tomato:     { name: 'Tomato', emoji: '🍅', season: ['rabi','zaid'], soil: ['loamy','sandy','red'], states: ['Maharashtra','Andhra Pradesh','Karnataka','Odisha','Gujarat','Madhya Pradesh','Tamil Nadu','Uttar Pradesh'], yield_range: [15,25], duration_weeks: 14, water: 600, seed_kg_acre: 0.2, profit_min: 40000, profit_max: 90000, color: '#ef4444', varieties: ['Pusa Ruby', 'Arka Vikas', 'Vaishali', 'Rashmi', 'Abhinav', 'Roma'], youth_recommended: true, youth_reason: 'Highly responsive to modern drip irrigation and polyhouse farming, year-round high market demand, and excellent for tech-based precision agriculture.' },
  onion:      { name: 'Onion', emoji: '🧅', season: ['rabi','kharif'], soil: ['loamy','alluvial','sandy'], states: ['Maharashtra','Madhya Pradesh','Karnataka','Gujarat','Rajasthan','Bihar','Uttar Pradesh','Andhra Pradesh'], yield_range: [10,20], duration_weeks: 18, water: 350, seed_kg_acre: 3, profit_min: 25000, profit_max: 60000, color: '#a16207', varieties: ['Pusa Red', 'Agrifound Dark Red', 'N-53', 'Bhima Super', 'Arka Kalyan'], youth_recommended: false },
  potato:     { name: 'Potato', emoji: '🥔', season: ['rabi'], soil: ['loamy','sandy','alluvial'], states: ['Uttar Pradesh','West Bengal','Bihar','Punjab','Gujarat','Himachal Pradesh','Madhya Pradesh'], yield_range: [12,20], duration_weeks: 14, water: 500, seed_kg_acre: 800, profit_min: 30000, profit_max: 60000, color: '#d97706', varieties: ['Kufri Jyoti', 'Kufri Bahar', 'Kufri Chandramukhi', 'Kufri Pukhraj', 'Kufri Chipsona'], youth_recommended: false },
  coconut:    { name: 'Coconut', emoji: '🥥', season: ['perennial'], soil: ['sandy','loamy','laterite'], states: ['Kerala','Tamil Nadu','Karnataka','Andhra Pradesh','Goa','West Bengal'], yield_range: [3000,6000], duration_weeks: 260, water: 650, seed_kg_acre: 50, profit_min: 50000, profit_max: 100000, color: '#78716c', varieties: ['West Coast Tall', 'East Coast Tall', 'Chowghat Orange Dwarf', 'TxD (Kerasankara)'], youth_recommended: true, youth_reason: 'Provides a highly stable, long-term passive income stream, and integrates exceptionally well with modern intercropping (cocoa/spices) and retail-ready value-added products.' },
  chilli:     { name: 'Chilli', emoji: '🌶️', season: ['kharif','rabi'], soil: ['loamy','red','black'], states: ['Andhra Pradesh','Telangana','Maharashtra','Karnataka','Odisha','Madhya Pradesh'], yield_range: [1.5,3], duration_weeks: 20, water: 450, seed_kg_acre: 0.5, profit_min: 40000, profit_max: 80000, color: '#dc2626', varieties: ['Guntur Sannam (S4)', 'Byadagi', 'Kanthari', 'Jwala', 'Pusa Jwala'], youth_recommended: true, youth_reason: 'Very high returns on small land holdings, highly receptive to precision greenhouse technology, and booming market for organic spice exports.' },
  turmeric:   { name: 'Turmeric', emoji: '🟡', season: ['kharif'], soil: ['loamy','red','alluvial'], states: ['Andhra Pradesh','Telangana','Tamil Nadu','Odisha','Maharashtra','Karnataka','West Bengal'], yield_range: [2.5,4], duration_weeks: 36, water: 800, seed_kg_acre: 500, profit_min: 50000, profit_max: 100000, color: '#eab308', varieties: ['Salem', 'Alleppey Finger', 'Erode', 'Krishna', 'IISR Pratibha', 'IISR Kedaram'], youth_recommended: true, youth_reason: 'High potential for post-harvest value addition (curcumin extraction), excellent storage life, and massive global wellness market demand.' },
  mustard:    { name: 'Mustard', emoji: '🌼', season: ['rabi'], soil: ['loamy','sandy','alluvial'], states: ['Rajasthan','Uttar Pradesh','Haryana','Madhya Pradesh','Gujarat','West Bengal'], yield_range: [0.8,1.5], duration_weeks: 14, water: 250, seed_kg_acre: 2, profit_min: 15000, profit_max: 30000, color: '#fef08a', varieties: ['Pusa Bold', 'Kranti', 'RH 30', 'Varuna', 'Pusa Jaikisan'], youth_recommended: false },
  millets:    { name: 'Millets (Bajra/Jowar)', emoji: '🌿', season: ['kharif'], soil: ['sandy','red','loamy'], states: ['Rajasthan','Maharashtra','Gujarat','Uttar Pradesh','Haryana','Karnataka','Tamil Nadu'], yield_range: [1.2,2.5], duration_weeks: 14, water: 300, seed_kg_acre: 4, profit_min: 12000, profit_max: 25000, color: '#a3e635', varieties: ['CO 7 (Finger Millet)', 'K12 (Pearl Millet)', 'Prasad (Sorghum)', 'CSH 9'], youth_recommended: false },
  mushroom:   { name: 'Mushroom', emoji: '🍄', season: ['perennial'], soil: ['loamy','clay'], states: ['Punjab','Haryana','Uttar Pradesh','Maharashtra','Tamil Nadu','Karnataka','Kerala','Andhra Pradesh','Telangana','West Bengal','Bihar','Odisha'], yield_range: [8,12], duration_weeks: 8, water: 100, seed_kg_acre: 10, profit_min: 50000, profit_max: 120000, color: '#f3f4f6', varieties: ['Button Mushroom','Oyster Mushroom','Milky Mushroom','Shiitake'], youth_recommended: true, youth_reason: 'Requires very little vertical space, can be cultivated indoors year-round, has zero soil dependency, and enjoys direct-to-consumer demand in urban cafes and grocery chains.' },
  strawberry: { name: 'Strawberry', emoji: '🍓', season: ['rabi'], soil: ['loamy','sandy','red'], states: ['Maharashtra','Himachal Pradesh','Jammu & Kashmir','Karnataka','Tamil Nadu','West Bengal','Uttar Pradesh'], yield_range: [5,8], duration_weeks: 20, water: 300, seed_kg_acre: 200, profit_min: 150000, profit_max: 300000, color: '#f43f5e', varieties: ['Chandler','Sweet Charlie','Camarosa','Winter Dawn'], youth_recommended: true, youth_reason: 'Extremely high profit margins, perfectly fits modern polyhouse/greenhouse structures, and is highly favored by agro-tourism and local food hubs.' },
  dragon_fruit: { name: 'Dragon Fruit', emoji: '🌵', season: ['perennial'], soil: ['sandy','loamy','red'], states: ['Gujarat','Maharashtra','Karnataka','Tamil Nadu','Andhra Pradesh','Telangana','Rajasthan'], yield_range: [4,6], duration_weeks: 156, water: 250, seed_kg_acre: 450, profit_min: 200000, profit_max: 400000, color: '#d946ef', varieties: ['Red Flesh (Hylocereus polyrhizus)','White Flesh (Hylocereus undatus)','Yellow Flesh (Hylocereus megalanthus)'], youth_recommended: true, youth_reason: 'Drought-tolerant crop with a 20-year production lifespan, exceptionally low maintenance overheads, high retail prices, and easy pairing with smart automation.' },
  lettuce:    { name: 'Hydroponic Lettuce', emoji: '🥬', season: ['perennial'], soil: ['loamy','clay','alluvial'], states: ['Delhi','Karnataka','Maharashtra','Tamil Nadu','Haryana','Uttar Pradesh','Telangana','Kerala'], yield_range: [10,15], duration_weeks: 6, water: 50, seed_kg_acre: 0.1, profit_min: 100000, profit_max: 250000, color: '#10b981', varieties: ['Romaine','Butterhead','Iceberg','Looseleaf'], youth_recommended: true, youth_reason: 'High-tech hydroponic farming layout, fast 6-week harvest cycle, maximum water efficiency, and ideal for supply contracts with urban salad brands.' },
};

/* ── State → Crops Map ── */
const STATE_CROPS = {
  'Tamil Nadu':      ['paddy','sugarcane','banana','groundnut','cotton','coconut','maize','millets','chilli','turmeric','tomato','mushroom','strawberry','dragon_fruit','lettuce'],
  'Karnataka':       ['paddy','maize','cotton','sugarcane','groundnut','soybean','tomato','onion','coconut','mushroom','strawberry','dragon_fruit','lettuce'],
  'Kerala':          ['paddy','coconut','banana','turmeric','mushroom','lettuce'],
  'Andhra Pradesh':  ['paddy','sugarcane','cotton','chilli','turmeric','groundnut','maize','tomato','mushroom','dragon_fruit'],
  'Telangana':       ['paddy','cotton','maize','chilli','turmeric','sugarcane','soybean','mushroom','dragon_fruit','lettuce'],
  'Maharashtra':     ['cotton','sugarcane','onion','soybean','maize','wheat','groundnut','tomato','mushroom','strawberry','dragon_fruit','lettuce'],
  'Punjab':          ['wheat','paddy','maize','mustard','sugarcane','mushroom'],
  'Haryana':         ['wheat','paddy','mustard','maize','sugarcane','mushroom','lettuce'],
  'Uttar Pradesh':   ['wheat','paddy','sugarcane','potato','maize','mustard','soybean','onion','mushroom','strawberry','lettuce'],
  'Rajasthan':       ['wheat','millets','mustard','maize','groundnut','dragon_fruit'],
  'Gujarat':         ['cotton','groundnut','wheat','maize','sugarcane','onion','potato','dragon_fruit'],
  'Madhya Pradesh':  ['wheat','soybean','cotton','maize','onion','potato','mustard','chilli'],
  'West Bengal':     ['paddy','mustard','potato','maize','onion','mushroom','strawberry'],
  'Bihar':           ['wheat','paddy','maize','potato','onion','mustard','mushroom'],
  'Odisha':          ['paddy','maize','chilli','turmeric','mushroom'],
  'default':         ['paddy','wheat','maize','millets','soybean','mushroom','lettuce'],
};

/* ── State Info ── */
const STATE_INFO = {
  'Tamil Nadu':  { season: 'Aadi, Purattasi, Thai, Chithirai Pattam', soil: 'Red & Black', rainfall: '800-1400mm' },
  'Punjab':      { season: 'Kharif (Jun-Oct) & Rabi (Nov-Apr)', soil: 'Alluvial', rainfall: '400-700mm' },
  'Kerala':      { season: 'Edavappathy & Thulam Pattam', soil: 'Laterite & Alluvial', rainfall: '2000-4000mm' },
  'Maharashtra': { season: 'Kharif & Rabi', soil: 'Black (Regur)', rainfall: '500-2500mm' },
  'default':     { season: 'Kharif & Rabi', soil: 'Alluvial & Loamy', rainfall: '600-1200mm' },
};

/* ── Fertilizer Database ── */
const FERTILIZERS = {
  organic: [
    { name: 'Farm Yard Manure (FYM)', emoji: '🐄', qty: '5-10 tons/acre', method: 'Broadcast and incorporate before planting', timing: '2-3 weeks before sowing', npk: 'N:0.5% P:0.2% K:0.5%', benefits: 'Improves soil structure, microbial activity' },
    { name: 'Vermicompost', emoji: '🪱', qty: '2-4 tons/acre', method: 'Broadcast or ring application', timing: 'At planting or as side dressing', npk: 'N:1.5-2.5% P:1% K:1.5%', benefits: 'Rich in nutrients, enhances root growth' },
    { name: 'Compost', emoji: '♻️', qty: '3-5 tons/acre', method: 'Mix into topsoil before planting', timing: '3-4 weeks before sowing', npk: 'N:1% P:0.5% K:0.5%', benefits: 'Improves water retention, organic matter' },
    { name: 'Neem Cake', emoji: '🌿', qty: '100-200 kg/acre', method: 'Soil incorporation or topdressing', timing: 'At land preparation', npk: 'N:3% P:0.8% K:1%', benefits: 'Natural pesticide, improves soil health' },
    { name: 'Bone Meal', emoji: '🦴', qty: '50-80 kg/acre', method: 'Mix into soil before planting', timing: 'At basal dose', npk: 'N:3-4% P:15-20%', benefits: 'Excellent phosphorus source, slow release' },
    { name: 'Biofertilizer (Rhizobium)', emoji: '🦠', qty: '250-500 g/acre', method: 'Seed treatment or soil application', timing: 'Before sowing', npk: 'Fixes atmospheric N', benefits: 'Nitrogen fixation, improves nodulation' },
    { name: 'Panchagavya', emoji: '🐄', qty: '3% solution, 200L/acre', method: 'Foliar spray', timing: 'Every 15 days', npk: 'Broad spectrum nutrients', benefits: 'Promotes growth, immunity, yield' },
  ],
  inorganic: [
    { name: 'Urea (46-0-0)', emoji: '⚪', qty: '45-90 kg/acre', method: 'Broadcast, top-dress, fertigation', timing: 'Split: basal + 30 days + 60 days', npk: 'N:46%', benefits: 'Cheapest nitrogen source, fast-acting' },
    { name: 'DAP (18-46-0)', emoji: '🔵', qty: '25-50 kg/acre', method: 'Soil incorporation, furrow application', timing: 'Basal dose at planting', npk: 'N:18% P:46%', benefits: 'Excellent starter fertilizer' },
    { name: 'MOP (0-0-60)', emoji: '🟣', qty: '15-30 kg/acre', method: 'Broadcast or soil incorporation', timing: 'Basal or split application', npk: 'K:60%', benefits: 'Improves quality, disease resistance' },
    { name: 'SSP (0-16-0)', emoji: '⚫', qty: '40-80 kg/acre', method: 'Soil incorporation', timing: 'Basal dose', npk: 'P:16% S:11%', benefits: 'Phosphorus + Sulphur, good for oilseeds' },
    { name: 'NPK (10-26-26)', emoji: '🟢', qty: '25-50 kg/acre', method: 'Soil incorporation or fertigation', timing: 'Basal + first split', npk: 'N:10% P:26% K:26%', benefits: 'Balanced nutrient supply' },
    { name: 'Zinc Sulphate', emoji: '🟡', qty: '10-20 kg/acre', method: 'Soil application or foliar spray', timing: 'At land preparation or tillering stage', npk: 'Zn:20-21%', benefits: 'Prevents khaira disease in paddy, improves quality' },
    { name: 'Micronutrient Mix', emoji: '⚗️', qty: '5-10 kg/acre', method: 'Soil or foliar application', timing: 'As needed based on deficiency', npk: 'B, Mn, Fe, Cu, Mo', benefits: 'Corrects micronutrient deficiencies' },
  ],
};

/* ── Soil-Based Fertilizer Recommendation ── */
const SOIL_FERT_REC = {
  red:      { primary: ['DAP','Urea','MOP','Zinc Sulphate'], organic: ['Vermicompost','Neem Cake'], note: 'Red soils need more phosphorus and micronutrients' },
  black:    { primary: ['SSP','Urea','Zinc Sulphate'], organic: ['FYM','Compost'], note: 'Black soils are rich in K; focus on N and P' },
  sandy:    { primary: ['NPK','Urea','MOP'], organic: ['FYM','Vermicompost','Compost'], note: 'Sandy soils leach nutrients quickly; use split doses' },
  clay:     { primary: ['Urea','SSP','MOP'], organic: ['FYM','Neem Cake'], note: 'Clay soils have poor aeration; ensure proper drainage' },
  loamy:    { primary: ['DAP','Urea','NPK'], organic: ['Vermicompost','Biofertilizer'], note: 'Loamy soils are ideal; balanced fertilization works well' },
  alluvial: { primary: ['Urea','DAP','Zinc Sulphate'], organic: ['FYM','Compost'], note: 'Alluvial soils are fertile; supplement with K regularly' },
  laterite: { primary: ['NPK','DAP','Micronutrient Mix'], organic: ['Compost','Neem Cake'], note: 'Laterite soils are acidic; apply lime before fertilizing' },
  saline:   { primary: ['Gypsum','SSP','MOP'], organic: ['FYM'], note: 'Saline soils need gypsum to reclaim; avoid high-Na fertilizers' },
};

/* ── Disease Database ── */
const DISEASES = [
  {
    id: 'blast', cropEmoji: '🌾', cropName: 'Paddy', diseaseName: 'Rice Blast',
    confidence: 94, severity: 'High',
    symptoms: ['Diamond-shaped lesions on leaves','White or grey centres with brown borders','Lesions on neck (neck rot)','Reduced grain filling'],
    cause: 'Fungal pathogen Magnaporthe oryzae, spreads through infected seeds and air',
    organic: [
      { name: 'Trichoderma viride', dose: '4g/kg seed', method: 'Seed treatment' },
      { name: 'Pseudomonas fluorescens', dose: '2.5 kg/acre in 200L water', method: 'Foliar spray' },
      { name: 'Neem oil 3%', dose: '3 ml/L water', method: 'Foliar spray every 7 days' },
    ],
    chemical: [
      { name: 'Tricyclazole 75 WP', dose: '0.6 g/L water', method: 'Foliar spray, 2-3 times' },
      { name: 'Propiconazole 25 EC', dose: '1 ml/L water', method: 'Foliar spray' },
      { name: 'Carbendazim 50 WP', dose: '1 g/L water', method: 'Foliar spray' },
    ],
    prevention: ['Use blast-resistant varieties','Avoid excess nitrogen','Proper spacing','Maintain field hygiene','Treat seeds before sowing'],
    expert: { name: 'Dr. Rajesh Kumar', phone: '+91-44-2453-1234', role: 'Plant Pathologist, TNAU' },
  },
  {
    id: 'blight', cropEmoji: '🍅', cropName: 'Tomato', diseaseName: 'Early Blight',
    confidence: 89, severity: 'Medium',
    symptoms: ['Brown circular lesions with concentric rings','Yellowing around lesions','Premature leaf drop','Dark lesions on stem and fruits'],
    cause: 'Fungal pathogen Alternaria solani, favored by warm humid conditions',
    organic: [
      { name: 'Copper soap fungicide', dose: '3 ml/L water', method: 'Foliar spray' },
      { name: 'Baking soda solution', dose: '10g/L water', method: 'Foliar spray every 10 days' },
      { name: 'Neem oil', dose: '3 ml/L water', method: 'Foliar spray' },
    ],
    chemical: [
      { name: 'Mancozeb 75 WP', dose: '2.5 g/L water', method: 'Foliar spray every 7 days' },
      { name: 'Chlorothalonil 75 WP', dose: '2 g/L water', method: 'Preventive spray' },
      { name: 'Iprodione 50 WP', dose: '1.5 g/L water', method: 'Curative spray' },
    ],
    prevention: ['Crop rotation','Drip irrigation','Stake plants for airflow','Remove infected leaves','Fungicide application before disease onset'],
    expert: { name: 'Dr. Sunita Patel', phone: '+91-20-2553-4567', role: 'Horticulture Officer, Pune' },
  },
  {
    id: 'wilt', cropEmoji: '🌿', cropName: 'Cotton', diseaseName: 'Fusarium Wilt',
    confidence: 91, severity: 'High',
    symptoms: ['Yellowing of lower leaves','Wilting during midday','Brown vascular discoloration','Plant death in patches'],
    cause: 'Soil-borne fungus Fusarium oxysporum, persists in soil for years',
    organic: [
      { name: 'Trichoderma harzianum', dose: '4 kg/acre with FYM', method: 'Soil drenching' },
      { name: 'Pseudomonas fluorescens', dose: '10g/kg seed', method: 'Seed treatment' },
    ],
    chemical: [
      { name: 'Carbendazim 50 WP', dose: '1 g/L water', method: 'Soil drenching' },
      { name: 'Thiophanate methyl', dose: '1 g/L water', method: 'Soil drenching' },
    ],
    prevention: ['Use wilt-resistant varieties','Deep summer ploughing','Long crop rotation','Maintain soil pH 6.5-7','Avoid water-logging'],
    expert: { name: 'Dr. Anita Sharma', phone: '+91-79-2682-1234', role: 'Agricultural Officer, Ahmedabad' },
  },
  {
    id: 'yellow_mosaic', cropEmoji: '🫘', cropName: 'Soybean', diseaseName: 'Yellow Mosaic Virus',
    confidence: 87, severity: 'High',
    symptoms: ['Bright yellow patches on leaves','Mosaic pattern','Stunted growth','Shrivelled pods'],
    cause: 'Mungbean Yellow Mosaic Virus (MYMV), transmitted by whitefly',
    organic: [
      { name: 'Neem oil 0.5%', dose: '5 ml/L water', method: 'Foliar spray to control whitefly' },
      { name: 'Yellow sticky traps', dose: '20/acre', method: 'Field placement' },
    ],
    chemical: [
      { name: 'Imidacloprid 70 WS', dose: '5 g/kg seed', method: 'Seed treatment' },
      { name: 'Thiamethoxam 25 WG', dose: '0.5 g/L water', method: 'Foliar spray for whitefly' },
    ],
    prevention: ['Use virus-free certified seeds','Early sowing to escape peak whitefly period','Rogue out infected plants','Maintain weed-free field'],
    expert: { name: 'Dr. Ramesh Chandra', phone: '+91-731-2424-567', role: 'Plant Virologist, JNKVV Jabalpur' },
  },
];

/* ── Government Schemes ── */
const GOVT_SCHEMES = [
  {
    id: 'pm_kisan', name: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
    category: 'Income Support', state: 'All India', farmerCat: 'All Farmers',
    landHolding: 'Up to 2 Hectares', crops: 'All Crops',
    description: 'Income support of ₹6,000 per year to all farmer families, paid in 3 equal instalments of ₹2,000 directly to bank accounts.',
    eligibility: ['All land-holding farmer families','Must have valid Aadhaar','Must have bank account linked','Excludes institutional land holders, government employees with pension >10,000'],
    documents: ['Aadhaar Card','Land records (Khasra/Khatauni)','Bank account details','Mobile number'],
    benefits: '₹6,000 per year (₹2,000 per installment, 3 times a year)',
    lastDate: 'Ongoing', applyLink: 'https://pmkisan.gov.in',
    badge: 'green', icon: '💰',
  },
  {
    id: 'pm_fasal', name: 'PM Fasal Bima Yojana',
    category: 'Crop Insurance', state: 'All India', farmerCat: 'All Farmers',
    landHolding: 'Any Size', crops: 'Kharif, Rabi, Horticulture',
    description: 'Comprehensive crop insurance scheme providing financial support to farmers suffering crop loss/damage due to unforeseen events.',
    eligibility: ['All farmers growing notified crops','Compulsory for loanee farmers','Optional for non-loanee farmers'],
    documents: ['Land records','Sowing certificate','Bank account details','Aadhaar'],
    benefits: 'Up to 100% sum insured for crop loss. Premium: 1.5-5% of sum insured',
    lastDate: 'Before crop sowing', applyLink: 'https://pmfby.gov.in',
    badge: 'blue', icon: '🛡️',
  },
  {
    id: 'kisan_credit', name: 'Kisan Credit Card (KCC)',
    category: 'Credit & Finance', state: 'All India', farmerCat: 'All Farmers',
    landHolding: 'Any Size', crops: 'All Crops',
    description: 'Provides farmers with timely and adequate credit through a single credit card for agricultural and allied activities.',
    eligibility: ['Individual/joint borrowers who are owner cultivators','Tenant farmers, oral lessees and share croppers','Self Help Groups (SHGs) or Joint Liability Groups (JLGs)'],
    documents: ['Aadhaar/PAN/Voter ID','Land ownership documents','Passport size photo','Bank account'],
    benefits: 'Credit up to ₹3 lakh at 4% interest rate (after interest subvention). Higher limits based on landholding.',
    lastDate: 'Ongoing', applyLink: 'https://agricoop.nic.in',
    badge: 'yellow', icon: '💳',
  },
  {
    id: 'soil_health', name: 'Soil Health Card Scheme',
    category: 'Soil Management', state: 'All India', farmerCat: 'All Farmers',
    landHolding: 'Any Size', crops: 'All Crops',
    description: 'Issues Soil Health Cards to farmers with crop-wise recommendations of nutrients and fertilizers required for each field.',
    eligibility: ['All farmers are eligible','Priority to small and marginal farmers'],
    documents: ['Land details for soil sample collection'],
    benefits: 'Free soil testing + personalized fertilizer recommendations = save 10-20% on fertilizer costs + increase yield 10-15%',
    lastDate: 'Ongoing', applyLink: 'https://soilhealth.dac.gov.in',
    badge: 'green', icon: '🌱',
  },
  {
    id: 'pm_krishi', name: 'PM Krishi Sinchayee Yojana (PMKSY)',
    category: 'Irrigation', state: 'All India', farmerCat: 'All Farmers',
    landHolding: 'Any Size', crops: 'All Crops',
    description: '"More crop per drop" - ensures access to water for every agricultural farm, and improve water use efficiency.',
    eligibility: ['All farmers with own/leased land','Farmer groups, NGOs, SHGs also eligible for micro-irrigation'],
    documents: ['Land records','Water source details','Bank account','Aadhaar'],
    benefits: '55% subsidy for drip/sprinkler irrigation for small farmers. 45% for others.',
    lastDate: 'Ongoing', applyLink: 'https://pmksy.gov.in',
    badge: 'blue', icon: '💧',
  },
  {
    id: 'enam', name: 'e-NAM (National Agriculture Market)',
    category: 'Market Access', state: 'All India', farmerCat: 'All Farmers',
    landHolding: 'Any Size', crops: 'All Crops',
    description: 'Pan-India electronic trading portal that networks APMCs and provides a single window service for commodity arrivals, quality testing, and online payment.',
    eligibility: ['Registered farmers in any e-NAM linked APMC','Registration through local APMC or online'],
    documents: ['Bank account details','Aadhaar','Land records'],
    benefits: 'Better price discovery, transparent auction, direct payment to bank, eliminates middlemen.',
    lastDate: 'Ongoing', applyLink: 'https://enam.gov.in',
    badge: 'yellow', icon: '🏪',
  },
  {
    id: 'paramparagat', name: 'Paramparagat Krishi Vikas Yojana (PKVY)',
    category: 'Organic Farming', state: 'All India', farmerCat: 'All Farmers',
    landHolding: 'Any Size', crops: 'All Crops',
    description: 'Promotes organic farming through adoption of organic village by cluster approach and PGS certification.',
    eligibility: ['Farmer groups of minimum 50 farmers, 50 acres','PGS (Participatory Guarantee System) certification required'],
    documents: ['Group formation documents','Land records','Organic practice commitment'],
    benefits: '₹50,000 per hectare for 3 years. Organic certification support. Marketing linkages.',
    lastDate: 'As per state schedule', applyLink: 'https://agricoop.nic.in',
    badge: 'green', icon: '🌿',
  },
  {
    id: 'agri_infra', name: 'Agriculture Infrastructure Fund (AIF)',
    category: 'Post-harvest Infrastructure', state: 'All India', farmerCat: 'All Farmers & FPOs',
    landHolding: 'Any Size', crops: 'All Crops',
    description: '₹1 lakh crore fund for post-harvest management and community farming assets.',
    eligibility: ['Farmers, FPOs, PACS, Agri-entrepreneurs','For projects like cold storage, warehouses, processing units'],
    documents: ['Project report','Bank account','Land/lease documents','Aadhaar'],
    benefits: '3% interest subvention on loans up to ₹2 crore. 2 crore credit guarantee per project.',
    lastDate: 'Ongoing till 2025-26', applyLink: 'https://agriinfra.dac.gov.in',
    badge: 'blue', icon: '🏗️',
  },
];

/* ── Market Price Data ── */
const MARKET_PRICES = {
  'Tamil Nadu': {
    'Chennai': {
      'Paddy': { current: 2180, min: 2100, max: 2250, avg: 2175, unit: '₹/quintal', trend: 'up' },
      'Tomato': { current: 28, min: 20, max: 35, avg: 26, unit: '₹/kg', trend: 'up' },
      'Onion': { current: 22, min: 18, max: 28, avg: 23, unit: '₹/kg', trend: 'down' },
      'Banana': { current: 32, min: 25, max: 40, avg: 30, unit: '₹/kg', trend: 'stable' },
      'Coconut': { current: 18, min: 14, max: 22, avg: 17, unit: '₹/piece', trend: 'up' },
    },
    'Koyambedu': {
      'Tomato': { current: 26, min: 18, max: 32, avg: 24, unit: '₹/kg', trend: 'up' },
      'Chilli': { current: 95, min: 80, max: 110, avg: 90, unit: '₹/kg', trend: 'stable' },
      'Groundnut': { current: 5800, min: 5500, max: 6200, avg: 5850, unit: '₹/quintal', trend: 'up' },
    },
  },
  'Punjab': {
    'Amritsar': {
      'Wheat': { current: 2250, min: 2200, max: 2300, avg: 2250, unit: '₹/quintal', trend: 'stable' },
      'Paddy': { current: 2183, min: 2150, max: 2220, avg: 2183, unit: '₹/quintal', trend: 'up' },
      'Maize': { current: 1870, min: 1800, max: 1950, avg: 1870, unit: '₹/quintal', trend: 'down' },
      'Potato': { current: 1200, min: 1000, max: 1400, avg: 1200, unit: '₹/quintal', trend: 'stable' },
    },
  },
  'Maharashtra': {
    'Pune': {
      'Onion': { current: 24, min: 18, max: 30, avg: 23, unit: '₹/kg', trend: 'up' },
      'Tomato': { current: 22, min: 15, max: 28, avg: 20, unit: '₹/kg', trend: 'down' },
      'Soybean': { current: 4200, min: 4000, max: 4500, avg: 4200, unit: '₹/quintal', trend: 'stable' },
      'Cotton': { current: 6800, min: 6500, max: 7200, avg: 6850, unit: '₹/quintal', trend: 'up' },
    },
    'Nashik': {
      'Onion': { current: 20, min: 14, max: 26, avg: 19, unit: '₹/kg', trend: 'up' },
      'Tomato': { current: 20, min: 12, max: 26, avg: 18, unit: '₹/kg', trend: 'down' },
      'Grapes': { current: 55, min: 45, max: 70, avg: 55, unit: '₹/kg', trend: 'stable' },
    },
  },
  'Andhra Pradesh': {
    'Vijayawada': {
      'Paddy': { current: 2200, min: 2150, max: 2250, avg: 2200, unit: '₹/quintal', trend: 'stable' },
      'Chilli': { current: 110, min: 90, max: 130, avg: 108, unit: '₹/kg', trend: 'up' },
      'Turmeric': { current: 130, min: 110, max: 150, avg: 128, unit: '₹/kg', trend: 'up' },
    },
  },
};

/* ── Calendar Data ── */
const CROP_CALENDARS = {
  paddy: [
    { week: 1, task: 'Land Preparation', icon: '🚜', desc: 'Deep ploughing, puddling, levelling. Apply FYM.' },
    { week: 2, task: 'Nursery Preparation', icon: '🌱', desc: 'Prepare raised nursery beds. Soak seeds 24 hours.' },
    { week: 3, task: 'Seed Sowing (Nursery)', icon: '🌾', desc: 'Sow pre-germinated seeds in nursery. Water daily.' },
    { week: 5, task: 'Transplanting', icon: '🌿', desc: '25-day old seedlings transplanted. 2-3 seedlings/hill, 20x15 cm spacing.' },
    { week: 6, task: 'First Irrigation', icon: '💧', desc: 'Maintain 5 cm water depth. Apply Zinc Sulphate 25 kg/acre.' },
    { week: 7, task: 'First Fertilizer (Basal)', icon: '🧪', desc: 'Apply DAP 50 kg + MOP 20 kg/acre before transplanting.' },
    { week: 9, task: 'First Weeding', icon: '🌾', desc: 'Manual weeding or apply pre-emergence herbicide. Tiller stage.' },
    { week: 10, task: 'Second Nitrogen Split', icon: '🧪', desc: 'Apply Urea 25 kg/acre. Active tillering stage.' },
    { week: 12, task: 'Pest Monitoring', icon: '🐛', desc: 'Check for stem borer, leaf folder, BPH. Install light traps.' },
    { week: 14, task: 'Panicle Initiation Care', icon: '🌸', desc: 'Ensure adequate water. Third Urea split 20 kg/acre.' },
    { week: 16, task: 'Flowering', icon: '🌸', desc: 'Maintain 5 cm water. Avoid water stress. Monitor neck blast.' },
    { week: 18, task: 'Grain Filling', icon: '🌾', desc: 'Reduce water gradually. Monitor for false smut and sheath blight.' },
    { week: 20, task: 'Harvest Ready', icon: '✂️', desc: 'Drain field 2 weeks before harvest. Moisture content 20-22%.' },
    { week: 21, task: 'Harvest', icon: '🎉', desc: 'Use combine harvester or manual harvesting. Thresh and dry to 14% moisture.' },
  ],
  wheat: [
    { week: 1, task: 'Field Preparation', icon: '🚜', desc: 'Summer ploughing, 2-3 harrowings. Apply FYM 5 ton/acre.' },
    { week: 2, task: 'Seed Treatment', icon: '🌱', desc: 'Treat with Carboxin + Thiram 2.5g/kg seed.' },
    { week: 3, task: 'Sowing', icon: '🌾', desc: 'Sow in rows 20-22 cm apart. 40 kg seed/acre at 5 cm depth.' },
    { week: 4, task: 'Basal Fertilizer', icon: '🧪', desc: 'Apply DAP 50 kg + MOP 25 kg/acre at sowing.' },
    { week: 5, task: 'First Irrigation', icon: '💧', desc: 'Crown root initiation stage (CRI) - critical irrigation.' },
    { week: 7, task: 'First Urea Split', icon: '🧪', desc: 'Apply Urea 35 kg/acre at tillering after first irrigation.' },
    { week: 9, task: 'Second Irrigation', icon: '💧', desc: 'Tillering stage irrigation.' },
    { week: 10, task: 'Weed Control', icon: '🌿', desc: 'Apply 2,4-D or Clodinafop for weed control.' },
    { week: 11, task: 'Second Urea Split', icon: '🧪', desc: 'Apply Urea 25 kg/acre at jointing stage.' },
    { week: 12, task: 'Jointing Stage Irrigation', icon: '💧', desc: 'Third irrigation. Monitor for aphids and rust.' },
    { week: 14, task: 'Flowering Irrigation', icon: '💧', desc: 'Fourth critical irrigation at flowering stage.' },
    { week: 15, task: 'Grain Filling Irrigation', icon: '💧', desc: 'Fifth irrigation. Stop irrigation 10 days before harvest.' },
    { week: 16, task: 'Harvest', icon: '🎉', desc: 'Harvest at 12-14% moisture. Use combine harvester.' },
  ],
  maize: [
    { week: 1, task: 'Field Preparation', icon: '🚜', desc: 'Deep plough and form ridges. Apply FYM 4 ton/acre.' },
    { week: 1, task: 'Seed Treatment', icon: '🌱', desc: 'Treat with Thiram 2g/kg seed.' },
    { week: 2, task: 'Sowing', icon: '🌽', desc: 'Sow 2 seeds/hill at 60x20 cm spacing. Depth 3-4 cm.' },
    { week: 3, task: 'Thinning', icon: '✂️', desc: 'Remove excess seedlings, keep 1 per hill at 15 days.' },
    { week: 3, task: 'Basal Fertilizer', icon: '🧪', desc: 'Apply Urea 25 kg + DAP 50 kg + MOP 30 kg/acre.' },
    { week: 4, task: 'First Irrigation', icon: '💧', desc: 'Irrigate at knee-high stage (25-30 days).' },
    { week: 6, task: 'First Urea Split', icon: '🧪', desc: 'Apply Urea 25 kg/acre at knee-high stage.' },
    { week: 7, task: 'Earthing Up', icon: '🌿', desc: 'Earthing up at 30-35 days to strengthen roots.' },
    { week: 8, task: 'Second Urea Split', icon: '🧪', desc: 'Apply Urea 20 kg/acre at tasseling.' },
    { week: 9, task: 'Tasseling', icon: '🌸', desc: 'Critical water stage. Ensure adequate irrigation.' },
    { week: 11, task: 'Silking & Grain Fill', icon: '🌽', desc: 'Irrigation at silking. Monitor for cob borers.' },
    { week: 12, task: 'Harvest', icon: '🎉', desc: 'Harvest at milk stage for sweet corn; dry for grain. 75-80 days.' },
  ],
};

/* ── Weather Data (Mock) ── */
const WEATHER_DATA = {
  default: {
    temp: 28, feels_like: 31, humidity: 72, wind: 12, uv: 7,
    condition: 'Partly Cloudy', icon: '⛅',
    rainfall_chance: 35, rainfall_mm: 0,
    forecast: [
      { day: 'Today', icon: '⛅', high: 32, low: 24, rain: 35 },
      { day: 'Tomorrow', icon: '🌧️', high: 29, low: 23, rain: 75 },
      { day: 'Wed', icon: '🌦️', high: 27, low: 22, rain: 60 },
      { day: 'Thu', icon: '☀️', high: 34, low: 25, rain: 10 },
      { day: 'Fri', icon: '☀️', high: 35, low: 26, rain: 5 },
      { day: 'Sat', icon: '🌤️', high: 33, low: 25, rain: 20 },
      { day: 'Sun', icon: '🌧️', high: 28, low: 22, rain: 80 },
    ],
    farming_advice: [
      { icon: '🌧️', type: 'warning', text: 'Heavy rain expected tomorrow. Avoid pesticide application.' },
      { icon: '🌡️', type: 'info', text: 'High humidity (72%) — monitor for fungal diseases.' },
      { icon: '☀️', type: 'success', text: 'Good conditions for irrigation and fertilizer application today.' },
      { icon: '💨', type: 'info', text: 'Low wind speed. Suitable for spraying.' },
    ],
  },
};

/* ── Expert Contacts ── */
const EXPERT_CONTACTS = [
  {
    category: 'Agricultural Officer',
    emoji: '👨‍🌾', bgColor: '#22c55e',
    name: 'Dr. R. Murugesan', phone: '+91-44-2452-1234', email: 'ao.namakkal@tn.gov.in',
    address: 'Agricultural Office, Namakkal, Tamil Nadu – 637 001',
    hours: 'Mon-Fri: 9:00 AM – 5:30 PM', mapLink: 'https://maps.google.com',
    specialization: 'Paddy, Sugarcane, Groundnut',
  },
  {
    category: 'Horticulture Officer',
    emoji: '🌻', bgColor: '#f59e0b',
    name: 'Mrs. S. Kavitha', phone: '+91-44-2553-5678', email: 'ho.coimbatore@tn.gov.in',
    address: 'Horticulture Office, Coimbatore, Tamil Nadu – 641 001',
    hours: 'Mon-Fri: 9:00 AM – 5:00 PM', mapLink: 'https://maps.google.com',
    specialization: 'Banana, Coconut, Vegetables',
  },
  {
    category: 'Veterinary Doctor',
    emoji: '🐄', bgColor: '#06b6d4',
    name: 'Dr. P. Vijayakumar', phone: '+91-422-2312-789', email: 'vet.cbr@tn.gov.in',
    address: 'Veterinary Hospital, RS Puram, Coimbatore, Tamil Nadu',
    hours: 'Mon-Sat: 8:00 AM – 4:00 PM', mapLink: 'https://maps.google.com',
    specialization: 'Cattle, Poultry, Goat',
  },
  {
    category: 'Soil Testing Laboratory',
    emoji: '🧪', bgColor: '#8b5cf6',
    name: 'TNAU Soil Testing Lab', phone: '+91-422-6611-200', email: 'soillab@tnau.ac.in',
    address: 'Tamil Nadu Agricultural University, Coimbatore – 641 003',
    hours: 'Mon-Fri: 9:00 AM – 5:00 PM', mapLink: 'https://maps.google.com',
    specialization: 'Macro & Micro Nutrient Analysis, pH, EC testing',
  },
  {
    category: 'Seed Distribution Center',
    emoji: '🌱', bgColor: '#84cc16',
    name: 'TNSC Seed Center', phone: '+91-44-2854-3210', email: 'seeds@tnsc.tn.gov.in',
    address: 'Tamil Nadu Seed Corporation, Chennai – 600 006',
    hours: 'Mon-Sat: 9:00 AM – 6:00 PM', mapLink: 'https://maps.google.com',
    specialization: 'Certified paddy, wheat, vegetable seeds',
  },
  {
    category: 'Fertilizer Dealer',
    emoji: '🧪', bgColor: '#f97316',
    name: 'Arasu Agri Store', phone: '+91-98421-56789', email: 'arasu.agri@gmail.com',
    address: 'Market Road, Namakkal, Tamil Nadu – 637 001',
    hours: 'Mon-Sun: 8:00 AM – 8:00 PM', mapLink: 'https://maps.google.com',
    specialization: 'All fertilizers, pesticides, organic inputs',
  },
  {
    category: 'Krishi Vigyan Kendra (KVK)',
    emoji: '🏛️', bgColor: '#0ea5e9',
    name: 'KVK Namakkal', phone: '+91-4286-278901', email: 'kvk.namakkal@icar.gov.in',
    address: 'KVK Campus, Mohanur Road, Namakkal, TN – 637 001',
    hours: 'Mon-Sat: 9:00 AM – 5:30 PM', mapLink: 'https://maps.google.com',
    specialization: 'Training, technology demonstration, soil testing',
  },
  {
    category: 'Farmer Producer Organization (FPO)',
    emoji: '🤝', bgColor: '#ec4899',
    name: 'Namakkal Farmers FPO', phone: '+91-4286-225678', email: 'fpo.namakkal@gmail.com',
    address: 'Collector Office Road, Namakkal, Tamil Nadu',
    hours: 'Mon-Fri: 9:30 AM – 5:00 PM', mapLink: 'https://maps.google.com',
    specialization: 'Collective marketing, input supply, credit linkage',
  },
];

/* ── Weekly Price History (for charts) ── */
const PRICE_HISTORY = {
  Paddy:   [2100, 2120, 2150, 2170, 2160, 2175, 2180],
  Wheat:   [2200, 2210, 2230, 2250, 2245, 2240, 2250],
  Tomato:  [18, 20, 24, 22, 26, 28, 28],
  Onion:   [26, 24, 22, 20, 22, 24, 22],
  Cotton:  [6500, 6600, 6650, 6700, 6750, 6800, 6800],
  Soybean: [4000, 4050, 4100, 4150, 4180, 4200, 4200],
};
