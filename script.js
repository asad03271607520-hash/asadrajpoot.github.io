const languageButton = document.getElementById("languageToggle");
const menuButton = document.getElementById("menuToggle");
const navigation = document.getElementById("mainNav");

let currentLanguage = "en";

if (languageButton) {
  languageButton.addEventListener("click", () => {
    currentLanguage = currentLanguage === "en" ? "ur" : "en";
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === "ur" ? "rtl" : "ltr";

    document.querySelectorAll("[data-en][data-ur]").forEach((element) => {
      element.textContent = element.dataset[currentLanguage];
    });

    languageButton.textContent = currentLanguage === "en" ? "اردو" : "English";
  });
}

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

document.querySelectorAll(".current-year").forEach((element) => {
  element.textContent = new Date().getFullYear();
});
