import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SUBJECTS, SERVICES, ONLINE_SESSIONS, ONLINE_DAYS, LEVELS } from '../utils/constants';

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '', phone: '', school: '', grade: '', level: '',
    subject: '', serviceType: '',
    onlineSession: '', onlineDays: [],
    privateDays: '', privateTimeStart: '', privateTimeEnd: '',
    notes: '', parentName: '', parentPhone: '', address: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const toggleDay = (day) => {
    setFormData(prev => {
      const current = prev.onlineDays || [];
      return { ...prev, onlineDays: current.includes(day) ? current.filter(d => d !== day) : [...current, day] };
    });
  };

  const getPrice = () => {
    if (formData.serviceType === 'bimbel_online') return 'Rp 300.000 / 12 pertemuan';
    return 'Rp 150.000 / sesi';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const service = SERVICES.find(s => s.id === formData.serviceType);
    let jadwal = '';

    if (formData.serviceType === 'bimbel_online') {
      const session = ONLINE_SESSIONS.find(s => s.id === formData.onlineSession);
      jadwal = `Sesi: ${session?.label || '-'}, Hari: ${formData.onlineDays?.join(', ') || '-'}`;
    } else {
      jadwal = `Hari: ${formData.privateDays || '-'}, Jam: ${formData.privateTimeStart || '-'} - ${formData.privateTimeEnd || '-'}`;
    }

    const message = [
      `📝 *Pendaftaran Ruang Kelas*`,
      ``,
      `👤 *Data Siswa*`,
      `Nama: ${formData.name}`,
      `WA: ${formData.phone}`,
      `Sekolah: ${formData.school}`,
      `Kelas: ${formData.grade}`,
      `Pelajaran: ${formData.subject}`,
      `Level: ${formData.level}`,
      ``,
      `📋 *Layanan*`,
      `Jenis: ${service?.title || '-'}`,
      `Biaya: ${getPrice()}`,
      `${jadwal}`,
      ``,
      `👨‍👩‍👧 *Ortu*`,
      `Nama: ${formData.parentName}`,
      `HP: ${formData.parentPhone}`,
      ``,
      `📝 Catatan: ${formData.notes || '-'}`,
    ].join('\n');

    window.location.href = `https://wa.me/6281284888239?text=${encodeURIComponent(message)}`;
  };

  const grades = ['SD 1-3', 'SD 4-6', 'SMP 7', 'SMP 8', 'SMP 9', 'SMA 10', 'SMA 11', 'SMA 12'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white py-20 mt-10">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Formulir Pendaftaran</h1>
            <p className="text-gray-500">Isi data dengan lengkap untuk mendaftar di Ruang Kelas</p>
          </div>

          {/* Info Biaya */}
          <div className="bg-blue-50 rounded-xl p-4 mb-8">
            <h3 className="font-semibold text-blue-700 mb-2">💰 Informasi Biaya</h3>
            <div className="space-y-1 text-sm text-gray-700">
              <p>• <strong>Bimbingan Online:</strong> Rp 300.000 / 12 pertemuan</p>
              <p>• <strong>Les Private Online:</strong> Rp 150.000 / sesi</p>
              <p>• <strong>Les Private Offline:</strong> Rp 150.000 / sesi (ke rumah)</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Data Siswa */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <span>👤</span> Data Siswa
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap *</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" placeholder="Nama siswa" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">No. WhatsApp *</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" placeholder="0812-xxxx-xxxx" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Asal Sekolah *</label>
                  <input type="text" name="school" value={formData.school} onChange={handleChange} required className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" placeholder="Nama sekolah" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Kelas *</label>
                  <select name="grade" value={formData.grade} onChange={handleChange} required className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition">
                    <option value="">Pilih Kelas</option>
                    {grades.map(g => <option key={g} value={g}>{g}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Mata Pelajaran *</label>
                  <select name="subject" value={formData.subject} onChange={handleChange} required className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition">
                    <option value="">Pilih Pelajaran</option>
                    {SUBJECTS.map(s => <option key={s.id} value={s.name}>{s.icon} {s.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Level *</label>
                  <select name="level" value={formData.level} onChange={handleChange} required className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition">
                    <option value="">Pilih Level</option>
                    {LEVELS.map((l, i) => <option key={i} value={l.title}>{l.title}</option>)}
                  </select>
                </div>
              </div>
            </div>

            {/* Layanan */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <span>📚</span> Pilih Layanan
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {SERVICES.map((svc) => (
                  <label key={svc.id} className={`border-2 rounded-xl p-4 cursor-pointer transition-all text-center ${
                    formData.serviceType === svc.id 
                      ? `border-${svc.color}-500 bg-${svc.color}-50` 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}>
                    <input type="radio" name="serviceType" value={svc.id} checked={formData.serviceType === svc.id} onChange={handleChange} className="sr-only" />
                    <p className="font-semibold text-sm">{svc.title}</p>
                    <p className="text-xs text-gray-500 mt-1">{svc.price}</p>
                  </label>
                ))}
              </div>
            </div>

            {/* Jadwal Bimbel Online */}
            {formData.serviceType === 'bimbel_online' && (
              <div className="bg-blue-50 rounded-xl p-5">
                <h4 className="font-semibold text-blue-700 mb-3">📅 Jadwal Bimbingan</h4>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Pilih Sesi *</label>
                  <select name="onlineSession" value={formData.onlineSession} onChange={handleChange} required className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition">
                    <option value="">Pilih Sesi</option>
                    {ONLINE_SESSIONS.map(s => <option key={s.id} value={s.id}>{s.icon} {s.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Pilih Hari *</label>
                  <div className="flex flex-wrap gap-2">
                    {ONLINE_DAYS.map(day => (
                      <button key={day} type="button" onClick={() => toggleDay(day)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                          formData.onlineDays?.includes(day) 
                            ? 'bg-blue-600 text-white' 
                            : 'bg-white text-gray-700 border border-gray-300 hover:border-blue-300'
                        }`}
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Jadwal Les Private */}
            {(formData.serviceType === 'les_private_online' || formData.serviceType === 'les_private_offline') && (
              <div className="bg-purple-50 rounded-xl p-5">
                <h4 className="font-semibold text-purple-700 mb-3">📅 Jadwal Les Private</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Hari</label>
                    <input type="text" name="privateDays" value={formData.privateDays} onChange={handleChange} placeholder="Contoh: Senin & Rabu" className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Jam Mulai</label>
                    <input type="time" name="privateTimeStart" value={formData.privateTimeStart} onChange={handleChange} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition" />
                  </div>
                </div>
              </div>
            )}

            {/* Catatan */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Catatan Tambahan</label>
              <textarea name="notes" value={formData.notes} onChange={handleChange} rows={3} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition resize-none" placeholder="Opsional: pesan khusus untuk pengajar" />
            </div>

            {/* Ortu */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <span>👨‍👩‍👧</span> Data Orang Tua
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nama Orang Tua *</label>
                  <input type="text" name="parentName" value={formData.parentName} onChange={handleChange} required className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" placeholder="Nama orang tua/wali" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">No. HP Orang Tua *</label>
                  <input type="tel" name="parentPhone" value={formData.parentPhone} onChange={handleChange} required className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" placeholder="0812-xxxx-xxxx" />
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <button type="submit" className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all hover:scale-[1.02]">
                Kirim Pendaftaran 🚀
              </button>
              <button type="button" onClick={() => navigate('/')} className="flex-1 border-2 border-gray-300 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition">
                Batal
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}