const text = "Dalam kodingan, bug bisa diperbaiki. Tapi dalam hidup, waktu tidak bisa diulang. Aku hanya ingin memastikan satu hal yang ada dalam kendaliku saat ini: mengutarakan perasaanku padamu...";
let i = 0;

function typeWriter() {
    if (i < text.length) {
        document.getElementById("typewriter").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
    } else {
        document.getElementById("action-area").classList.remove("hidden");
    }
}

function moveButton() {
    const btnNo = document.getElementById('no');
    const x = Math.random() * (window.innerWidth - btnNo.offsetWidth);
    const y = Math.random() * (window.innerHeight - btnNo.offsetHeight);
    btnNo.style.position = 'fixed';
    btnNo.style.left = x + 'px';
    btnNo.style.top = y + 'px';
}

function accepted() {
    // Ubah konten menjadi perayaan
    document.querySelector('.glass-card').innerHTML = `
        <h1 class="title">Terima Kasih, Acyy!</h1>
        <p>Ayo kita buat cerita yang lebih indah dari sekadar baris kode.</p>
        <p style="margin-top:20px;">Ditunggu ya, aku jemput sekarang!</p>
    `;
}

window.onload = typeWriter;