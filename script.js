const mahasiswa = {
    "221011401001": {
        nama: "Budi Santoso", //contoh
        jabatan: "Anggota",
        divisi: "HUMAS",
        status: "SELAMAT",
          foto: "foto/Dianda.jpeg"
    },
    "21431010": {
        nama: "Eltien Rizky Yusrilia ",
        jabatan: "Anggota",
        divisi: "Acara",
        status: "SELAMAT",
        link:"https://chat.whatsapp.com/B5REVYooiSy9glk9Dnqro5",
          foto: "foto/Eltien.png"
    },
    "255264023": {
        nama: "Sakilla Putri Maharani",
        jabatan: "Anggota",
        divisi: "Sponshorship & Fundraising",
        status: "SELAMAT",
        link:"https://chat.whatsapp.com/B5REVYooiSy9glk9Dnqro5",
          foto: "foto/Sakilla.jpg"
    },
    "251111047": {
        nama: "Meuthia Alifa Rohmah Nurhasanah",
        jabatan: "Anggota",
        divisi: "PDD",
        status: "SELAMAT",
        link:"https://chat.whatsapp.com/B5REVYooiSy9glk9Dnqro5",
          foto: "foto/Meuthia.jpg"
    },
    "255144019": {
        nama: "Nafisah Fauzziyah Akuyar",
        jabatan: "Anggota",
        divisi: "Logistik",
        status: "SELAMAT",
        link:"https://chat.whatsapp.com/B5REVYooiSy9glk9Dnqro5",
          foto: "foto/Nafisah.jpg"
    },
    "255111040": {
        nama: "Calista Firzatullah Ramadhani",
        jabatan: "Wakil Koordinator",
        divisi: "Acara",
        status: "SELAMAT",
        link:"https://chat.whatsapp.com/B5REVYooiSy9glk9Dnqro5",
          foto: "foto/Calista.jpg"
    },
    "251624029": {
        nama: "Yunda Sofia Nur Alifah",
        jabatan: "Anggota",
        divisi: "Humas",
        status: "SELAMAT",
        link:"https://chat.whatsapp.com/B5REVYooiSy9glk9Dnqro5",
          foto: "foto/Yunda.jpg"
    },
    "255144061": {
        nama: "Yusuf Oktapian",
        jabatan: "Anggota",
        divisi: "Koordinator Lapangan 1",
        status: "SELAMAT",
        link:"https://chat.whatsapp.com/B5REVYooiSy9glk9Dnqro5",
        foto: "foto/Yusuf.jpeg"
    },
    "251134057": {
        nama: "Naufal Arhab Purnama",
        jabatan: "Koordinator",
        divisi: "Acara",
        status: "SELAMAT",
        link:"https://chat.whatsapp.com/B5REVYooiSy9glk9Dnqro5",
          foto: "foto/Naufal.jpg"
    },
    "251364038": {
        nama: "Dianda Setya Hadiarulloh",
        jabatan: "Wakil Ketua",
        divisi: "Wakil Ketua Pelaksana",
        status: "SELAMAT",
        link:"https://chat.whatsapp.com/B5REVYooiSy9glk9Dnqro5",
          foto: "foto/Dianda.jpeg"
    },
    "255111045": {
        nama: "Ezra Erlangga",
        jabatan: "Ketua",
        divisi: "Ketua Pelaksana",
        status: "SELAMAT",
        link:"https://chat.whatsapp.com/B5REVYooiSy9glk9Dnqro5",
          foto: "foto/Ezra.jpg"
    }
  }
/* ==========================================
        HALAMAN LOGIN
========================================== */
const loginForm = document.getElementById("loginForm");
if(loginForm){
    loginForm.addEventListener("submit",function(e){
        e.preventDefault();
        const nim = document.getElementById("nim").value.trim();
        if(nim===""){
            alert("Masukkan NIM terlebih dahulu.");
            return;
        }
        if(mahasiswa[nim]){
            localStorage.setItem("nimMahasiswa",nim);
            const tombol=this.querySelector("button");
            tombol.innerHTML="Memuat...";
            tombol.disabled=true;
            setTimeout(()=>{
                window.location.href="hasil.html";
            },1500);
        }else{
            alert("NIM tidak ditemukan!");
        }
    });
}
/* ==========================================
        HALAMAN HASIL
========================================== */
const simpanNIM = localStorage.getItem("nimMahasiswa");
if(simpanNIM && document.getElementById("nama")){

    const data = mahasiswa[simpanNIM];
const foto = document.getElementById("foto");

if(foto){
    foto.src = data.foto;
}

    document.getElementById("nama").innerHTML =
    data.nama;
    document.getElementById("nim").innerHTML =
    simpanNIM;
    document.getElementById("jabatan").innerHTML =
    data.jabatan;
    document.getElementById("divisi").innerHTML =
    data.divisi;
    document.getElementById("link").innerHTML =
    `<a href="${data.link}" target="_blank">Gabung Grup WhatsApp</a>`;

    const status=document.getElementById("status");
    if(status){
        status.innerHTML=data.status;
        if(data.status==="SELAMAT"){
            status.style.color="#00ff66";
        }else{
            status.style.color="#ff3b3b";
        }
      }
}


/* ==========================================
        CETAK
========================================== */
function kembali(){
    localStorage.removeItem("nimMahasiswa");
    window.location.href="index.html";
}



/* ==========================================
        LOGOUT
========================================== */
function logout(){
    localStorage.removeItem("nimMahasiswa");
    window.location.href="index.html";
}

/* ==========================================
        ANIMASI CARD
========================================== */
window.addEventListener("load",()=>{
    const card=document.querySelector(".login-card");
    if(card){
        card.classList.add("fade");
    }
});

// /* ==========================================
//         JAM DIGITAL
// ========================================== */
// function updateClock(){
//     const jam=document.getElementById("clock");
//     if(!jam) return;
//     const now=new Date();
//     jam.innerHTML=now.toLocaleTimeString("id-ID");
// }

// setInterval(updateClock,1000);
/* ==========================================
        TANGGAL
========================================== */
const tanggal = document.getElementById("tanggal");
if(tanggal){
    tanggal.innerHTML=new Date().toLocaleDateString("id-ID",{
        weekday:"long",
        day:"numeric",
        month:"long",
        year:"numeric"
    });
}

/* ==========================================
        EFEK HERO TITLE
========================================== */
const hero=document.querySelector(".hero-left h1");
if(hero){
    let nyala=true;
    setInterval(()=>{
        hero.style.opacity=nyala ? "1":"0.92";
        nyala=!nyala;
    },900);
}

const pdfData={
    nama:data.nama,
    nim:simpanNIM,
    jabatan:data.jabatan,
    divisi:data.divisi,
    link:data.link,
    status:data.status
};

localStorage.setItem("pdfData",JSON.stringify(pdfData));

window.open("template-pdf.html","_blank");