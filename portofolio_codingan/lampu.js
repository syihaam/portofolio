// PILIH ELEMEN 
const lampuMerah = document.getElementById("lampu-merah");
const lampuKuning = document.getElementById("lampu-kuning");
const lampuHijau = document.getElementById("lampu-hijau");
const tombolMulai = document.getElementById("mulai"); 
const tombolBerhenti = document.getElementById("berhenti"); 
const btnMerah = document.getElementById("btn-merah"); 
const btnKuning = document.getElementById("btn-kuning"); 
const btnHijau = document.getElementById("btn-hijau"); 
const textStatus = document.getElementById("status"); 


// ms = mili second / s = second, h = hour / m = minute
let intervalOtomatis; // interval, ms 1000ms=1s
let indexLampu = 0;
const urutan = ["merah", "kuning", "hijau"];


// FUNGSI MODE OTOMATIS
function jalanOtomatis() {
    const warna = urutan[indexLampu]
    console.log(warna)
    nyalakanLampu(warna);
    indexLampu++;
    if (indexLampu >= urutan.length) {
        indexLampu = 0;
    }
}

// EVENT TOMBOL MULAI 
tombolMulai.addEventListener("click", function () {
    clearInterval(intervalOtomatis); // Bersihkan interval sebelumnya
    indexLampu = 0;
    //jalan otomatis
    intervalOtomatis = setInterval(jalanOtomatis, 1000);
});

// FUNGSI MATIKAN SEMUA LAMPU
function matikanSemua() {
    lampuMerah.classList.remove("nyala");
    lampuKuning.classList.remove("nyala");
    lampuHijau.classList.remove("nyala");
}

// FUNGSI NYALAKAN LAMPU SESUAI WARNA
function nyalakanLampu(warna) {
    matikanSemua();

    // switch / pilih ketika (warna)
    switch (warna) {
        //jika warna adlh merah
        case "merah":
            // maka.. lakukan hal brkt ini
            lampuMerah.classList.add("nyala");
            textStatus.textContent =
            "Status : Merah - BERHENTI";
            // selesai
            
            break;
        case "kuning":
            lampuKuning.classList.add("nyala");
            textStatus.textContent = "Status : Kuning - HATI-HATI";
            break;
        case "hijau":
            lampuHijau.classList.add("nyala");
            textStatus.textContent = "Status : Hijau JALAN"
            break;
    }
}

// EVENT TOMBOL BERHENTI
tombolBerhenti.addEventListener("click", function () {
    clearInterval(intervalOtomatis); // ← WAJIB
    matikanSemua();
    textStatus.textContent = "Status Mati";
});


// EVENT TOMBOL MANUAL
btnMerah.addEventListener("click", function () {
    nyalakanLampu("merah");
});

btnKuning.addEventListener("click", function () {
    nyalakanLampu("kuning");
});

btnHijau.addEventListener("click", function () {
    nyalakanLampu("hijau");
});