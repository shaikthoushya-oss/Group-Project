

document.addEventListener("DOMContentLoaded", function () {

    console.log("LeadAI Loaded Successfully");


    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            e.preventDefault();

            document.querySelector(this.getAttribute("href")).scrollIntoView({

                behavior: "smooth"

            });

        });

    });


    window.addEventListener("scroll", function () {

        let header = document.querySelector("header");

        if (window.scrollY > 50) {

            header.classList.add("sticky");

        }

        else {

            header.classList.remove("sticky");

        }

    });


    const counters = document.querySelectorAll(".counter");

    counters.forEach(counter => {

        counter.innerText = "0";

        const updateCounter = () => {

            const target = +counter.getAttribute("data-target");

            const count = +counter.innerText;

            const increment = target / 100;

            if (count < target) {

                counter.innerText = `${Math.ceil(count + increment)}`;

                setTimeout(updateCounter, 20);

            }

            else {

                counter.innerText = target;

            }

        };

        updateCounter();

    });

    const form = document.getElementById("contactForm");

    if (form) {

        form.addEventListener("submit", function (e) {

            e.preventDefault();

            alert("Message Sent Successfully!");

            form.reset();

        });

    }

});


const darkBtn = document.getElementById("darkMode");

if (darkBtn) {

    darkBtn.onclick = function () {

        document.body.classList.toggle("dark");

    };

}

const topBtn = document.getElementById("topBtn");

window.onscroll = function () {

    if (topBtn) {

        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {

            topBtn.style.display = "block";

        }

        else {

            topBtn.style.display = "none";

        }

    }

};

if (topBtn) {

    topBtn.onclick = function () {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    };

}