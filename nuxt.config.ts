// https://nuxt.com/docs/api/configuration/nuxt-config
import { fileURLToPath } from "node:url";

const isDev = process.env.NODE_ENV === "development";
const isProd = process.env.NODE_ENV === "production";

export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@nuxt/image',
    '@nuxt/scripts',
    '@nuxt/test-utils',
    "@vueuse/nuxt",
    '@morev/vue-transitions',
    '@nuxtjs/i18n',
    '@nuxtjs/robots',
    '@nuxtjs/sanity',
    '@nuxtjs/sitemap',
    '@pinia/nuxt',
    '@vee-validate/nuxt',
    'dayjs-nuxt',
    'nuxt-headlessui',
    'nuxt-og-image',
    'nuxt-auth-utils',
  ],
  devtools: {
    enabled: false
  },
  css: ['~/assets/css/main.css'],
  compatibilityDate: '2025-01-15',
  vite: {
    build: {
      sourcemap: true,
      cssCodeSplit: true,
      rollupOptions: {
        output: {
          sourcemapExcludeSources: true,
          manualChunks: (id) => {
            if (id.includes("node_modules")) {
              if (id.includes("lodash")) return "vendor-lodash";
              return "vendor";
            }
            if (id.includes("assets/css")) {
              return "styles";
            }
          },
        },
        plugins: [],
        external: ["sharp"],
      },
      chunkSizeWarningLimit: 2000,
    },
    css: {
      preprocessorMaxWorkers: true,
      devSourcemap: true,
    },
    plugins: [
      {
        apply: "build",
        name: "vite-plugin-ignore-sourcemap-warnings",
        configResolved(config) {
          const originalOnWarn = config.build.rollupOptions.onwarn;
          config.build.rollupOptions.onwarn = (warning, warn) => {
            if (
              warning.code === "SOURCEMAP_BROKEN" &&
              warning.plugin === "@tailwindcss/vite:generate:build"
            ) {
              return;
            }

            if (originalOnWarn) {
              originalOnWarn(warning, warn);
            } else {
              warn(warning);
            }
          };
        },
      },
    ],
    server: {
      // hmr: {
      // 	protocol: "wss",
      // 	port: isDev ? 3002 : undefined,
      // 	host: isDev ? process.env.PUBLIC_SITE_URL : undefined,
      // },
      allowedHosts: true,
    },
    define: {
      global: "globalThis",
    },
    vue: {
      script: {
        globalTypeFiles: [
          fileURLToPath(new URL("./shared/types/index.d.ts", import.meta.url)),
        ],
      },
    },
    optimizeDeps: {
      include: ["date-fns", "clsx", "vee-validate", "@vee-validate/zod", "zod"],
    },
  },
  nitro: {
    compressPublicAssets: isProd
      ? {
        gzip: true,
        brotli: true,
      }
      : true,
    experimental: {
      websocket: true,
      wasm: false,
    },
    prerender: {
      crawlLinks: false,
      failOnError: false,
      ignore: ["/api/**", "/app/**", "/__sitemap__/style.xsl"],
      routes: ["/robots.txt"],
    },
    minify: isProd,
    // rollupConfig: {
    //   plugins: [], <- JANGAN pakai array kosong
    // },
    ...(isDev && {
      devHandlers: [],
      devProxy: {
        // Proxy config jika perlu
      },
    }),
    ...(isProd && {
      timing: false, // Disable timing headers di prod
    }),
  },
  hooks: {
    "vite:extendConfig": (config) => {
      // if (typeof config.server!.hmr === "object") {
      // 	config.server!.hmr.protocol = "wss";
      // }
    },
  },
  routeRules: {
    '/': { prerender: false },
    "/sitemap.xml": {
      isr: 3600,
      headers: {
        "Content-Type": "application/xml",
      },
    },
    "/_robots.txt": {
      prerender: true,
    },
    "/.well-known/**": {
      static: true,
      headers: {
        "Content-Type": "text/plain",
        "Cache-Control": "public, max-age=604800",
      },
    },
    "/_nuxt/**": {
      headers: {
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    },
    "/api/**": {
      cors: true,
      cache: false,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
      },
    },
  },
  site: {
    url: process.env.PUBLIC_SITE_URL || 'http://localhost:3000',
    name: process.env.APP_NAME || 'Forge AI',
  },
  robots: {
    disallow: ["/app", "/api"],
    allow: "/",
  },
  sitemap: {
    sitemapsPathPrefix: "/",
    sitemaps: {
      pages: {
        includeAppSources: true,
        exclude: ["/app/**"],
      },
    },
    exclude: ["/app/**"],
    defaults: {
      changefreq: "daily",
      priority: 0.7,
      lastmod: new Date().toISOString(),
    },
  },
  app: {
    baseURL: "/",
    buildAssetsDir: "/_nuxt/",
    cdnURL: isDev ? "" : undefined,
    head: {
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1",
      htmlAttrs: {
        lang: "en",
      },
      meta: [
        { name: "format-detection", content: "telephone=no" },
        { name: "robots", content: "index,follow" },
      ],
      link: [
        {
          rel: "icon",
          type: "image/png",
          href: "/favicon-96x96.png",
          sizes: "96x96",
        },
        {
          rel: "icon",
          type: "image/svg+xml",
          href: "/favicon.svg",
        },
        {
          rel: "shortcut",
          type: "image/png",
          href: "/favicon.ico",
          sizes: "96x96",
        },
        {
          rel: "apple-touch-icon",
          type: "image/png",
          href: "/apple-touch-icon.png",
          sizes: "180x180",
        },
      ],
      bodyAttrs: {},
    },
    pageTransition: { name: "page", mode: "out-in" },
  },
  colorMode: {
    preference: "dark",
    classSuffix: "",
    storage: "cookie",
    storageKey: "forge-color-mode",
    dataValue: "theme",
  },
  typescript: {
    shim: false,
  },
  icon: {
    clientBundle: {
      scan: true,
      sizeLimitKb: 256,
    },
    fetchTimeout: 2000,
    serverBundle: "local",
  },
  image: {
    quality: 80,
    format: ["avif", "webp", "jpeg", "jpg", "png", "gif"],
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      xxl: 1536,
      "2xl": 1536,
    },
  },
  sanity: {
    projectId: process.env.SANITY_PROJECT_ID as string,
    dataset: process.env.SANITY_DATASET as string,
  },
  i18n: {
    defaultLocale: "en",
    locales: [
      {
        code: "en",
        name: "English",
        file: "en.json",
      },
    ],
  },
  runtimeConfig: {
    APP_NAME: process.env.APP_NAME,
    NODE_ENV: process.env.NODE_ENV,
    PUBLIC_SITE_URL: process.env.PUBLIC_SITE_URL,
    APP_SECRET: process.env.APP_SECRET,
    GITHUB_CLIENT_ID: process.env.GITHUB_CLIENT_ID,
    GITHUB_CLIENT_SECRET: process.env.GITHUB_CLIENT_SECRET,
    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
    oauth: {
      github: {
        clientId:
          process.env.NUXT_OAUTH_GITHUB_CLIENT_ID ?? process.env.GITHUB_CLIENT_ID,
        clientSecret:
          process.env.NUXT_OAUTH_GITHUB_CLIENT_SECRET ??
          process.env.GITHUB_CLIENT_SECRET,
      },
      google: {
        clientId:
          process.env.NUXT_OAUTH_GOOGLE_CLIENT_ID ?? process.env.GOOGLE_CLIENT_ID,
        clientSecret:
          process.env.NUXT_OAUTH_GOOGLE_CLIENT_SECRET ??
          process.env.GOOGLE_CLIENT_SECRET,
      },
    },
    MINIO_ENDPOINT: process.env.MINIO_ENDPOINT,
    MINIO_PORT: process.env.MINIO_PORT,
    MINIO_USE_SSL: process.env.MINIO_USE_SSL,
    MINIO_BUCKET_NAME: process.env.MINIO_BUCKET_NAME,
    MINIO_ACCESS_KEY: process.env.MINIO_ACCESS_KEY,
    MINIO_SECRET_KEY: process.env.MINIO_SECRET_KEY,
    MINIO_PUBLIC_URL: process.env.MINIO_PUBLIC_URL,
    MINIO_REGION: process.env.MINIO_REGION,
    REDIS_URL: process.env.REDIS_URL,
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    SMTP_HOST: process.env.SMTP_HOST,
    SMTP_PORT: process.env.SMTP_PORT,
    SMTP_SECURE: process.env.SMTP_SECURE,
    SMTP_USER: process.env.SMTP_USER,
    SMTP_PASS: process.env.SMTP_PASS,
    EMAIL_FROM: process.env.EMAIL_FROM,
    ADMIN_EMAIL: process.env.ADMIN_EMAIL,
    ADMIN_PASSWORD: process.env.ADMIN_PASSWORD,
    ADMIN_NAME: process.env.ADMIN_NAME,
    NUXT_SANITY_TOKEN: process.env.NUXT_SANITY_TOKEN,
    public: {
      APP_NAME: process.env.APP_NAME,
      NODE_ENV: process.env.NODE_ENV,
      PUBLIC_SITE_URL: process.env.PUBLIC_SITE_URL,
      GITHUB_CLIENT_ID: process.env.GITHUB_CLIENT_ID,
      GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
      oauth: {
        github: {
          clientId:
            process.env.NUXT_OAUTH_GITHUB_CLIENT_ID ??
            process.env.GITHUB_CLIENT_ID,
        },
        google: {
          clientId:
            process.env.NUXT_OAUTH_GOOGLE_CLIENT_ID ??
            process.env.GOOGLE_CLIENT_ID,
        },
      },
    },
  },
})
