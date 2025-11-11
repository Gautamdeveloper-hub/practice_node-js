const http = require("http");
const fs = require("fs");
const server = http.createServer((req, res) => {
  console.log(req.url, req.method, req.headers);
  if (req.url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head> <title>Complete coding </title> </head>");
    res.write("<body><h1>Enter your detalis:</h1>");
    res.write('<form  action="/submit-detalis" method="POST">');
    res.write(
      '<input type="text" name:"username" placeholder="Enter your name "> <br>'
    );
    res.write('<label for="male"> Male:</label>');
    res.write('<input type="radio" id:"male" name:"gender" value:"male">');
    res.write('<label for="female">Female:</label>');
    res.write('<input type="radio" id:"female" name:"gender" value:"female" >');
    res.write(' <br><input type="submit" value:"Submit" >');
    res.write("</form>");
    res.write("</body>");
    res.write("</html>");
    return res.end();
  }
   else if (
  req.url.toLowerCase() === "/submit-detalis" &&
  req.method === "POST"
) {
  fs.writeFileSync("user.txt", "gautam");
  res.statusCode = 302;
  res.setHeader("Location", "/"); // ✅ use setHeader (no “s”)
  return res.end();
}


  res.setHeader("Content-Type", "text/html");
  res.write("<html>");
  res.write("<head> <title>Complete coding </title> </head>");
  res.write(
    "<body> <h1> welcome to my pages and this is a default pages </h1> </body>"
  );
  res.write("</html>");
  return res.end();
});

const port = 3001;
server.listen(port, () => {
  console.log(`server running on address http://localhost:${port}`);
});
