

const {readFile,writeFile} = require('fs');


console.log('Start');
readFile('./content/first.txt','utf8',(err,res)=>{
    if(err){
        console.log(err)
        return
    }
const first=res;
readFile('./content/result.txt','utf8',(err,res)=>{
if(err){
    console.log(err);
    return
}
const second=res;
writeFile('./content/res1.txt',
    `here is the result of asyncronous ;${first} ${second}`,(err,res)=>{
        if(err){
            console.log(err)
            return
        }
        console.log('done')
    }
)
})
});
console.log("starting next file");




/*

const first=readFileSync('./content/first.txt','utf8');
const second =readFileSync('./content/subfolder/text.txt','utf8')
console.log(first,second);

writeFileSync('./content/result.txt',`here is the result : ${first},${second}`,{flag:'a'});
*/
