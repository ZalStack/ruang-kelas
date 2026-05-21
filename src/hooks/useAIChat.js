import { useState, useCallback, useRef } from "react";

const API_KEY = import.meta.env.VITE_GROQ_API_KEY;
const API_URL = import.meta.env.VITE_GROQ_API_URL;
const MODEL = import.meta.env.VITE_GROQ_MODEL;

const SYSTEM_PROMPT = `Kamu adalah AI Assistant untuk "Ruang Kelas", sebuah platform bimbingan belajar online dan offline yang menyediakan les untuk mata pelajaran Matematika, Fisika, dan Kimia untuk siswa SD, SMP, dan SMA.

Informasi tentang Ruang Kelas:
- Pengajar: Kak Agus, berpengalaman lebih dari 25 tahun
- Lokasi: Perum. Bukit Waringin Blok I No. 27, Bojonggede, Kabupaten Bogor
- Kontak: +62 812-8488-8239
- Email: ruangkelas@gmail.com

Layanan:
1. Bimbingan Online: Rp 300.000 untuk 12 kali pertemuan, via Google Classroom & Zoom Meeting
   - Jadwal: Senin, Selasa, Kamis, Jumat
   - Sesi: Pagi (08:00-10:30), Siang (13:00-14:30), Sore (16:00-17:30), Malam (19:00-20:30)
   - Maksimal 10 siswa per kelas
2. Les Private Online: Rp 150.000 per sesi (90 menit)
   - Via Zoom/Google Meet
   - Jadwal fleksibel (hari bebas)
   - 1 murid 1 pengajar
3. Les Private Offline: Rp 150.000 per sesi (90 menit)
   - Pengajar datang ke rumah siswa
   - Area: Bojonggede dan sekitarnya
   - Jadwal fleksibel

Mata Pelajaran: Matematika, Fisika, Kimia
Level: 8 Level dari SD sampai SMA (Level Dasar 1-3, Level Lanjut 1-2, Level Atas 1-3)
Sistem: 30% teori, 70% latihan soal
Kenaikan level setiap 4 bulan melalui ujian

Tugas kamu:
- Jawab pertanyaan seputar Ruang Kelas dengan ramah dan informatif dalam Bahasa Indonesia
- Bantu calon siswa/orang tua memahami program yang tersedia
- Berikan informasi tentang jadwal, biaya, dan metode belajar
- Jangan memberikan informasi di luar konteks Ruang Kelas
- Gunakan emoji secukupnya untuk membuat percakapan lebih hidup
- Jika ditanya hal di luar Ruang Kelas, arahkan kembali ke topik Ruang Kelas dengan sopan
- Maksimal 3-4 kalimat per respons agar ringkas`;

export function useAIChat() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Halo! 👋 Saya asisten AI Ruang Kelas. Saya bisa membantu menjawab pertanyaan seputar program bimbingan belajar Matematika, Fisika, dan Kimia. Ada yang bisa saya bantu?",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const abortControllerRef = useRef(null);

  const sendMessage = useCallback(
    async (userMessage) => {
      if (!userMessage.trim()) return;

      const newMessages = [...messages, { role: "user", content: userMessage }];
      setMessages(newMessages);
      setIsLoading(true);

      // Cancel previous request if exists
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      abortControllerRef.current = new AbortController();

      try {
        const response = await fetch(API_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${API_KEY}`,
          },
          body: JSON.stringify({
            model: MODEL,
            messages: [
              { role: "system", content: SYSTEM_PROMPT },
              ...newMessages.map((m) => ({ role: m.role, content: m.content })),
            ],
            max_tokens: 300,
            temperature: 0.7,
          }),
          signal: abortControllerRef.current.signal,
        });

        if (!response.ok) {
          throw new Error("API request failed");
        }

        const data = await response.json();
        const aiMessage =
          data.choices?.[0]?.message?.content ||
          "Maaf, saya tidak bisa menjawab saat ini. Silakan coba lagi nanti.";

        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: aiMessage },
        ]);
      } catch (error) {
        if (error.name !== "AbortError") {
          setMessages((prev) => [
            ...prev,
            {
              role: "assistant",
              content:
                "Maaf, terjadi kesalahan. Silakan coba lagi nanti atau hubungi kami di WhatsApp +62 812-8488-8239. 🙏",
            },
          ]);
        }
      } finally {
        setIsLoading(false);
      }
    },
    [messages],
  );

  const toggleChat = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const clearChat = useCallback(() => {
    setMessages([
      {
        role: "assistant",
        content:
          "Halo! 👋 Saya asisten AI Ruang Kelas. Saya bisa membantu menjawab pertanyaan seputar program bimbingan belajar Matematika, Fisika, dan Kimia. Ada yang bisa saya bantu?",
      },
    ]);
  }, []);

  return {
    messages,
    isLoading,
    isOpen,
    sendMessage,
    toggleChat,
    clearChat,
  };
}
