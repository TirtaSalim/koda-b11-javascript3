```mermaid

flowchart TD
    A((Mulai)) --> B[/"C = 25"/]
    B --> C[/" target = Kelvin"/]
    C --> D["hasil.konversi.data.konversi= (C * 9) / 5 + 32 (77)"]
    D --> E["hasilKonversi.dataKonversi = C + 273.15 (298.15)"]
    E --> F["hasilKonversi.dataKonversi = (C * 4) / 5 (20)"]
    F --> H{"hasilKonversi.dataKonversi[target] !== undefined?"}
    H -- "Ya" --> I[/"hasilKonversi.dataKonversi[target] (298.15)"/]
    H -- "Tidak" --> J[/"'temperatur tidak sesuai'"/]
    I --> K(((Selesai)))
    J --> K

```