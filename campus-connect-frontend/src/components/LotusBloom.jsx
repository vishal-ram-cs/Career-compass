import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LotusBloom = ({ alumni, onSelect }) => {
    const [activeIndex, setActiveIndex] = useState(0);

    const handleSelect = (index) => {
        setActiveIndex(index);
        if (onSelect) onSelect(alumni[index]);
    };

    return (
        <div className="relative w-full h-[500px] flex items-center justify-center" style={{ perspective: '1000px' }}>
            <div className="relative w-[280px] h-[380px]">
                {alumni.map((item, i) => {
                    const diff = i - activeIndex;
                    const isActive = i === activeIndex;

                    // Lotus Bloom Math
                    const rotation = diff * 20;
                    const translateX = diff * 70;
                    const translateY = Math.abs(diff) * 20;
                    const scale = isActive ? 1.1 : 0.85;
                    const zIndex = 50 - Math.abs(diff);
                    const opacity = Math.abs(diff) > 2 ? 0.3 : 1; // Fade distant "petals"

                    return (
                        <motion.div
                            key={item.id || i}
                            onClick={() => handleSelect(i)}
                            initial={false}
                            animate={{
                                x: translateX,
                                y: translateY,
                                rotate: rotation,
                                scale: scale,
                                zIndex: zIndex,
                                opacity: opacity,
                            }}
                            transition={{
                                type: "spring",
                                stiffness: 200,
                                damping: 30,
                                mass: 1
                            }}
                            className={`absolute inset-0 cursor-pointer origin-bottom ${isActive ? 'z-50' : ''}`}
                            style={{
                                filter: isActive ? 'none' : 'grayscale(100%) brightness(0.6)',
                            }}
                        >
                            <div className="w-full h-full rounded-3xl overflow-hidden border-4 border-white/10 glass-morphism shadow-2xl group">
                                <img
                                    src={item.photo}
                                    alt={item.name}
                                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent opacity-60" />

                                {isActive && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="absolute bottom-6 left-6 right-6"
                                    >
                                        <div className="bg-accent text-[#09090B] px-2 py-0.5 rounded text-[10px] font-black tracking-widest inline-block uppercase mb-2">
                                            {item.company}
                                        </div>
                                        <h3 className="text-xl font-black font-heading tracking-tighter text-white leading-none uppercase">
                                            {item.name}
                                        </h3>
                                    </motion.div>
                                )}
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
};

export default LotusBloom;
