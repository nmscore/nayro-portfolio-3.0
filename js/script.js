function sayHello()
{
    alert("Hello Nayro!");
}

console.log("JS Connected");


// =====================
// CONTACT BUTTON
// =====================

let contactBtn = document.querySelector("#contactBtn");

if(contactBtn)
{
    contactBtn.addEventListener("click", function()
    {
        location.href = "#contact";
    });
}


// =====================
// DARK MODE
// =====================

let themeBtn = document.querySelector("#themeBtn");

if(themeBtn)
{
    themeBtn.addEventListener("click", function()
    {
        document.body.classList.toggle("dark-mode");

        if(document.body.classList.contains("dark-mode"))
        {
            themeBtn.innerText = "☀️ Light Mode";
        }
        else
        {
            themeBtn.innerText = "🌙 Dark Mode";
        }
    });
}


// =====================
// DYNAMIC GREETING +
// TYPEWRITER EFFECT
// =====================

let heading = document.querySelector("h1");

let hour = new Date().getHours();

let text = "";

if(hour < 12)
{
    text = "Good Morning, I'm Nayro";
}
else if(hour < 18)
{
    text = "Good Afternoon, I'm Nayro";
}
else
{
    text = "Good Evening, I'm Nayro";
}

let index = 0;

heading.textContent = "";

function typeWriter()
{
    if(index < text.length)
    {
        heading.textContent = text.slice(0, index + 1);

        index++;

        setTimeout(typeWriter, 100);
    }
}

typeWriter();


// =====================
// SCROLL REVEAL
// =====================

let cards = document.querySelectorAll(
".project-card, .goal-card, .certificate-card, .experience-card, .leadership-card, .achievement-card, .contact-card"
);

window.addEventListener("scroll", function()
{
    cards.forEach(function(card)
    {
        let position = card.getBoundingClientRect().top;

        if(position < window.innerHeight - 100)
        {
            card.classList.add("show");
        }
    });
});


// =====================
// BACK TO TOP BUTTON
// =====================

let topBtn = document.querySelector("#topBtn");

if(topBtn)
{
    topBtn.addEventListener("click", function()
    {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}