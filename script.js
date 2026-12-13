const services = [
    "Web Development,",
    "Custom Software Development,",
    "Mobile Apps Development,",
    "Embedded Systems Development,",
    "API Development & Integration,",
    "Database Design & Management,",
    "Cloud-Based Solutions,",
    "Bug Fixing & Troubleshooting,",
    "Software Upgrades & Migration,",
    "Performance Optimization,",
    "Ongoing Support & Maintenance,",
    "IT Consulting etc..."
];
let serviceIndex = 0;
let charIndex = 0;
const typedText = document.getElementById("typed-text");
const cursor = document.querySelector(".cursor");

function typeService() {
    if (charIndex < services[serviceIndex].length) {
        typedText.textContent += services[serviceIndex][charIndex];
        charIndex++;
        setTimeout(typeService, 30);
    } else {
        setTimeout(eraseService, 1000);
    }
}

function eraseService() {
    if (charIndex > 0) {
        typedText.textContent = services[serviceIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(eraseService, 3);
    } else {
        serviceIndex = (serviceIndex + 1) % services.length;
        setTimeout(() => {
            charIndex = 0;
            typedText.textContent = "";
            typeService();
        }, 200);
    }
}

setInterval(() => {
    cursor.style.opacity = cursor.style.opacity === "0" ? "1" : "0";
}, 500);

typedText.textContent = "";
typeService();