/* =====================================================
   BOOK DATA
===================================================== */
const books = [
  { 
    title: "The Great Gatsby", 
    shelf: "Shelf 1", 
    gradient: "gradient-a", 
    image: "photo_2025-11-18_23-35-36.jpg"  // path relative to your HTML file
  },
  { title: "Analysis Basics", shelf: "Shelf 2", gradient: "gradient-b" },
  { title: "Linear Algebra", shelf: "Shelf 3", gradient: "gradient-c" },
  { title: "Discrete Math", shelf: "Shelf 4", gradient: "gradient-d" },
  { title: "Topology", shelf: "Shelf 5", gradient: "gradient-e" },
  { title: "Physics 1", shelf: "Shelf 6", gradient: "gradient-f" },
  { title: "Chemistry Intro", shelf: "Shelf 7", gradient: "gradient-a" },
  { title: "Statistics 1", shelf: "Shelf 8", gradient: "gradient-b" },
  { title: "Complex Analysis", shelf: "Shelf 9", gradient: "gradient-c" },
  { title: "Vector Spaces", shelf: "Shelf 10", gradient: "gradient-d" },
  
];

const gradients = ["gradient-a","gradient-b","gradient-c","gradient-d","gradient-e","gradient-f"];
const shelvesContainer = document.getElementById("shelves-container");
const booksPerShelf = 15;

/* =====================================================
   BUILD SHELVES WITH AUTO-SLIDE
===================================================== */
const shelves = {};

books.forEach(book => {
  if (!shelves[book.shelf]) shelves[book.shelf] = [];
  shelves[book.shelf].push(book);
});

Object.keys(shelves).forEach((shelfName, index) => {
  const section = document.createElement("div");
  let shelfBooks = shelves[shelfName].slice();

  // Fill with placeholders
  for (let i = shelfBooks.length; i < booksPerShelf; i++) {
    shelfBooks.push({
      title: `Book ${i + 1}`,
      gradient: gradients[i % gradients.length]
    });
  }

  // ADD UNIQUE SHELF CLASS HERE
  section.innerHTML = `
    <h2 class="section-title">${shelfName}</h2>

    <div class="slider auto-slide infinite shelf-${index + 1}" data-speed="${40 + index * 3}">
      ${shelfBooks.map(book => `
        <div class="book" onclick="openBook('${book.title}')">
          <div class="cover ${book.gradient}"></div>
          <div class="book-title">${book.title}</div>
        </div>
      `).join("")}

      ${shelfBooks.map(book => `
        <div class="book" onclick="openBook('${book.title}')">
          <div class="cover ${book.gradient}"></div>
          <div class="book-title">${book.title}</div>
        </div>
      `).join("")}
      ${shelfBooks.map(book => `
  <div class="book" onclick="openBook('${book.title}')">
    <div class="cover ${book.gradient}">
      ${book.image ? `<img src="${book.image}" alt="${book.title} cover" />` : ''}
    </div>
    <div class="book-title">${book.title}</div>
  </div>
`).join("")}

    </div>
  `;

  shelvesContainer.appendChild(section);
});

/* =====================================================
   AUTO-SLIDING
===================================================== */

document.querySelectorAll(".auto-slide.infinite").forEach(slider => {
    let speed = parseInt(slider.dataset.speed) || 40;

    function loop() {
        slider.scrollLeft++;
        if (slider.scrollLeft >= slider.scrollWidth / 2) {
            slider.scrollLeft = 0;
        }
    }

    let move = setInterval(loop, speed);

    slider.addEventListener("mouseenter", () => clearInterval(move));
    slider.addEventListener("mouseleave", () => move = setInterval(loop, speed));
    slider.addEventListener("touchstart", () => clearInterval(move));
    slider.addEventListener("touchend", () => move = setInterval(loop, speed));
});

function logout() { 
  localStorage.removeItem("loggedIn");
  window.location.replace("login.html");
}
function formatBookUrl(title) {
  // e.g. "Calculus 1" → "calculus-1.html"
  return title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w\-]/g, '') + '.html';
}

function openBook(title) {
  const url = formatBookUrl(title);
  window.location.href = url; // redirects to book page
}



