
"use strict";

// ==========================================
// 1. CONFIGURATION
// ==========================================

const STORAGE_KEY = "skillMapData";
const PSGC_API = "https://psgc.billyjamesramos.com/api/v1";

let selectedInternship = null;
let currentModalType = "";

let applications = [];
let philippineLocations = [];


// ==========================================
// 2. E-PORTFOLIO DATA
// ==========================================

let portfolioData = {
    name: "Juan Dela Cruz",
    email: "student@email.com",
    course: "BS Information Technology",

    about: "IT student interested in web development, programming, and learning new technologies.",

    skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "Java",
        "SQL"
    ],

    projects: [
        {
            name: "Student Management System",
            description: "A system for managing student records."
        },
        {
            name: "E-Commerce Website",
            description: "An online shopping website."
        }
    ],

    certificates: [
        "Web Development Certificate"
    ],

    achievements: [
        "Dean's List"
    ]
};


// ==========================================
// 3. INTERNSHIP DATA
// ==========================================

const internships = [

    // LUZON

    {
        id: 1,
        title: "IT Support Intern",
        company: "Lean Solutions Group",
        location: "Makati City",
        duration: "3 Months",
        category: "IT",
        match: 92,
        description: "Assist with technical support and IT operations.",
        requirements: ["Computer Hardware", "Troubleshooting", "Networking"]
    },

    {
        id: 2,
        title: "IT Technical Intern",
        company: "JAKA Investments Corporation",
        location: "Makati City",
        duration: "3 Months",
        category: "IT",
        match: 88,
        description: "Assist with IT operations, technical support, and system maintenance.",
        requirements: ["Computer Hardware", "Networking", "Troubleshooting"]
    },

    {
        id: 3,
        title: "IT / QCG Intern",
        company: "Integrated Computer Systems Inc.",
        location: "Ugong, Metro Manila",
        duration: "3 Months",
        category: "IT",
        match: 85,
        description: "Assist the company's IT and quality control teams.",
        requirements: ["Computer Skills", "Documentation", "Troubleshooting"]
    },

    {
        id: 4,
        title: "IT Intern",
        company: "SEAOIL Philippines, Inc.",
        location: "Ortigas, Metro Manila",
        duration: "3 Months",
        category: "IT",
        match: 87,
        description: "Support IT operations and technical activities.",
        requirements: ["Computer Skills", "Technical Support", "Communication"]
    },

    {
        id: 5,
        title: "IT Developer Intern",
        company: "Diwa Learning Systems, Inc.",
        location: "Makati City",
        duration: "3 Months",
        category: "Software",
        match: 90,
        description: "Assist with web application development and software testing.",
        requirements: ["HTML", "CSS", "JavaScript", "Programming"]
    },

    {
        id: 6,
        title: "IT Intern",
        company: "Fujitsu Philippines Global Delivery Center",
        location: "Taguig City",
        duration: "3 Months",
        category: "IT",
        match: 91,
        description: "Gain practical experience in a professional IT environment.",
        requirements: ["Computer Skills", "Networking", "Technical Support"]
    },

    {
        id: 7,
        title: "Software Engineer Intern",
        company: "OPSolutions PH, Inc.",
        location: "Silang, Cavite",
        duration: "3 Months",
        category: "Software",
        match: 90,
        description: "Participate in software development and technical projects.",
        requirements: ["Programming", "Java", "Problem Solving"]
    },

    {
        id: 8,
        title: "IT Intern",
        company: "Kwanii Philippines",
        location: "Guiguinto, Bulacan",
        duration: "3 Months",
        category: "IT",
        match: 84,
        description: "Assist with IT-related activities and technical operations.",
        requirements: ["Computer Skills", "Troubleshooting"]
    },

    {
        id: 9,
        title: "IT Support Intern",
        company: "TaskUs Philippines",
        location: "Bacoor, Cavite",
        duration: "3 Months",
        category: "IT",
        match: 86,
        description: "Assist with technical support and IT services.",
        requirements: ["Hardware", "Software", "Networking"]
    },

    {
        id: 10,
        title: "IT Audit Trainee",
        company: "PwC Acceleration Center Manila",
        location: "Makati City",
        duration: "3 Months",
        category: "Data",
        match: 89,
        description: "Assist with IT audit activities and technology risk assessment.",
        requirements: ["Data Analysis", "Documentation", "Computer Skills"]
    },

    {
        id: 11,
        title: "On-the-Job Trainee - IT Department",
        company: "ClearSource BPO",
        location: "Valenzuela City",
        duration: "3 Months",
        category: "IT",
        match: 84,
        description: "Support the company's IT department.",
        requirements: ["Computer Skills", "Technical Support"]
    },

    // VISAYAS

    {
        id: 12,
        title: "IT Intern",
        company: "Bai Virtual Services OPC",
        location: "Cebu City",
        duration: "3 Months",
        category: "IT",
        match: 88,
        description: "Gain hands-on IT experience in a professional work environment.",
        requirements: ["Computer Skills", "Technical Support", "Communication"]
    },

    {
        id: 13,
        title: "Service Desk Intern",
        company: "Alliance Software, Inc.",
        location: "Cebu City",
        duration: "3 Months",
        category: "IT",
        match: 92,
        description: "Provide first-level technical support and assist with troubleshooting.",
        requirements: ["Windows", "Networking", "Microsoft 365", "Hardware"]
    },

    {
        id: 14,
        title: "Technical Support Intern",
        company: "Alliance Software, Inc.",
        location: "Cebu City",
        duration: "3 Months",
        category: "IT",
        match: 90,
        description: "Assist with software installation, troubleshooting, and technical support.",
        requirements: ["Software", "Troubleshooting", "Communication"]
    },

    // MINDANAO - SAMPLE DEMONSTRATION LISTINGS

    {
        id: 15,
        title: "Web Developer Intern",
        company: "Sample Davao IT Solutions",
        location: "Davao City",
        duration: "3 Months",
        category: "Software",
        match: 90,
        description: "Assist with website development and web application maintenance.",
        requirements: ["HTML", "CSS", "JavaScript"]
    },

    {
        id: 16,
        title: "IT Support Intern",
        company: "Sample CDO Technology Services",
        location: "Cagayan de Oro City",
        duration: "3 Months",
        category: "IT",
        match: 86,
        description: "Assist with computer maintenance and technical support.",
        requirements: ["Hardware", "Networking", "Troubleshooting"]
    },

    {
        id: 17,
        title: "Software Developer Intern",
        company: "Sample General Santos Tech Hub",
        location: "General Santos City",
        duration: "3 Months",
        category: "Software",
        match: 88,
        description: "Assist with programming and software development projects.",
        requirements: ["Java", "JavaScript", "Database"]
    },

    {
        id: 18,
        title: "Database Intern",
        company: "Sample Butuan Digital Solutions",
        location: "Butuan City",
        duration: "3 Months",
        category: "Data",
        match: 85,
        description: "Assist with database organization and data management.",
        requirements: ["SQL", "Database Management", "Excel"]
    },

    {
        id: 19,
        title: "IT Technician Intern",
        company: "Sample Iligan Computer Services",
        location: "Iligan City",
        duration: "3 Months",
        category: "IT",
        match: 83,
        description: "Assist with computer hardware and software maintenance.",
        requirements: ["Hardware", "Software", "Troubleshooting"]
    },

    {
        id: 20,
        title: "Junior Web Developer Intern",
        company: "Sample Zamboanga Web Studio",
        location: "Zamboanga City",
        duration: "3 Months",
        category: "Software",
        match: 87,
        description: "Help develop and maintain websites.",
        requirements: ["HTML", "CSS", "JavaScript"]
    }
];


// ==========================================
// 4. HELPER FUNCTIONS
// ==========================================

function getElement(id) {
    return document.getElementById(id);
}

function showMessage(message) {
    alert(message);
}

function createElement(tag, className = "", text = "") {
    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text !== "") {
        element.textContent = text;
    }

    return element;
}


// ==========================================
// 5. SAVE DATA
// ==========================================

function saveData() {
    try {
        const data = {
            portfolioData: portfolioData,
            applications: applications.map(item => item.id)
        };

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(data)
        );

    } catch (error) {
        console.error("Error saving data:", error);
        showMessage("Unable to save your information.");
    }
}


// ==========================================
// 6. LOAD SAVED DATA
// ==========================================

function loadSavedData() {
    try {
        const savedData = localStorage.getItem(STORAGE_KEY);

        if (!savedData) return;

        const data = JSON.parse(savedData);

        if (data.portfolioData) {
            portfolioData = {
                ...portfolioData,
                ...data.portfolioData
            };

            portfolioData.projects = (
                portfolioData.projects || []
            ).map(project => {
                if (typeof project === "string") {
                    return {
                        name: project,
                        description: ""
                    };
                }

                return project;
            });
        }

        if (Array.isArray(data.applications)) {
            applications = data.applications
                .map(id => internships.find(item => item.id === id))
                .filter(Boolean);
        }

    } catch (error) {
        console.error("Error loading saved data:", error);
    }
}


// ==========================================
// 7. PHILIPPINE LOCATIONS API
// ==========================================

async function loadPhilippineLocations() {
    const locationSelect = document.querySelector(
        ".search-area select:nth-of-type(2)"
    );

    if (!locationSelect) {
        console.error("Location dropdown not found.");
        return;
    }

    locationSelect.replaceChildren();

    const loadingOption = createElement(
        "option",
        "",
        "Loading Philippine locations..."
    );

    loadingOption.value = "All Locations";

    locationSelect.appendChild(loadingOption);

    try {
        const [regionsResponse, provincesResponse, placesResponse] =
            await Promise.all([
                fetch(`${PSGC_API}/regions?limit=100`),
                fetch(`${PSGC_API}/provinces?limit=100`),
                fetch(`${PSGC_API}/cities-municipalities?limit=2000`)
            ]);

        if (
            !regionsResponse.ok ||
            !provincesResponse.ok ||
            !placesResponse.ok
        ) {
            throw new Error("Unable to retrieve Philippine locations.");
        }

        const [regionsData, provincesData, placesData] =
            await Promise.all([
                regionsResponse.json(),
                provincesResponse.json(),
                placesResponse.json()
            ]);

        const regions = regionsData.data || [];
        const provinces = provincesData.data || [];
        const places = placesData.data || [];

        const regionMap = new Map(
            regions.map(region => [region.code, region.name])
        );

        const provinceMap = new Map(
            provinces.map(province => [province.code, province.name])
        );

        philippineLocations = places.map(place => {
            return {
                name: place.name,
                type: place.type,
                province: provinceMap.get(place.provinceCode) || "",
                region: regionMap.get(place.regionCode) || "Philippines",
                code: place.code
            };
        });

        philippineLocations.sort((a, b) => {
            return a.name.localeCompare(b.name);
        });

        locationSelect.replaceChildren();

        const allOption = createElement(
            "option",
            "",
            "All Locations"
        );

        allOption.value = "All Locations";

        locationSelect.appendChild(allOption);

        const groupedLocations = {};

        philippineLocations.forEach(place => {
            if (!groupedLocations[place.region]) {
                groupedLocations[place.region] = [];
            }

            groupedLocations[place.region].push(place);
        });

        Object.keys(groupedLocations)
            .sort()
            .forEach(regionName => {
                const group = document.createElement("optgroup");

                group.label = regionName;

                groupedLocations[regionName].forEach(place => {
                    const option = document.createElement("option");

                    option.value = place.name;

                    const details = [
                        place.name,
                        place.province,
                        place.region
                    ].filter(Boolean);

                    option.textContent = details.join(" — ");

                    group.appendChild(option);
                });

                locationSelect.appendChild(group);
            });

        locationSelect.value = "All Locations";

        console.log(
            `${philippineLocations.length} Philippine locations loaded.`
        );

    } catch (error) {
        console.error("Location loading error:", error);

        locationSelect.replaceChildren();

        const option = createElement(
            "option",
            "",
            "All Locations (Location API unavailable)"
        );

        option.value = "All Locations";

        locationSelect.appendChild(option);
    }
}


// ==========================================
// 8. NORMALIZE LOCATION NAMES
// ==========================================

function normalizeLocationName(name) {
    return String(name || "")
        .toLowerCase()
        .replace(/^city of /, "")
        .replace(/^municipality of /, "")
        .replace(/ city$/, "")
        .replace(/ municipality$/, "")
        .replace(/[^a-z0-9]/g, "");
}


// ==========================================
// 9. LOGIN
// ==========================================

function login() {
    const username = getElement("username");
    const password = getElement("password");

    if (!username || !password) return;

    if (
        username.value.trim() === "" ||
        password.value.trim() === ""
    ) {
        showMessage("Please enter your username and password.");
        return;
    }

    getElement("loginPage").style.display = "none";
    getElement("app").style.display = "block";

    loadSavedData();

    loadInternships();
    displayPortfolio();
    updateProfileFields();
    updateDashboard();

    showPage("dashboard");
}


// ==========================================
// 10. LOGOUT
// ==========================================

function logout() {
    const confirmed = confirm("Are you sure you want to logout?");

    if (!confirmed) return;

    saveData();

    getElement("app").style.display = "none";
    getElement("loginPage").style.display = "flex";

    getElement("username").value = "";
    getElement("password").value = "";

    selectedInternship = null;

    closeModal();
}


// ==========================================
// 11. PAGE NAVIGATION
// ==========================================

function showPage(pageName) {
    const selectedPage = getElement(pageName);

    if (!selectedPage) {
        console.error("Page not found:", pageName);
        return;
    }

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    selectedPage.classList.add("active");

    document.querySelectorAll(".side-btn").forEach(button => {
        button.classList.remove("active");

        const action = button.getAttribute("onclick") || "";

        if (
            action.includes(`'${pageName}'`) ||
            action.includes(`"${pageName}"`)
        ) {
            button.classList.add("active");
        }
    });

    if (pageName === "internships") {
        filterInternships();
    }

    if (pageName === "portfolio") {
        displayPortfolio();
    }

    if (pageName === "profile") {
        updateProfileFields();
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ==========================================
// 12. LOAD INTERNSHIPS
// ==========================================

function loadInternships(data = internships) {
    const list = getElement("internshipList");

    if (!list) return;

    list.replaceChildren();

    if (data.length === 0) {
        const emptyMessage = createElement(
            "div",
            "empty-message",
            "No internships found. Try another search or filter."
        );

        emptyMessage.style.padding = "25px";
        emptyMessage.style.textAlign = "center";

        list.appendChild(emptyMessage);
        return;
    }

    data.forEach(item => {
        const card = createElement("div", "internship-card");

        const information = createElement("div", "internship-info");

        information.append(
            createElement("h3", "", item.title),
            createElement("p", "", "🏢 " + item.company),
            createElement("p", "", "📍 " + item.location),
            createElement("p", "", "🕒 Duration: " + item.duration)
        );

        const matchContainer = createElement("div", "match");

        const matchText = createElement(
            "strong",
            "",
            `Match: ${item.match}%`
        );

        const progress = createElement("div", "progress");
        const progressBar = createElement("div", "progress-bar");

        progressBar.style.width = `${item.match}%`;

        progress.appendChild(progressBar);

        const viewButton = createElement(
            "button",
            "btn btn-light",
            "View Details"
        );

        viewButton.type = "button";

        viewButton.addEventListener("click", () => {
            showDetails(item.id);
        });

        matchContainer.append(
            matchText,
            progress,
            document.createElement("br"),
            viewButton
        );

        card.append(information, matchContainer);

        list.appendChild(card);
    });
}


// ==========================================
// 13. SEARCH AND FILTER INTERNSHIPS
// ==========================================

function filterInternships() {
    const searchInput = getElement("searchInput");
    const categoryFilter = getElement("categoryFilter");

    const search = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const category = categoryFilter
        ? categoryFilter.value
        : "All";

    const locationSelect = document.querySelector(
        ".search-area select:nth-of-type(2)"
    );

    const selectedLocation = locationSelect
        ? locationSelect.value
        : "All Locations";

    const filtered = internships.filter(item => {
        const searchableText = [
            item.title,
            item.company,
            item.location,
            item.description,
            item.category
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(search);

        const matchesCategory =
            category === "All" || item.category === category;

        const matchesLocation =
            selectedLocation === "All Locations" ||
            normalizeLocationName(item.location) ===
            normalizeLocationName(selectedLocation);

        return matchesSearch && matchesCategory && matchesLocation;
    });

    loadInternships(filtered);
}


// ==========================================
// 14. INTERNSHIP DETAILS
// ==========================================

function showDetails(id) {
    const item = internships.find(internship => internship.id === id);

    if (!item) {
        showMessage("Internship information could not be found.");
        return;
    }

    selectedInternship = item;

    const title = getElement("detailTitle");
    const company = getElement("detailCompany");
    const location = getElement("detailLocation");
    const duration = getElement("detailDuration");
    const match = getElement("detailMatch");
    const description = getElement("detailDescription");
    const requirements = getElement("detailRequirements");

    if (
        !title || !company || !location ||
        !duration || !match || !description || !requirements
    ) {
        return;
    }

    title.textContent = item.title;
    company.textContent = item.company;
    location.textContent = "📍 " + item.location;
    duration.textContent = "🕒 " + item.duration;
    match.textContent = item.match + "%";
    description.textContent = item.description;

    requirements.replaceChildren();

    item.requirements.forEach(requirement => {
        const li = createElement("li", "", "✓ " + requirement);
        requirements.appendChild(li);
    });

    showPage("details");
}


// ==========================================
// 15. APPLY FOR INTERNSHIP
// ==========================================

function applyInternship() {
    if (!selectedInternship) {
        showMessage("Please select an internship first.");
        return;
    }

    const alreadyApplied = applications.some(application => {
        return application.id === selectedInternship.id;
    });

    if (alreadyApplied) {
        showMessage("You have already applied for this internship.");
        return;
    }

    applications.push(selectedInternship);

    saveData();
    updateDashboard();

    showMessage(
        `Your application for ${selectedInternship.title} has been recorded!`
    );

    showPage("internships");
}


// ==========================================
// 16. DASHBOARD UPDATE
// ==========================================

function updateDashboard() {
    const stats = document.querySelectorAll("#dashboard .stat-card");

    if (stats.length < 3) return;

    const progressNumber = stats[0].querySelector(".stat-number");
    const skillNumber = stats[1].querySelector(".stat-number");
    const matchNumber = stats[2].querySelector(".stat-number");

    if (progressNumber) {
        progressNumber.textContent = "65%";
    }

    if (skillNumber) {
        skillNumber.textContent = portfolioData.skills.length;
    }

    if (matchNumber) {
        matchNumber.textContent = "78%";
    }
}


// ==========================================
// 17. OPEN PORTFOLIO MODAL
// ==========================================

function openModal(type) {
    const modal = getElement("modal");

    if (!modal) return;

    currentModalType = type;

    const title = getElement("modalTitle");
    const label = getElement("fieldLabel");
    const input = getElement("modalInput");
    const levelGroup = getElement("levelGroup");
    const descriptionGroup = getElement("descriptionGroup");
    const descriptionInput = getElement("descriptionInput");
    const error = getElement("errorMessage");

    if (
        !title || !label || !input ||
        !levelGroup || !descriptionGroup ||
        !descriptionInput || !error
    ) {
        console.error("Portfolio modal fields are missing.");
        return;
    }

    input.value = "";
    descriptionInput.value = "";

    levelGroup.style.display = "none";
    descriptionGroup.style.display = "none";
    error.style.display = "none";

    if (type === "skill") {
        title.textContent = "Add New Skill";
        label.textContent = "Skill Name";

        levelGroup.style.display = "block";
        input.placeholder = "Example: JavaScript";
    }

    else if (type === "project") {
        title.textContent = "Add New Project";
        label.textContent = "Project Name";

        descriptionGroup.style.display = "block";
        input.placeholder = "Enter project name";
    }

    else if (type === "certificate") {
        title.textContent = "Add Certificate";
        label.textContent = "Certificate Name";

        input.placeholder = "Enter certificate name";
    }

    else if (type === "achievement") {
        title.textContent = "Add Achievement";
        label.textContent = "Achievement Name";

        input.placeholder = "Enter achievement";
    }

    else if (type === "about") {
        title.textContent = "Edit About Me";
        label.textContent = "About Me";

        input.value = portfolioData.about;
        input.placeholder = "Write something about yourself";
    }

    modal.classList.add("show");

    setTimeout(() => input.focus(), 50);
}


// ==========================================
// 18. CLOSE PORTFOLIO MODAL
// ==========================================

function closeModal() {
    const modal = getElement("modal");

    if (modal) {
        modal.classList.remove("show");
    }
}


// ==========================================
// 19. SAVE PORTFOLIO INFORMATION
// ==========================================

function saveModal(event) {
    if (event) {
        event.preventDefault();
    }

    const input = getElement("modalInput");
    const descriptionInput = getElement("descriptionInput");
    const error = getElement("errorMessage");

    if (!input || !descriptionInput || !error) return;

    const value = input.value.trim();
    const description = descriptionInput.value.trim();

    if (!value) {
        error.textContent = "Please enter the required information.";
        error.style.display = "block";
        input.focus();
        return;
    }

    error.style.display = "none";

    if (currentModalType === "skill") {
        const exists = portfolioData.skills.some(skill => {
            return skill.toLowerCase() === value.toLowerCase();
        });

        if (exists) {
            showMessage("This skill already exists.");
            return;
        }

        const levelInput = getElement("skillLevel");
        const level = levelInput ? levelInput.value : "";

        portfolioData.skills.push(
            level ? `${value} (${level})` : value
        );
    }

    else if (currentModalType === "project") {
        portfolioData.projects.push({
            name: value,
            description: description
        });
    }

    else if (currentModalType === "certificate") {
        portfolioData.certificates.push(value);
    }

    else if (currentModalType === "achievement") {
        portfolioData.achievements.push(value);
    }

    else if (currentModalType === "about") {
        portfolioData.about = value;
    }

    else {
        showMessage("Invalid portfolio section.");
        return;
    }

    saveData();
    displayPortfolio();
    updateDashboard();

    closeModal();

    showMessage("Your E-Portfolio has been updated and saved!");
}


// ==========================================
// 20. DISPLAY E-PORTFOLIO
// ==========================================

function displayPortfolio() {
    const sections = document.querySelectorAll(
        "#portfolio .portfolio-section"
    );

    sections.forEach(section => {
        const heading = section.querySelector("h3");

        if (!heading) return;

        const sectionName = heading.textContent.toLowerCase();

        if (sectionName.includes("about me")) {
            const paragraph = section.querySelector("p");

            if (paragraph) {
                paragraph.textContent = portfolioData.about;
            }
        }

        else if (sectionName.includes("skills")) {
            const container = section.querySelector(".tags");

            if (!container) return;

            container.replaceChildren();

            portfolioData.skills.forEach(skill => {
                const tag = createElement("span", "tag", skill);
                container.appendChild(tag);
            });
        }

        else if (sectionName.includes("projects")) {
            updatePortfolioList(
                section,
                portfolioData.projects,
                true
            );
        }

        else if (sectionName.includes("certificates")) {
            updatePortfolioList(
                section,
                portfolioData.certificates
            );
        }

        else if (sectionName.includes("achievements")) {
            updatePortfolioList(
                section,
                portfolioData.achievements
            );
        }
    });

    updatePortfolioHeader();
}


// ==========================================
// 21. UPDATE PORTFOLIO LIST
// ==========================================

function updatePortfolioList(section, items, isProject = false) {
    const list = section.querySelector("ul");

    if (!list) return;

    list.replaceChildren();

    if (items.length === 0) {
        const li = createElement(
            "li",
            "",
            "No information added yet."
        );

        list.appendChild(li);
        return;
    }

    items.forEach(item => {
        const li = document.createElement("li");

        if (isProject && typeof item === "object") {
            const projectName = createElement(
                "strong",
                "",
                item.name
            );

            li.appendChild(projectName);

            if (item.description) {
                const projectDescription = createElement(
                    "p",
                    "",
                    item.description
                );

                li.appendChild(projectDescription);
            }
        }

        else {
            li.textContent = item;
        }

        list.appendChild(li);
    });
}


// ==========================================
// 22. UPDATE PORTFOLIO HEADER
// ==========================================

function updatePortfolioHeader() {
    const portfolio = getElement("portfolio");

    if (!portfolio) return;

    const name = portfolio.querySelector(".profile-section h3");

    const paragraphs = portfolio.querySelectorAll(
        ".profile-section p"
    );

    if (name) {
        name.textContent = portfolioData.name;
    }

    if (paragraphs[0]) {
        paragraphs[0].textContent = portfolioData.course;
    }

    if (paragraphs[1]) {
        paragraphs[1].textContent = portfolioData.email;
    }
}


// ==========================================
// 23. UPDATE PROFILE INPUTS
// ==========================================

function updateProfileFields() {
    const name = getElement("profileName");
    const email = getElement("profileEmail");
    const course = getElement("profileCourse");

    if (name) name.value = portfolioData.name;
    if (email) email.value = portfolioData.email;
    if (course) course.value = portfolioData.course;
}


// ==========================================
// 24. SAVE PROFILE
// ==========================================

function saveProfile() {
    const nameInput = getElement("profileName");
    const emailInput = getElement("profileEmail");
    const courseInput = getElement("profileCourse");

    if (!nameInput || !emailInput || !courseInput) {
        showMessage("Profile fields could not be found.");
        return;
    }

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const course = courseInput.value.trim();

    if (!name || !email || !course) {
        showMessage("Please complete all profile fields.");
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        showMessage("Please enter a valid email address.");
        emailInput.focus();
        return;
    }

    portfolioData.name = name;
    portfolioData.email = email;
    portfolioData.course = course;

    saveData();
    updatePortfolioHeader();

    showMessage("Your profile has been saved to your E-Portfolio!");
}


// ==========================================
// 25. MODAL EVENTS
// ==========================================

function initializeModal() {
    const modal = getElement("modal");

    if (!modal) return;

    modal.addEventListener("click", function(event) {
        if (event.target === modal) {
            closeModal();
        }
    });

    document.addEventListener("keydown", function(event) {
        if (
            event.key === "Escape" &&
            modal.classList.contains("show")
        ) {
            closeModal();
        }
    });
}


// ==========================================
// 26. INITIALIZE APPLICATION
// ==========================================

document.addEventListener("DOMContentLoaded", function() {

    loadSavedData();

    loadInternships();
    displayPortfolio();
    updateProfileFields();
    updateDashboard();

    // Load Philippine cities and municipalities
    loadPhilippineLocations();

    initializeModal();

    console.log("SkillMap OJT System is ready!");

});
