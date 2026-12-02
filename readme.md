```mermaid

flowchart TD
    A((Mulai)) --> B[/"C = 25, target = 'kelvin'"/]
    B --> C["celcius = C (25)"]
    C --> D["fahrenheit = (C * 9) / 5 + 32 (77)"]
    D --> E["kelvin = C + 273.15 (298.15)"]
    E --> F["reamur = (C * 4) / 5 (20)"]
    F --> G["hasilKonversi.dataKonversi = { celcius, fahrenheit, kelvin, reamur }"]
    G --> H{"hasilKonversi.dataKonversi[target] !== undefined?"}
    H -- "Ya" --> I[/"hasilKonversi.dataKonversi[target] (298.15)"/]
    H -- "Tidak" --> J[/"'temperatur tidak sesuai'"/]
    I --> K(((Selesai)))
    J --> K

```