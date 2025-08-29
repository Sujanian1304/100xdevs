// You have to create a middleware for rate limiting a users request based on their username passed in the header

const express = require('express');
const app = express();

// Your task is to create a global middleware (app.use) which will
// rate limit the requests from a user to only 5 request per second
// If a user sends more than 5 requests in a single second, the server
// should block them with a 404.
// User will be sending in their user id in the header as 'user-id'
// You have been given a numberOfRequestsForUser object to start off with which
// clears every one second

let numberOfRequestsForUser = {};
setInterval(() => {
    numberOfRequestsForUser = {};
}, 1000)
function numberofrequest(req,res,next){
  let userid=req.headers['user-id'];
  if(numberOfRequestsForUser[userid]>=5){
    res.status(404).send("more than 5 requests");
  }else{
    next();
  }
}
app.use(numberofrequest);
app.get('/user', function(req, res) {
  let userid=req.headers['user-id'];
numberOfRequestsForUser[userid]=(numberOfRequestsForUser[userid]||0)+1;
  res.status(200).json({ name: 'john' });
});

app.post('/user', function(req, res) {
  let userid=req.headers['user-id'];
numberOfRequestsForUser[userid]=(numberOfRequestsForUser[userid]||0)+1;
  res.status(200).json({ msg: 'created dummy user' });
});

module.exports = app;