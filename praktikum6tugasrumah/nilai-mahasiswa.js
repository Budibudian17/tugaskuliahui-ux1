const form = document.querySelector("#nilai-form");
const hasil = document.querySelector("#hasil");
const hasilNama = document.querySelector("#hasil-nama");
const hasilNilai = document.querySelector("#hasil-nilai");
const hasilStatus = document.querySelector("#hasil-status");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.reportValidity()) {
        return;
    }

    const namaMahasiswa = form.elements.nama.value.trim();
    const nilaiTugas = Number(form.elements.tugas.value);
    const nilaiUTS = Number(form.elements.uts.value);
    const nilaiUAS = Number(form.elements.uas.value);
    const nilaiAkhir = Number(
        (nilaiTugas * 0.3 + nilaiUTS * 0.3 + nilaiUAS * 0.4).toFixed(2)
    );
    const statusKelulusan = nilaiAkhir >= 60 ? "LULUS" : "TIDAK LULUS";

    hasilNama.textContent = namaMahasiswa;
    hasilNilai.textContent = nilaiAkhir;
    hasilStatus.textContent = statusKelulusan;
    hasilStatus.classList.toggle("is-failed", statusKelulusan === "TIDAK LULUS");
    hasil.hidden = false;

    console.log("Nama mahasiswa:", namaMahasiswa);
    console.log("Nilai akhir:", nilaiAkhir);
    console.log("Status kelulusan:", statusKelulusan);
});
