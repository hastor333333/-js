console.log("Задача 3");

let array = [150,200,180,179,190,180,175];
let col = 0;

for (let i = 0; i < array.length; i++){
    if (array[i] >= 180){
        col++;
    }
}
console.log(col);