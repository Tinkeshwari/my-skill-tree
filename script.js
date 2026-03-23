document.querySelectorAll('.node').forEach(node => {
    node.onclick = function() {
        this.classList.toggle('unlocked');
    };
});
