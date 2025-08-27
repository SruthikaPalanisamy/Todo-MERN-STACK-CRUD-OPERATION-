//Express
const express = require('express'); // create a const express that imports express 
const app = express(); // create an instance of express
//define a route(to use the api service through url)
app.get('/' , (req,res) => {
      res.send("Hello Sruthika Palanisamy")
})


// start the server
const port = 3000;
app.listen(port , () => {
    console.log("server is running to port" + port); // ()=> { console.log()  } this is a callback functionthis is used to cheack whether the server is working or not
})