const form = document.getElementById('attendance-form');
const attendanceList = document.getElementById('attendance-list');
const clockElement = document.getElementById('live-clock');
const countElement = document.getElementById('count-total');

// 1. Update Jam Real-time
setInterval(() => {
    const now = new Date();
    clockElement.innerText = now.toLocaleTimeString('id-ID');
}, 1000);

// 2. Load data dari LocalStorage saat startup
let dataAbsen = JSON.parse(localStorage.getItem('absensi')) || [];
renderTable();

// 3. Logika Submit Absen
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nama = document.getElementById('username').value;
    const waktuSekarang = new Date();
    const jam = waktuSekarang.getHours();
    const menit = waktuSekarang.getMinutes();

    // Logika untuk menentukan status "On Time" atau "Late"
    let status = "On Time";
    if (jam > 8 || (jam === 8 && menit > 0)) {
        status = "Late";
    }

    const absenBaru = {
        nama: nama,
        waktu: waktuSekarang.toLocaleTimeString('id-ID'),
        status: status
    };

    dataAbsen.push(absenBaru);
    localStorage.setItem('absensi', JSON.stringify(dataAbsen));
    
    form.reset();
    renderTable();
});

// 4. Fungsi nampilin data ke tabel
function renderTable() {
    attendanceList.innerHTML = '';
    dataAbsen.forEach((item) => {
        const row = `<tr>
            <td>${item.nama}</td>
            <td>${item.waktu}</td>
            <td class="${item.status === 'On Time' ? 'status-ontime' : 'status-late'}">${item.status}</td>
        </tr>`;
        attendanceList.innerHTML += row;
    });
    countElement.innerText = dataAbsen.length;
}

// 5. Reset Data
document.getElementById('clear-btn').addEventListener('click', () => {
    localStorage.removeItem('absensi');
    dataAbsen = [];
    renderTable();
});