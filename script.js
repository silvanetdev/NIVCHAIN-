// PAGE NAVIGATION
function goToPage(pageId) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// STUDENT VERIFICATION
function verifyStudent() {

    const institution =
        document.getElementById("institution").value;

    const matricNumber =
        document.getElementById("matricNumber").value.trim();

    const message =
        document.getElementById("verificationMessage");

    if (institution === "") {
        message.textContent =
            "Please select your institution.";
        return;
    }

    if (matricNumber === "") {
        message.textContent =
            "Please enter your matriculation number.";
        return;
    }

    if (!/^[A-Za-z0-9/-]{4,25}$/.test(matricNumber)) {
        message.textContent =
            "Please enter a valid matriculation number.";
        return;
    }

    // DEMONSTRATION PROFILE INFORMATION
    document.getElementById("profileInstitution").textContent =
        institution;

    document.getElementById("profileMatric").textContent =
        matricNumber;

    message.textContent = "";

    // MOVE TO BIOMETRIC PAGE
    document.getElementById("progressBar").style.width = "0%";

    document.getElementById("fingerprintStatus").textContent =
        "Ready for fingerprint verification";

    document.getElementById("fingerprintMessage").textContent =
        "Click the button below to begin.";

    document.getElementById("fingerprintButton").disabled = false;

    document.getElementById("fingerprintButton").textContent =
        "Start Verification";

    goToPage("biometricPage");
}


// SIMULATED FINGERPRINT VERIFICATION
function verifyFingerprint() {

    const button =
        document.getElementById("fingerprintButton");

    const progressBar =
        document.getElementById("progressBar");

    const status =
        document.getElementById("fingerprintStatus");

    const message =
        document.getElementById("fingerprintMessage");

    let progress = 0;

    button.disabled = true;
    button.textContent = "Verifying...";

    status.textContent = "Verification in progress...";
    message.textContent = "Please wait while identity is being checked.";

    const interval = setInterval(function() {

        progress += 10;

        progressBar.style.width = progress + "%";

        message.textContent =
            "Verification progress: " + progress + "%";

        if (progress >= 100) {

            clearInterval(interval);

            status.textContent = "Identity Successfully Verified";

            message.textContent =
                "Your demonstration identity verification is complete.";

            button.textContent = "Approved";

            setTimeout(function() {
                goToPage("profilePage");
            }, 1200);
        }

    }, 300);
}