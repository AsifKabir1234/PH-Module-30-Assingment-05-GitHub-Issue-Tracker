
getTextFromInputByID = (id) =>{
    const text = document.getElementById(id);
    return text.value;
}


document.getElementById("login-btn").addEventListener("click", () =>{
    const username = getTextFromInputByID("username");
    const password = getTextFromInputByID("password");

    if(username.trim() === 'admin' && password.trim() === 'admin123'){
        document.getElementById("login-page").classList.add("hidden");

        loadCommonPage();
        tabButtonActiver("all-tab");
        currentTabAllCardLoader("all");
        currentTabTotalNumberLoader("all");
    }

    
});