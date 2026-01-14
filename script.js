// Licence CC BY-NC-SA 4.0
// Attribution — You must give appropriate credit.
// NonCommercial — You may not use the material for commercial purposes.

import AttractionCursor from "https://cdn.jsdelivr.net/npm/threejs-components@0.0.26/build/cursors/attraction1.min.js";

console.log('Hello!');


document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('canvas');
  const button1 = document.getElementById('colors-btn');
  

  if (!canvas) {
    console.error('Canvas element with id "canvas" not found!');
    return;
  }
  

  const app = AttractionCursor(canvas, {
    particles: {
      attractionIntensity: 1.7,
      size: 1.5,  
    },
  });
  

  if (button1) {
    button1.addEventListener('click', () => {
      // Проверяем существование свойств перед их использованием
      if (app.particles && app.particles.light1 && app.particles.light2) {
        app.particles.light1.color.set(Math.random() * 0xffffff);
        app.particles.light2.color.set(Math.random() * 0xffffff);
      } else {
        console.warn('Particles or lights not available in app object');
      }
    });
  } else {
    console.warn('Button with id "colors-btn" not found');
  }
});
