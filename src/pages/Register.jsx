import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        school: "",
        grade: "",
        level: "",
        preference: "",
        timeStart: "",
        timeEnd: "",
        method: "",
        notes: "",
        parentName: "",
        parentPhone: "",
        address: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const getPrice = (grade) => {
        switch (grade) {
        case "SD 1-3":
            return "Rp 200.000";
        case "SD 4-6":
            return "Rp 250.000";
        case "SMP 7":
        case "SMP 8":
        case "SMP 9":
            return "Rp 300.000";
        case "SMA 10":
        case "SMA 11":
        case "SMA 12":
            return "Rp 350.000";
        default:
            return "Rp 0";
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const price = getPrice(formData.grade);

        const message = `
            📝 *Data Form Pendaftaran Go-Mat* 📝

            👤 *DATA SISWA*
            ▸ Nama Lengkap: ${formData.name}
            ▸ No. WhatsApp: ${formData.phone}
            ▸ Alamat: ${formData.address || "-"}

            🏫 *DATA PENDIDIKAN*
            ▸ Asal Sekolah: ${formData.school}
            ▸ Kelas: ${formData.grade}
            ▸ Level: ${formData.level}

            📚 *PREFERENSI BELAJAR*
            ▸ Hari: ${formData.preference}
            ▸ Jam: ${formData.timeStart} - ${formData.timeEnd}
            ▸ Metode: ${formData.method}
            ▸ Biaya: ${price}

            👨‍👩‍👧 *DATA ORANG TUA*
            ▸ Nama Orang Tua: ${formData.parentName}
            ▸ No. HP Orang Tua: ${formData.parentPhone}

            📝 *CATATAN TAMBAHAN*
            ${formData.notes || "-"}

            ────────────────────
            *Terima kasih telah mendaftar Go-Mat!*
            Kami akan segera menghubungi Anda untuk konfirmasi lebih lanjut.`;

        window.location.href = `https://wa.me/6281284888239?text=${encodeURIComponent(
        message
        )}`;
    };

    return (
        <div className="min-h-screen flex justify-center bg-gradient-to-br from-sky-100 to-white px-4 py-12 mt-10">
        <div className="w-full max-w-4xl">
            <div className="bg-white rounded-2xl shadow-lg p-8">
            <h1 className="text-3xl font-bold text-blue-700 mb-2">
                Formulir Pendaftaran Go-Mat
            </h1>
            
            {/* Welcome Message with Styling */}
            <div className="bg-blue-50 p-4 rounded-lg mb-6 border-l-4 border-blue-500">
                <p className="text-lg font-medium text-blue-800 mb-2">Assalamu'alaikum Warahmatullahi Wabarakatuh</p>
                <p className="font-medium text-blue-700 mb-3">Selamat datang di Formulir Pendaftaran Go-Mat! ✨</p>
                
                <p className="text-sm text-gray-700 mb-2">Sebelum mengisi formulir, pastikan:</p>
                <ul className="text-sm text-gray-700 space-y-1 ml-4">
                    <li className="flex items-start">
                        <span className="mr-2">✅</span>
                        <span>Data yang diisi akurat dan lengkap</span>
                    </li>
                    <li className="flex items-start">
                        <span className="mr-2">✅</span>
                        <span>Nomor WhatsApp aktif untuk proses verifikasi</span>
                    </li>
                    <li className="flex items-start">
                        <span className="mr-2">✅</span>
                        <span>Telah mengetahui jadwal dan biaya pendidikan</span>
                    </li>
                </ul>
                
                <p className="text-sm text-blue-600 mt-3 font-medium">
                    Terima kasih atas kepercayaan Anda memilih Go-Mat sebagai mitra belajar matematika putra/putri Anda.
                </p>
            </div>

            {/* Information Section with Improved Styling */}
            <div className="bg-blue-100 rounded-lg p-4 mb-8">
                <h2 className="text-xl font-semibold text-blue-700 mb-3 flex items-center">
                    <span className="mr-2">ℹ️</span> Informasi Pendaftaran
                </h2>
                <ul className="text-gray-700 text-sm space-y-3">
                    <li className="flex items-start">
                        <span className="mr-2">📞</span>
                        <div>
                            <strong>Kontak:</strong> Kak Agus (WA: 0812-8488-8239)
                        </div>
                    </li>
                    <li className="flex items-start">
                        <span className="mr-2">📍</span>
                        <div>
                            <strong>Lokasi:</strong> Perum. Bukit Waringin Blok I 1 No. 27, Bojonggede, Kabupaten Bogor
                        </div>
                    </li>
                    <li className="flex items-start">
                        <span className="mr-2">💰</span>
                        <div>
                            <strong>Biaya Bimbel Per Bulan:</strong>
                            <ul className="ml-4 mt-1 space-y-1">
                                <li className="flex items-center">
                                    <span className="mr-2">•</span>
                                    SD 1-3: Rp 200.000
                                </li>
                                <li className="flex items-center">
                                    <span className="mr-2">•</span>
                                    SD 4-6: Rp 250.000
                                </li>
                                <li className="flex items-center">
                                    <span className="mr-2">•</span>
                                    SMP 7-9: Rp 300.000
                                </li>
                                <li className="flex items-center">
                                    <span className="mr-2">•</span>
                                    SMA 10-12: Rp 350.000
                                </li>
                            </ul>
                        </div>
                    </li>
                </ul>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
                {/* Rest of your form components remain the same */}
                {/* Data Diri */}
                <div>
                <h3 className="text-lg font-semibold text-blue-600 mb-3">
                    👤 Data Siswa/Murid
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                    <label className="block mb-1 text-sm text-gray-700">
                        Nama Lengkap
                    </label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full border rounded-lg px-4 py-2"
                    />
                    </div>

                    <div>
                    <label className="block mb-1 text-sm text-gray-700">
                        Nomor WhatsApp
                    </label>
                    <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full border rounded-lg px-4 py-2"
                    />
                    </div>

                    <div>
                    <label className="block mb-1 text-sm text-gray-700 mt-2">
                        Alamat Siswa (opsional)
                    </label>
                    <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        className="w-full border rounded-lg px-4 py-2"
                        placeholder="Contoh: Jl. Kenanga No. 123, RT 04"
                    />
                    </div>
                </div>
                </div>

                {/* Data Pendidikan */}
                <div>
                <h3 className="text-lg font-semibold text-blue-600 mb-3">
                    🏫 Detail Pendidikan
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                    <label className="block mb-1 text-sm text-gray-700">
                        Asal Sekolah
                    </label>
                    <input
                        type="text"
                        name="school"
                        value={formData.school}
                        onChange={handleChange}
                        required
                        className="w-full border rounded-lg px-4 py-2"
                    />
                    </div>
                    <div>
                    <label className="block mb-1 text-sm text-gray-700">
                        Kelas
                    </label>
                    <select
                        name="grade"
                        value={formData.grade}
                        onChange={handleChange}
                        required
                        className="w-full border rounded-lg px-4 py-2"
                    >
                        <option value="">Pilih Kelas</option>
                        <option value="SD 1-3">SD 1-3</option>
                        <option value="SD 4-6">SD 4-6</option>
                        <option value="SMP 7">SMP 7</option>
                        <option value="SMP 8">SMP 8</option>
                        <option value="SMP 9">SMP 9</option>
                        <option value="SMA 10">SMA 10</option>
                        <option value="SMA 11">SMA 11</option>
                        <option value="SMA 12">SMA 12</option>
                    </select>
                    </div>
                </div>
                </div>

                {/* Preferensi Belajar */}
                <div>
                <h3 className="text-lg font-semibold text-blue-600 mb-3">
                    📚 Preferensi Belajar
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                    <label className="block mb-1 text-sm text-gray-700">
                        Level
                    </label>
                    <select
                        name="level"
                        value={formData.level}
                        onChange={handleChange}
                        required
                        className="w-full border rounded-lg px-4 py-2"
                    >
                        <option value="">Pilih Level</option>
                        <option value="Level 1">Level 1</option>
                        <option value="Level 2">Level 2</option>
                        <option value="Level 3">Level 3</option>
                        <option value="Level Lanjut 1">Level Lanjut 1</option>
                        <option value="Level Lanjut 2">Level Lanjut 2</option>
                        <option value="Level Atas 1">Level Atas 1</option>
                        <option value="Level Atas 2">Level Atas 2</option>
                        <option value="Level Atas 3">Level Atas 3</option>
                    </select>
                    </div>
                    <div>
                    <label className="block mb-1 text-sm text-gray-700">
                        Preferensi Hari
                    </label>
                    <input
                        type="text"
                        name="preference"
                        value={formData.preference}
                        onChange={handleChange}
                        placeholder="Contoh: Senin & Kamis"
                        required
                        className="w-full border rounded-lg px-4 py-2"
                    />
                    </div>
                    <div>
                    <label className="block mb-1 text-sm text-gray-700">
                        Jam Mulai
                    </label>
                    <input
                        type="time"
                        name="timeStart"
                        value={formData.timeStart}
                        onChange={handleChange}
                        required
                        className="w-full border rounded-lg px-4 py-2"
                    />
                    </div>
                    <div>
                    <label className="block mb-1 text-sm text-gray-700">
                        Jam Selesai
                    </label>
                    <input
                        type="time"
                        name="timeEnd"
                        value={formData.timeEnd}
                        onChange={handleChange}
                        required
                        className="w-full border rounded-lg px-4 py-2"
                    />
                    </div>
                    <div>
                    <label className="block mb-1 text-sm text-gray-700">
                        Metode Belajar
                    </label>
                    <select
                        name="method"
                        value={formData.method}
                        onChange={handleChange}
                        required
                        className="w-full border rounded-lg px-4 py-2"
                    >
                        <option value="">Pilih Metode</option>
                        <option value="Offline">Offline</option>
                        <option value="Online">Online</option>
                    </select>
                    </div>
                </div>

                <div className="mt-5">
                    <label className="block mb-1 text-sm text-gray-700">
                    Catatan Tambahan
                    </label>
                    <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Catatan tambahan untuk pengajar (opsional)"
                    className="w-full border rounded-lg px-4 py-2 resize-none"
                    ></textarea>
                </div>
                </div>

                {/* Data Orang Tua */}
                <div>
                <h3 className="text-lg font-semibold text-blue-600 mb-3">
                    👨‍👩‍👧 Data Orang Tua
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                    <label className="block mb-1 text-sm text-gray-700">
                        Nama Orang Tua
                    </label>
                    <input
                        type="text"
                        name="parentName"
                        value={formData.parentName}
                        onChange={handleChange}
                        required
                        className="w-full border rounded-lg px-4 py-2"
                    />
                    </div>
                    <div>
                    <label className="block mb-1 text-sm text-gray-700">
                        No. HP Orang Tua
                    </label>
                    <input
                        type="tel"
                        name="parentPhone"
                        value={formData.parentPhone}
                        onChange={handleChange}
                        required
                        className="w-full border rounded-lg px-4 py-2"
                    />
                    </div>
                </div>
                </div>

                {/* Tombol */}
                <div className="flex flex-col md:flex-row gap-4 mt-6">
                <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg w-full md:w-auto"
                >
                    Submit / Kirim
                </button>
                <button
                    type="button"
                    onClick={() => navigate("/")}
                    className="border border-blue-600 text-blue-600 hover:bg-blue-50 font-medium py-3 px-6 rounded-lg w-full md:w-auto"
                >
                    Batal / Kembali
                </button>
                </div>
            </form>
            </div>
        </div>
        </div>
    );
}