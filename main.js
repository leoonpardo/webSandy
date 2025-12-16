const slider = document.getElementById('carrusel')
const total_slider = slider.children.length;
let index = 0
function move_slider() {
    index++;
    slider.style.transition = 'transform 0.5s ease-in-out';
    slider.style.transform = `translateX(-${index * 100}%)`;
    if (index == total_slider - 1) {
        setTimeout(() => {
            slider.style.transition = 'none'
            slider.style.transform = 'translateX(0)';
            index = 0;
        } , 500);
    }
}
setInterval(move_slider, 4000);
