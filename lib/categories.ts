import type { CategoryConfig } from "./types";

export const categories: CategoryConfig[] = [
  {
    "slug": "laundry",
    "name": "Laundry",
    "metaTitle": "Buat Nota Laundry Online Gratis | NotaKilat",
    "metaDescription": "Buat nota laundry online secara gratis. Hitung biaya cucian otomatis, catat berat pakaian, layanan, dan estimasi selesai. Download nota dalam format PDF atau gambar.",
    "h1": "Buat Nota Laundry Online Gratis",
    "intro": "Catat berat cucian, jenis layanan, harga per kilogram, tanggal masuk, dan estimasi pengambilan.",
    "fields": [
      {
        "key": "weight",
        "label": "Berat cucian (kg)",
        "type": "number",
        "placeholder": "3"
      },
      {
        "key": "service",
        "label": "Jenis layanan",
        "type": "select",
        "options": [
          "Cuci Kering",
          "Cuci Setrika",
          "Setrika"
        ]
      },
      {
        "key": "entryDate",
        "label": "Tanggal masuk",
        "type": "date"
      },
      {
        "key": "finishDate",
        "label": "Estimasi selesai",
        "type": "date"
      },
      {
        "key": "pickupStatus",
        "label": "Status pengambilan",
        "type": "select",
        "options": [
          "Belum Diambil",
          "Sudah Diambil"
        ]
      }
    ],
    "faq": [
      {
        "q": "Bagaimana menghitung biaya laundry?",
        "a": "Masukkan berat cucian pada item sebagai jumlah dengan satuan kg, lalu isi harga per kg. Total dihitung otomatis."
      },
      {
        "q": "Apakah estimasi selesai bisa dicetak di nota?",
        "a": "Ya, tanggal masuk dan estimasi selesai tampil di detail nota."
      }
    ]
  },
  {
    "slug": "bengkel",
    "name": "Bengkel",
    "metaTitle": "Buat Nota Bengkel Online Gratis | NotaKilat",
    "metaDescription": "Buat nota bengkel online gratis. Catat nomor polisi, merek kendaraan, keluhan pelanggan, jasa montir, sparepart, dan biaya servis. Download nota dalam format PDF atau gambar.",
    "h1": "Buat Nota Bengkel Online Gratis",
    "intro": "Catat nomor polisi, merek kendaraan, keluhan pelanggan, jasa montir, sparepart, dan biaya servis.",
    "fields": [
      {
        "key": "plate",
        "label": "Nomor polisi",
        "type": "text",
        "placeholder": "B 1234 ABC"
      },
      {
        "key": "vehicle",
        "label": "Merek dan tipe kendaraan",
        "type": "text",
        "placeholder": "Honda Beat"
      },
      {
        "key": "complaint",
        "label": "Keluhan pelanggan",
        "type": "text",
        "placeholder": "Mesin bergetar"
      },
      {
        "key": "mechanic",
        "label": "Jasa montir",
        "type": "text",
        "placeholder": "Servis rutin"
      },
      {
        "key": "parts",
        "label": "Daftar sparepart",
        "type": "text",
        "placeholder": "Oli, filter udara"
      },
      {
        "key": "serviceFee",
        "label": "Biaya servis",
        "type": "number",
        "placeholder": "50000"
      }
    ],
    "faq": [
      {
        "q": "Apakah sparepart bisa dicatat?",
        "a": "Ya. Tulis daftar sparepart di detail bengkel dan tambahkan tiap sparepart sebagai item dengan harganya."
      },
      {
        "q": "Apakah nomor polisi tampil di nota?",
        "a": "Ya, data kendaraan tampil di bagian detail nota."
      }
    ]
  },
  {
    "slug": "katering",
    "name": "Katering",
    "metaTitle": "Buat Nota Katering Online Gratis | NotaKilat",
    "metaDescription": "Buat nota katering online gratis. Catat tanggal acara, jam pengiriman, jumlah porsi, harga per porsi, uang DP, dan sisa pembayaran. Download nota dalam format PDF atau gambar.",
    "h1": "Buat Nota Katering Online Gratis",
    "intro": "Catat tanggal acara, jam pengiriman, jumlah porsi, harga per porsi, uang DP, dan sisa pembayaran.",
    "fields": [
      {
        "key": "eventDate",
        "label": "Tanggal acara",
        "type": "date"
      },
      {
        "key": "deliveryTime",
        "label": "Jam pengiriman",
        "type": "text",
        "placeholder": "10:00"
      },
      {
        "key": "portions",
        "label": "Jumlah porsi",
        "type": "number",
        "placeholder": "50"
      },
      {
        "key": "pricePerPortion",
        "label": "Harga per porsi",
        "type": "number",
        "placeholder": "25000"
      },
      {
        "key": "downPayment",
        "label": "Uang DP",
        "type": "number",
        "placeholder": "500000"
      },
      {
        "key": "remaining",
        "label": "Sisa pembayaran",
        "type": "number",
        "placeholder": "0"
      }
    ],
    "faq": [
      {
        "q": "Bagaimana mencatat DP katering?",
        "a": "Pilih status pembayaran DP dan isi uang diterima. Sisa pembayaran dihitung otomatis."
      },
      {
        "q": "Apakah bisa untuk pesanan acara?",
        "a": "Ya, tanggal acara dan jam pengiriman tersedia."
      }
    ]
  },
  {
    "slug": "toko-bangunan",
    "name": "Toko Bangunan",
    "metaTitle": "Buat Nota Toko Bangunan Online Gratis | NotaKilat",
    "metaDescription": "Buat nota toko bangunan online gratis. Catat nama material, satuan, jumlah barang, harga satuan, biaya pengiriman, dan tenaga angkut. Download nota dalam format PDF atau gambar.",
    "h1": "Buat Nota Toko Bangunan Online Gratis",
    "intro": "Catat nama material, satuan, jumlah barang, harga satuan, biaya pengiriman, dan tenaga angkut.",
    "fields": [
      {
        "key": "material",
        "label": "Nama material",
        "type": "text",
        "placeholder": "Semen"
      },
      {
        "key": "unit",
        "label": "Satuan",
        "type": "select",
        "options": [
          "Sak",
          "Kubik",
          "Batang",
          "Dus"
        ]
      },
      {
        "key": "quantity",
        "label": "Jumlah barang",
        "type": "number",
        "placeholder": "10"
      },
      {
        "key": "deliveryFee",
        "label": "Biaya pengiriman",
        "type": "number",
        "placeholder": "50000"
      },
      {
        "key": "laborFee",
        "label": "Biaya tenaga angkut",
        "type": "number",
        "placeholder": "30000"
      }
    ],
    "faq": [
      {
        "q": "Apakah ongkos kirim bisa dicatat?",
        "a": "Ya, biaya pengiriman dan tenaga angkut tersedia di detail nota. Tambahkan juga sebagai item agar masuk total."
      },
      {
        "q": "Satuan apa saja yang tersedia?",
        "a": "Sak, kubik, batang, dan dus. Satuan lain bisa diketik pada item."
      }
    ]
  },
  {
    "slug": "konveksi",
    "name": "Konveksi",
    "metaTitle": "Buat Nota Konveksi Online Gratis | NotaKilat",
    "metaDescription": "Buat nota konveksi online gratis. Catat jenis produk, jumlah pcs, bahan, ukuran, dan deadline produksi. Download nota dalam format PDF atau gambar.",
    "h1": "Buat Nota Konveksi Online Gratis",
    "intro": "Catat jenis produk, jumlah pcs, bahan, ukuran, dan deadline produksi.",
    "fields": [
      {
        "key": "product",
        "label": "Jenis produk",
        "type": "text",
        "placeholder": "Kaos sablon"
      },
      {
        "key": "quantity",
        "label": "Jumlah pcs",
        "type": "number",
        "placeholder": "100"
      },
      {
        "key": "material",
        "label": "Jenis bahan",
        "type": "text",
        "placeholder": "Cotton Combed 30s"
      },
      {
        "key": "size",
        "label": "Ukuran",
        "type": "text",
        "placeholder": "S, M, L, XL"
      },
      {
        "key": "deadline",
        "label": "Deadline produksi",
        "type": "date"
      }
    ],
    "faq": [
      {
        "q": "Apakah deadline produksi bisa dicatat?",
        "a": "Ya, gunakan kolom deadline produksi."
      },
      {
        "q": "Bagaimana pesanan banyak ukuran?",
        "a": "Tulis ukuran di detail atau buat item terpisah per ukuran."
      }
    ]
  },
  {
    "slug": "salon",
    "name": "Salon",
    "metaTitle": "Buat Nota Salon Online Gratis | NotaKilat",
    "metaDescription": "Buat nota salon online gratis. Catat jenis layanan, nama hairstylist, biaya layanan, produk tambahan, dan diskon. Download nota dalam format PDF atau gambar.",
    "h1": "Buat Nota Salon Online Gratis",
    "intro": "Catat jenis layanan, nama hairstylist, biaya layanan, produk tambahan, dan diskon.",
    "fields": [
      {
        "key": "service",
        "label": "Jenis layanan",
        "type": "text",
        "placeholder": "Potong dan coloring"
      },
      {
        "key": "stylist",
        "label": "Nama hairstylist",
        "type": "text",
        "placeholder": "Rina"
      },
      {
        "key": "serviceFee",
        "label": "Biaya layanan",
        "type": "number",
        "placeholder": "150000"
      },
      {
        "key": "extraProduct",
        "label": "Produk tambahan",
        "type": "text",
        "placeholder": "Hair vitamin"
      },
      {
        "key": "discount",
        "label": "Diskon",
        "type": "number",
        "placeholder": "20000"
      }
    ],
    "faq": [
      {
        "q": "Apakah nama hairstylist bisa tampil?",
        "a": "Ya, tampil di detail nota."
      },
      {
        "q": "Bagaimana memberi diskon?",
        "a": "Isi kolom diskon pada item. Nilainya mengurangi total otomatis."
      }
    ]
  },
  {
    "slug": "barbershop",
    "name": "Barbershop",
    "metaTitle": "Buat Nota Barbershop Online Gratis | NotaKilat",
    "metaDescription": "Buat nota barbershop online gratis. Catat layanan potong rambut, nama barber, produk perawatan, dan total pembayaran. Download nota dalam format PDF atau gambar.",
    "h1": "Buat Nota Barbershop Online Gratis",
    "intro": "Catat layanan potong rambut, nama barber, produk perawatan, dan total pembayaran.",
    "fields": [
      {
        "key": "service",
        "label": "Jenis layanan",
        "type": "text",
        "placeholder": "Potong rambut"
      },
      {
        "key": "barber",
        "label": "Nama barber",
        "type": "text",
        "placeholder": "Andi"
      },
      {
        "key": "serviceFee",
        "label": "Biaya layanan",
        "type": "number",
        "placeholder": "40000"
      },
      {
        "key": "product",
        "label": "Produk perawatan",
        "type": "text",
        "placeholder": "Pomade"
      },
      {
        "key": "discount",
        "label": "Diskon",
        "type": "number",
        "placeholder": "0"
      }
    ],
    "faq": [
      {
        "q": "Apakah nota bisa dikirim ke pelanggan?",
        "a": "Ya, lewat tombol WhatsApp atau unduh PNG/PDF."
      },
      {
        "q": "Apakah produk perawatan bisa ditambahkan?",
        "a": "Ya, tambahkan sebagai item."
      }
    ]
  },
  {
    "slug": "cuci-mobil",
    "name": "Cuci Mobil",
    "metaTitle": "Buat Nota Cuci Mobil Online Gratis | NotaKilat",
    "metaDescription": "Buat nota cuci mobil online gratis. Catat jenis kendaraan, plat nomor, paket cuci, dan total biaya. Download nota dalam format PDF atau gambar.",
    "h1": "Buat Nota Cuci Mobil Online Gratis",
    "intro": "Catat jenis kendaraan, plat nomor, paket cuci, dan total biaya.",
    "fields": [
      {
        "key": "vehicleType",
        "label": "Jenis kendaraan",
        "type": "select",
        "options": [
          "Motor",
          "Mobil",
          "SUV",
          "MPV"
        ]
      },
      {
        "key": "plate",
        "label": "Plat nomor",
        "type": "text",
        "placeholder": "B 1234 ABC"
      },
      {
        "key": "package",
        "label": "Paket cuci",
        "type": "select",
        "options": [
          "Cuci Biasa",
          "Cuci + Vacuum",
          "Detailing"
        ]
      },
      {
        "key": "serviceFee",
        "label": "Biaya layanan",
        "type": "number",
        "placeholder": "50000"
      }
    ],
    "faq": [
      {
        "q": "Apakah bisa untuk motor?",
        "a": "Ya, pilih jenis kendaraan Motor."
      },
      {
        "q": "Apakah paket detailing bisa dicatat?",
        "a": "Ya, pilih paket di detail dan isi harganya pada item."
      }
    ]
  },
  {
    "slug": "rental-mobil",
    "name": "Rental Mobil",
    "metaTitle": "Buat Nota Rental Mobil Online Gratis | NotaKilat",
    "metaDescription": "Buat nota rental mobil online gratis. Catat jenis mobil, plat nomor, lama sewa, harga per hari, serta tanggal ambil dan kembali. Download nota dalam format PDF atau gambar.",
    "h1": "Buat Nota Rental Mobil Online Gratis",
    "intro": "Catat jenis mobil, plat nomor, lama sewa, harga per hari, serta tanggal ambil dan kembali.",
    "fields": [
      {
        "key": "vehicle",
        "label": "Jenis mobil",
        "type": "text",
        "placeholder": "Toyota Avanza"
      },
      {
        "key": "plate",
        "label": "Plat nomor",
        "type": "text",
        "placeholder": "B 1234 ABC"
      },
      {
        "key": "rentDays",
        "label": "Lama sewa (hari)",
        "type": "number",
        "placeholder": "3"
      },
      {
        "key": "pricePerDay",
        "label": "Harga per hari",
        "type": "number",
        "placeholder": "350000"
      },
      {
        "key": "pickupDate",
        "label": "Tanggal ambil",
        "type": "date"
      },
      {
        "key": "returnDate",
        "label": "Tanggal kembali",
        "type": "date"
      }
    ],
    "faq": [
      {
        "q": "Bagaimana menghitung biaya sewa?",
        "a": "Isi jumlah hari sebagai jumlah item dengan satuan hari, lalu harga per hari."
      },
      {
        "q": "Apakah tanggal kembali bisa dicatat?",
        "a": "Ya."
      }
    ]
  },
  {
    "slug": "toko-sembako",
    "name": "Toko Sembako",
    "metaTitle": "Buat Nota Toko Sembako Online Gratis | NotaKilat",
    "metaDescription": "Buat nota toko sembako online gratis. Catat nama produk, satuan, jumlah, dan harga satuan untuk belanja pelanggan. Download nota dalam format PDF atau gambar.",
    "h1": "Buat Nota Toko Sembako Online Gratis",
    "intro": "Catat nama produk, satuan, jumlah, dan harga satuan untuk belanja pelanggan.",
    "fields": [
      {
        "key": "product",
        "label": "Nama produk",
        "type": "text",
        "placeholder": "Beras premium"
      },
      {
        "key": "unit",
        "label": "Satuan",
        "type": "select",
        "options": [
          "Kg",
          "Liter",
          "Pcs",
          "Dus"
        ]
      },
      {
        "key": "quantity",
        "label": "Jumlah",
        "type": "number",
        "placeholder": "5"
      },
      {
        "key": "price",
        "label": "Harga satuan",
        "type": "number",
        "placeholder": "15000"
      }
    ],
    "faq": [
      {
        "q": "Apakah bisa banyak produk dalam satu nota?",
        "a": "Ya, tambahkan item sebanyak yang dibutuhkan."
      },
      {
        "q": "Apakah kembalian dihitung otomatis?",
        "a": "Ya, untuk pembayaran Cash."
      }
    ]
  },
  {
    "slug": "elektronik",
    "name": "Toko Elektronik",
    "metaTitle": "Buat Nota Toko Elektronik Online Gratis | NotaKilat",
    "metaDescription": "Buat nota toko elektronik online gratis. Catat nama produk, serial number, garansi, dan harga. Download nota dalam format PDF atau gambar.",
    "h1": "Buat Nota Toko Elektronik Online Gratis",
    "intro": "Catat nama produk, serial number, garansi, dan harga.",
    "fields": [
      {
        "key": "product",
        "label": "Nama produk",
        "type": "text",
        "placeholder": "Kipas angin"
      },
      {
        "key": "serialNumber",
        "label": "Serial number",
        "type": "text",
        "placeholder": "SN123456"
      },
      {
        "key": "warranty",
        "label": "Garansi",
        "type": "text",
        "placeholder": "1 tahun"
      },
      {
        "key": "price",
        "label": "Harga",
        "type": "number",
        "placeholder": "250000"
      }
    ],
    "faq": [
      {
        "q": "Apakah garansi bisa dicantumkan?",
        "a": "Ya, di detail nota."
      },
      {
        "q": "Apakah serial number wajib?",
        "a": "Tidak, bersifat opsional."
      }
    ]
  },
  {
    "slug": "fotocopy",
    "name": "Fotocopy",
    "metaTitle": "Buat Nota Fotocopy Online Gratis | NotaKilat",
    "metaDescription": "Buat nota fotocopy online gratis. Catat jenis layanan, jumlah lembar, harga per lembar, dan ukuran kertas. Download nota dalam format PDF atau gambar.",
    "h1": "Buat Nota Fotocopy Online Gratis",
    "intro": "Catat jenis layanan, jumlah lembar, harga per lembar, dan ukuran kertas.",
    "fields": [
      {
        "key": "service",
        "label": "Jenis layanan",
        "type": "select",
        "options": [
          "Fotocopy",
          "Print",
          "Scan",
          "Laminating"
        ]
      },
      {
        "key": "sheets",
        "label": "Jumlah lembar",
        "type": "number",
        "placeholder": "50"
      },
      {
        "key": "pricePerSheet",
        "label": "Harga per lembar",
        "type": "number",
        "placeholder": "500"
      },
      {
        "key": "paperSize",
        "label": "Ukuran kertas",
        "type": "select",
        "options": [
          "A4",
          "F4",
          "A3"
        ]
      }
    ],
    "faq": [
      {
        "q": "Apakah bisa untuk print dan scan?",
        "a": "Ya, pilih jenis layanan."
      },
      {
        "q": "Bagaimana menghitung total lembar?",
        "a": "Isi jumlah lembar sebagai jumlah item dan harga per lembar."
      }
    ]
  },
  {
    "slug": "percetakan",
    "name": "Percetakan",
    "metaTitle": "Buat Nota Percetakan Online Gratis | NotaKilat",
    "metaDescription": "Buat nota percetakan online gratis. Catat jenis cetakan, jumlah, ukuran, deadline, dan harga. Download nota dalam format PDF atau gambar.",
    "h1": "Buat Nota Percetakan Online Gratis",
    "intro": "Catat jenis cetakan, jumlah, ukuran, deadline, dan harga.",
    "fields": [
      {
        "key": "product",
        "label": "Jenis cetakan",
        "type": "text",
        "placeholder": "Banner"
      },
      {
        "key": "quantity",
        "label": "Jumlah",
        "type": "number",
        "placeholder": "2"
      },
      {
        "key": "size",
        "label": "Ukuran",
        "type": "text",
        "placeholder": "3 x 1 meter"
      },
      {
        "key": "deadline",
        "label": "Deadline",
        "type": "date"
      },
      {
        "key": "price",
        "label": "Harga",
        "type": "number",
        "placeholder": "150000"
      }
    ],
    "faq": [
      {
        "q": "Apakah bisa untuk banner dan spanduk?",
        "a": "Ya, tulis jenis cetakan dan ukuran."
      },
      {
        "q": "Apakah deadline bisa dicatat?",
        "a": "Ya."
      }
    ]
  },
  {
    "slug": "kue",
    "name": "Toko Kue",
    "metaTitle": "Buat Nota Toko Kue Online Gratis | NotaKilat",
    "metaDescription": "Buat nota toko kue online gratis. Catat jenis kue, jumlah, harga, dan tanggal ambil pesanan. Download nota dalam format PDF atau gambar.",
    "h1": "Buat Nota Toko Kue Online Gratis",
    "intro": "Catat jenis kue, jumlah, harga, dan tanggal ambil pesanan.",
    "fields": [
      {
        "key": "product",
        "label": "Jenis kue",
        "type": "text",
        "placeholder": "Tart coklat"
      },
      {
        "key": "quantity",
        "label": "Jumlah",
        "type": "number",
        "placeholder": "1"
      },
      {
        "key": "price",
        "label": "Harga",
        "type": "number",
        "placeholder": "150000"
      },
      {
        "key": "pickupDate",
        "label": "Tanggal ambil",
        "type": "date"
      }
    ],
    "faq": [
      {
        "q": "Apakah bisa untuk pesanan custom?",
        "a": "Ya, tulis detail pesanan pada nama item atau catatan."
      },
      {
        "q": "Apakah DP bisa dicatat?",
        "a": "Ya, gunakan status DP."
      }
    ]
  },
  {
    "slug": "kosmetik",
    "name": "Toko Kosmetik",
    "metaTitle": "Buat Nota Toko Kosmetik Online Gratis | NotaKilat",
    "metaDescription": "Buat nota toko kosmetik online gratis. Catat nama produk, jumlah, harga, dan diskon. Download nota dalam format PDF atau gambar.",
    "h1": "Buat Nota Toko Kosmetik Online Gratis",
    "intro": "Catat nama produk, jumlah, harga, dan diskon.",
    "fields": [
      {
        "key": "product",
        "label": "Nama produk",
        "type": "text",
        "placeholder": "Serum wajah"
      },
      {
        "key": "quantity",
        "label": "Jumlah",
        "type": "number",
        "placeholder": "2"
      },
      {
        "key": "price",
        "label": "Harga",
        "type": "number",
        "placeholder": "90000"
      },
      {
        "key": "discount",
        "label": "Diskon",
        "type": "number",
        "placeholder": "10000"
      }
    ],
    "faq": [
      {
        "q": "Apakah diskon bisa ditambahkan?",
        "a": "Ya, di kolom diskon item."
      },
      {
        "q": "Apakah pajak bisa diatur?",
        "a": "Ya, isi persen pajak."
      }
    ]
  },
  {
    "slug": "toko-baju",
    "name": "Toko Baju",
    "metaTitle": "Buat Nota Toko Baju Online Gratis | NotaKilat",
    "metaDescription": "Buat nota toko baju online gratis. Catat nama produk, ukuran, jumlah, dan harga. Download nota dalam format PDF atau gambar.",
    "h1": "Buat Nota Toko Baju Online Gratis",
    "intro": "Catat nama produk, ukuran, jumlah, dan harga.",
    "fields": [
      {
        "key": "product",
        "label": "Nama produk",
        "type": "text",
        "placeholder": "Kaos polos"
      },
      {
        "key": "size",
        "label": "Ukuran",
        "type": "select",
        "options": [
          "S",
          "M",
          "L",
          "XL",
          "XXL"
        ]
      },
      {
        "key": "quantity",
        "label": "Jumlah",
        "type": "number",
        "placeholder": "3"
      },
      {
        "key": "price",
        "label": "Harga",
        "type": "number",
        "placeholder": "75000"
      }
    ],
    "faq": [
      {
        "q": "Bagaimana untuk beberapa ukuran?",
        "a": "Tambahkan item terpisah untuk tiap ukuran."
      },
      {
        "q": "Apakah total otomatis?",
        "a": "Ya."
      }
    ]
  },
  {
    "slug": "furniture",
    "name": "Furniture",
    "metaTitle": "Buat Nota Furniture Online Gratis | NotaKilat",
    "metaDescription": "Buat nota furniture online gratis. Catat nama produk, material, ukuran, harga, dan biaya pengiriman. Download nota dalam format PDF atau gambar.",
    "h1": "Buat Nota Furniture Online Gratis",
    "intro": "Catat nama produk, material, ukuran, harga, dan biaya pengiriman.",
    "fields": [
      {
        "key": "product",
        "label": "Nama produk",
        "type": "text",
        "placeholder": "Meja kayu"
      },
      {
        "key": "material",
        "label": "Material",
        "type": "text",
        "placeholder": "Kayu jati"
      },
      {
        "key": "size",
        "label": "Ukuran",
        "type": "text",
        "placeholder": "120 x 60 cm"
      },
      {
        "key": "price",
        "label": "Harga",
        "type": "number",
        "placeholder": "1500000"
      },
      {
        "key": "deliveryFee",
        "label": "Biaya pengiriman",
        "type": "number",
        "placeholder": "100000"
      }
    ],
    "faq": [
      {
        "q": "Apakah material bisa dicatat?",
        "a": "Ya."
      },
      {
        "q": "Apakah ongkos kirim bisa dicatat?",
        "a": "Ya, tambahkan sebagai item agar masuk total."
      }
    ]
  },
  {
    "slug": "jasa-service",
    "name": "Jasa Service",
    "metaTitle": "Buat Nota Jasa Service Online Gratis | NotaKilat",
    "metaDescription": "Buat nota jasa service online gratis. Catat jenis layanan, nama teknisi, biaya jasa, sparepart, dan garansi. Download nota dalam format PDF atau gambar.",
    "h1": "Buat Nota Jasa Service Online Gratis",
    "intro": "Catat jenis layanan, nama teknisi, biaya jasa, sparepart, dan garansi.",
    "fields": [
      {
        "key": "service",
        "label": "Jenis layanan",
        "type": "text",
        "placeholder": "Servis AC"
      },
      {
        "key": "technician",
        "label": "Nama teknisi",
        "type": "text",
        "placeholder": "Budi"
      },
      {
        "key": "serviceFee",
        "label": "Biaya jasa",
        "type": "number",
        "placeholder": "150000"
      },
      {
        "key": "parts",
        "label": "Sparepart",
        "type": "text",
        "placeholder": "Freon"
      },
      {
        "key": "warranty",
        "label": "Garansi",
        "type": "text",
        "placeholder": "30 hari"
      }
    ],
    "faq": [
      {
        "q": "Apakah garansi servis bisa dicantumkan?",
        "a": "Ya."
      },
      {
        "q": "Apakah sparepart dan jasa bisa dipisah?",
        "a": "Ya, buat item terpisah."
      }
    ]
  },
  {
    "slug": "catering",
    "name": "Catering Harian",
    "metaTitle": "Buat Nota Catering Harian Online Gratis | NotaKilat",
    "metaDescription": "Buat nota catering harian online gratis. Catat menu, jumlah porsi, harga per porsi, dan tanggal pengiriman. Download nota dalam format PDF atau gambar.",
    "h1": "Buat Nota Catering Harian Online Gratis",
    "intro": "Catat menu, jumlah porsi, harga per porsi, dan tanggal pengiriman.",
    "fields": [
      {
        "key": "menu",
        "label": "Menu",
        "type": "text",
        "placeholder": "Nasi box ayam"
      },
      {
        "key": "portions",
        "label": "Jumlah porsi",
        "type": "number",
        "placeholder": "30"
      },
      {
        "key": "pricePerPortion",
        "label": "Harga per porsi",
        "type": "number",
        "placeholder": "20000"
      },
      {
        "key": "deliveryDate",
        "label": "Tanggal pengiriman",
        "type": "date"
      }
    ],
    "faq": [
      {
        "q": "Apakah cocok untuk pesanan harian?",
        "a": "Ya, atur menu dan porsi per hari."
      },
      {
        "q": "Apakah total porsi otomatis?",
        "a": "Ya, isi jumlah dan harga per porsi pada item."
      }
    ]
  },
  {
    "slug": "warung-makan",
    "name": "Warung Makan",
    "metaTitle": "Buat Nota Warung Makan Online Gratis | NotaKilat",
    "metaDescription": "Buat nota warung makan online gratis. Catat menu, jumlah porsi, harga, dan nomor meja untuk pesanan makan di tempat atau bawa pulang. Download nota dalam format PDF atau gambar.",
    "h1": "Buat Nota Warung Makan Online Gratis",
    "intro": "Catat menu, jumlah porsi, harga, dan nomor meja untuk pesanan makan di tempat atau bawa pulang.",
    "fields": [
      {
        "key": "table",
        "label": "Nomor meja",
        "type": "text",
        "placeholder": "5"
      },
      {
        "key": "orderType",
        "label": "Jenis pesanan",
        "type": "select",
        "options": [
          "Makan di Tempat",
          "Bawa Pulang",
          "Antar"
        ]
      },
      {
        "key": "menu",
        "label": "Menu utama",
        "type": "text",
        "placeholder": "Nasi ayam goreng"
      },
      {
        "key": "portions",
        "label": "Jumlah porsi",
        "type": "number",
        "placeholder": "2"
      }
    ],
    "faq": [
      {
        "q": "Apakah cocok untuk warung kecil?",
        "a": "Ya, tambahkan menu sebagai item dan total dihitung otomatis."
      },
      {
        "q": "Apakah bisa mencatat pesanan bawa pulang?",
        "a": "Ya, pilih jenis pesanan di detail nota."
      }
    ]
  }
];

export function getCategory(slug: string): CategoryConfig | undefined {
  return categories.find((c) => c.slug === slug);
}
