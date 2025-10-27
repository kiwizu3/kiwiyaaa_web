"use client";
import { useEffect } from "react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Swiper from "swiper";
import { Navigation, Pagination } from "swiper/modules";

export default function ClientBehavior() {
  useEffect(() => {
    const demoEl = document.getElementById("demo");
    if (demoEl) demoEl.innerHTML = String(new Date().getDate());

    const skillsContent = document.getElementsByClassName("skills__content");
    const skillsHeader = document.querySelectorAll<HTMLElement>(".skills__header");
    const toggleSkills: (this: HTMLElement, ev: MouseEvent) => void = function () {
      const parent = this.parentElement as HTMLElement;
      if (!parent) return;
      for (let i = 0; i < skillsContent.length; i++) skillsContent[i].className = "skills__content skills__close";
      if (parent.className === "skills__content skills__close") parent.className = "skills__content skills__open";
    };
    skillsHeader.forEach((el) => el.addEventListener("click", toggleSkills));

    const tabs = document.querySelectorAll<HTMLElement>("[data-target]");
    const tabContents = document.querySelectorAll<HTMLElement>("[data-content]");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const targetSelector = tab.dataset.target;
        if (!targetSelector) return;
        const target = document.querySelector<HTMLElement>(targetSelector);
        tabContents.forEach((tc) => tc.classList.remove("qualification__active"));
        if (target) target.classList.add("qualification__active");
        tabs.forEach((t) => t.classList.remove("qualification__active"));
        tab.classList.add("qualification__active");
      });
    });

    const modalViews = document.querySelectorAll<HTMLElement>(".services__modal");
    const modalBtns = document.querySelectorAll<HTMLElement>(".services__button");
    const modalCloses = document.querySelectorAll<HTMLElement>(".services__modal-close");
    const openModal = (index: number) => modalViews[index].classList.add("active-modal");
    modalBtns.forEach((btn, i) => btn.addEventListener("click", () => openModal(i)));
    modalCloses.forEach((close) => close.addEventListener("click", () => modalViews.forEach((v) => v.classList.remove("active-modal"))));

    const sections = document.querySelectorAll<HTMLElement>("section[id]");
    const scrollActive = () => {
      const scrollY = window.pageYOffset;
      sections.forEach((current) => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 50;
        const sectionId = current.getAttribute("id");
        const link = document.querySelector<HTMLElement>(`.nav__menu a[href*=${sectionId}]`);
        if (!sectionId || !link) return;
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) link.classList.add("active-link"); else link.classList.remove("active-link");
      });
    };
    window.addEventListener("scroll", scrollActive);

    const scrollHeader = () => {
      const nav = document.getElementById("header");
      if (!nav) return;
      if (window.scrollY >= 80) nav.classList.add("scroll-header"); else nav.classList.remove("scroll-header");
    };
    window.addEventListener("scroll", scrollHeader);

    const handleScrollUp = () => {
      const scrollUp = document.getElementById("scroll-up");
      if (!scrollUp) return;
      if (window.scrollY >= 560) scrollUp.classList.add("show-scroll"); else scrollUp.classList.remove("show-scroll");
    };
    window.addEventListener("scroll", handleScrollUp);

    const themeButton = document.getElementById("theme-button");
    const darkTheme = "dark-theme";
    const iconTheme = "bx-sun";
    const selectedTheme = localStorage.getItem("selected-theme");
    const selectedIcon = localStorage.getItem("selected-icon");
    const getCurrentTheme = () => (document.body.classList.contains(darkTheme) ? "dark" : "light");
    const getCurrentIcon = () => (themeButton?.classList.contains(iconTheme) ? "bx-moon" : "bx-sun");
    if (selectedTheme) {
      document.body.classList[selectedTheme === "dark" ? "add" : "remove"](darkTheme);
      if (themeButton) themeButton.classList[selectedIcon === "bx-moon" ? "add" : "remove"](iconTheme);
    }
    themeButton?.addEventListener("click", () => {
      document.body.classList.toggle(darkTheme);
      themeButton.classList.toggle(iconTheme);
      localStorage.setItem("selected-theme", getCurrentTheme());
      localStorage.setItem("selected-icon", getCurrentIcon() || "");
    });

    const containers = document.querySelectorAll<HTMLElement>(".portfolio__container");
    containers.forEach((container) => {
      new Swiper(container as HTMLElement, {
        modules: [Navigation, Pagination],
        cssMode: true,
        loop: true,
        navigation: {
          nextEl: container.querySelector(".swiper-button-next") as HTMLElement,
          prevEl: container.querySelector(".swiper-button-prev") as HTMLElement,
        },
        pagination: {
          el: container.querySelector(".swiper-pagination") as HTMLElement,
          clickable: true,
        },
      });
    });

    return () => {
      window.removeEventListener("scroll", scrollActive);
      window.removeEventListener("scroll", scrollHeader);
      window.removeEventListener("scroll", handleScrollUp);
    };
  }, []);

  return null;
}


