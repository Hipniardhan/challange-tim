const fullName = "Muhammad Darel Zuhayr";
const address = "Lengkong Gudang BSD";
let age = 18;
let school = 'Purwadhika Digital School';

console.log(
  `Perkenalkan Nama Saya adalah ${fullName}. Saya Sekarang Tinggal Di ${address}, Dan Umur Saya Sekarang ${age} Tahun. Dan Saya Sekarang Sedang Bersekolah Di ${school}.  `,
);

const nomorPersonal = "62895324600355";
const nomorPersonalToString = nomorPersonal.toString();
const nomorHasil = nomorPersonalToString.slice(
  0,
  nomorPersonalToString.length - 3,
);
console.log(`${nomorHasil}***`);


function convertDays(totalDays) {
  const years = Math.floor(totalDays / 365);
  const remainingDays = totalDays % 365;
  const months = Math.floor(remainingDays / 30);
  const days = remainingDays % 30;

  console.log(`${years} year, ${months} month, ${days} day(s)`);
}

convertDays(500);
convertDays(365); 

console.log('hello, World!');
console.log('fourth');
console.log('third');
console.log('fourth');
console.log('fifth');