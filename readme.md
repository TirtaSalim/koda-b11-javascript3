```mermaid

flowchart TD
    A((Mulai)) --> B[/" C= 25, target = 'K'"/]
    B --> C["C = 25"]
    C --> D["F = (C * 9) / 5 + 32 (77)"]
    D --> E["K = C + 273.15 (298.15)"]
    E --> F["R = (C * 4) / 5 (20)"]
    F --> G["Simpan ke hasilKonversi.dataKonversi"]
    G --> H{" hasilKonversi.dataKonversi[target] !== undefined?"}
    H -- "Ya" --> I[/"hasilKonversi.dataKonversi[target] (298.15)"/]
    H -- "Tidak" --> J[/"temperatur tidak sesuai"/]
    I --> K(((Selesai)))
    J --> K

```