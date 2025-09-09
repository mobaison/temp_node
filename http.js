const http=require('http')

const server =http.createServer((req,res)=>{
if(req.url==='/'){
res.write('Welcome to our homepage')
return res.end();
}
if(req.url==='/about')
{
    res.write('here is our about')
    return res.end();
}
  res.writeHead(404, { 'Content-Type': 'text/html' });
 res.end(
    `<h1> oppps!</h1>
    <p> We ca'nt find the page you are looking for</p>
    <a href="/"> back home </a>`
    );
 

})

server.listen(3000,()=>{
    console.log("server running on port 3000")
})