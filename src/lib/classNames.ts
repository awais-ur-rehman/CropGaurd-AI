export const CLASS_NAMES = [
  'Pepper__bell___Bacterial_spot',
  'Pepper__bell___healthy',
  'PlantVillage',
  'Potato___Early_blight',
  'Potato___Late_blight',
  'Potato___healthy',
  'Tomato_Bacterial_spot',
  'Tomato_Early_blight',
  'Tomato_Late_blight',
  'Tomato_Leaf_Mold',
  'Tomato_Septoria_leaf_spot',
  'Tomato_Spider_mites_Two_spotted_spider_mite',
  'Tomato__Target_Spot',
  'Tomato__Tomato_YellowLeaf__Curl_Virus',
  'Tomato__Tomato_mosaic_virus',
  'Tomato_healthy',
] as const;

const DISPLAY_NAME_MAP = new Map<string, string>([
  ['Pepper__bell___Bacterial_spot', 'Bacterial Spot'],
  ['Pepper__bell___healthy', 'Healthy'],
  ['PlantVillage', 'Unknown'],
  ['Potato___Early_blight', 'Early Blight'],
  ['Potato___Late_blight', 'Late Blight'],
  ['Potato___healthy', 'Healthy'],
  ['Tomato_Bacterial_spot', 'Bacterial Spot'],
  ['Tomato_Early_blight', 'Early Blight'],
  ['Tomato_Late_blight', 'Late Blight'],
  ['Tomato_Leaf_Mold', 'Leaf Mold'],
  ['Tomato_Septoria_leaf_spot', 'Septoria Leaf Spot'],
  ['Tomato_Spider_mites_Two_spotted_spider_mite', 'Spider Mites'],
  ['Tomato__Target_Spot', 'Target Spot'],
  ['Tomato__Tomato_YellowLeaf__Curl_Virus', 'Yellow Leaf Curl Virus'],
  ['Tomato__Tomato_mosaic_virus', 'Mosaic Virus'],
  ['Tomato_healthy', 'Healthy'],
]);

const CROP_MAP = new Map<string, string>([
  ['Pepper__bell___Bacterial_spot', 'Bell Pepper'],
  ['Pepper__bell___healthy', 'Bell Pepper'],
  ['PlantVillage', 'Unknown'],
  ['Potato___Early_blight', 'Potato'],
  ['Potato___Late_blight', 'Potato'],
  ['Potato___healthy', 'Potato'],
  ['Tomato_Bacterial_spot', 'Tomato'],
  ['Tomato_Early_blight', 'Tomato'],
  ['Tomato_Late_blight', 'Tomato'],
  ['Tomato_Leaf_Mold', 'Tomato'],
  ['Tomato_Septoria_leaf_spot', 'Tomato'],
  ['Tomato_Spider_mites_Two_spotted_spider_mite', 'Tomato'],
  ['Tomato__Target_Spot', 'Tomato'],
  ['Tomato__Tomato_YellowLeaf__Curl_Virus', 'Tomato'],
  ['Tomato__Tomato_mosaic_virus', 'Tomato'],
  ['Tomato_healthy', 'Tomato'],
]);

export function getDisplayName(className: string): string {
  return DISPLAY_NAME_MAP.get(className) ?? className;
}

export function getCropName(className: string): string {
  return CROP_MAP.get(className) ?? 'Unknown';
}
