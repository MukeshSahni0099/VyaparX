import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      brand: "Local Market",
      tagline: "Discover shops. Browse products. Visit locally.",
      title: "Local Market for Hisar",
      heroDescription:
        "Help local shops create a digital storefront. Customers can explore products, compare shops, check locations, and visit the store they like.",
      browse: "Browse Products",
      browseProducts: "Browse Products",
      getStarted: "Get Started",
      search: "Search products, shops, city, or category...",
      bestSellingTitle: "Best Selling Products",
      bestSellingSubtitle: "Popular items from local shops.",
      recentTitle: "Recently Added Products",
      recentSubtitle: "New products uploaded by nearby sellers.",
      popularShopsTitle: "Popular Shops",
      popularShopsSubtitle: "Reliable local businesses with active listings.",
      popularShopBadge: "Popular Shop",
      noProductsFound: "No products found.",
      noFruitsFound: "No products found.",
      viewAll: "View all",
      cart: "Cart",
      orders: "Orders",
      ownerDashboard: "Owner Dashboard",
      login: "Login",
      signup: "Signup",
      logout: "Logout",
    },
  },
  hi: {
    translation: {
      brand: "लोकल मार्केट",
      tagline: "दुकानें खोजें। प्रोडक्ट देखें। लोकल खरीदें।",
      title: "हिसार के लिए लोकल मार्केट",
      heroDescription:
        "लोकल दुकानों को अपना डिजिटल स्टोर बनाने में मदद करें। ग्राहक घर बैठे प्रोडक्ट देख सकते हैं, दुकानों की तुलना कर सकते हैं, लोकेशन देख सकते हैं और पसंद आने पर दुकान पर जाकर खरीद सकते हैं।",
      browse: "प्रोडक्ट देखें",
      browseProducts: "प्रोडक्ट देखें",
      getStarted: "शुरू करें",
      search: "प्रोडक्ट, दुकान, शहर या कैटेगरी खोजें...",
      bestSellingTitle: "सबसे ज्यादा बिकने वाले प्रोडक्ट",
      bestSellingSubtitle: "लोकल दुकानों के लोकप्रिय आइटम।",
      recentTitle: "हाल ही में जोड़े गए प्रोडक्ट",
      recentSubtitle: "नज़दीकी विक्रेताओं द्वारा अपलोड किए गए नए प्रोडक्ट।",
      popularShopsTitle: "लोकप्रिय दुकानें",
      popularShopsSubtitle: "एक्टिव लिस्टिंग वाली भरोसेमंद लोकल दुकानें।",
      popularShopBadge: "लोकप्रिय दुकान",
      noProductsFound: "कोई प्रोडक्ट नहीं मिला।",
      noFruitsFound: "कोई प्रोडक्ट नहीं मिला।",
      viewAll: "सभी देखें",
      cart: "कार्ट",
      orders: "ऑर्डर",
      ownerDashboard: "ओनर डैशबोर्ड",
      login: "लॉगिन",
      signup: "साइनअप",
      logout: "लॉगआउट",
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;