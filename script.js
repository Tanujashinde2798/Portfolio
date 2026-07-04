// ==============================
// Typing Animation
// ==============================

const text = "Cloud & DevOps Engineer";
let index = 0;

function typeWriter() {
    if (index < text.length) {
        document.querySelector(".typing").textContent += text.charAt(index);
        index++;
        setTimeout(typeWriter, 100);
    }
}

window.onload = typeWriter;

// ==============================
// Scroll Reveal Animation
// ==============================

const sections = document.querySelectorAll("section");

const reveal = () => {
    sections.forEach(section => {
        const top = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (top < windowHeight - 100) {
            section.style.opacity = "1";
            section.style.transform = "translateY(0)";
        }
    });
};

sections.forEach(section => {
    section.style.opacity = "0";
    section.style.transform = "translateY(50px)";
    section.style.transition = "all 0.8s ease";
});

window.addEventListener("scroll", reveal);
reveal();

// ==============================
// Active Navigation
// ==============================

const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });

});

// ==============================
// Scroll To Top Button
// ==============================

const btn = document.createElement("button");

btn.innerHTML = "⬆";

btn.id = "topBtn";

document.body.appendChild(btn);

btn.style.position = "fixed";
btn.style.bottom = "25px";
btn.style.right = "25px";
btn.style.width = "50px";
btn.style.height = "50px";
btn.style.border = "none";
btn.style.borderRadius = "50%";
btn.style.background = "#38bdf8";
btn.style.color = "#000";
btn.style.fontSize = "22px";
btn.style.cursor = "pointer";
btn.style.display = "none";
btn.style.boxShadow = "0 0 15px rgba(56,189,248,.5)";
btn.style.zIndex = "999";

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }

});

btn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ==============================
// Navbar Shadow on Scroll
// ==============================

const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {

    if (window.scrollY > 30) {
        nav.style.boxShadow = "0 5px 20px rgba(0,0,0,.3)";
    } else {
        nav.style.boxShadow = "none";
    }

});

// ==============================
// Console Welcome
// ==============================

console.log("Welcome to Tanuja Shinde's Portfolio 🚀");