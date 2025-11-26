// --- Animations ---
const containerFade = { 
    hidden: { opacity: 0 }, 
    show: { opacity: 1, transition: { staggerChildren: 0.08 } } 
};
const itemRise = { 
    hidden: { opacity: 0, y: 8 }, 
    show: { opacity: 1, y: 0 } 
};

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};



const staggerContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15 }
  }
};


export {
    containerFade,
    itemRise,
    fadeInUp,
    staggerContainer,
}