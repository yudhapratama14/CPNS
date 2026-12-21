/* === script#4 === */
if(window.ResizeObserver){window.ResizeObserver=class extends ResizeObserver{constructor(f){super(function(e,o){requestAnimationFrame(function(){f(e,o)})})}}}
;
