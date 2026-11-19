// clipboard popup
function clipFallback(str) {
    // untested for now
    var textToCopy = document.createElement("textarea");
    textToCopy = str;

    textToCopy.style.top = 0;
    textToCopy.style.left = 0;
    textToCopy.style.position = "fixed";

    document.body.appendChild(textToCopy);
    textToCopy.focus();
    textToCopy.select();

    try {
        var isCopied = document.execCommand("copy");
        console.log(
            "[FALLBACK] copied to clipboard (" + isCopied ? "true" : "false" + ")",
        );
    } catch (err) {
        console.error("[FALLBACK/ERROR] unable to copy to clipboard (" + err + ")");
    }

    document.body.removeChild(textToCopy);
}

function copyToClip(str) {
    if (!navigator.clipboard) {
        clipFallback(str);
        return;
    }
    navigator.clipboard.writeText(str).then(
        function () {
            console.log("[ASYNC] copied to clipboard (" + str + ")");
        },
        function (err) {
            console.error("[ASYNC/ERROR] unable to copy to clipboard: " + err);
        },
    );
}

function clickFunc(clipDial, click, str) {
    copyToClip(str);
    if (!click) {
        click = true;
        clipDial.style.bottom = "20px";
        clipDial.style.opacity = 1;
        setTimeout(() => {
            clipDial.style.bottom = "-40px";
            clipDial.style.opacity = 0;
            click = false;
        }, 2000);
    } else {
        console.log("[ANIM.] element is active");
    }
}

// usage example (?)
document.addEventListener("DOMContentLoaded", () => {
    const clipBtn = document.getElementById("clipBtn");
    const clipBtn1 = document.getElementById("clipBtn1");
    const str = window.getComputedStyle(clipBtn, "::after").getPropertyValue("content");
    const str1 = window.getComputedStyle(clipBtn1, "::after").getPropertyValue("content");
    
    const clipDial = document.getElementById("clipDial");
    const usrStr = str.slice(1, -1);
    const usrStr1 = str1.slice(1, -1);

    let isClicked = false;

    clipBtn.addEventListener("click", () => clickFunc(clipDial, isClicked, usrStr));
    clipBtn1.addEventListener("click", () => clickFunc(clipDial, isClicked, usrStr1));
});
