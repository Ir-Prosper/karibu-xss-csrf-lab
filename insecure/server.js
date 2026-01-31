// IMPORT EXPRESS FRAMEWORK AND MONGOOSE ODM
const express = require('express');
const mongoose = require('mongoose');

// INITIALIZE EXPRESS APP
const app = express();

// ENABLE JSON AND URL-ENCODED BODY PARSING
// THIS ALLOWS THE SERVER TO READ REQUEST PAYLOADS
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CONNECT TO MONGODB DATABASE (INSECURE VERSION)
// NOTE: DATABASE NAME IS 'karibu_insecure'
mongoose.connect('mongodb://127.0.0.1:27017/karibu_insecure')
  .then(() => console.log('✅ MongoDB connected (insecure mode)✅ '));

// DEFINE REVIEW SCHEMA AND MODEL
// EACH REVIEW HAS A PRODUCT ID AND TEXT FIELD
const ReviewSchema = new mongoose.Schema({ productId: String, text: String });
const Review = mongoose.model('Review', ReviewSchema);

// ❌ INSECURE REVIEWS ENDPOINT
// STORES USER INPUT DIRECTLY WITHOUT SANITIZATION
// THIS MAKES THE APP VULNERABLE TO XSS ATTACKS
app.post('/api/reviews', async (req, res) => {
  const { productId, reviewText } = req.body;
  await Review.create({ productId, text: reviewText });
  res.json({ success: true, message: "Review stored (insecure)" });
});

// ❌ INSECURE CHECKOUT ENDPOINT
// ACCEPTS ANY REQUEST WITHOUT CSRF PROTECTION
// AN ATTACKER CAN FORGE REQUESTS ON BEHALF OF USERS
app.post('/api/checkout', (req, res) => {
  res.json({
    success: true,
    chargedAmount: req.body.totalPrice,
    message: "Checkout processed (insecure)"
  });
});

// ENDPOINT TO FETCH REVIEWS BY PRODUCT ID
// RETURNS ALL REVIEWS ASSOCIATED WITH A GIVEN PRODUCT
app.get('/api/reviews/:productId', async (req, res) => {
  const reviews = await Review.find({ productId: req.params.productId });
  res.json(reviews);
});

// SERVE STATIC FILES FROM 'public' DIRECTORY
// THIS ALLOWS index.html TO BE LOADED IN BROWSER
app.use(express.static(__dirname + '/public'));

// START SERVER ON PORT 3000
// NOTE: THIS IS THE INSECURE VERSION, RUNNING SEPARATELY FROM SECURE SERVER
app.listen(3000, () => console.log('Insecure app running at http://localhost:3000'));
