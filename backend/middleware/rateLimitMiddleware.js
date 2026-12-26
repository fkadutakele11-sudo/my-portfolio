const rateLimit = require("express-rate-limit");

// በ 15 ደቂቃ ውስጥ ከ 10 ጊዜ በላይ Login መሞከርን ይከላከላል
exports.loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { message: "Too many login attempts. Please try again after 15 minutes." },
  standardHeaders: true,
  legacyHeaders: false,
});

// በ 15 ደቂቃ ውስጥ ከ 5 ጊዜ በላይ መልዕክት መላክን (Spam) ይከላከላል
exports.contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { message: "Too many messages sent. Please try again later." },
  standardHeaders: true,
  legacyHeaders: false,
});