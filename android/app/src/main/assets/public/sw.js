/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-afac4cd2'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "registerSW.js",
    "revision": "1872c500de691dce40960bb85481de07"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "ca01e3d8c87b0eed77f7a6eb53d4b021"
  }, {
    "url": "pwa-512x512.png",
    "revision": "18e06db91cbb428e57cae86016c557f5"
  }, {
    "url": "pwa-192x192.png",
    "revision": "b9e1c3090f41b76b613edf7f135ff012"
  }, {
    "url": "index.html",
    "revision": "859a721b9006d4517018fe0cb135e6af"
  }, {
    "url": "icon.svg",
    "revision": "1a2da4c06426e46552b8e59644294945"
  }, {
    "url": "favicon.ico",
    "revision": "a1697db0846b799e34057d51232c7ddb"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "95cbcf67c913889b7b172cba85ff9e2f"
  }, {
    "url": "src/assets/images/ninja_dragon_watermark_1797592575089.jpg",
    "revision": "e7853ea3fc511255ee4f0720589e149f"
  }, {
    "url": "src/assets/images/ninja_dragon_seal_1797592575059.jpg",
    "revision": "9dadb9d91c75bee21c2cd87facf0a628"
  }, {
    "url": "assets/web-DuLXfhy5.js",
    "revision": null
  }, {
    "url": "assets/star-gKSZEbn6.js",
    "revision": null
  }, {
    "url": "assets/ninja_dragon_watermark_1797592575089-D44QwFwV.jpg",
    "revision": null
  }, {
    "url": "assets/ninja_dragon_seal_1797592575059-BwcI2Ycq.jpg",
    "revision": null
  }, {
    "url": "assets/index-C8W97Ku1.js",
    "revision": null
  }, {
    "url": "assets/index-B6Cjw5s-.css",
    "revision": null
  }, {
    "url": "assets/check--i6Xa_Jm.js",
    "revision": null
  }, {
    "url": "assets/ThemeSwitcherModal-CtZhZSuV.js",
    "revision": null
  }, {
    "url": "assets/ScorecardAndGates-CsGPn4Py.js",
    "revision": null
  }, {
    "url": "assets/PalaceAndPatternStudio-C3UY7Uv1.js",
    "revision": null
  }, {
    "url": "assets/InteractiveDrills-DdazJzFY.js",
    "revision": null
  }, {
    "url": "assets/ForgeTowerStudio-DJDFMo5f.js",
    "revision": null
  }, {
    "url": "assets/CommandPalette-NYwdRvMZ.js",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "95cbcf67c913889b7b172cba85ff9e2f"
  }, {
    "url": "favicon.ico",
    "revision": "a1697db0846b799e34057d51232c7ddb"
  }, {
    "url": "icon.svg",
    "revision": "1a2da4c06426e46552b8e59644294945"
  }, {
    "url": "pwa-192x192.png",
    "revision": "b9e1c3090f41b76b613edf7f135ff012"
  }, {
    "url": "pwa-512x512.png",
    "revision": "18e06db91cbb428e57cae86016c557f5"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "ca01e3d8c87b0eed77f7a6eb53d4b021"
  }, {
    "url": "manifest.webmanifest",
    "revision": "c05f1664d25ef3c769dbabdb73ea8f05"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html")));
  workbox.registerRoute(/\/assets\/aistudio\/.*/i, new workbox.CacheFirst({
    "cacheName": "aistudio-large-assets-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 20,
      maxAgeSeconds: 7776000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.googleapis\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "google-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.gstatic\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "gstatic-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));
