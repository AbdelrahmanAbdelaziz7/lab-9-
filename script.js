document.getElementById("contactForm").addEventListener("submit", function (e) {

    // FULL NAME
    const fullname = document.getElementById("fullname").value.trim();
    const namePattern = /^[A-Za-z\s]+$/;

    if (fullname.length < 5) {
        alert("Full name must contain at least 5 characters.");
        e.preventDefault();
        return;
    }

    if (!namePattern.test(fullname)) {
        alert("Full name must contain only letters and spaces.");
        e.preventDefault();
        return;
    }

    // EMAIL
    const email = document.getElementById("email").value.trim();
    const emailPattern = /^[a-zA-Z0-9._%+-]+@e-uvt\.ro$/;

    if (!emailPattern.test(email)) {
        alert("Email must end with @e-uvt.ro");
        e.preventDefault();
        return;
    }

    // PHONE (optional)
    const phone = document.getElementById("phone").value.trim();
    const phonePattern = /^\d{10}$/;

    if (phone !== "" && !phonePattern.test(phone)) {
        alert("Phone must be exactly 10 digits.");
        e.preventDefault();
        return;
    }

    // SUBJECT
    const subject = document.getElementById("subject").value;

    if (subject === "") {
        alert("Please select a subject.");
        e.preventDefault();
        return;
    }

    // MESSAGE
    const message = document.getElementById("message").value.trim();

    if (message === "") {
        alert("Message cannot be empty.");
        e.preventDefault();
        return;
    }

    // RADIO BUTTON
    const radioChecked = document.querySelector('input[name="question"]:checked');

    if (!radioChecked) {
        alert("Please select an option.");
        e.preventDefault();
        return;
    }

    // DOB (18+)
    const dobValue = document.getElementById("dob").value;
    const dob = new Date(dobValue);

    const today = new Date();
    const ageFromDob = today.getFullYear() - dob.getFullYear();

    if (!dobValue || ageFromDob < 18) {
        alert("You must be at least 18 years old.");
        e.preventDefault();
        return;
    }

    // AGE
    const age = parseInt(document.getElementById("age").value);

    if (isNaN(age) || age < 18 || age > 60) {
        alert("Age must be between 18 and 60.");
        e.preventDefault();
        return;
    }

    // WEBSITE
    const website = document.getElementById("website").value.trim();
    const urlPattern = /^https:\/\/.+/;

    if (!urlPattern.test(website)) {
        alert("Website must start with https://");
        e.preventDefault();
        return;
    }

    // FILE
    const fileInput = document.getElementById("fileUpload");
    const file = fileInput.files[0];

    if (file) {
        const allowedTypes = [
            "application/pdf",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        ];

        const maxSize = 2 * 1024 * 1024;

        if (!allowedTypes.includes(file.type)) {
            alert("Only PDF or DOCX files allowed.");
            e.preventDefault();
            return;
        }

        if (file.size > maxSize) {
            alert("File must be under 2MB.");
            e.preventDefault();
            return;
        }
    }

    // COLOR
    const color = document.getElementById("favColor").value;

    if (!color) {
        alert("Please choose a color.");
        e.preventDefault();
        return;
    }

    // FINAL CONFIRMATION
    const confirmSubmit = confirm("All data is valid. Do you want to submit?");

    if (!confirmSubmit) {
        e.preventDefault();
    }
});