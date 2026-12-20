const copyGitBtn = document.getElementById("copy-github");

copyGitBtn.addEventListener("click",() => {
    navigator.clipboard.writeText("https://github.com/compteccharan");
    copyGitBtn.textContent="Copied!";
    setTimeout( () => {
        copyGitBtn.textContent="Copy";
    },1500);
});