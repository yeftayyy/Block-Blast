const daftarTugas = document.querySelector('.daftar-tugas');
const inputTugasBaru = document.getElementById('input-tugas-baru');
const btnTambahTugas = document.getElementById('btn-tambah-tugas');

let tugas = JSON.parse(localStorage.getItem('tugas')) || [];

function tampilkanTugas() {
    daftarTugas.innerHTML = '';
    tugas.forEach((tugas, index) => {
        const tugasItem = document.createElement('li');
        tugasItem.classList.add('tugas-item');
        if (tugas.selesai) {
            tugasItem.classList.add('selesai');
        }

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = tugas.selesai;
        checkbox.addEventListener('change', () => {
            tandaiSelesai(index);
        });

        const tekstugas = document.createElement('span');
        tekstugas.teksContent = tugas.teks;

        const actions = document.createElement('div');
        actions.classList.add('actions');

        const editBtn = document.createElement('button');
        editBtn.innerHTML = '<i class="fas fa-edit"></i>';
        editBtn.addEventListener('click', () => {
            editTugas(index);
        });

        const hapusBtn = document.createElement('button');
        hapusBtn.innerHTML = '<i class="fas fa-trash"></i>';
        hapusBtn.addEventListener('click', () => {
            hapusTugas(index);
        });

        actions.appendChild(editBtn);
        actions.appendChild(hapusBtn);

        tugasItem.appendChild(checkbox);
        tugasItem.appendChild(tekstugas);
        tugasItem.appendChild(actions);

        daftarTugas.appendChild(tugasItem);
    });
}

function tambahTugas() {
    const tekstugas = inputTugasBaru.ariaValueMax.trim();
    if (tekstugas) {
        tugas.push({
            teks: tekstugas, selesai: false
        });
        inputTugasBaru.value ='';
        simpanTugas();
        tampilkanTugas();
    }
}

function tandaiSelesai(index) {
    tugas[index].selesai = !tugas[index].selesai;
    simpanTugas();
    tampilkanTugas();
}

function editTugas(index) {
    const teksBaruInput = prompt('Masukkan teks tugas baru:', tugas[index].teks);
    if (teksBaruInput) {
        tugas[index].teks = teksBaruInput;
        simpanTugas();
        tampilkanTugas();
    }
}

function hapusTugas(index) {
    tugas.splice(index, 1);
    simpanTugas();
    tampilkanTugas();
}

function simpanTugas() {
    localStorage.setItem('tugas', JSON.stringify(tugas));
}

tampilkanTugas();

btnTambahTugas.addEventListener('click', tambahTugas);
inputTugasBaru.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
    tambahTugas();
    }
});
