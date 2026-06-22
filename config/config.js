const environment = {
    baseURL: 'https://qasignup.evoice.com/account-info?',
    //DefaultUrlSuffix: "plan=elite_monthly",
    //DefaultUrlSuffix: "netloc=102.129.164.205",
    DefaultUrlSuffix: "netloc=23.150.152.53",
    LiveProUrlSuffix :"plan=live_pro",    
    LivePlusUrlSuffix : "skipredirect=true&netloc=23.150.152.53&plan=live_plus",
    LiveStandardUrlSuffix : "skipredirect=true&netloc=23.150.152.53&plan=live_standard",
    SalesUrlSuffix : "?skipredirect=true&netloc=23.150.152.53&source=sales"
};


module.exports = { environment };