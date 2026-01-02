<?php

namespace Database\Seeders;

use App\Models\Announcement;
use App\Models\User;
use Illuminate\Database\Seeder;

class AnnouncementSeeder extends Seeder
{
    /**
     * Run the database seeder.
     */
    public function run(): void
    {
        $admin = User::first();

        $announcements = [
            [
                'title' => 'Pengumuman Libur Semester Genap 2024',
                'content' => 'Dengan hormat kami sampaikan bahwa akan dilaksanakan libur semester genap tahun akademik 2024. Seluruh kegiatan akademik akan diliburkan mulai tanggal 25 Desember 2024 hingga 5 Januari 2025. Mahasiswa diharapkan untuk memperhatikan jadwal dan merencanakan kegiatan dengan baik.',
                'excerpt' => 'Informasi penting mengenai jadwal libur semester genap tahun akademik 2024. Mahasiswa diharapkan untuk memperhatikan tanggal-tanggal penting.',
                'category' => 'Penting',
                'status' => 'published',
                'is_pinned' => true,
                'tags' => ['libur', 'akademik', 'semester'],
                'views' => 1234,
                'published_at' => now()->subDays(4),
            ],
            [
                'title' => 'Workshop React & Next.js - Daftar Sekarang!',
                'content' => 'Himpunan Mahasiswa Informatika mengadakan workshop gratis tentang pengembangan web modern. Materi meliputi React fundamentals, Next.js App Router, Server Components, dan deployment. Tempat terbatas hanya untuk 50 peserta pertama!',
                'excerpt' => 'Workshop gratis untuk mahasiswa tentang pengembangan web modern menggunakan React dan Next.js. Tempat terbatas!',
                'category' => 'Event',
                'status' => 'published',
                'is_pinned' => false,
                'tags' => ['workshop', 'react', 'nextjs'],
                'views' => 856,
                'published_at' => now()->subDays(5),
            ],
            [
                'title' => 'Perpanjangan Deadline Tugas Akhir',
                'content' => 'Berdasarkan keputusan rapat koordinasi, deadline pengumpulan proposal tugas akhir untuk mahasiswa angkatan 2021 diperpanjang hingga 31 Januari 2025. Mahasiswa dimohon untuk memanfaatkan waktu tambahan ini dengan sebaik-baiknya.',
                'excerpt' => 'Pemberitahuan perpanjangan deadline pengumpulan proposal tugas akhir untuk angkatan 2021.',
                'category' => 'Akademik',
                'status' => 'published',
                'is_pinned' => true,
                'tags' => ['tugas-akhir', 'deadline'],
                'views' => 2341,
                'published_at' => now()->subDays(6),
            ],
            [
                'title' => 'Pemeliharaan Server - Minggu Depan',
                'content' => 'Akan dilakukan pemeliharaan rutin server akademik pada hari Sabtu, 23 Desember 2024 pukul 00:00 - 06:00 WIB. Selama pemeliharaan, layanan online seperti portal akademik dan e-learning mungkin mengalami gangguan sementara. Mohon maaf atas ketidaknyamanannya.',
                'excerpt' => 'Akan dilakukan pemeliharaan rutin server akademik. Layanan online mungkin mengalami gangguan sementara.',
                'category' => 'Umum',
                'status' => 'published',
                'is_pinned' => false,
                'tags' => ['server', 'maintenance'],
                'views' => 567,
                'published_at' => now()->subDays(7),
            ],
            [
                'title' => 'Beasiswa Prestasi Semester Ini Dibuka',
                'content' => 'Bagian Kemahasiswaan membuka pendaftaran beasiswa prestasi untuk mahasiswa berprestasi. Syarat: IPK minimal 3.50, aktif organisasi, dan tidak sedang menerima beasiswa lain. Pendaftaran ditutup tanggal 20 Januari 2025.',
                'excerpt' => 'Pendaftaran beasiswa prestasi untuk mahasiswa berprestasi telah dibuka. Segera daftar sebelum batas waktu!',
                'category' => 'Penting',
                'status' => 'published',
                'is_pinned' => false,
                'tags' => ['beasiswa', 'prestasi'],
                'views' => 1890,
                'published_at' => now()->subDays(8),
            ],
            [
                'title' => 'Seminar Nasional Teknologi Informasi 2024',
                'content' => 'Kami mengundang seluruh mahasiswa untuk menghadiri Seminar Nasional Teknologi Informasi dengan tema "AI in Digital Transformation". Pembicara: Dr. Budi Santoso (Google Indonesia) dan Prof. Ani Wijaya (ITB). Gratis dengan sertifikat!',
                'excerpt' => 'Undangan menghadiri Seminar Nasional Teknologi Informasi dengan tema "AI in Digital Transformation".',
                'category' => 'Event',
                'status' => 'published',
                'is_pinned' => false,
                'tags' => ['seminar', 'AI', 'teknologi'],
                'views' => 1123,
                'published_at' => now()->subDays(9),
            ],
        ];

        foreach ($announcements as $announcement) {
            Announcement::create(array_merge($announcement, [
                'created_by' => $admin->id,
            ]));
        }

        $this->command->info('✅ 6 dummy announcements created successfully!');
    }
}
