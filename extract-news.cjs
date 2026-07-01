const fs = require('fs');
const jsdom = require('jsdom');
const { JSDOM } = jsdom;

const html = fs.readFileSync('news_page.html', 'utf-8');
const dom = new JSDOM(html);
const document = dom.window.document;

const articles = document.querySelectorAll('article');
if (articles.length > 0) {
  // Let's get the entire outerHTML of the article to inspect its classes and structure
  console.log("--- ARTICLE STRUCTURE ---");
  console.log(articles[0].outerHTML.replace(/>\s+</g, '><')); 
}

// Check for any "Related News" or other blocks
const sections = document.querySelectorAll('section');
sections.forEach(s => {
  if (s.querySelector('h2') || s.querySelector('h3')) {
    console.log("--- SECTION ---", s.className);
    const h2 = s.querySelector('h2, h3');
    console.log("Title:", h2.textContent);
  }
});
