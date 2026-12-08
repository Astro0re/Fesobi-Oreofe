const certificationGroups = {
    IBM: [
        "Data Fundamentals",
        "Big Data Fundamentals",
        "Artificial Intelligence Fundamentals"
    ],
    Kaggle: [
        "Introduction to Programming",
        "Python",
        "SQL"
    ],
    ALX: ["AI Career Essentials"],
    Santander: ["High-Performance Leadership"],
    AWS: ["Data Engineering"]
};

function displayCertifications(provider, courses) {
    document.querySelectorAll(".certification-list button").forEach((button) => {
        button.classList.remove("active");
    });

    const providerNames = {
        IBM: "IBM SkillsBuild",
        Kaggle: "Kaggle Learn",
        ALX: "ALX",
        Santander: "Santander",
        AWS: "AWS Skills Build"
    };

    const activeButton = [...document.querySelectorAll(".certification-list button")]
        .find((button) => button.getAttribute("aria-label").includes(provider));

    if (activeButton) activeButton.classList.add("active");

    document.getElementById("Cer_dis").innerHTML = `
        <h3>${providerNames[provider]}</h3>
        ${courses.map((course) => `<p>${course}</p>`).join("")}
    `;
}

function cert_display_IBM() {
    displayCertifications("IBM", certificationGroups.IBM);
}

function cert_display_KAGG() {
    displayCertifications("Kaggle", certificationGroups.Kaggle);
}

function cert_display_ALX() {
    displayCertifications("ALX", certificationGroups.ALX);
}

function cert_display_SAN() {
    displayCertifications("Santander", certificationGroups.Santander);
}

function cert_display_AWS() {
    displayCertifications("AWS", certificationGroups.AWS);
}