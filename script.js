const copyGitBtn = document.getElementById("copy-github");

copyGitBtn.addEventListener("click",() => {
    navigator.clipboard.writeText("https://github.com/compteccharan");
    copyGitBtn.textContent="Copied!";
    setTimeout( () => {
        copyGitBtn.textContent="Copy";
    },1500);
});

const copyDevBtn=document.getElementById("copy-dev");

copyDevBtn.addEventListener("click",()=>{
    navigator.clipboard.writeText("https://dev.to/noahosmont");
    copyDevBtn.textContent="Copied!";
    setTimeout(()=>{
        copyDevBtn.textContent="Copy";
    },1500);
});

const copyLinkyBtn=document.getElementById("copy-linky");

copyLinkyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText("https://charancodes.com/linkedin");
    copyLinkyBtn.textContent="Copied!";
    setTimeout(() =>{
        copyLinkyBtn.textContent="Copy";
    },1500);
});

const copyResBtn=document.getElementById("copy-res");

copyResBtn.addEventListener.writeText("click", ()=>{
    navigator.clipboard.writeText("https://charancodes.com/resume");
    copyResBtn.textContent="Copied!";
    setTimeout(()=> {
        copyResBtn.textContent="Copy";
    },1500);
});

const copyMailBtn= document.getElementById("copy-email");

copyMailBtn.addEventListener("click", () => {
    navigator.clipboard.writeText("charancodes@proton.me");
    copyMailBtn.textContent="Copied!";
    setTimeout( () => {
        copyMailBtn.textContent="Copy";
    },1500);
});