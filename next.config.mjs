import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        path: false,
        crypto: false,
        module: false,
      };
      // Point directly to wasm-only JS bundle (CJS, not ESM)
      config.resolve.alias = {
        ...config.resolve.alias,
        'onnxruntime-web': path.resolve(
          __dirname,
          'node_modules/onnxruntime-web/dist/ort.wasm.min.js'
        ),
      };
      // Don't minimize the ONNX runtime worker files
      config.module.rules.push({
        test: /ort-wasm.*\.mjs$/,
        type: 'asset/resource',
        generator: {
          filename: 'static/chunks/[name][ext]',
        },
      });
    }
    // Externalize onnxruntime on server
    if (isServer) {
      config.externals = config.externals || [];
      config.externals.push('onnxruntime-web');
    }
    return config;
  },
  headers: async () => [
    {
      source: '/models/:path*',
      headers: [
        { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
      ],
    },
  ],
};

export default nextConfig;
