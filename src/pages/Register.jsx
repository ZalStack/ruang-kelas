import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "", phone: "", school: "", grade: "", level: "",
        subject: "", // Matematika, Fisika, Kimia
        serviceType: "", // bimbel_online, les_private_online, les_private_offline
        // Bimbel Online
        onlineSession: "", onlineDays: [],
        // Les Private
        privateDays: "", privateTimeStart: "", privateTimeEnd: "",
        notes: "", parentName: "", parentPhone: "", address: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleDayToggle = (day) => {
        setFormData((prev) => {
            const current = prev.onlineDays || [];
            if (current.includes(day)) return { ...prev, onlineDays: current.filter(d => d !== day) };
            return { ...prev, onlineDays: [...current, day] };
        });
    };

    const getPrice = () => {
        if (formData.serviceType === "bimbel_online") return "Rp 300.000 / 12 pertemuan";
        if (formData.serviceType === "les_private_online") return "Rp 150.000 / sesi";
        if (formData.serviceType === "les_private_offline") return "Rp 150.000 / sesi";
        return "Rp 0";
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const price = getPrice();
        let jadwal = "";

        if (formData.serviceType === "bimbel_online") {
            jadwal = `Sesi: ${formData.onlineSession}, Hari: ${(formData.onlineDays || []).join(", ")}`;
        } else {
            jadwal = `Hari: ${formData.privateDays}, Jam: ${formData.privateTimeStart}-${formData.privateTimeEnd}`;
        }

        const message = `📝 *Pendaftaran Ruang Kelas*\n\n👤 Nama: ${formData.name}\n📱 WA: ${formData.phone}\n🏫 Sekolah: ${formData.school}\n📚 Kelas: ${formData.grade}\n📖 Pelajaran: ${formData.subject}\n📊 Level: ${formData.level}\n\n📋 Layanan: ${formData.serviceType === "bimbel_online" ? "Bimbel Online" : formData.serviceType === "les_private_online" ? "Les Private Online" : "Les Private Offline"}\n💰 Biaya: ${price}\n📅 ${jadwal}\n\n👨‍👩‍👧 Ortu: ${formData.parentName} / ${formData.parentPhone}\n📝 Catatan: ${formData.notes || "-"}`;

        window.location.href = `https://wa.me/6281284888239?text=${encodeURIComponent(message)}`;
    };

    const onlineDays = ["Senin", "Selasa", "Kamis", "Jumat"];

    return (
        <div className="min-h-screen bg-gradient-to-br from-sky-100 to-white px-4 py-12 mt-10">
        <div className="w-full max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg p-8">
            <h1 className="text-3xl font-bold text-blue-700 mb-6">Formulir Pendaftaran Ruang Kelas</h1>
            
            {/* Info Biaya */}
            <div className="bg-blue-50 rounded-lg p-4 mb-8 text-sm">
                <h3 className="font-semibold text-blue-700 mb-2">💰 Informasi Biaya</h3>
                <ul className="space-y-1 text-gray-700">
                    <li>• <strong>Bimbingan Online:</strong> Rp 300.000 / 12 pertemuan</li>
                    <li>• <strong>Les Private Online:</strong> Rp 150.000 / sesi</li>
                    <li>• <strong>Les Private Offline:</strong> Rp 150.000 / sesi (pengajar ke rumah)</li>
                </ul>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Data Siswa */}
                <div>
                    <h3 className="text-lg font-semibold text-blue-600 mb-3">👤 Data Siswa</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div><label className="block text-sm mb-1">Nama Lengkap</label><input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full border rounded-lg px-4 py-2" /></div>
                        <div><label className="block text-sm mb-1">No. WhatsApp</label><input type="tel" name="phone" value={formData.phone} onChange={handleChange} required className="w-full border rounded-lg px-4 py-2" /></div>
                        <div><label className="block text-sm mb-1">Asal Sekolah</label><input type="text" name="school" value={formData.school} onChange={handleChange} required className="w-full border rounded-lg px-4 py-2" /></div>
                        <div>
                            <label className="block text-sm mb-1">Kelas</label>
                            <select name="grade" value={formData.grade} onChange={handleChange} required className="w-full border rounded-lg px-4 py-2">
                                <option value="">Pilih Kelas</option>
                                <option>SD 1-3</option><option>SD 4-6</option><option>SMP 7</option><option>SMP 8</option><option>SMP 9</option><option>SMA 10</option><option>SMA 11</option><option>SMA 12</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm mb-1">Mata Pelajaran</label>
                            <select name="subject" value={formData.subject} onChange={handleChange} required className="w-full border rounded-lg px-4 py-2">
                                <option value="">Pilih Pelajaran</option>
                                <option>Matematika</option><option>Fisika</option><option>Kimia</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm mb-1">Level</label>
                            <select name="level" value={formData.level} onChange={handleChange} required className="w-full border rounded-lg px-4 py-2">
                                <option value="">Pilih Level</option>
                                <option>Level 1</option><option>Level 2</option><option>Level 3</option><option>Level Lanjut 1</option><option>Level Lanjut 2</option><option>Level Atas 1</option><option>Level Atas 2</option><option>Level Atas 3</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Jenis Layanan */}
                <div>
                    <h3 className="text-lg font-semibold text-blue-600 mb-3">📚 Pilih Layanan</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {[
                            { value: "bimbel_online", label: "Bimbingan Online", price: "300k/12x" },
                            { value: "les_private_online", label: "Les Private Online", price: "150k/sesi" },
                            { value: "les_private_offline", label: "Les Private Offline", price: "150k/sesi" },
                        ].map((svc) => (
                            <div key={svc.value} onClick={() => setFormData(p => ({...p, serviceType: svc.value}))}
                                className={`border-2 rounded-lg p-3 cursor-pointer text-center transition ${formData.serviceType === svc.value ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-blue-300"}`}>
                                <input type="radio" name="serviceType" value={svc.value} checked={formData.serviceType === svc.value} onChange={handleChange} className="mr-2" />
                                <span className="font-medium text-sm">{svc.label}</span>
                                <p className="text-xs text-blue-600">{svc.price}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bimbel Online Options */}
                {formData.serviceType === "bimbel_online" && (
                    <div className="bg-blue-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-blue-700 mb-3">Jadwal Bimbingan Online</h4>
                        <div className="mb-3">
                            <label className="block text-sm mb-1">Pilih Sesi</label>
                            <select name="onlineSession" value={formData.onlineSession} onChange={handleChange} required className="w-full border rounded-lg px-4 py-2">
                                <option value="">Pilih Sesi</option>
                                <option value="pagi">Pagi (08:00-10:30)</option>
                                <option value="siang">Siang (13:00-14:30)</option>
                                <option value="sore">Sore (16:00-17:30)</option>
                                <option value="malam">Malam (19:00-20:30)</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm mb-2">Pilih Hari</label>
                            <div className="flex flex-wrap gap-2">
                                {onlineDays.map(day => (
                                    <button key={day} type="button" onClick={() => handleDayToggle(day)}
                                        className={`px-3 py-1 rounded-lg border text-sm ${(formData.onlineDays || []).includes(day) ? "bg-blue-500 text-white border-blue-500" : "bg-white border-gray-300"}`}>
                                        {day}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Les Private Options */}
                {(formData.serviceType === "les_private_online" || formData.serviceType === "les_private_offline") && (
                    <div className="bg-purple-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-purple-700 mb-3">Jadwal Les Private</h4>
                        <div className="grid grid-cols-2 gap-4">
                            <div><label className="block text-sm mb-1">Hari</label><input type="text" name="privateDays" value={formData.privateDays} onChange={handleChange} placeholder="Contoh: Senin & Rabu" className="w-full border rounded-lg px-4 py-2" /></div>
                            <div><label className="block text-sm mb-1">Jam Mulai</label><input type="time" name="privateTimeStart" value={formData.privateTimeStart} onChange={handleChange} className="w-full border rounded-lg px-4 py-2" /></div>
                        </div>
                    </div>
                )}

                {/* Catatan */}
                <div>
                    <label className="block text-sm mb-1">Catatan Tambahan</label>
                    <textarea name="notes" value={formData.notes} onChange={handleChange} rows={2} className="w-full border rounded-lg px-4 py-2 resize-none" placeholder="Opsional"></textarea>
                </div>

                {/* Ortu */}
                <div>
                    <h3 className="text-lg font-semibold text-blue-600 mb-3">👨‍👩‍👧 Data Orang Tua</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div><label className="block text-sm mb-1">Nama Orang Tua</label><input type="text" name="parentName" value={formData.parentName} onChange={handleChange} required className="w-full border rounded-lg px-4 py-2" /></div>
                        <div><label className="block text-sm mb-1">No. HP Orang Tua</label><input type="tel" name="parentPhone" value={formData.parentPhone} onChange={handleChange} required className="w-full border rounded-lg px-4 py-2" /></div>
                    </div>
                </div>

                <div className="flex gap-4">
                    <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition">Kirim Pendaftaran</button>
                    <button type="button" onClick={() => navigate("/")} className="border border-blue-600 text-blue-600 hover:bg-blue-50 font-medium py-3 px-6 rounded-lg transition">Batal</button>
                </div>
            </form>
            </div>
        </div>
        </div>
    );
}