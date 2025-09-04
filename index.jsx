import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function PengumumanWebsite() {
  const [nama, setNama] = useState("");
  const [nomorAbsen, setNomorAbsen] = useState("");
  const [hasil, setHasil] = useState(null);

  // Data peserta hasil dari Excel (status default: "tidak lulus", bisa diedit sesuai hasil seleksi)
  const peserta = [
            { nama: "AZIZATUL MUNAWAROH", absen: "01", status: "tidak lulus" },
            { nama: "AMEERA NAURA SYIFA", absen: "02", status: "lulus" },
            { nama: "MUHAMMAD RAMADAN WIDYANTARA", absen: "03", status: "tidak lulus" },
            { nama: "DESINTA SYIVA MAHARANI", absen: "04", status: "tidak lulus" },
            { nama: "ALIF YUSUF SATRIYO", absen: "05", status: "lulus" },
            { nama: "KEISHA ASKASYA", absen: "06", status: "tidak lulus" },
            { nama: "NAJWA KHAIRA WILDA", absen: "07", status: "tidak lulus" },
            { nama: "RANGGA PANJI YUDA", absen: "08", status: "tidak lulus" },
            { nama: "JOHN YABES SITANGGANG", absen: "09", status: "tidak lulus" },
            { nama: "VIEN NADYA NAFASA PUTRI", absen: "10", status: "tidak lulus" },
            { nama: "SITI FADHILATUR ROHMA", absen: "11", status: "tidak lulus" },
            { nama: "MARISA ERLINDA NURDIN", absen: "12", status: "tidak lulus" },
            { nama: "MOCH DHIRGAM PUTRA ALAMSYAH", absen: "13", status: "lulus" },
            { nama: "RAHMA SHOBIHA RAMADHANI", absen: "14", status: "tidak lulus" },
            { nama: "AMANDA IKHWANUR FITRY", absen: "15", status: "tidak lulus" },
            { nama: "MUHAMAD LUKMANNUL HAKIM", absen: "16", status: "tidak lulus" },
            { nama: "ADHAM HILMI GRANDISSON", absen: "17", status: "lulus" },
            { nama: "FADHOL FAISAL ALI", absen: "18", status: "tidak lulus" },
            { nama: "HEDYON FARUQ ACHMADY", absen: "19", status: "lulus" },
            { nama: "RAYHANAH APSARI GHINALIA", absen: "20", status: "tidak lulus" },
            { nama: "MEIDA AYU PUSPITA", absen: "21", status: "tidak lulus" },
            { nama: "AANISAH ANARIESNAWATI", absen: "22", status: "tidak lulus" },
            { nama: "FITRIA WANODYA SITENGSU", absen: "23", status: "tidak lulus" },
            { nama: "KIRANA AYUNING NASTITI", absen: "24", status: "lulus" },
            { nama: "REFANO ARDIANSYAH", absen: "25", status: "lulus" },
            { nama: "AURA RAHMA JATMIKO", absen: "26", status: "tidak lulus" },
            { nama: "JUNITA DWI PRASETIA", absen: "27", status: "lulus" },
            { nama: "AQISHA MARTHA NURFAJRINA", absen: "28", status: "lulus" },
            { nama: "ELYANA ERSA NUR ROHMAH", absen: "29", status: "tidak lulus" },
            { nama: "MILA DWI AGUSTIN", absen: "30", status: "tidak lulus" },
            { nama: "BALQIS DURRATUL HIKMAH", absen: "31", status: "tidak lulus" },
            { nama: "ALVIONA LATASYA PRATAMA", absen: "32", status: "tidak lulus" },
            { nama: "RIZKIA PRADITA SARI", absen: "33", status: "tidak lulus" },
            { nama: "AHMAD ZAWAWI", absen: "34", status: "tidak lulus" },
            { nama: "DIRA ANDRA SARI", absen: "35", status: "tidak lulus" },
            { nama: "PUTRI ILLA MADANI", absen: "36", status: "tidak lulus" },
            { nama: "FRISKA AULIA PUTRI", absen: "37", status: "tidak lulus" },
            { nama: "YUNIA LINDA NUR ALFIANI", absen: "38", status: "lulus" },
            { nama: "PANDU DWI KURNIAWAN", absen: "39", status: "lulus" },
            { nama: "DEVIANA HUSNA", absen: "40", status: "lulus" },
            { nama: "DUWI NUR SYAMSIYAH", absen: "41", status: "lulus" },
            { nama: "LAYLA NUR AZIZAH", absen: "42", status: "lulus" },
            { nama: "FIKHA KHOIRUN NISA", absen: "43", status: "lulus" },
            { nama: "NATHANIA NAUROH PRABAWATI", absen: "44", status: "tidak lulus" },
            { nama: "AFRISTA WIJAYANTI", absen: "45", status: "tidak lulus" },
            { nama: "KAYYISA ELMA ELIEFIA", absen: "46", status: "tidak lulus" },
            { nama: "ANISA NUR KHOLIFAH", absen: "47", status: "lulus" },
            { nama: "ASTYNA AGATHA ARUMNINGTIYAS", absen: "48", status: "tidak lulus" },
            { nama: "ZAHRA ALIFATUN NABILA", absen: "49", status: "tidak lulus" },
            { nama: "DZAKIY MUSYADAD SURYO SAPUTRA", absen: "50", status: "lulus" },
            { nama: "ELVARETTA NISRINA UFAIROH", absen: "51", status: "lulus" },
            { nama: "YEPVI AGUSTINA RAHAYU", absen: "52", status: "tidak lulus" },
            { nama: "ARINI AULIA RAHMADANI", absen: "53", status: "tidak lulus" },
            { nama: "SASKIA PUTRI BILGHIS", absen: "54", status: "tidak lulus" },
            { nama: "MOCH ZAKI DHIYA NUGRAHA", absen: "55", status: "tidak lulus" },
            { nama: "VERLYTA RAMADHANI SUGIHARTO", absen: "56", status: "tidak lulus" },
            { nama: "DETRIS AYU DEA ARDINDA", absen: "57", status: "tidak lulus" },
            { nama: "RISMA RAHAJENG", absen: "58", status: "tidak lulus" },
            { nama: "ANGGREK AL RAHMA KIRANI", absen: "59", status: "lulus" },
            { nama: "ANNISA YULIAN ZAHROTUSSITA", absen: "60", status: "lulus" },
            { nama: "ALVINA OKTAVIA PUTRI", absen: "61", status: "lulus" },
            { nama: "BABY SEKAR ARUM SARAS WATI", absen: "62", status: "tidak lulus" },
            { nama: "FARANNISA KAMILA", absen: "63", status: "tidak lulus" },
            { nama: "WIDYA DWI PURNAMASARI", absen: "64", status: "lulus" },
            { nama: "MUHAMMAD FARRELINO RAMADHAN", absen: "65", status: "lulus" },
            { nama: "SANDY PUTRA PRATAMA", absen: "66", status: "lulus" },
            { nama: "ADITYA YUDHA FIRMANSYAH", absen: "67", status: "tidak lulus" },
            { nama: "ZONE DAHFIN IVADA", absen: "68", status: "lulus" },
            { nama: "AFWA ALFA SALSABILA", absen: "69", status: "lulus" },
            { nama: "PRETTY ARESTY NAIMATUS SINTIYAS", absen: "70", status: "lulus" },
            { nama: "VERREN MARETHA DWI VAMA", absen: "71", status: "tidak lulus" },
            { nama: "GALIH AKBAR GUSTIAR", absen: "72", status: "lulus" },
            { nama: "ELYANA ERSA NUR ROHMAH", absen: "73", status: "tidak lulus" },
            { nama: "TATA REDITA AYU MEYLISA", absen: "74", status: "lulus" },
            { nama: "KEYLA FIORENTINA ALDIRA YUANDRA", absen: "75", status: "lulus" },
            { nama: "AMIRA TATA STIANINGRUM", absen: "76", status: "lulus" },
            { nama: "KEVIN APRILEO", absen: "77", status: "lulus" },
            { nama: "KARTIKA MAWARNI NORYATMA", absen: "78", status: "tidak lulus" },
            { nama: "AULIA AYUNINGTYAS", absen: "79", status: "tidak lulus" },
            { nama: "MOHAMMAD ANSORRY", absen: "80", status: "tidak lulus" },
            { nama: "MOH. ANGEL KRISNA BHAKTI", absen: "81", status: "lulus" },
            { nama: "ACHMAD THAHA METWALLY", absen: "82", status: "lulus" }
        ];

  const handleSubmit = () => {
    const data = peserta.find(
      (p) => p.nama.toLowerCase() === nama.toLowerCase().trim() && p.absen === nomorAbsen
    );
    if (data) {
      setHasil(data.status);
    } else {
      setHasil("tidak ditemukan");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col items-center justify-center p-6">
      {/* Header */}
      <header className="text-center mb-10">
        <h1 className="text-3xl md:text-5xl font-bold text-blue-700 mb-2">
          Pengumuman Hasil Seleksi OSIS TAHUN 2025/2026
        </h1>
        <p className="text-gray-600 text-lg">
          Silakan masukkan nama dan nomor absen Anda untuk melihat hasil seleksi.
        </p>
      </header>

      {/* Form Section */}
      {!hasil || hasil === "tidak ditemukan" ? (
        <Card className="w-full max-w-md shadow-xl rounded-2xl">
          <CardContent className="p-6 space-y-4">
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Nama Lengkap
              </label>
              <input
                type="text"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                placeholder="Contoh: RAKADHYTA RAFFAEL"
                className="w-full border border-gray-300 rounded-xl p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Nomor Absen
              </label>
              <input
                type="text"
                value={nomorAbsen}
                onChange={(e) => setNomorAbsen(e.target.value)}
                placeholder="Contoh: 01"
                className="w-full border border-gray-300 rounded-xl p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <Button
              onClick={handleSubmit}
              className="w-full bg-blue-600 text-white rounded-xl py-2 mt-2 hover:bg-blue-700"
            >
              Lihat Hasil
            </Button>

            {hasil === "tidak ditemukan" && (
              <p className="text-red-600 mt-3 text-center">
                Data tidak ditemukan. Periksa kembali nama dan nomor absen.
              </p>
            )}
          </CardContent>
        </Card>
      ) : null}

      {/* Hasil Seleksi */}
      {hasil === "lulus" && (
        <div className="mt-8 text-center p-6 bg-green-50 border border-green-300 rounded-2xl shadow-lg max-w-lg">
          <h2 className="text-2xl font-bold text-green-700 mb-2">Selamat!</h2>
          <p className="text-gray-700">
            Anda dinyatakan <span className="font-semibold">LULUS</span> seleksi penerimaan 2025.
          </p>
          <Button className="mt-4 bg-green-600 hover:bg-green-700 text-white rounded-xl">
            Lihat Panduan Daftar Ulang
          </Button>
        </div>
      )}

      {hasil === "tidak lulus" && (
        <div className="mt-8 text-center p-6 bg-red-50 border border-red-300 rounded-2xl shadow-lg max-w-lg">
          <h2 className="text-2xl font-bold text-red-700 mb-2">Terima kasih</h2>
          <p className="text-gray-700">
            Anda <span className="font-semibold">belum berhasil</span> lolos seleksi tahun ini.
          </p>
          <Button
            onClick={() => setHasil(null)}
            className="mt-4 bg-red-600 hover:bg-red-700 text-white rounded-xl"
          >
            Kembali ke Beranda
          </Button>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-12 text-center text-gray-500 text-sm">
        <p>@BRIGATAOSAGA</p>
        <p>@SMAGUROFFICIAL</p>
      </footer>
    </div>
  );
}
