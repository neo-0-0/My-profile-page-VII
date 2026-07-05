// Grabbing elements from our nested UI
const outer = document.getElementById('outer');
const middle = document.getElementById('middle');
const inner = document.getElementById('inner');
const normalBtn = document.getElementById('normal-btn');
const stopBtn = document.getElementById('stop-btn');

// Click listeners to track standard bubbling phase propagation
outer.addEventListener('click', () => {
    console.log("PROPAGATION TRIGGERED: Outer Div element handler executed.");
});

middle.addEventListener('click', () => {
    console.log("PROPAGATION TRIGGERED: Middle Div element handler executed.");
});

inner.addEventListener('click', () => {
    console.log("PROPAGATION TRIGGERED: Inner Div element handler executed.");
});

// 1. Normal button click behavior
normalBtn.addEventListener('click', () => {
    console.log("CLICK EVENT target: Normal Button clicked.");
});

// 2. Stop Propagation button click behavior
stopBtn.addEventListener('click', (e) => {
    console.log("CLICK EVENT target: Stop Propagation Button clicked.");
    
    /* CODE COMMENT EXPLANATION:
      By running e.stopPropagation(), we stop the click event from bubbling up the 
      DOM tree hierarchy. Normally, clicking this button triggers its own listener, 
      then bubbles upwards to execute inner, middle, and outer div event listeners sequentially. 
      Calling this method completely halts that chain reaction, isolating execution to this element only.
    */
    e.stopPropagation();
});
