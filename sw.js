'use strict';
var CACHE='polka-lovesheri-v21';
var ASSETS=['./','./index.html','./manifest.json','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(ASSETS)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(keys){return Promise.all(keys.map(function(k){if(k!==CACHE)return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(function(resp){var cl=resp.clone();caches.open(CACHE).then(function(c){c.put(e.request,cl)});return resp}).catch(function(){return caches.match(e.request).then(function(r){return r||caches.match('./index.html')})}))});
