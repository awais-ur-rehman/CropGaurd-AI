import type { RemedyInfo, Region } from '@/types';

const REMEDY_DB: Record<string, RemedyInfo> = {
  Pepper__bell___Bacterial_spot: {
    disease: 'Bacterial Spot',
    crop: 'Bell Pepper',
    severity: 'Medium-High',
    remedies: {
      'South Asia': ['Neem oil spray (5ml/L water)', 'Copper hydroxide 2g/L', 'Pseudomonas fluorescens bio-agent', 'Remove infected leaves and burn'],
      'Sub-Saharan Africa': ['Copper oxychloride spray', 'Wood ash solution', 'Neem seed kernel extract', 'Crop rotation with non-solanaceae'],
      'Southeast Asia': ['Bordeaux mixture 1%', 'Trichoderma harzianum application', 'Garlic-chili extract spray', 'Improve drainage'],
      'Latin America': ['Copper sulfate spray', 'Bacillus subtilis bio-control', 'Compost tea foliar spray', 'Resistant variety selection'],
      General: ['Remove infected plant parts', 'Avoid overhead irrigation', 'Apply copper-based fungicide', 'Practice 3-year crop rotation'],
    },
  },
  Pepper__bell___healthy: {
    disease: 'Healthy',
    crop: 'Bell Pepper',
    severity: 'N/A',
    remedies: {
      General: ['Plant is healthy! Continue regular care', 'Monitor regularly for early signs of disease', 'Maintain proper nutrition and watering'],
    },
  },
  Potato___Early_blight: {
    disease: 'Early Blight',
    crop: 'Potato',
    severity: 'Medium',
    remedies: {
      'South Asia': ['Mancozeb 2.5g/L spray at 45 days', 'Neem oil preventive spray', 'Adequate potassium fertilization'],
      General: ['Apply fungicide at first symptom', 'Hill soil around plant base', 'Ensure proper plant nutrition', 'Use certified seed potatoes'],
    },
  },
  Potato___Late_blight: {
    disease: 'Late Blight',
    crop: 'Potato',
    severity: 'Critical',
    remedies: {
      'South Asia': ['Metalaxyl + Mancozeb spray', 'Destroy infected haulms before harvest', 'Use resistant varieties like Kufri Jyoti'],
      'Sub-Saharan Africa': ['Ridomil spray at disease onset', 'Hill potatoes well', 'Harvest early if outbreak severe'],
      General: ['URGENT: Apply systemic fungicide', 'Destroy infected foliage', 'Do not harvest during wet conditions', 'Monitor weather forecasts'],
    },
  },
  Potato___healthy: {
    disease: 'Healthy',
    crop: 'Potato',
    severity: 'N/A',
    remedies: {
      General: ['Plant is healthy! Continue regular care', 'Monitor regularly for early signs of disease', 'Maintain proper nutrition and watering'],
    },
  },
  Tomato_Bacterial_spot: {
    disease: 'Bacterial Spot',
    crop: 'Tomato',
    severity: 'Medium-High',
    remedies: {
      'South Asia': ['Streptocycline 0.01% + Copper oxychloride 0.3%', 'Pseudomonas fluorescens spray', 'Hot water seed treatment 50°C 25min'],
      'Sub-Saharan Africa': ['Copper hydroxide spray', 'Clean seed selection', 'Crop rotation 2-3 years', 'Avoid working in wet fields'],
      General: ['Copper-based bactericide', 'Pathogen-free seed/transplants', 'Avoid overhead irrigation', 'Remove crop debris after harvest'],
    },
  },
  Tomato_Early_blight: {
    disease: 'Early Blight',
    crop: 'Tomato',
    severity: 'Medium',
    remedies: {
      'South Asia': ['Trichoderma viride 4g/kg seed treatment', 'Mancozeb 2.5g/L spray', 'Neem cake application 250kg/ha', 'Mulching with dry leaves'],
      'Sub-Saharan Africa': ['Wood ash dusting on leaves', 'Marigold companion planting', 'Compost tea spray weekly', 'Proper plant spacing 60cm'],
      'Southeast Asia': ['Bordeaux mixture 1%', 'Baking soda spray 5g/L', 'Papaya leaf extract', 'Stake plants for air circulation'],
      'Latin America': ['Chlorothalonil preventive spray', 'Vermicompost tea', 'Sulfur dusting', 'Remove lower leaves touching soil'],
      General: ['Remove affected lower leaves', 'Mulch around base', 'Water at soil level not leaves', 'Apply fungicide preventively'],
    },
  },
  Tomato_Late_blight: {
    disease: 'Late Blight',
    crop: 'Tomato',
    severity: 'Critical',
    remedies: {
      'South Asia': ['Metalaxyl + Mancozeb 2.5g/L', 'Pseudomonas fluorescens spray', 'Destroy infected plants immediately', 'Use resistant varieties like Arka Rakshak'],
      'Sub-Saharan Africa': ['Ridomil Gold spray', 'Destroy all infected material by burning', 'Plant on raised beds', 'Avoid rainy season planting'],
      'Southeast Asia': ['Phosphorous acid spray', 'Trichoderma soil application', 'Improve field drainage', 'Scout daily during wet weather'],
      'Latin America': ['Cymoxanil + Mancozeb spray', 'Biological control with Bacillus', 'Plastic mulch to reduce splash', 'Greenhouse cultivation'],
      General: ['URGENT: Remove and destroy infected plants', 'Apply systemic fungicide immediately', 'Do not compost infected material', 'Alert neighboring farmers'],
    },
  },
  Tomato_Leaf_Mold: {
    disease: 'Leaf Mold',
    crop: 'Tomato',
    severity: 'Medium',
    remedies: {
      'South Asia': ['Improve greenhouse ventilation', 'Carbendazim 1g/L spray', 'Neem oil 3ml/L', 'Reduce humidity below 85%'],
      'Sub-Saharan Africa': ['Open-sided greenhouse design', 'Garlic extract spray', 'Wood ash application', 'Resistant varieties'],
      General: ['Increase air circulation', 'Reduce humidity', 'Remove infected leaves', 'Apply fungicide if severe'],
    },
  },
  Tomato_Septoria_leaf_spot: {
    disease: 'Septoria Leaf Spot',
    crop: 'Tomato',
    severity: 'Medium',
    remedies: {
      'South Asia': ['Mancozeb 2.5g/L preventive spray', 'Remove infected lower leaves', 'Mulching to prevent soil splash'],
      General: ['Remove infected leaves promptly', 'Apply chlorothalonil or mancozeb', 'Mulch to prevent rain splash', 'Ensure good air circulation'],
    },
  },
  Tomato_Spider_mites_Two_spotted_spider_mite: {
    disease: 'Spider Mites (Two-Spotted)',
    crop: 'Tomato',
    severity: 'Medium',
    remedies: {
      'South Asia': ['Neem oil spray 5ml/L', 'Release predatory mites (Phytoseiulus)', 'Sulfur dusting', 'Strong water spray to dislodge'],
      'Sub-Saharan Africa': ['Tobacco leaf extract spray', 'Soap solution 20g/L', 'Predatory mite introduction', 'Intercrop with coriander'],
      General: ['Spray neem or insecticidal soap', 'Introduce predatory mites', 'Keep plants well-watered', 'Avoid dusty conditions'],
    },
  },
  Tomato__Target_Spot: {
    disease: 'Target Spot',
    crop: 'Tomato',
    severity: 'Medium',
    remedies: {
      General: ['Apply chlorothalonil preventively', 'Remove lower infected leaves', 'Improve plant spacing', 'Avoid overhead watering'],
    },
  },
  Tomato__Tomato_YellowLeaf__Curl_Virus: {
    disease: 'Tomato Yellow Leaf Curl Virus',
    crop: 'Tomato',
    severity: 'Critical',
    remedies: {
      'South Asia': ['Install yellow sticky traps for whitefly', 'Imidacloprid seed treatment', 'Use resistant varieties (Ty genes)', 'Silver mulch to repel whitefly'],
      'Sub-Saharan Africa': ['Neem oil spray for whitefly control', 'Remove and destroy infected plants', 'Use fine mesh netting 50-mesh', 'Plant barrier crops around field'],
      General: ['No cure - manage whitefly vector', 'Remove infected plants immediately', 'Use virus-resistant varieties', 'Control whitefly population'],
    },
  },
  Tomato__Tomato_mosaic_virus: {
    disease: 'Tomato Mosaic Virus',
    crop: 'Tomato',
    severity: 'High',
    remedies: {
      'South Asia': ['Seed treatment with trisodium phosphate 10%', 'Milk spray 20% to inhibit spread', 'Remove infected plants', 'Disinfect tools with bleach'],
      General: ['No chemical cure available', 'Remove and destroy infected plants', 'Disinfect all tools between plants', 'Use certified virus-free seed'],
    },
  },
  Tomato_healthy: {
    disease: 'Healthy',
    crop: 'Tomato',
    severity: 'N/A',
    remedies: {
      General: ['Plant is healthy! Continue regular care', 'Monitor regularly for early signs of disease', 'Maintain proper nutrition and watering'],
    },
  },
};

export function getRemedyInfo(className: string): RemedyInfo | null {
  return REMEDY_DB[className] ?? null;
}

export function getRemediesForRegion(className: string, region: Region): string[] {
  const info = REMEDY_DB[className];
  if (!info) return [];
  return info.remedies[region] ?? info.remedies.General ?? [];
}

export function getAllRemedyEntries(): [string, RemedyInfo][] {
  return Object.entries(REMEDY_DB);
}
