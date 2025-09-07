// Initialize CodeMirror
const htmlEditor = CodeMirror.fromTextArea(document.getElementById("htmlEditor"), {
    mode: "htmlmixed",
    lineNumbers: true
});
const cssEditor = CodeMirror.fromTextArea(document.getElementById("cssEditor"), {
    mode: "css",
    lineNumbers: true
});
const jsEditor = CodeMirror.fromTextArea(document.getElementById("jsEditor"), {
    mode: "javascript",
    lineNumbers: true
});

// Load from localStorage
window.onload = () => {
    if(localStorage.getItem("htmlCode")) htmlEditor.setValue(localStorage.getItem("htmlCode"));
    if(localStorage.getItem("cssCode")) cssEditor.setValue(localStorage.getItem("cssCode"));
    if(localStorage.getItem("jsCode")) jsEditor.setValue(localStorage.getItem("jsCode"));
    runCode();
    const savedTheme = localStorage.getItem("theme");
    if(savedTheme === "dark") document.body.classList.add("dark");
};

// Run the code
function runCode() {
    const html = htmlEditor.getValue();
    const css = "<style>" + cssEditor.getValue() + "</style>";
    const js = "<script>console.oldLog = console.log; console.log = function(msg) {document.getElementById('consoleOutput').innerHTML += msg + '<br>';}<\/script>" + 
               "<script>" + jsEditor.getValue() + "<\/script>";
    const output = document.getElementById("output").contentWindow.document;
    output.open();
    output.write(html + css + js);
    output.close();
    localStorage.setItem("htmlCode", htmlEditor.getValue());
    localStorage.setItem("cssCode", cssEditor.getValue());
    localStorage.setItem("jsCode", jsEditor.getValue());
    document.getElementById("consoleOutput").innerHTML = "";
}

// Download code as .html file
function downloadCode() {
    const html = htmlEditor.getValue();
    const css = "<style>" + cssEditor.getValue() + "</style>";
    const js = "<script>" + jsEditor.getValue() + "<\/script>";
    const blob = new Blob([html + css + js], {type: "text/html"});
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "code.html";
    a.click();
}

// Clear all editors
function clearCode() {
    htmlEditor.setValue("");
    cssEditor.setValue("");
    jsEditor.setValue("");
    document.getElementById("consoleOutput").innerHTML = "";
    localStorage.removeItem("htmlCode");
    localStorage.removeItem("cssCode");
    localStorage.removeItem("jsCode");
}

// Theme toggle
document.getElementById("themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");
    if(document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
});
