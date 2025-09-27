// Your code
document.onmousedown = function (event) {
    event.preventDefault();
    if (!event.target.classList.contains("draggable")) return;
    let draggable = event.target;

    let shiftX = event.clientX - draggable.getBoundingClientRect().left;
    let shiftY = event.clientY - draggable.getBoundingClientRect().top;

    draggable.style.position = 'absolute';
    draggable.style.zIndex = 1000;
    document.body.append(draggable);

    // moveAt(event.pageX, event.pageY);
    draggable.style.left = event.clientX - shiftX + 'px';
    draggable.style.top = event.clientY - shiftY + 'px';

    // moves the draggable at (pageX, pageY) coordinates
    // taking initial shifts into account
    function moveAt(pageX, pageY) {
        // Setting te borders
        let leftBorder = draggable.offsetWidth;
        let rightBorder = document.documentElement.clientWidth - draggable.offsetWidth + shiftX;
        let topBorder = shiftY;
        let bottomBorder = document.documentElement.offsetHeight - draggable.offsetHeight + shiftY;;

        // Determine the abscissa
        if (pageX < leftBorder) {
            draggable.style.left = "0px";
        } else if (pageX > rightBorder) {
            draggable.style.left = document.documentElement.clientWidth - draggable.offsetWidth + "px";
        } else {
            draggable.style.left = pageX - shiftX + 'px';
        }
        // Determine the ordinate

        if (pageY < topBorder) {
            draggable.style.top = "0px";
        } else if (pageY > bottomBorder) {
            draggable.style.top = document.documentElement.offsetHeight - draggable.offsetHeight + "px";
        }
        else {
            draggable.style.top = pageY - shiftY + 'px';
        }
        // adding vertical scroll
        let coor = draggable.getBoundingClientRect();

        if (coor.top <= 0) {
            // console.log("Scroll up")
            window.scrollBy(0, -10);
        } else if (coor.bottom >= document.documentElement.clientHeight) {
            window.scrollBy(0, 10);
        }
    }

    function onMouseMove(event) {
        moveAt(event.pageX, event.pageY);
    }

    // move the draggable on mousemove
    document.addEventListener('mousemove', onMouseMove);

    // drop the badraggablell, remove unneeded handlers
    document.onmouseup = function () {
        document.removeEventListener('mousemove', onMouseMove);
        document.onmouseup = null;
    };
}

document.ondragstart = function () {
    return false;
};