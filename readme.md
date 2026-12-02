```mermaid

flowchart TD
    A((Mulai)) --> B[/"C = 25"/]
    B --> C[/" target = Kelvin"/]
    C --> D["hasilKonversi.dataKonversi.fahrenheit"]
    D --> E["hasilKonversi.dataKonversi.kelvin"]
    E --> F["hasilKonversi.dataKonversi.reamur"]
    F --> H{"hasilKonversi.dataKonversi[target] !== undefined?"}
    H -- "Ya" --> I[/"hasilKonversi.dataKonversi[target] (298.15)"/]
    H -- "Tidak" --> J[/"'temperatur tidak sesuai'"/]
    I --> K(((Selesai)))
    J --> K

```
