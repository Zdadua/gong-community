const designWidth = 750;

/**
 * 设置根元素字体大小
 */
function setRem() {
    const html = document.documentElement;
    const scale = window.innerWidth / designWidth;

    html.style.fontSize = 16 * scale + 'px';
}

window.addEventListener('resize', setRem);
setRem();
