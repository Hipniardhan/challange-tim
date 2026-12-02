const fullName = 'Muhammad Darel Zuhayr';
const address = 'Lengkong Gudang BSD';
let age = 18;

console.log(`Perkenalkan Nama Saya adalah ${fullName}. Saya Sekarang Tinggal Di ${address}, Dan Umur Saya Sekarang ${age} Tahun  `)

const nomorPersonal = '62895324600355';
const nomorPersonalToString = nomorPersonal.toString();
const nomorHasil = nomorPersonalToString.slice(0, nomorPersonalToString.length-3);
console.log(`${nomorHasil}***`);