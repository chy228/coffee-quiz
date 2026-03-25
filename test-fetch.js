const res = await fetch("https://script.google.com/macros/s/AKfycbxA_zgcuTr4HZoiBWPWCmR6DVXqxgmPdYeifYYtYif0mFoKXdghLgezRbkKHW7cHfDR/exec?mode=questions");
console.log(res.status, await res.text());
