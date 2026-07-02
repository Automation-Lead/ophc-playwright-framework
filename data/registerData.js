module.exports = {
  fullName: "TestingABC",
  email: "shiv@test.com",
  mobileNumber: "8978987898",
  otp: "123456"
}; 



const randomNumber =
    "9" + Math.floor(100000000 + Math.random() * 900000000);

module.exports = {

    fullName: "Shiv Suryavanshi",

    email: `shiv${Date.now()}@test.com`,

    mobileNumber: randomNumber,

    otp: "123456"

};