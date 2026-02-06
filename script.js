document.getElementById("btnPlus").addEventListener("click", increaseCount);
document.getElementById("btnMinus").addEventListener("click", decreaseCount);
document.getElementById("btnReset").addEventListener("click", resetCount);
document.getElementById("btnSave").addEventListener("click", saveCount);
document.getElementById("btnLoad").addEventListener("click", loadCount);


let count = 0;

loadCount();

function updateCount(){
    document.getElementById("count").innerHTML = count;
}

function increaseCount(){
    count++;
    updateCount();
}

function decreaseCount(){
    if (count > 0){
        count--;
        updateCount();
    }
}

function resetCount() {
    count = 0;
    updateCount();
}

function saveCount() {
    localStorage.setItem("count", count);
}

function loadCount(){
    let saved = localStorage.getItem("count");
    if (save !== null) {
        count = Number(saved);
    }
    updateCount();
}