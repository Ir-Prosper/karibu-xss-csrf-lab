// IMPORT EXPRESS FRAMEWORK, MONGOOSE ODM, COOKIE-PARSER, CSRF PROTECTION, AND XSS SANITIZER
const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const csrf = require('csurf');
const xss = require('xss');

// INITIALIZE EXPRESS APP
const app = express();

// ENABLE JSON AND URL-ENCODED BODY PARSING
// THIS ALLOWS THE SERVER TO READ REQUEST PAYLOADS
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ENABLE COOKIE PARSER
// REQUIRED FOR CSRF TOKENS TO BE STORED AND VALIDATED IN COOKIES
app.use(cookieParser());

// CONNECT TO MONGODB DATABASE (SECURE VERSION)
// NOTE: DATABASE NAME IS 'karibu_secure'
mongoose.connect('mongodb://127.0.0.1:27017/karibu_secure')
  .then(() => console.log('✅ MONGODB IS CONNECTED (IN SECURE MODE)'));

// DEFINE REVIEW SCHEMA AND MODEL
// EACH REVIEW HAS A PRODUCT ID AND TEXT FIELD
const ReviewSchema = new mongoose.Schema({ productId: String, text: String });
const Review = mongoose.model('Review', ReviewSchema);

// =====================================
// ✅ SECURE REVIEWS ENDPOINT (SANITIZED INPUT)
// =====================================
// USER INPUT IS CLEANED WITH XSS SANITIZER BEFORE BEING STORED
// THIS BLOCKS MALICIOUS <script> TAGS AND OTHER INJECTION ATTEMPTS
app.post('/api/reviews', async (req, res) => {
  const { productId, reviewText } = req.body;
  const cleanText = xss(reviewText); // SANITIZE USER INPUT
  await Review.create({ productId, text: cleanText });
  res.json({ success: true, message: "Review stored safely (secure)" });
});

// ENDPOINT TO FETCH REVIEWS BY PRODUCT ID
// RETURNS ALL REVIEWS ASSOCIATED WITH A GIVEN PRODUCT
app.get('/api/reviews/:productId', async (req, res) => {
  const reviews = await Review.find({ productId: req.params.productId });
  res.json(reviews);
});

// =====================================
// ✅ SECURE CHECKOUT ENDPOINT (CSRF PROTECTION)
// =====================================
// CSRF PROTECTION ENSURES THAT ONLY REQUESTS WITH A VALID TOKEN ARE ACCEPTED
const csrfProtection = csrf({ cookie: true });

// CHECKOUT ENDPOINT WITH CSRF VALIDATION
// IF TOKEN IS MISSING OR INVALID, REQUEST IS BLOCKED
app.post('/api/checkout', csrfProtection, (req, res) => {
  res.json({
    success: true,
    chargedAmount: req.body.totalPrice,
    message: "Checkout processed safely (secure)"
  });
});

// ENDPOINT TO PROVIDE CSRF TOKEN TO FRONTEND
// FRONTEND WILL INCLUDE THIS TOKEN IN CHECKOUT REQUESTS
app.get('/api/csrf-token', csrfProtection, (req, res) => {
  res.json({ csrfToken: req.csrfToken() });
});

// SERVE STATIC FILES FROM 'public' DIRECTORY
// THIS ALLOWS index.html TO BE LOADED IN BROWSER
app.use(express.static(__dirname + '/public'));

// START SERVER ON PORT 4000
// NOTE: THIS IS THE SECURE VERSION, RUNNING SEPARATELY FROM INSECURE SERVER (PORT 3000)
// HAVING DIFFERENT PORTS AVOIDS CONFLICTS AND MAKES IT EASY TO DEMONSTRATE BOTH MODES
app.listen(4000, () => console.log('Secure app running at http://localhost:4000'));
