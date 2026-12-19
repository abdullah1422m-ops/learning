const services = ["AC repair", "maintenance", "lighting repair", "plumbing repair", "electrical repair"];
console.log(services[1]);
console.log(services.length);
for (let i = 0; i < services.length; i++) {
  console.log(i + 1, services[i]);
}
function countLongName(services) {
  let count = 0;
  for (let i = 0; i < services.length; i++) {
    if (services[i].length > 12) {
      count++;
    }
  }
  return count;
}
console.log(countLongName(services));
// i learned git today
