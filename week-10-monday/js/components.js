function render(selector, html){
    const element = document.querySelector(selector);

    if (element === null) {
        console.log("Could not find" + selector);
        return;
    }

    element.innerHTML = html;
}


/* Creating the footer */
function createFooter(name, year = new Date().getFullYear()){
    const links = navLinks.map((link) => {
    /* I think this looks better. The links not being in a list and with a space between */
    return `<a href="${link.href}">${link.label}</a>`;
    }).join(" ");
    return `
    <p>&copy; ${year} ${name} 123 Main Street</p>
    <p>${links}</p>
    `;
    /* But this is how I had it before */
    /*return `<li><a href="${link.href}">${link.label}</a></li>`;
    }).join(" ");
    return `
    <p>&copy; ${year} ${name}</p>
    <p>123 Main Street</p>
    <nav>
        <menu>${links}</menu>
    </nav>
    `;*/
}

/* Creating the header */
const siteName = "Bright Bean Coffee";

const navLinks = [
    {label: "Home", href: "index.html", page: "home" },
    {label: "About", href: "about.html", page: "about" },
    {label: "Contact", href: "contact.html", page: "contact" },
    {label: "New Page", href: "newPage.html", page: "newPage" }
];

function createHeader(){
    const links = navLinks.map((link) => {
    return `<li><a href="${link.href}">${link.label}</a></li>`;
    }).join("");
    
    return `
    <a class="logo" href="index.html">${siteName}</a>
    <nav>
        <menu>${links}</menu>
    </nav>
    `;
}

/* Creating the call to action */

const ctaContent = {
    home: { heading: "Ready for a great cup?", text: "Blah blah home blah blah blah blah", href: "index.html", buttonText: "Button?"},
    about: { heading: "Come meet the team", text: "Blah blah about blah blah blah blah", href: "about.html", buttonText: "Button?"},
    contact: { heading: "Want to know more?", text: "Blah blah contact blah blah blah blah", href: "contact.html", buttonText: "Button?"}
};

function createCallToAction(content){
    return `
    <h2>${content.heading}</h2>
    <p>${content.text}</p>
    <a class="button" href="${content.href}">
        ${content.buttonText}
    </a>
    `;
}

/* Creating the card */

const favourites = [
    {title: "Title One", text: "Blah blah card one text blah blah blah blah"},
    { title: "Title Two", text: "Blah blah card two text blah blah blah blah"},
    { title: "Title Three", text: "Blah blah card three text blah blah blah blah"},
    { title: "Title Four", text: "Blah blah card four text blah blah blah blah"}
];    

const cardsHtml = favourites.map((item) => createCard(item.title, item.text)).join("");

function createCard(title, text){
    return `
    <article class="card">
        <h3>${title}</h3>
        <p>${text}</p>
    </article>
    `;
}

/* Creating the stretch testimonial */

const testis = [
    { quote: "Blah blah testimonials quote blah blah blah blah", author: "Me"},
    { quote: "Blah blah testimoaneels quote blah blah blah blah", author: "Myself"},
    { quote: "Blah blah quote de la testis blah blah blah blah", author: "I"}
];

const testimonials = testis.map((testi) => createTestimonial(testi.quote, testi.author)).join("");

function createTestimonial(quote, author){
    return`
    <article class="testis">
        <h3>${author}</h3>
        <p>${quote}</p>
    </article>
    `;
}

/* Creating the opening hours list */

const hours = [
    { day: "Sunday", hoursOfOperation: "Closed"},
    { day: "Monday", hoursOfOperation: "7-3"},
    { day: "Tuesday", hoursOfOperation: "7-3"},
    { day: "Wednesday", hoursOfOperation: "7-3"},
    { day: "Thursday", hoursOfOperation: "7-3"},
    { day: "Friday", hoursOfOperation: "7-3"},
    { day: "Saturday", hoursOfOperation: "9-1"}
];

const openingHours = hours.map((hour) => createOpeningHours(hour.day, hour.hoursOfOperation)).join("");

function createOpeningHours(day, hoursOfOperation){
    return `
    <article class="operatingHours">
        <p>${day} -> ${hoursOfOperation}</p>
    </article>
    `;
}

/* Reusing navLinks to build a menu in the footer */

/*function createFooterMenu(){
    const links = navLinks.map((link) => {
    return `<li><a href="${link.href}">${link.label}</a></li>`;
    }).join("");
    
    return `
    <nav>
        <menu>${links}</menu>
    </nav>
    `;
}*/
