const os=require('os')

//info about brand and user
const user =os.userInfo()
console.log(user);


// method that runs the system uotinme in sceonds

console.log(`the system uptime is  ${os.uptime()} secomds`)

const currentOS={
    name:os.type(),
    release:os.release(),
    totalMen:os.totalmem(),
    freemem:os.freemem(),
}
console.log(currentOS);