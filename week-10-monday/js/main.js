
const pageName = document.body.dataset.page;

render("#site-footer", createFooter("Bright Bean Coffee"));

render("#site-header", createHeader());

render("#cta", createCallToAction(ctaContent[pageName]));

render("#cards", cardsHtml);

render("#testis", testimonials);

render("#hoO", openingHours);

/*render("#site-footer", createFooterMenu());*/