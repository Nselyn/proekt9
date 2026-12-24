/*jslint browser */
(function () {
    "use strict";
    const burger = document.querySelector(".burger");
    const menu = document.querySelector(".menu");
    const slides = document.querySelectorAll(".slide");
    const form = document.getElementById("form");
    const status = document.getElementById("status");
    const submit = form.querySelector("[type=submit]");
    let current = 0;

    function show(step) {
        slides[current].classList.remove("active");
        current = (current + step + slides.length) % slides.length;
        slides[current].classList.add("active");
    }

    burger.addEventListener("click", function () {
        const isOpen = menu.classList.toggle("open");
        burger.setAttribute("aria-expanded", String(isOpen));
    });
    document.querySelector(".prev").addEventListener("click", function () {
        show(-1);
    });
    document.querySelector(".next").addEventListener("click", function () {
        show(1);
    });

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        submit.disabled = true;
        status.textContent = "Отправляем…";
        fetch(form.action, {
            body: new FormData(form),
            headers: {"Accept": "application/json"},
            method: "POST"
        }).then(function (response) {
            if (!response.ok) {
                throw new Error(String(response.status));
            }
            form.reset();
            status.textContent = "Заявка отправлена.";
        }).catch(function () {
            status.textContent = "Ошибка. Отправьте форму ещё раз.";
        }).finally(function () {
            submit.disabled = false;
        });
    });
}());
