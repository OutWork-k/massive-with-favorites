let num = [1, 2, 3, 4, 5]
num.push(6)
num.shift()
console.log(num)

let even = num.filter(function (item) {
  return item % 2 === 0;
});
console.log(even);
// тут можно было сделать через reduce но мне эта легче показалось я просто не знаю как следелать через него


 let numtwo = [5,11,63,33,1]
let result = numtwo.map(n => n * 5);
console.log(result);
// я честно не понял но я нашел в инете пример и подставил сюда даже обьяснение не понял

console.log(numtwo.sort((a, b) => {
    return a - b
}))

console.log(numtwo.reduce((prev, el) => {
    return prev + el
},0) / numtwo.length,)

const favorites = [
    {name:"Jahseh Onfroy", age:20, role:"singer"},
    {name:"Michael Jackson", age:50, role:"singer"},
    {name:"Jarad Anthony", age:21, role:"singer"},
    {name:"Abel Makkonen", age:35, role:"singer"},
    {name:"robert downey jr", age:60, role:"actor"},
    {name:"Kendrick Lamar", age:38, role:"singer"},
    {name:"Jordan Terrell", age:32, role:"singer"},
    {name:"Jackie Chan", age:71, role:"actor"},
    {name:"Tobey Maguire", age:50, role:"actor"},
    {name:"Andrew Garfield", age:42, role:"actor"},
]
console.log(
    favorites.map((el) => {
    return el.name
}))

console.log(
    favorites.map((el) => {
    return el.name + " is a " + el.role
}))

console.log(
    favorites.filter((el) => {
        return el.age > 20
}))

console.log(
    favorites.some((el) => {
        return el.age < 18 
}))


let resultfav = favorites.reduce((prev, el) => {
  prev.min = el.age < prev.min ? el.age : prev.min;
  prev.max = el.age > prev.max ? el.age : prev.max;
  return prev;
}, { min: favorites[0].age, max: favorites[0].age });
console.log("самый взрослый ", resultfav.max)
console.log("самый младший ", resultfav.min)
console.log("разница между ними ", resultfav.max - resultfav.min)
// это я тоже посмотрел через интернет я не понимаю что означает ? и < or > и почему тут можно создавать переменные как макс и мин








// xxxtentacion,juice world,playboycarti,tony stark,Weeknd
