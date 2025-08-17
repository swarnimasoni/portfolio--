// highlight active nav link
const here = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll("nav a").forEach(a=>{
  const href = a.getAttribute("href");
  if ((here === "index.html" && href === "index.html") || href === here) {
    a.classList.add("active");
  }
});

// smooth internal anchor scroll (if any)
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const id=a.getAttribute('href'); if(id.length<2) return;
    e.preventDefault(); document.querySelector(id)?.scrollIntoView({behavior:'smooth'});
  });
});
