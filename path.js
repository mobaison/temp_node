const path=require('path')

console.log(path.sep)


const filePath=path.join('/content','h','test.txt');

console.log(filePath);
const base=path.basename(filePath)
console.log(base,'sxjhusx')


const absolute =path.resolve(__dirname,'content','text.txt')
console.log(absolute)