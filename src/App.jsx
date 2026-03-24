import { useState, useEffect } from 'react'

function App() {
  const [basvurular, setBasvurular] = useState([]);
  const [form, setForm] = useState({
    sirket_adi: '',
    program_adi: '',
    durum: 'Değerlendiriliyor',
    notlar: ''
  });

  // Backend'den verileri çekme (GET)
  const verileriGetir = async () => {
    try {
      const response = await fetch('https://sql-project1.onrender.com/basvurular/');
      const data = await response.json();
      setBasvurular(data);
    } catch (error) {
      console.error("Veri çekme hatası:", error);
    }
  };

  // Sayfa ilk yüklendiğinde verileriGetir fonksiyonunu çalıştır
  useEffect(() => {
    verileriGetir();
  }, []);

  // Form elemanları değiştiğinde state'i güncelle
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Form gönderildiğinde backend'e veri ekleme (POST)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('https://sql-project1.onrender.com/basvurular/', {
// ...
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      
      if (response.ok) {
        // İşlem başarılıysa verileri tekrar çek ve formu temizle
        verileriGetir();
        setForm({ sirket_adi: '', program_adi: '', durum: 'Değerlendiriliyor', notlar: '' });
      }
    } catch (error) {
      console.error("Veri gönderme hatası:", error);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Staj Başvuru Takip Sistemi</h1>

      {/* Veri Ekleme Formu */}
      <form onSubmit={handleSubmit} style={{ marginBottom: '30px', padding: '15px', border: '1px solid #ccc' }}>
        <h3>Yeni Başvuru Ekle</h3>
        <input name="sirket_adi" placeholder="Şirket Adı" value={form.sirket_adi} onChange={handleChange} required style={{ marginRight: '10px' }}/>
        <input name="program_adi" placeholder="Program Adı" value={form.program_adi} onChange={handleChange} required style={{ marginRight: '10px' }}/>
        <input name="notlar" placeholder="Notlar" value={form.notlar} onChange={handleChange} style={{ marginRight: '10px' }}/>
        <button type="submit">Ekle</button>
      </form>

      {/* Verileri Listeleme Tablosu */}
      <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Şirket</th>
            <th>Program</th>
            <th>Durum</th>
            <th>Notlar</th>
          </tr>
        </thead>
        <tbody>
          {basvurular.map((basvuru) => (
            <tr key={basvuru.id}>
              <td>{basvuru.id}</td>
              <td>{basvuru.sirket_adi}</td>
              <td>{basvuru.program_adi}</td>
              <td>{basvuru.durum}</td>
              <td>{basvuru.notlar}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default App