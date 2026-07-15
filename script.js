// ===============================
// BPOptima Prototype
// script.js
// ===============================

// Show information based on selected role

function showInfo(role) {

    const info = document.getElementById("info");

    if (role === "risk") {

        info.innerHTML = `
        <h3>👨‍💼 Chief Risk Officer</h3>
        <p>Monitor every AI decision with complete transparency.</p>

        <br>

        <ul style="text-align:left; display:inline-block;">
            <li>✔ Explainable AI decisions</li>
            <li>✔ Complete audit trail</li>
            <li>✔ Regulatory compliance</li>
            <li>✔ Reduced operational risk</li>
        </ul>
        `;

    }

    else if (role === "cto") {

        info.innerHTML = `
        <h3>👨‍💻 Chief Technology Officer</h3>
        <p>Integrate AI into enterprise systems efficiently.</p>

        <br>

        <ul style="text-align:left; display:inline-block;">
            <li>✔ API-first platform</li>
            <li>✔ Easy integration</li>
            <li>✔ Scalable architecture</li>
            <li>✔ Secure deployment</li>
        </ul>
        `;

    }

    else {

        info.innerHTML = `
        <h3>📈 Investor</h3>
        <p>Understand the business value of BPOptima.</p>

        <br>

        <ul style="text-align:left; display:inline-block;">
            <li>✔ Enterprise AI platform</li>
            <li>✔ Faster decision making</li>
            <li>✔ Business growth potential</li>
            <li>✔ Long-term scalability</li>
        </ul>
        `;

    }

}


// Feature Card Animation

const cards = document.querySelectorAll(".feature");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-10px)";
        card.style.transition = "0.3s";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px)";

    });

});


// Welcome Message

console.log("BPOptima Prototype Loaded Successfully!");