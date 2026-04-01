//Jawaban A1==========================================================================================================================
//Error terjadi karena salah memanggil class. class 'Mulai gratis' terdapat pada class'btn-nav'). 
//Jadi kalo classnya ga diubah, query selectornya ngehasilin null
const btnNav = document.querySelector('.btn-nav');

btnNav.addEventListener('click', function(e) {
    e.preventDefault();
    alert('Selamat datang di TaskFlow!');
});

//Jawaban A2==========================================================================================================================
//Error terjadi karena method yang digunakan tidak sesuai. Kalo pake getElementById tuh hasilnya bakal null karena <h1> nya gapunya id 'hero-heading'
//Perbaiki dengan mengubah syntax bagian "getElementById" menjadi "querySelector" dan mengubah classnya menjadi ".hero-text"
const heading = document.querySelector('.hero-text h1');

heading.innerText = 'TaskFlow – Solusi Tim Modern';

//Jawaban A3==========================================================================================================================
//typo pada class '.feature-cards' harusnya 'feature-card'
//pada perulangan, gunakan i < cards.length agar jumlah iterasinya sesuai sama jumlah elemen (i nya dimulai dari 0). Kalo pake <=, iterasinya jadi lebih
const cards = document.querySelectorAll('.feature-card');

let total = 0;
for (let i = 0; i < cards.length; i++) {
    total++;
}
console.log('Jumlah fitur: ' + total);

//Jawaban B1==========================================================================================================================
const btncoba = document.querySelector(".btn-primary");

btncoba.addEventListener("click", function(e){
    e.preventDefault();

    btncoba.innerText = "Mendaftar...";
    btncoba.style.backgroundColor = "#94a3b8";

    setTimeout(function () {
        btncoba.innerText = "Coba Gratis 14 Hari";
        btncoba.style.backgroundColor = "#6366f1";
    }, 2000);
});

//Jawaban B2==========================================================================================================================

cards.forEach(function (card) {
    card.addEventListener('click', function () {
        cards.forEach(function (r){
            r.classList.remove('active');
        }); 
        card.classList.add('active');
   });
});

//Jawaban B3==========================================================================================================================
const input = document.getElementById("review-input");
const btn = document.getElementById("review-btn");
const msg = document.getElementById("review-msg");

btn.addEventListener("click", function () {
    const value = input.value.trim();
    
    if (value === "") {
    msg.innerText = "Ulasan tidak boleh kosong.";
    msg.style.color = "#ef4444";

     } else if (value.length < 10) {
    msg.innerText = "Ulasan terlalu singkat. Minimal 10 karakter.";
    msg.style.color = "#f97316";

    } else {
    msg.innerText = "Ulasan berhasil dikirim! Terima kasih.";
    msg.style.color = "#22c55e";

    input.value = "";
  }
});