import { InferenceSession, Tensor, env } from 'onnxruntime-web';
import { CLASS_NAMES } from './classNames';
import {
  MODEL_PATH,
  IMG_SIZE,
  NUM_CLASSES,
  CONFIDENCE_THRESHOLD,
  TOP_K,
  PLANTVILLAGE_INDEX,
} from './constants';
import type { Prediction } from '@/types';

// Configure WASM path so ONNX runtime finds the files in public/
env.wasm.wasmPaths = '/';

// Singleton model session — loaded once, reused across scans (advanced-init-once rule)
let sessionPromise: Promise<InferenceSession> | null = null;

export function getModelSession(
  onProgress?: (progress: number) => void
): Promise<InferenceSession> {
  if (sessionPromise) return sessionPromise;

  sessionPromise = loadModel(onProgress).catch((err) => {
    sessionPromise = null;
    throw err;
  });

  return sessionPromise;
}

async function loadModel(
  onProgress?: (progress: number) => void
): Promise<InferenceSession> {
  // Fetch model with progress tracking
  const response = await fetch(MODEL_PATH);
  if (!response.ok) {
    throw new Error(`Failed to fetch model: ${response.status}`);
  }

  const contentLength = response.headers.get('content-length');
  const total = contentLength ? parseInt(contentLength, 10) : 0;

  const reader = response.body?.getReader();
  if (!reader) {
    throw new Error('Failed to get response reader');
  }

  const chunks: Uint8Array[] = [];
  let received = 0;

  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    received += value.length;
    if (total > 0) {
      onProgress?.(Math.round((received / total) * 100));
    }
  }

  // Combine chunks into single buffer
  const modelBuffer = new Uint8Array(received);
  let offset = 0;
  for (const chunk of chunks) {
    modelBuffer.set(chunk, offset);
    offset += chunk.length;
  }

  onProgress?.(100);

  // Create session with WASM backend
  const session = await InferenceSession.create(modelBuffer.buffer, {
    executionProviders: ['wasm'],
  });

  return session;
}

function softmax(logits: Float32Array): Float32Array {
  let maxLogit = -Infinity;
  for (let i = 0; i < logits.length; i++) {
    if (logits[i] > maxLogit) maxLogit = logits[i];
  }
  const exps = new Float32Array(logits.length);
  let sumExp = 0;

  for (let i = 0; i < logits.length; i++) {
    exps[i] = Math.exp(logits[i] - maxLogit);
    sumExp += exps[i];
  }

  for (let i = 0; i < exps.length; i++) {
    exps[i] /= sumExp;
  }

  return exps;
}

export async function runInference(
  imageData: Float32Array,
  session: InferenceSession
): Promise<Prediction[]> {
  const inputTensor = new Tensor('float32', imageData, [1, 3, IMG_SIZE, IMG_SIZE]);

  const inputName = session.inputNames[0];
  const feeds: Record<string, Tensor> = { [inputName]: inputTensor };
  const results = await session.run(feeds);

  const outputName = session.outputNames[0];
  const logits = results[outputName].data as Float32Array;

  const probabilities = softmax(logits);

  // Build predictions, filter by threshold, sort by confidence
  const predictions: Prediction[] = [];
  for (let i = 0; i < NUM_CLASSES; i++) {
    if (i === PLANTVILLAGE_INDEX) continue; // Skip dataset artifact
    if (probabilities[i] >= CONFIDENCE_THRESHOLD) {
      predictions.push({
        classIndex: i,
        className: CLASS_NAMES[i],
        confidence: probabilities[i],
      });
    }
  }

  predictions.sort((a, b) => b.confidence - a.confidence);

  return predictions.slice(0, TOP_K);
}

export function isPlantVillageResult(predictions: Prediction[]): boolean {
  return predictions.length === 0;
}
