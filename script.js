console.log("Задача1");
let a = 3;
let x = -Math.PI;
let y = 0;
while(x<Math.PI){
    y = a * Math.cos(x);
    x += Math.PI / 8;
}
console.log(x,y);
