document.addEventListener("DOMContentLoaded", () => {
    console.log("Modern E-Commerce Frontend Loaded.");

    const shopBtn = document.getElementById("shop-now");
    if (shopBtn) {
        shopBtn.addEventListener("click", () => {
            alert("Shop feature coming soon! (Will integrate with our Node.js backend & Payment APIs)");
        });
    }
});
