/* ===============================
   Mobile  Toggle menu
================================ */
const toggleBtn = document.querySelector(".taggle");
const headerLinks = document.querySelector(".header-links");

toggleBtn.addEventListener("click", () => {
     headerLinks.classList.toggle("open");
});

/* اختفاء قائمة الموبايل عند اختيار  لينك */
const mobileNavLinks = document.querySelectorAll(".header-links .link");
mobileNavLinks.forEach(link => {
     link.addEventListener("click", () => {
          if (headerLinks.classList.contains("open")) {
               headerLinks.classList.remove("open");
          }
     });
});

/* ===============================
   Active Link On Scroll
   - يعوض ارتفاع الهيدر 60px
================================ */
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".header-links .link");

window.addEventListener("scroll", () => {
     let current = "";
     const scrollPos = window.scrollY + 61; // 60px الهيدر + 1px تعويض

     sections.forEach(section => {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;

          if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
               current = section.getAttribute("id");
          }
     });

     navLinks.forEach(link => {
          link.classList.remove("active");
          if (link.getAttribute("href").includes(current)) {
               link.classList.add("active");
          }
     });
});

/* ===============================
   Product Click - Store Data & Go to Product Page
================================ */
const products = document.querySelectorAll(".product");

products.forEach(product => {
     product.addEventListener("click", (e) => {
          e.preventDefault(); // منع الرابط الافتراضي

          const name = product.querySelector('h2').textContent;
          const price = product.querySelector('.price').textContent;
          const img = product.querySelector('img').src;
          const description = product.dataset.description || "لا يوجد وصف";

          // تخزين البيانات في localStorage
          localStorage.setItem('productName', name);
          localStorage.setItem('productPrice', price);
          localStorage.setItem('productImg', img);
          localStorage.setItem('productDescription', description);

          // الانتقال لصفحة تفاصيل المنتج
          window.location.href = 'product.html';
     });
});

/* ===============================
   Scroll Animation (Reveal)
================================ */
const observer = new IntersectionObserver(entries => {
     entries.forEach(entry => {
          if (entry.isIntersecting) {
               entry.target.classList.add("show");
          }
     });
}, {
     threshold: 0.2
});

document.querySelectorAll(".product-section").forEach(section => {
     observer.observe(section);
});

// مكتوب بالذكاء الاصطناعي احساس للصفحة مش اكتر 
