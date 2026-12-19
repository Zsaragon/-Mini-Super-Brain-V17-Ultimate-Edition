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
    "revision": "0055b1ffc7fca4e6049f078c615354bc"
  }, {
    "url": "icon.svg",
    "revision": "1a2da4c06426e46552b8e59644294945"
  }, {
    "url": "favicon.ico",
    "revision": "8cd6bf0b2bafdaee01b04c4236b8a02e"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "95cbcf67c913889b7b172cba85ff9e2f"
  }, {
    "url": "assets/web-bGj5msyS.js",
    "revision": null
  }, {
    "url": "assets/star-aLF6Lsn3.js",
    "revision": null
  }, {
    "url": "assets/sound-DbPNejAG.js",
    "revision": null
  }, {
    "url": "assets/shuffle-CrrcsxM0.js",
    "revision": null
  }, {
    "url": "assets/play-BRubXyFG.js",
    "revision": null
  }, {
    "url": "assets/ninja_dragon_watermark_1797592575089-BN7dpZXc.webp",
    "revision": null
  }, {
    "url": "assets/ninja_dragon_seal_1797592575059-fw-6PrrX.webp",
    "revision": null
  }, {
    "url": "assets/index-cDVCDbPK.js",
    "revision": null
  }, {
    "url": "assets/index-B6Cjw5s-.css",
    "revision": null
  }, {
    "url": "assets/forge-tower-v2.1.webp",
    "revision": null
  }, {
    "url": "assets/eye-off-VQMrT_1z.js",
    "revision": null
  }, {
    "url": "assets/eye-DfTxuzpd.js",
    "revision": null
  }, {
    "url": "assets/deepDiveData-CFsqnkAB.js",
    "revision": null
  }, {
    "url": "assets/check-BUiT1R7Y.js",
    "revision": null
  }, {
    "url": "assets/ThemeSwitcherModal-BMz2XJbr.js",
    "revision": null
  }, {
    "url": "assets/ScorecardAndGates-BT7s7Dbg.js",
    "revision": null
  }, {
    "url": "assets/PalaceAndPatternStudio-BeCIjMeo.js",
    "revision": null
  }, {
    "url": "assets/MasteryLabs-JESwv1xM.js",
    "revision": null
  }, {
    "url": "assets/InteractiveDrills-Izmz0rpj.js",
    "revision": null
  }, {
    "url": "assets/ForgeTowerStudio-BcFGGzdz.js",
    "revision": null
  }, {
    "url": "assets/ExtendedDrills-BPfZd9uP.js",
    "revision": null
  }, {
    "url": "assets/ExpansionDrills-DbmAmIYD.js",
    "revision": null
  }, {
    "url": "assets/CommandPalette-2jLMGGrx.js",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "95cbcf67c913889b7b172cba85ff9e2f"
  }, {
    "url": "favicon.ico",
    "revision": "8cd6bf0b2bafdaee01b04c4236b8a02e"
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
    "revision": "6d022c10e4ed33dce19ed69a9f8893d1"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html")));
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
