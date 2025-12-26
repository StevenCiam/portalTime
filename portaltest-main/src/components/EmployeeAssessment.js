import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// ==========================================
// DAFTAR PERTANYAAN (DARI FILE CSV ANDA)
// ==========================================
const QUESTIONS = [
  // --- DOMAIN: SERVICE STRATEGY ---
  { id: 1, category: 'Service Strategy', text: 'Apakah visi dan misi TI organisasi sudah jelas dan terdokumentasi serta disosialisasikan ke seluruh pemangku kepentingan?' },
  { id: 2, category: 'Service Strategy', text: 'Apakah infrastruktur TI (hardware, software, jaringan) selaras dengan kebutuhan bisnis (misalnya pertumbuhan, ekspansi, digitalisasi)?' },
  { id: 3, category: 'Service Strategy', text: 'Apakah ada struktur tata kelola TI (governance) yang mengatur pengambilan keputusan terkait infrastruktur dan layanan TI?' },
  { id: 4, category: 'Service Strategy', text: 'Apakah ada anggaran tahunan yang dialokasikan khusus untuk pemeliharaan, penggantian, dan pengembangan infrastruktur TI?' },
  { id: 5, category: 'Service Strategy', text: 'Apakah pimpinan organisasi memahami risiko terkait infrastruktur TI (misalnya kegagalan sistem, keamanan, kapasitas)?' },

  // --- DOMAIN: SERVICE DESIGN ---
  { id: 6, category: 'Service Design', text: 'Apakah terdapat desain kapasitas (capacity planning) untuk infrastruktur TI yang memperhitungkan beban saat ini dan proyeksi masa depan?' },
  { id: 7, category: 'Service Design', text: 'Apakah infrastruktur TI memiliki redundansi dan elemen ketersediaan (availability) yang memadai untuk mendukung layanan kritis?' },
  { id: 8, category: 'Service Design', text: 'Apakah arsitektur jaringan dan sistem di organisasi terdokumentasi dengan baik (topologi, peralatan, versi, vendor)?' },
  { id: 9, category: 'Service Design', text: 'Apakah prosedur backup, recovery, dan pemulihan bencana (disaster recovery) sudah disiapkan dan diuji secara berkala?' },
  { id: 10, category: 'Service Design', text: 'Apakah aspek keamanan infrastruktur TI (misalnya firewall, kontrol akses, enkripsi) sudah dirancang dan diimplementasikan?' },

  // --- DOMAIN: SERVICE TRANSITION ---
  { id: 11, category: 'Service Transition', text: 'Apakah ada prosedur standar untuk mengelola perubahan (Change Management) pada infrastruktur TI agar meminimalkan gangguan?' },
  { id: 12, category: 'Service Transition', text: 'Apakah setiap perangkat keras atau lunak baru diuji (testing) secara menyeluruh sebelum diterapkan ke lingkungan produksi?' },
  { id: 13, category: 'Service Transition', text: 'Apakah ada database aset (Service Asset & Configuration Management) yang mencatat seluruh komponen infrastruktur secara akurat?' },
  { id: 14, category: 'Service Transition', text: 'Apakah pemindahan layanan baru atau upgrade sistem dilakukan dengan perencanaan transisi yang matang dan meminimalkan downtime?' },
  { id: 15, category: 'Service Transition', text: 'Apakah pengetahuan terkait instalasi dan konfigurasi infrastruktur didokumentasikan dalam Knowledge Management System?' },

  // --- DOMAIN: SERVICE OPERATION ---
  { id: 16, category: 'Service Operation', text: 'Apakah monitoring kesehatan infrastruktur (server, jaringan, storage, aplikasi) berjalan secara otomatis dan real‑time?' },
  { id: 17, category: 'Service Operation', text: 'Apakah ada sistem manajemen insiden (incident management) yang mencatat, mengklasifikasikan, dan menyelesaikan masalah infrastruktur dengan SLA yang ditetapkan?' },
  { id: 18, category: 'Service Operation', text: 'Apakah ada manajemen problem (problem management) untuk mengidentifikasi akar penyebab kegagalan infrastruktur dan melakukan tindakan korektif?' },
  { id: 19, category: 'Service Operation', text: 'Apakah pemeliharaan rutin (maintenance) dijadwalkan dan dilakukan sesuai dengan standar (patching, upgrade, clean‑up)?' },
  { id: 20, category: 'Service Operation', text: 'Apakah laporan kinerja infrastruktur (misalnya uptime, mean time to repair, kapasitas penggunaan) disajikan ke manajemen secara berkala?' },

  // --- DOMAIN: CONTINUAL SERVICE IMPROVEMENT (CSI) ---
  { id: 21, category: 'Continual Service Improvement', text: 'Apakah organisasi secara formal meninjau kinerja infrastruktur TI secara berkala untuk mencari peluang peningkatan?' },
  { id: 22, category: 'Continual Service Improvement', text: 'Apakah ada mekanisme feedback dari pengguna layanan TI terkait performa infrastruktur (misalnya keluhan, survei)?' },
  { id: 23, category: 'Continual Service Improvement', text: 'Apakah roadmap pengembangan infrastruktur TI terdokumentasi dan diperbarui sesuai perubahan kebutuhan bisnis?' },
  { id: 24, category: 'Continual Service Improvement', text: 'Apakah organisasi menetapkan target‑perbaikan spesifik dan mengukur pencapaian terhadap infrastruktur TI?' },
  { id: 25, category: 'Continual Service Improvement', text: 'Apakah organisasi memiliki budaya pembelajaran dan adaptasi terhadap teknologi baru atau metode pengelolaan infrastruktur?' },
];

function EmployeeAssessment() {
  const navigate = useNavigate();
  const currentUser = localStorage.getItem('currentUser');

  // State untuk menyimpan jawaban. Default nilai 3 (Defined/Netral) agar user tidak lupa mengisi
  const [answers, setAnswers] = useState(
    QUESTIONS.reduce((acc, q) => ({ ...acc, [q.id]: 3 }), {})
  );
  
  const [notes, setNotes] = useState('');

  // Handle perubahan jawaban radio button
  const handleChange = (questionId, value) => {
    setAnswers(prev => ({ ...prev, [questionId]: parseInt(value) }));
  };

  // Fungsi Hitung Skor ITIL
  const calculateScores = () => {
    const categoryScores = {};
    const categoryCounts = {};

    // 1. Jumlahkan skor per kategori
    QUESTIONS.forEach(q => {
      const cat = q.category;
      const score = answers[q.id];
      
      if (!categoryScores[cat]) {
        categoryScores[cat] = 0;
        categoryCounts[cat] = 0;
      }
      categoryScores[cat] += score;
      categoryCounts[cat] += 1;
    });

    // 2. Hitung Rata-rata
    const averages = {};
    let totalScore = 0;
    let totalQuestions = 0;

    Object.keys(categoryScores).forEach(cat => {
      averages[cat] = (categoryScores[cat] / categoryCounts[cat]).toFixed(2);
      totalScore += categoryScores[cat];
      totalQuestions += categoryCounts[cat];
    });

    const finalAverage = (totalScore / totalQuestions).toFixed(2);

    return { averages, finalAverage };
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { averages, finalAverage } = calculateScores();
    const existingData = JSON.parse(localStorage.getItem('itilData')) || [];

    const newData = {
      id: Date.now(),
      name: currentUser,
      date: new Date().toLocaleDateString('id-ID'), // Format tanggal Indonesia
      answers: answers,
      scores: averages, // Ini yang akan direkap oleh Admin Dashboard
      total: finalAverage,
      notes: notes
    };

    existingData.push(newData);
    localStorage.setItem('itilData', JSON.stringify(existingData));

    alert('Terima kasih! Data Assessment ITIL berhasil disimpan.');
    navigate('/');
  };

  // Group pertanyaan agar tampilan rapi per domain
  const groupedQuestions = QUESTIONS.reduce((acc, q) => {
    (acc[q.category] = acc[q.category] || []).push(q);
    return acc;
  }, {});

  return (
    <div className="container">
      <div className="header-row">
        <h3>Halo, {currentUser}</h3>
        <button onClick={() => navigate('/')} className="btn-secondary">Logout</button>
      </div>
      
      <div className="card">
        <h2>Kuesioner Kesiapan Infrastruktur ITIL</h2>
        <p>Mohon isi kuesioner berikut sesuai kondisi aktual infrastruktur TI saat ini.</p>
        
        {/* Panduan Skala Penilaian Sesuai CSV */}
        <div className="info-box" style={{ background: '#e0f2fe', padding: '15px', borderRadius: '8px', marginBottom: '20px', fontSize: '0.9rem' }}>
          <strong>Panduan Skala Penilaian:</strong>
          <ul style={{ margin: '5px 0 0 20px' }}>
            <li><strong>1 - Tidak ada proses:</strong> Sangat tidak siap / belum ada.</li>
            <li><strong>2 - Informal:</strong> Ada sebagian tapi tidak resmi.</li>
            <li><strong>3 - Defined:</strong> Sudah diterapkan tapi belum konsisten.</li>
            <li><strong>4 - Managed:</strong> Berjalan konsisten & terdokumentasi.</li>
            <li><strong>5 - Optimized:</strong> Proses optimal & terus diperbaiki.</li>
          </ul>
        </div>
        
        <form onSubmit={handleSubmit}>
          {Object.keys(groupedQuestions).map((category) => (
            <div key={category} style={{ marginBottom: '40px' }}>
              <h3 style={{ 
                color: '#0056d2', 
                borderBottom: '2px solid #eee', 
                paddingBottom: '10px',
                marginBottom: '20px',
                textTransform: 'uppercase',
                fontSize: '1.1rem'
              }}>
                {category}
              </h3>
              
              {groupedQuestions[category].map((q, index) => (
                <div key={q.id} className="form-group" style={{ 
                  marginBottom: '20px', 
                  padding: '15px', 
                  border: '1px solid #f1f5f9', 
                  borderRadius: '8px',
                  background: index % 2 === 0 ? '#f8fafc' : 'white' // Zebra striping
                }}>
                  <label style={{ fontWeight: '600', marginBottom: '10px', display: 'block' }}>
                    {q.id}. {q.text}
                  </label>
                  
                  {/* Pilihan Radio Button Horizontal agar lebih cepat diisi */}
                  <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                    {[1, 2, 3, 4, 5].map((val) => (
                      <label key={val} style={{ 
                        cursor: 'pointer', 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '5px',
                        fontWeight: answers[q.id] === val ? 'bold' : 'normal',
                        color: answers[q.id] === val ? '#0056d2' : '#64748b'
                      }}>
                        <input 
                          type="radio" 
                          name={`q-${q.id}`} 
                          value={val}
                          checked={answers[q.id] === val}
                          onChange={(e) => handleChange(q.id, e.target.value)}
                        />
                        {val}
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}

          <div className="form-group">
            <label style={{ fontWeight: 'bold' }}>Komentar / Temuan Tambahan (Opsional)</label>
            <textarea 
              value={notes} 
              onChange={(e) => setNotes(e.target.value)} 
              className="input-field" 
              rows="4"
              placeholder="Tuliskan temuan spesifik atau saran perbaikan di sini..."
            ></textarea>
          </div>

          <button type="submit" className="btn-primary" style={{ padding: '15px', fontSize: '1.1rem' }}>
            Kirim Hasil Assessment
          </button>
        </form>
      </div>
    </div>
  );
}

export default EmployeeAssessment;
