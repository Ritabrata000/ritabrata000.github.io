
document.addEventListener("DOMContentLoaded", function () {
    if (typeof renderMathInElement === "undefined") {
        console.error("KaTeX auto-render could not be loaded.");
        return;
    }

    renderMathInElement(document.body, {
        delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "\\[", right: "\\]", display: true },
            { left: "\\(", right: "\\)", display: false }
        ],
        throwOnError: false,
        strict: "ignore"
    });
});
