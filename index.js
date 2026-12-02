const suhuCelcius = 30

const hasilKonversi = {
    dataKonversi: {
        celcius: suhuCelcius ,
        fahrenheit: (suhuCelcius * 9) / 5 + 32,
        kelvin: suhuCelcius+ 273.15,
        reamur: (suhuCelcius* 4) /5
    }
}

console.log(hasilKonversi.dataKonversi.celcius)
console.log(hasilKonversi.dataKonversi.fahrenheit)
console.log(hasilKonversi.dataKonversi.kelvin)
console.log(hasilKonversi.dataKonversi.reamur)