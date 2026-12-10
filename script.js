
 

  document.querySelectorAll(".read-more-wrap").forEach(function (wrap) {
    var text = wrap.querySelector(".read-more-text");
    var btn = wrap.querySelector(".read-more-btn");

    btn.addEventListener("click", function () {
      var isClamped = text.classList.toggle("clamped");
      btn.textContent = isClamped ? "Read more" : "Read less";
    });
  });
  
  const menuBtn = document.getElementById("menu-btn");
const closeBtn = document.getElementById("close-btn");
const navMenu = document.getElementById("nav-menu");

menuBtn.addEventListener("click", function () {
    navMenu.classList.add("active");
    menuBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
});

closeBtn.addEventListener("click", function () {
    navMenu.classList.remove("active");
    menuBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
});

document.querySelectorAll(".dropdown-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
        const submenu = btn.nextElementSibling;
        const isOpen = btn.classList.toggle("open");
        submenu.classList.toggle("open", isOpen);
        btn.setAttribute("aria-expanded", isOpen);
    });
});




document.querySelectorAll(".itinery-card").forEach(card => {
    
    const button = card.querySelector(".toggle-btn");
    const content = card.querySelector(".itinery-content");
    
    if (!button || !content) return;
    
    button.addEventListener("click", () => {
        
        const isExpanded = button.getAttribute("aria-expanded") === "true";
        
        content.classList.toggle("collapsed");
        
        button.setAttribute("aria-expanded", !isExpanded);
        
        button.textContent = isExpanded ? "+" : "−";
        
    });
    
});





  const desc = document.getElementById("desc");
  const toggle = document.getElementById("toggle");

  toggle.addEventListener("click", (e) => {
    e.preventDefault();
    const open = desc.classList.toggle("expanded");
    toggle.textContent = open ? "Read less" : "Read more";
  });
  
  
  