const suhuCelcius = 25;
const target = "kelvin";

const hasilKonversi = {
    dataKonversi: {
        celcius: suhuCelcius,
        fahrenheit: (suhuCelcius * 9) / 5 + 32,
        kelvin: suhuCelcius + 273.15,
        reamur: (suhuCelcius * 4) / 5
    }
};

if (hasilKonversi.dataKonversi[target] !== undefined) {
    console.log(hasilKonversi.dataKonversi[target]);
} else {
    console.log("temperatur tidak sesuai");
}