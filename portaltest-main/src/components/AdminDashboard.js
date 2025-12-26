import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function AdminDashboard() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem('itilData')) || [];
    setData(storedData);

    // Deteksi otomatis nama-nama kategori/domain dari data yang masuk
    if (storedData.length > 0) {
      const firstRecordScore = storedData[0].scores; 
      if (firstRecordScore) {
        setCategories(Object.keys(firstRecordScore));
      }
    }
  }, []);

  const handleClear = () => {
    if(window.confirm("Hapus semua data rekap?")) {
      localStorage.removeItem('itilData');
      setData([]);
      setCategories([]);
    }
  }

  // Fungsi untuk memberi warna pada skor (Indikator Maturity)
  const getScoreColor = (score) => {
    if (score >= 4) return '#d4edda'; // Hijau (Bagus)
    if (score >= 3) return '#fff3cd'; // Kuning (Cukup)
    return '#f8d7da'; // Merah (Kurang)
  };

  return (
    <div className="container" style={{ maxWidth: '1200px' }}>
      <div className="header-row">
        <h3>Admin Dashboard - Analisis ITIL 4</h3>
        <div>
          <button onClick={handleClear} className="btn-danger">Hapus Data</button>
          <button onClick={() => navigate('/')} className="btn-secondary">Logout</button>
        </div>
      </div>

      <div className="card">
        <h2>Rekapitulasi Maturity Level</h2>
        <p>Nilai rata-rata per Domain Praktik ITIL.</p>

        <div style={{ overflowX: 'auto' }}>
          <table className="custom-table">
            <thead>
              <tr>
                <th rowSpan="2" style={{ verticalAlign: 'middle' }}>Nama Karyawan</th>
                <th rowSpan="2" style={{ verticalAlign: 'middle' }}>Tanggal</th>
                {/* Header Dinamis berdasarkan Kategori */}
                <th colSpan={categories.length} style={{ textAlign: 'center' }}>Rata-rata Domain Praktik</th>
                <th rowSpan="2" style={{ verticalAlign: 'middle' }}>Maturity Avg</th>
                <th rowSpan="2" style={{ verticalAlign: 'middle' }}>Catatan</th>
              </tr>
              <tr>
                {categories.map((cat) => (
                  <th key={cat} style={{ fontSize: '0.85rem', backgroundColor: '#003c96' }}>{cat}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.length > 0 ? (
                data.map((row) => (
                  <tr key={row.id}>
                    <td>{row.name}</td>
                    <td>{row.date}</td>
                    
                    {/* Render Nilai Per Kategori */}
                    {categories.map((cat) => (
                      <td key={cat} style={{ textAlign: 'center' }}>
                        {row.scores[cat]}
                      </td>
                    ))}

                    <td style={{ textAlign: 'center', fontWeight: 'bold', backgroundColor: getScoreColor(row.total) }}>
                      {row.total}
                    </td>
                    <td style={{ fontSize: '0.9rem' }}>{row.notes}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={categories.length + 4} align="center" style={{ padding: '30px' }}>
                    Belum ada data assessment yang masuk.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;