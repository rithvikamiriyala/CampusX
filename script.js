
const resources = {
    java: {
        title: "Java Programming Resources",
        file: "resources/java/java-basics.pdf",
        linkText: "Open Java Basics PDF →",
        topics: [
            "Java Basics",
            "Variables and Data Types",
            "Loops and Conditions",
            "Object-Oriented Programming",
            "Arrays and Strings"
        ]
    },

    dbms: {
        title: "DBMS Resources",
        topics: [
            "Introduction to DBMS",
            "ER Diagrams",
            "Normalization",
            "SQL Queries",
            "Transactions"
        ]
    },

    maths: {
        title: "Mathematics Resources",
        topics: [
            "Matrices",
            "Differentiation",
            "Integration",
            "Probability",
            "Numerical Methods"
        ]
    }
};

const buttons = document.querySelectorAll(".resource-btn");

buttons.forEach(button => {
    button.addEventListener("click", function () {

        const subject = this.dataset.subject;
        const selected = resources[subject];

        document.getElementById("resource-title").textContent =
            selected.title;

        const list = document.getElementById("resource-list");
        list.innerHTML = "";

        selected.topics.forEach(topic => {
            const item = document.createElement("li");
            item.textContent = topic;
            list.appendChild(item);
        });

        const link = document.getElementById("resource-link");
        if (selected.file) {
            link.href = selected.file;
            link.textContent = selected.linkText || "Open Full Notes →";
            link.hidden = false;
        } else {
            link.removeAttribute("href");
            link.hidden = true;
        }

        const details = document.getElementById("resource-details");
        details.hidden = false;

        details.scrollIntoView({
            behavior: "smooth"
        });
    });
});
