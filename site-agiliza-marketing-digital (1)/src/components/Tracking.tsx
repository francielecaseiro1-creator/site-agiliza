import { useEffect } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import '../types';

export default function Tracking() {
  useEffect(() => {
    const loadScripts = async () => {
      if (!db) return;

      try {
        console.log("Tracking: Buscando configurações...");
        const settingsDoc = await getDoc(doc(db, 'settings', 'config'));
        
        if (settingsDoc.exists()) {
          const settings = settingsDoc.data();
          console.log("Tracking: Configurações encontradas", settings);

          // Load Facebook Pixel
          if (settings.facebookPixel) {
            console.log("Tracking: Iniciando Facebook Pixel", settings.facebookPixel);
            // @ts-ignore
            !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            
            window.fbq('init', settings.facebookPixel);
            window.fbq('track', 'PageView');
          }

          // Load Google Tag Manager
          if (settings.googleTagManager) {
            console.log("Tracking: Iniciando GTM", settings.googleTagManager);
            // @ts-ignore
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s) as HTMLScriptElement,dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer', settings.googleTagManager);
          }
        } else {
          console.log("Tracking: Documento de configurações não encontrado.");
        }
      } catch (error) {
        console.error('Error loading tracking scripts:', error);
      }
    };

    loadScripts();
  }, []);

  return null;
}
