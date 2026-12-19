/* Firebase Cloud Messaging Service Worker for NBDC */
importScripts('https://www.gstatic.com/firebasejs/11.6.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/11.6.0/firebase-messaging-sw.js');

firebase.initializeApp({
  apiKey: 'AIzaSyDWintXuH26g5rHgOI76gYXBVMh4G8Rcpo',
  authDomain: 'nesarabad-blood-donor-club.firebaseapp.com',
  projectId: 'nesarabad-blood-donor-club',
  storageBucket: 'nesarabad-blood-donor-club.firebasestorage.app',
  messagingSenderId: '982545750125',
  appId: '1:982545750125:web:75fe2bd19a772f4b55c764',
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload?.notification?.title || 'নেছারাবাদ ব্লাড ডোনার ক্লাব (NBDC)';
  const options = {
    body: payload?.notification?.body || '',
    icon: '/pwa-192x192.png',
    badge: '/pwa-192x192.png',
    image: payload?.notification?.image || undefined,
    data: payload?.data || {},
  };
  self.registration.showNotification(title, options);
});
