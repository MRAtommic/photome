import type { Plugin, ViteDevServer } from 'vite';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';

function sendJson(res: ServerResponse, status: number, payload: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

async function readRawBody(req: IncomingMessage, maxBytes = 60 * 1024 * 1024): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let total = 0;
    req.on('data', (chunk: Buffer) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error('File exceeds maximum allowed size (60MB)'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

function formatExposureTime(val: unknown): string {
  if (typeof val !== 'number' || !Number.isFinite(val) || val <= 0) return '';
  if (val >= 1) return `${Number(val.toFixed(1))}s`;
  const denom = Math.round(1 / val);
  return `1/${denom}s`;
}

function formatFocalLength(val: unknown): string {
  if (typeof val !== 'number' || !Number.isFinite(val) || val <= 0) return '';
  return `${Math.round(val)}mm`;
}

function formatAperture(val: unknown): string {
  if (typeof val !== 'number' || !Number.isFinite(val) || val <= 0) return '';
  const rounded = Math.round(val * 10) / 10;
  return `f/${rounded}`;
}

function formatDate(val: unknown): string {
  if (!val) return '';
  const d = val instanceof Date ? val : new Date(String(val));
  if (Number.isNaN(d.getTime())) return '';
  return d.toISOString().slice(0, 10);
}

export function localStudioPlugin(): Plugin {
  return {
    name: 'local-studio-admin',
    apply: 'serve',
    configureServer(server: ViteDevServer) {
      const rootDir = server.config.root;
      const contentPath = path.join(rootDir, 'public', 'data', 'site-content.json');
      const uploadsDir = path.join(rootDir, 'public', 'photos', 'uploads');

      server.middlewares.use(async (req, res, next) => {
        const url = req.url?.split('?')[0] ?? '';
        if (!url.startsWith('/api/studio/')) {
          return next();
        }

        try {
          if (url === '/api/studio/health' && req.method === 'GET') {
            return sendJson(res, 200, { ok: true, mode: 'local-studio' });
          }

          if (url === '/api/studio/content' && req.method === 'GET') {
            const raw = await fs.readFile(contentPath, 'utf-8');
            return sendJson(res, 200, JSON.parse(raw));
          }

          if (url === '/api/studio/content' && req.method === 'POST') {
            const body = await readRawBody(req, 5 * 1024 * 1024);
            const parsed = JSON.parse(body.toString('utf-8'));
            await fs.mkdir(path.dirname(contentPath), { recursive: true });
            await fs.writeFile(contentPath, JSON.stringify(parsed, null, 2) + '\n', 'utf-8');
            return sendJson(res, 200, { ok: true, savedAt: new Date().toISOString() });
          }

          if (url === '/api/studio/upload' && req.method === 'POST') {
            const buffer = await readRawBody(req);
            if (!buffer.length) {
              return sendJson(res, 400, { error: 'Empty upload payload' });
            }

            const kind = req.headers['x-upload-kind'] === 'before' ? 'before' : 'photo';
            const rawName = decodeURIComponent(String(req.headers['x-filename'] || 'photo.jpg'));
            const safeBase = rawName
              .replace(/\.[^.]+$/, '')
              .toLowerCase()
              .replace(/[^a-z0-9-_]+/g, '-')
              .replace(/^-+|-+$/g, '')
              .slice(0, 36) || 'frame';

            const id = `${safeBase}-${crypto.randomBytes(4).toString('hex')}`;
            await fs.mkdir(uploadsDir, { recursive: true });

            const [{ default: sharp }, exifr] = await Promise.all([
              import('sharp'),
              import('exifr'),
            ]);

            // Parse EXIF metadata directly from the original uploaded Sony a6000 JPG
            let exifData: Record<string, unknown> = {};
            try {
              const parsed = await exifr.parse(buffer, {
                pick: [
                  'Make',
                  'Model',
                  'LensModel',
                  'LensInfo',
                  'FocalLength',
                  'FocalLengthIn35mmFormat',
                  'FNumber',
                  'ExposureTime',
                  'ISO',
                  'DateTimeOriginal',
                ],
              });
              if (parsed) exifData = parsed;
            } catch {
              // Ignore EXIF errors for stripped images
            }

            const rotated = sharp(buffer, { failOn: 'none' }).rotate();
            const meta = await rotated.metadata();
            const origW = meta.width ?? 2400;
            const origH = meta.height ?? 1600;

            if (kind === 'before') {
              const beforeFilename = `${id}-before.webp`;
              await sharp(buffer, { failOn: 'none' })
                .rotate()
                .toColorspace('srgb')
                .resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true })
                .webp({ quality: 94, effort: 4 })
                .toFile(path.join(uploadsDir, beforeFilename));

              return sendJson(res, 200, {
                ok: true,
                id,
                url: `photos/uploads/${beforeFilename}`,
              });
            }

            const thumbFile = `${id}-thumb.webp`;
            const displayFile = `${id}-display.webp`;
            const masterFile = `${id}-master.jpg`;

            // 1. Thumb (fast gallery grid load)
            await sharp(buffer, { failOn: 'none' })
              .rotate()
              .toColorspace('srgb')
              .resize({ width: 900, height: 900, fit: 'inside', withoutEnlargement: true })
              .webp({ quality: 88, effort: 4 })
              .toFile(path.join(uploadsDir, thumbFile));

            // 2. Display (crisp 2400px high-quality for storytelling view, color faithful)
            const displayInfo = await sharp(buffer, { failOn: 'none' })
              .rotate()
              .toColorspace('srgb')
              .resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true })
              .webp({ quality: 95, smartSubsample: false, effort: 4 })
              .toFile(path.join(uploadsDir, displayFile));

            // 3. Master (near-RAW sharpness for 100% zoom lightbox, 4:4:4 chroma subsampling)
            await sharp(buffer, { failOn: 'none' })
              .rotate()
              .toColorspace('srgb')
              .resize({ width: 4800, height: 4800, fit: 'inside', withoutEnlargement: true })
              .jpeg({ quality: 96, chromaSubsampling: '4:4:4', mozjpeg: true })
              .toFile(path.join(uploadsDir, masterFile));

            const cameraModel =
              typeof exifData.Model === 'string' && exifData.Model.trim()
                ? exifData.Model.replace(/^ILCE-6000$/i, 'Sony α6000 (ILCE-6000)').trim()
                : 'Sony α6000';

            const exif = {
              camera: cameraModel,
              lens: typeof exifData.LensModel === 'string' ? exifData.LensModel.trim() : '',
              focalLength: formatFocalLength(exifData.FocalLength),
              aperture: formatAperture(exifData.FNumber),
              shutter: formatExposureTime(exifData.ExposureTime),
              iso: typeof exifData.ISO === 'number' ? `ISO ${exifData.ISO}` : '',
              dateTaken: formatDate(exifData.DateTimeOriginal),
            };

            return sendJson(res, 200, {
              ok: true,
              id,
              width: displayInfo.width || origW,
              height: displayInfo.height || origH,
              urls: {
                thumb: `photos/uploads/${thumbFile}`,
                display: `photos/uploads/${displayFile}`,
                master: `photos/uploads/${masterFile}`,
              },
              exif,
            });
          }

          if (url === '/api/studio/delete-files' && req.method === 'POST') {
            const body = await readRawBody(req, 1024 * 1024);
            const { paths } = JSON.parse(body.toString('utf-8')) as { paths?: string[] };
            if (Array.isArray(paths)) {
              for (const rel of paths) {
                if (typeof rel === 'string' && rel.startsWith('photos/uploads/')) {
                  const full = path.join(rootDir, 'public', rel);
                  await fs.unlink(full).catch(() => {});
                }
              }
            }
            return sendJson(res, 200, { ok: true });
          }

          return sendJson(res, 404, { error: 'Unknown studio endpoint' });
        } catch (err) {
          const message = err instanceof Error ? err.message : 'Internal Studio error';
          return sendJson(res, 500, { error: message });
        }
      });
    },
  };
}
