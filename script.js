let currentLang = "en";

const translations = {
  en: {
    brandName: "Monika’s Cooking Company",
    tagline: "Ghar ka Swaad – Dil se Bana Khana",

    heroTitle: "Home-Style Pure Veg Food You Can Trust",
    heroDesc:
      "Cloud Kitchen • Daily Tiffin Service • Food Recipe Content\nServing fresh, hygienic ghar-ka khana in Govindpuram, Ghaziabad.",

    cloudTitle: "Cloud Kitchen (Online Orders Only)",
    tiffinTitle: "Monika’s Tiffin Service",
    recipesTitle: "Recipe Content & Social Media",
    aboutTitle: "About Monika’s Cooking Company",

    langBtn: "हिंदी में जानकारी के लिए यहाँ दबाएँ"
  },

  hi: {
    brandName: "मोनीका की कुकिंग कंपनी",
    tagline: "घर का स्वाद – दिल से बना खाना",

    heroTitle: "घर जैसा शुद्ध शाकाहारी खाना, जिस पर भरोसा किया जा सके",
    heroDesc:
      "क्लाउड किचन • डेली टिफिन सर्विस • रेसिपी कंटेंट\nगोविंदपुरम, गाजियाबाद में ताज़ा और स्वच्छ घर का खाना।",

    cloudTitle: "क्लाउड किचन (सिर्फ ऑनलाइन ऑर्डर)",
    tiffinTitle: "मोनीका की टिफिन सर्विस",
    recipesTitle: "रेसिपी कंटेंट और सोशल मीडिया",
    aboutTitle: "मोनीका की कुकिंग कंपनी के बारे में",

    langBtn: "View in English"
  }
};

document.getElementById("langToggle").addEventListener("click", () => {
  currentLang = currentLang === "en" ? "hi" : "en";

  document.querySelectorAll("[data-key]").forEach(el => {
    const key = el.getAttribute("data-key");
    if (translations[currentLang][key]) {
      el.innerText = translations[currentLang][key];
    }
  });

  document.getElementById("langToggle").innerText =
    translations[currentLang].langBtn;
});
