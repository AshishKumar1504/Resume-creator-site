// -------------------- VALIDATION FUNCTIONS -----------------------

function validateName(name) {
    const regex = /^[A-Za-z ]+$/;
    if (!regex.test(name)) {
        alert("Name can contain only letters and spaces!");
        return false;
    }
    return true;
}

function validateEmail(email) {
    const regex = /^[a-z][a-z0-9._]*@[a-z]+\.[a-z]{2,}$/;
    if (!regex.test(email)) {
        alert("Email must start with small letters and contain @ , without spaces!");
        return false;
    }
    return true;
}

function validateMobile(mobile) {
    const regex = /^\+91[0-9]{10}$/;
    if (!regex.test(mobile)) {
        alert("Mobile must start with +91 and followed by 10 digits only!");
        return false;
    }
    return true;
}

function validateAbout(text) {
    const words = text.trim().split(/\s+/);
    if (words.length > 150) {
        alert("About section cannot exceed 150 words!");
        return false;
    }
    return true;
}

// -------------------------------------------------------------------

document.getElementById("gen").addEventListener("click", () => {

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    const address = document.getElementById("address").value.trim();
    const qualification = document.getElementById("qualification").value.trim();
    const about = document.getElementById("about").value.trim();
    const projects = document.getElementById("projects").value.trim().split("\n").filter(x => x);
    const experience = document.getElementById("experience").value.trim().split("\n").filter(x => x);

    const skillsSelect = document.getElementById("skills");
    const skills = Array.from(skillsSelect.selectedOptions).map(o => o.innerText);

    const linkedin = document.getElementById("linkedin").value.trim();
    const github = document.getElementById("github").value.trim();

    //  VALIDATION CHECKS 
    if (!validateName(name)) return;
    if (!validateEmail(email)) return;

    if (!mobile.startsWith("+91")) {
        mobile = "+91" + mobile;
    }
    if (!validateMobile(mobile)) return;

    if (!validateAbout(about)) return;
    // --------------------------------------------------------------

    // FILL RESUME PREVIEW
    document.getElementById("r_name").innerText = name;

    document.getElementById("r_contact").innerText =
        `Email: ${email} | Mobile: ${mobile}\nAddress: ${address}`;

    document.getElementById("r_qualification").innerText =
        qualification || "-";

    document.getElementById("r_skills").innerHTML =
        skills.map(s => `<li>${s}</li>`).join("") || "<li>-</li>";

    document.getElementById("r_projects").innerHTML =
        projects.map(p => `<li>${p}</li>`).join("") || "<li>-</li>";

    document.getElementById("r_about").innerText =
        about || "-";

    document.getElementById("r_experience").innerHTML =
        experience.map(e => `<li>${e}</li>`).join("") || "<li>-</li>";

    // Social Links  clickable in HTML
    let linkHTML = "";
    if (linkedin) linkHTML += `<li><a href="${linkedin}" target="_blank">LinkedIn</a></li>`;
    if (github) linkHTML += `<li><a href="${github}" target="_blank">GitHub</a></li>`;

    document.getElementById("r_links").innerHTML = linkHTML || "<li>-</li>";
});


//  PDF DOWNLOAD

// document.getElementById("down").addEventListener("click", async () => {
//     const node = document.getElementById("resumeContent");

//     const canvas = await html2canvas(node, { scale: 2 });
//     const imgData = canvas.toDataURL("image/png");

//     const pdf = new jspdf.jsPDF("p", "mm", "a4");
//     const margin= 15;
//     const pdfWidth = pdf.internal.pageSize.getWidth() - margin * 2;
//     const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

//     const width = pdf.internal.pageSize.getWidth();
//     const height = (canvas.height * width) / canvas.width;

//     pdf.addImage(imgData, "PNG", 0, 0, width, height);

document.getElementById("down").addEventListener("click", async () => {
    
    document.getElementById("r_links").style.display = "none";
    const node = document.getElementById("resumeContent");

    const canvas = await html2canvas(node, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jspdf.jsPDF("p", "mm", "a4");

    const leftMargin = 15; // LEFT margin
    const topMargin = 15;  // TOP margin

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    const usableWidth = pageWidth - leftMargin - 10; 
    const usableHeight = pageHeight - topMargin - 10;

    const imgHeight = (canvas.height * usableWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", leftMargin, topMargin, usableWidth, imgHeight);

    document.getElementById("r_links").style.display = "block";
    // CLICKABLE SOCIAL LINKS
    const linkedin = document.getElementById("linkedin").value.trim();
    const github = document.getElementById("github").value.trim();

    let yPos = topMargin + imgHeight + 10;

    pdf.setFontSize(12);
    pdf.text("Social Links:", leftMargin, yPos);

    if (linkedin) {
        yPos += 6;
        pdf.textWithLink("LinkedIn", leftMargin, yPos, { url: linkedin });
    }

    if (github) {
        yPos += 6;
        pdf.textWithLink("GitHub", leftMargin, yPos, { url: github });
    }

    pdf.save("Resume.pdf");
});



//     // CLICKABLE LINKS IN PDF
//     const linkedin = document.getElementById("linkedin").value.trim();
//     const github = document.getElementById("github").value.trim();

//     let yPos = height + 5;  

//     pdf.setFontSize(12);
//     pdf.text("Social Links:", 10, yPos);

//     if (linkedin) {
//         yPos += 6;
//         pdf.textWithLink("LinkedIn", 10, yPos, { url: linkedin });
//     }

//     if (github) {
//         yPos += 6;
//         pdf.textWithLink("GitHub", 10, yPos, { url: github });
//     }

//     pdf.save("Resume.pdf");
// });






