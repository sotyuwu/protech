// sw.js - The Service Worker
self.addEventListener ('push', function (event) {
    const data = event.data.json();
    const options = {
        body: data.body,
        icon: 'pill-icon.png',
        badge: 'pill-icon.png', // Small icon for the status bar
        vibrate: [200, 100, 200];
        data: { url: data.url}
    };
    event.waitUntil (
        self.ServiceWorkerRegistration.showNotification (data.title, options)
    );
});
// Logic to handle clicking the notification on the lockscreen
self.addeventListener ('notificationclick', function (event){
    event.notification.close();
    event.waitUntil (
        clients.openWindow ('/') // Opens your app when they tap the notification
    );
});