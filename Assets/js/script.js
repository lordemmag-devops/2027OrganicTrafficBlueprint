
/* =========================================
   2027 FAST-START SALES PAGE
   JavaScript functionality
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // MOBILE NAVIGATION
    // =====================================

    const menuButton = document.getElementById("mobileMenuBtn");
    const navigation = document.getElementById("navigation");

    if (menuButton && navigation) {

        menuButton.addEventListener("click", function () {

            navigation.classList.toggle("active");

            const isOpen = navigation.classList.contains("active");

            menuButton.setAttribute("aria-expanded", isOpen);

            menuButton.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

        });

        // Close menu when a navigation link is selected

        const navLinks = navigation.querySelectorAll("a");

        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                navigation.classList.remove("active");

                menuButton.setAttribute("aria-expanded", "false");

                menuButton.setAttribute(
                    "aria-label",
                    "Open navigation"
                );

            });

        });

        // Close menu when clicking outside the navigation

        document.addEventListener("click", function (event) {

            if (
                !navigation.contains(event.target) &&
                !menuButton.contains(event.target)
            ) {

                navigation.classList.remove("active");

                menuButton.setAttribute("aria-expanded", "false");

            }

        });

    }


    // =====================================
    // FAQ ACCORDION
    // =====================================

    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(function (item) {

        const question = item.querySelector(".faq-question");
        const answer = item.querySelector(".faq-answer");

        if (!question || !answer) return;

        question.setAttribute("aria-expanded", "false");

        question.addEventListener("click", function () {

            const isCurrentlyOpen = item.classList.contains("active");

            // Close all other FAQ items

            faqItems.forEach(function (otherItem) {

                otherItem.classList.remove("active");

                const otherAnswer = otherItem.querySelector(".faq-answer");
                const otherQuestion = otherItem.querySelector(".faq-question");

                if (otherAnswer) {
                    otherAnswer.style.maxHeight = null;
                }

                if (otherQuestion) {
                    otherQuestion.setAttribute("aria-expanded", "false");
                }

            });


            // Open the selected FAQ if it was previously closed

            if (!isCurrentlyOpen) {

                item.classList.add("active");

                question.setAttribute("aria-expanded", "true");

                answer.style.maxHeight = answer.scrollHeight + "px";

            }

        });

    });


    // =====================================
    // AUTOMATIC COPYRIGHT YEAR
    // =====================================

    const yearElement = document.getElementById("currentYear");

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }


    // =====================================
    // SMOOTH SCROLLING
    // =====================================

    const internalLinks = document.querySelectorAll('a[href^="#"]');

    internalLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const targetElement = document.querySelector(targetId);

            if (targetElement) {

                event.preventDefault();

                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // =====================================
    // HANDLE FAQ RESIZING
    // =====================================

    window.addEventListener("resize", function () {

        const activeAnswer = document.querySelector(
            ".faq-item.active .faq-answer"
        );

        if (activeAnswer) {

            activeAnswer.style.maxHeight =
                activeAnswer.scrollHeight + "px";

        }

    });

});
