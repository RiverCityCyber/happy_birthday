const CANDLE_COUNT = 5;
const find = (selector) => document.querySelector(selector);

const cover = find(".cover");
const cakePage = find(".cake-page");
const message = find(".message");
const candleRow = find(".candles");
const wish = find(".wish");
const wishText = find(".wish p");
const relightButton = find(".relight");

const candles = Array.from({ length: CANDLE_COUNT }, () => {
    const candle = document.createElement("button");
    candle.type = "button";
    candle.className = "candle";
    candle.innerHTML =
        '<span class="stick"></span><span class="flame"></span><span class="smoke"></span>';
    candle.addEventListener("click", () => {
        candle.classList.add("out");
        updateCandles();
    });
    candleRow.append(candle);
    return candle;
});

function updateCandles() {
    candles.forEach((candle, i) => {
        const out = candle.classList.contains("out");
        candle.setAttribute("aria-disabled", out);
        candle.setAttribute(
            "aria-label",
            out
                ? `Candle ${i + 1}, blown out`
                : `Blow out candle ${i + 1}`,
        );
    });
    const allOut = candles.every((candle) =>
        candle.classList.contains("out"),
    );
    wish.classList.toggle("done", allOut);
    wishText.textContent = allOut
        ? "Make a wish!"
        : "Tap the candles to blow them out";
    relightButton.hidden = !allOut;
}

function relight() {
    candles.forEach((candle) => candle.classList.remove("out"));
    updateCandles();
}

function setOpen(open) {
    document.body.classList.toggle("open", open);
    cakePage.inert = !open;
    message.inert = !open;
    // Move focus before disabling the cover so it is never lost.
    if (open) {
        message.focus({ preventScroll: true });
        cover.inert = true;
    } else {
        cover.inert = false;
        cover.focus({ preventScroll: true });
        relight();
    }
}

cover.addEventListener("click", () => setOpen(true));
find(".close").addEventListener("click", () => setOpen(false));
relightButton.addEventListener("click", () => {
    relight();
    candles[0].focus();
});
document.addEventListener("keydown", (event) => {
    if (
        event.key === "Escape" &&
        document.body.classList.contains("open")
    ) {
        setOpen(false);
    }
});

updateCandles();
