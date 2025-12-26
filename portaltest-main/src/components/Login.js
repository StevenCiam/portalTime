import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../images/Logo-acromix.png'; 

function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState('karyawan'); 
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [rememberMe, setRememberMe] = useState(false);
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    // Validasi Umum (Username tidak boleh kosong)
    if (!formData.username.trim() && role === 'karyawan') {
      return alert('Mohon masukkan nama pengguna!');
    }

    if (role === 'admin') {
      // --- LOGIKA LOGIN ADMIN ---
      if (formData.password === 'admin') {
        localStorage.setItem('role', 'admin');
        navigate('/admin');
      } else {
        alert('Password Admin Salah!❌ COBA INGAT INGAT ‼');
      }
    } else {
      // --- LOGIKA LOGIN KARYAWAN (BARU) ---
      if (formData.password === 'arcomix') {
        localStorage.setItem('role', 'karyawan');
        localStorage.setItem('currentUser', formData.username);
        navigate('/assessment');
      } else {
        alert('Password Karyawan Salah!❌ (Gunakan: arcomix)');
      }
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    const email = window.prompt("Masukkan Email  Anda untuk reset password:");
    if (email) {
      if (email.includes('@')) {
        alert(`Link verifikasi reset password telah dikirim ke:\n👉 ${email}`);
      } else {
        alert("Format Email tidak valid.");
      }
    }
  };

  // Fungsi untuk reset form saat ganti tab
  const switchRole = (newRole) => {
    setRole(newRole);
    setFormData({ username: '', password: '' }); 
  };

  return (
    <div className="split-screen">
      {/* KIRI: Info Perusahaan */}
      <div className="left-pane">
        <div className="company-header">
          <img src={logo} alt="Arcomix Logo" className="company-logo" />
          <h1>STMIK Time</h1>
          <h2>(Sekolah Tinggi Manajemen Informatika & Komputer (STMIK) Time Medan)</h2>
        </div>

        <div className="company-info">
          <h2>Sambutan Ketua</h2>
          <p>Menjaga kepercayaan masyarakat dan kepentingan nasional menjadi esensi dari pengabdian STMIK Time hampir dua dasawarsa. Sejarah STMIK Time didirikan pada Januari 2001. Fondasi utama dari keberhasilan institusi adalah komitmen yang tetap terjaga secara institutional dan berkelanjutan.
Kekuatan institusi tersebut merupakan hasil dari perjuangan bersama, mulai dari para pendiri, pimpinan, serta orang- orang yang bekerja saat dan di masa yang akan datang yang terus menunjukkan kerja keras, kerjasama, bahkan kerja bakti untuk membangun reputasi STMIK Time. Fondasi yang kedua yaitu tata kelola perguruan tinggi yang baik yang disebut sebagai Good University Governance. Beberapa kebijakan telah ditetapkan agar pedoman tata kelola perguruan tinggi yang baik menjadi acuan bagi satuan pendidikan di lingkungan STMIK Time dalam membuat perencanaan dan pengembangan.

Tata kelola tersebut tentu selalu menyesuaikan dengan regulasi dari pemerintah, serta selalu adaptif dengan kepentingan atau kebutuhan dari stakeholder khususnya Dunia Usaha dan Dunia Industri (DU/DI). Keberhasilan pengelolaan manajemen atau tata kelola perguruan tinggi di STMIK Time dapat dilihat dari beberapa indikator atau prestasi, diantaranya akreditasi Institusi dan Program Studi dari Badan Akreditasi Nasional Perguruan Tinggi (BAN-PT).
Situasi ke depan yang sangat dinamis, ditandai dengan perubahan lingkungan eksternal yang cepat. Tuntutan dan kebutuhan masyarakat pun terus berubah seiring dengan perkembangan masyarakat itu sendiri yang sudah tersentuh dengan globalisasi informasi dan teknologi. Oleh karena itu, STMIK Time optimis dan berusaha maraih masa depan yang lebih baik lagi.

Ketua,
Dr. Edi Wijaya, M.Kom.
NIDN. 0114088601</p>
          
          <div className="contact-details">
            <p>📍 STMIK Time</p>
            <p>📞 (061) 456-1932</p>
            <p>📞 Layanan Akademik</p>
            <p>✉️ proditisi@hotmail.com</p>
            <p> 🔐Instagram : @kademik.timemultismart</p>
          </div>

          <div className="map-container">
            <iframe 
              title="Lokasi Kampus 1"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3027.9826243066896!2d98.6894789!3d3.5864033!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x303131b1147383ad%3A0x4e9a02f3f09a45ca!2sSTMIK%20TIME!5e1!3m2!1sid!2sid!4v1766763695004!5m2!1sid!2sid"
              width="100%" height="100%" style={{border:0}} allowFullScreen="" loading="lazy">
            </iframe>
          </div>
        </div>
      </div>

      {/* KANAN: Form Login */}
      <div className="right-pane">
        <button className="theme-toggle" onClick={toggleTheme} title="Ganti Tema">
          {theme === 'dark' ? '🌞' : '🌜'}
        </button>

        <div className="login-box">
          <h3>Portal ITIL</h3>
          <p className="subtitle">Silakan login untuk melanjutkan</p>

          <div className="role-selector">
            <button 
              type="button" 
              className={`role-btn ${role === 'karyawan' ? 'active' : ''}`}
              onClick={() => switchRole('karyawan')}
            >
              Karyawan
            </button>
            <button 
              type="button" 
              className={`role-btn ${role === 'admin' ? 'active' : ''}`}
              onClick={() => switchRole('admin')}
            >
              Administrator
            </button>
          </div>
          
          <form onSubmit={handleLogin}>
            
            {/* INPUT USERNAME / NAMA (Hanya muncul untuk Karyawan) */}
            {role === 'karyawan' && (
              <div className="input-group">
                <label>Nama Lengkap</label>
                <input 
                  type="text" 
                  name="username"
                  placeholder="Contoh: Budi Santoso" 
                  value={formData.username}
                  onChange={handleChange}
                  autoComplete="off"
                />
              </div>
            )}

            {/* INPUT PASSWORD (Sekarang muncul untuk KEDUANYA) */}
            <div className="input-group">
              <label>Password {role === 'admin' ? 'Admin' : 'Karyawan'}</label>
              <input 
                type="password" 
                name="password"
                placeholder="••••••••" 
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            {/* INFO DEMO PASSWORD (Agar tidak lupa saat presentasi) */}
            <div className="demo-info">
              {role === 'admin' ? (
                <>ℹ️ Hubungi Tim IT jika ada masalah <strong></strong></>
              ) : (
                <>ℹ️ Pass Default Karyawan : <strong>arcomix</strong></>
              )}
            </div>

            <div className="login-options">
              <label className="remember-me">
                <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} />
                <span>Ingat saya</span>
              </label>
              <a href="/" onClick={handleForgotPassword} className="forgot-password">Lupa sandi?</a>
            </div>
            
            <button type="submit" className="btn-login">
              Masuk sebagai {role === 'admin' ? 'Admin' : 'Karyawan'}
            </button>
          </form>

          <div className="footer-copyright">
            <p>© {new Date().getFullYear()} Administrator</p>
            <p>STMIK Time - 2026</p>
            <p>All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;


