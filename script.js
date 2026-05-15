function openModal(type) {
  const modal = document.getElementById('modal');
  const content = document.getElementById('modalContent');


  const data = {
    peta: "Peta wilayah Kerajaan Gowa-Tallo (tambahin gambar nanti ya 👀)",
    timeline: "1300: Awal Gowa\n1500: Terpisah\n1600: Bersatu\n1700: Masa kejayaan",
    makassar: "Ilustrasi kota Makassar sebagai pusat perdagangan",
    pelabuhan: "Pelabuhan sebagai pusat aktivitas ekonomi",
  
    hasanuddin: "Sultan Hasanuddin adalah raja Gowa ke-16.",
    julukan: "Dijuluki Ayam Jantan dari Timur karena keberaniannya.",
    peran: "Memimpin perlawanan terhadap VOC.",

    rumah: "Rumah adat berbentuk panggung.",
    pakaian: "Pakaian adat mencerminkan status sosial.",
    dagang: "Gowa adalah pusat perdagangan maritim.",

    perang: "Perang Makassar terjadi melawan VOC.",
    voc: "VOC adalah kongsi dagang Belanda.",
    bongaya: "Perjanjian yang merugikan Gowa."
  };

  content.innerText = data[type];
  modal.style.display = 'flex';
}

function closeModal() {
  document.getElementById('modal').style.display = 'none';
}