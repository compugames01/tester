import { NextRequest, NextResponse } from 'next/server';

// Orígenes permitidos
const ALLOWED_ORIGINS = [
  // Orígenes de producción
  'https://privateleakhub.com/',
  'https://privateleakhub.com',
  'https://improved-marmoset-openly.ngrok-free.app',
  process.env.NEXT_PUBLIC_BASE_URL,
  // Solo permitir localhost en desarrollo
  ...(process.env.NODE_ENV !== 'production' ? [
    'http://localhost:3000',
    'http://127.0.0.1:3000',
    'https://improved-marmoset-openly.ngrok-free.app'
  ] : [])
].filter(Boolean);

// Todas las rutas de API requieren verificación estricta de origen
const PROTECTED_API_ROUTES = ['/api'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Agregar headers de caché para recursos estáticos y videos
  const response = NextResponse.next();

  // Headers de caché para recursos estáticos de Next.js
  if (pathname.startsWith('/_next/static/')) {
    response.headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  }

  // Headers de caché para imágenes optimizadas de Next.js
  if (pathname.startsWith('/_next/image')) {
    response.headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  }

  // Headers de caché para archivos de video (si se sirven desde Next.js)
  // NOTA: Los videos externos (s1.kalu4ever.online - AWS S3 + CloudFront) necesitan headers
  // configurados en CloudFront. Pasos:
  // 1. CloudFront Console > Policies > Response headers > Create policy
  // 2. Agregar headers: Cache-Control: "public, max-age=31536000, immutable"
  // 3. Agregar headers: Accept-Ranges: "bytes"
  // 4. Aplicar la policy al behavior de /media/* en tu distribución
  // 5. Ver docs/cloudfront-cache-config.md para detalles completos
  // 6. O ejecutar: ./scripts/setup-cloudfront-cache.sh [DISTRIBUTION_ID]
  const videoExtensions = ['.mp4', '.webm', '.mov', '.ogg', '.avi', '.mkv', '.flv', '.wmv', '.m4v'];
  const isVideo = videoExtensions.some(ext => pathname.toLowerCase().endsWith(ext));
  if (isVideo) {
    response.headers.set('Cache-Control', 'public, max-age=31536000, immutable');
    response.headers.set('Accept-Ranges', 'bytes'); // Soporte para range requests (streaming)
  }

  // Headers de caché para imágenes
  const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.avif', '.svg'];
  const isImage = imageExtensions.some(ext => pathname.toLowerCase().endsWith(ext));
  if (isImage) {
    response.headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  }

  // Headers de caché para fuentes
  const fontExtensions = ['.woff', '.woff2', '.ttf', '.otf', '.eot'];
  const isFont = fontExtensions.some(ext => pathname.toLowerCase().endsWith(ext));
  if (isFont) {
    response.headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  }

  // Solo aplicar verificación de seguridad a rutas de API protegidas
  const isProtectedAPI = PROTECTED_API_ROUTES.some(route =>
    pathname.startsWith(route)
  );

  if (!isProtectedAPI) {
    return response;
  }

  console.log(`🔒 [MIDDLEWARE] Verificando acceso a: ${pathname}`);

  // Obtener información del request
  const origin = request.headers.get('origin');
  const referer = request.headers.get('referer');
  const userAgent = request.headers.get('user-agent') || '';
  const ip = request.headers.get('x-forwarded-for') ||
    request.headers.get('x-real-ip') ||
    'unknown';

  // Log de acceso
  console.log(`📊 [ACCESS LOG]`, {
    path: pathname,
    method: request.method,
    origin,
    referer,
    ip,
    userAgent: userAgent.substring(0, 100) + '...'
  });

  // Verificar origen para requests con origin header
  if (origin && !ALLOWED_ORIGINS.includes(origin)) {
    console.warn(`🚫 [BLOCKED] Origin no autorizado: ${origin} - IP: ${ip}`);

    return new NextResponse(
      JSON.stringify({
        error: 'Forbidden - Origin not allowed',
        code: 'ORIGIN_NOT_ALLOWED'
      }),
      {
        status: 403,
        headers: {
          'Content-Type': 'application/json',
          'X-Blocked-Reason': 'Invalid Origin',
          'X-Blocked-Origin': origin
        }
      }
    );
  }

  // Para requests sin origin (directos), verificar referer
  if (!origin && referer) {
    try {
      const refererUrl = new URL(referer);
      const refererOrigin = `${refererUrl.protocol}//${refererUrl.host}`;

      if (!ALLOWED_ORIGINS.includes(refererOrigin)) {
        console.warn(`🚫 [BLOCKED] Referer no autorizado: ${refererOrigin} - IP: ${ip}`);

        return new NextResponse(
          JSON.stringify({
            error: 'Forbidden - Referer not allowed',
            code: 'REFERER_NOT_ALLOWED'
          }),
          {
            status: 403,
            headers: {
              'Content-Type': 'application/json',
              'X-Blocked-Reason': 'Invalid Referer',
              'X-Blocked-Referer': refererOrigin
            }
          }
        );
      }
    } catch (error) {
      console.warn(`🚫 [BLOCKED] Referer inválido: ${referer} - IP: ${ip}`);

      return new NextResponse(
        JSON.stringify({
          error: 'Forbidden - Invalid referer',
          code: 'INVALID_REFERER'
        }),
        {
          status: 403,
          headers: {
            'Content-Type': 'application/json',
            'X-Blocked-Reason': 'Malformed Referer'
          }
        }
      );
    }
  }

  // Detectar y bloquear bots maliciosos
  const suspiciousPatterns = [
    /bot/i,
    /crawler/i,
    /spider/i,
    /scraper/i,
    /curl/i,
    /wget/i,
    /python/i,
    /postman/i
  ];

  const isSuspiciousBot = suspiciousPatterns.some(pattern =>
    pattern.test(userAgent)
  ) && !userAgent.toLowerCase().includes('googlebot');

  if (isSuspiciousBot) {
    console.warn(`🤖 [BLOCKED] Bot detectado: ${userAgent} - IP: ${ip}`);

    return new NextResponse(
      JSON.stringify({
        error: 'Forbidden - Automated requests not allowed',
        code: 'BOT_DETECTED'
      }),
      {
        status: 403,
        headers: {
          'Content-Type': 'application/json',
          'X-Blocked-Reason': 'Bot Detected',
          'X-User-Agent': userAgent.substring(0, 100)
        }
      }
    );
  }

  // Rate limiting básico (en memoria, para producción usar Redis)
  // TODO: Implementar rate limiting más robusto

  console.log(`✅ [ALLOWED] Acceso autorizado a ${pathname} - Origin: ${origin || 'direct'} - IP: ${ip}`);

  // Permitir el request (ya tiene headers de caché si aplica)
  return response;
}

// Configurar en qué rutas se ejecuta el middleware
export const config = {
  matcher: [
    // Todas las rutas de API protegidas
    '/api/:path*',

    // Recursos estáticos para headers de caché (solo para recursos servidos por Next.js)
    '/_next/static/:path*',
    '/_next/image'
    // NOTA: Los videos e imágenes de s1.kalu4ever.online (CloudFront/S3) no pasan por este middleware
    // Los headers de caché para esos recursos se configuran en CloudFront (Response Headers Policy)
  ]
}; 