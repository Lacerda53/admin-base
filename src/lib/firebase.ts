import { getApp, getApps, initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";
import { getMessaging, getToken, isSupported } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyCdv_MNdhiCD_t5Di11LIef_0jhowOA9_4",
  authDomain: "maxbolos-78e4f.firebaseapp.com",
  projectId: "maxbolos-78e4f",
  storageBucket: "maxbolos-78e4f.appspot.com",
  messagingSenderId: "1040405787055",
  appId: "1:1040405787055:web:0b0d8f9ef442bcfe287f5a",
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

const storage = getStorage(app);

const messaging = async () => {
  const supported = await isSupported();
  return supported ? getMessaging(app) : null;
};

export const fetchToken = async () => {
  try {
    const fcmMessaging = await messaging();
    if (fcmMessaging) {
      const token = await getToken(fcmMessaging, {
        vapidKey: process.env.NEXT_PUBLIC_FIREBASE_FCM_VAPID_KEY,
      });
      return token;
    }
    return null;
  } catch (err) {
    console.error("An error occurred while fetching the token:", err);
    return null;
  }
};

export { storage, app, messaging };
