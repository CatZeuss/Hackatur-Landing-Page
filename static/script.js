
function openDrawer() {
    document.getElementById("side-panel").style.right = "0";
    document.getElementById("overlay").style.visibility = "visible";
    document.getElementById("overlay").style.opacity = "1";
}

function closeDrawer() {
    document.getElementById("side-panel").style.right = "-80%";
    document.getElementById("overlay").style.visibility = "hidden";
    document.getElementById("overlay").style.opacity = "0";
}