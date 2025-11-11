const http = require("http");
//process.exit() ; // stop event loop
const server = http.createServer((req, res) => {
  console.log(req.url, req.method, req.headers);

  if (req.url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head> <title>Complete coding </title> </head>");
    res.write("<body> <h1> welcome to our home pages </h1> </body>");
    res.write("</html>");
    return res.end();
  } else if (req.url === "/products") {
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head> <title>Complete coding </title> </head>");
    res.write("<body> <h1>checkout our products</h1> </body>");
    res.write("</html>");
    return res.end();
  } 
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head> <title>Complete coding </title> </head>");
    res.write("<body> <h1> welcome to my pages and this is a default pages </h1> </body>");
    res.write("</html>");
    return res.end();
  
});

const port = 3000;
server.listen(port, () => {
  console.log(`Server running on addresss http://localhost:${port}`);
});
