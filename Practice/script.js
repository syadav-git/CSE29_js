let output = document.getElementById("output");

function show(msg) {
    output.innerHTML += msg + "<br>";
}

// Click
document.getElementById("clickBtn").onclick = () => show("onclick");

// Double Click
document.getElementById("dblclickBtn").ondblclick = () => show("ondblclick");

// Mouse Down
document.getElementById("mousedownBtn").onmousedown = () => show("onmousedown");

// Mouse Up
document.getElementById("mouseupBtn").onmouseup = () => show("onmouseup");

// Mouse Over
document.getElementById("mouseoverBtn").onmouseover = () => show("onmouseover");

// Mouse Out
document.getElementById("mouseoutBtn").onmouseout = () => show("onmouseout");

// Mouse Move
document.getElementById("mousemoveBtn").onmousemove = () => show("onmousemove");

// Mouse Enter
document.getElementById("mouseenterBtn").onmouseenter = () => show("onmouseenter");

// Mouse Leave
document.getElementById("mouseleaveBtn").onmouseleave = () => show("onmouseleave");

// Right Click
document.getElementById("rightClickBtn").oncontextmenu = (e) => {
    e.preventDefault();
    show("oncontextmenu (Right Click)");
};