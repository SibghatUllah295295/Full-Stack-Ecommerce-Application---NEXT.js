'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

interface Slide {
    url: string;
    title?: string;
    description?: string;
}

const ImageSlider = ({ slides }: { slides: Slide[] }) => {
    const autoSlideInterval = 5000;
    const [currentIndex, setCurrentIndex] = useState(0);
    const [animationType, setAnimationType] = useState<'fade' | 'flip' | 'morph'>('morph');

    // Animation variants (unchanged)
    const fadeVariants = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: {
                duration: 1.2,
                ease: [0.16, 1, 0.3, 1]
            }
        },
        exit: {
            opacity: 0,
            scale: 1.2,
            transition: {
                duration: 0.8,
                ease: [0.7, 0, 0.84, 0]
            }
        }
    };

    const flipVariants = {
        hidden: { rotateY: 90, opacity: 0 },
        visible: {
            rotateY: 0,
            opacity: 1,
            transition: {
                duration: 1,
                ease: "backOut"
            }
        },
        exit: {
            rotateY: -90,
            opacity: 0,
            transition: {
                duration: 0.8,
                ease: "backIn"
            }
        }
    };

    const morphVariants = {
        hidden: {
            clipPath: 'polygon(0 0, 0 0, 0 100%, 0% 100%)',
            opacity: 0
        },
        visible: {
            clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)',
            opacity: 1,
            transition: {
                duration: 1.5,
                ease: [0.16, 1, 0.3, 1]
            }
        },
        exit: {
            clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)',
            opacity: 0,
            transition: {
                duration: 1.2,
                ease: [0.7, 0, 0.84, 0]
            }
        }
    };

    // Auto-advance slides
    const animationSequence: ('fade' | 'flip' | 'morph')[] = ['fade', 'flip', 'morph'];

    useEffect(() => {
        if (autoSlideInterval <= 0) return;

        const interval = setInterval(() => {
            setCurrentIndex(prevIndex => {
                const nextIndex = (prevIndex + 1) % slides.length;
                const nextAnimation = animationSequence[nextIndex % animationSequence.length];
                setAnimationType(nextAnimation);
                return nextIndex;
            });
        }, autoSlideInterval);

        return () => clearInterval(interval);
    }, [slides.length]);

    const goToPrevious = () => {
        setCurrentIndex(prev => (prev - 1 + slides.length) % slides.length);
    };

    const goToNext = () => {
        setCurrentIndex(prev => (prev + 1) % slides.length);
    };

    const goToSlide = (index: number) => {
        setCurrentIndex(index);
    };

    const getVariants = () => {
        switch (animationType) {
            case 'fade': return fadeVariants;
            case 'flip': return flipVariants;
            case 'morph': return morphVariants;
            default: return fadeVariants;
        }
    };

    return (
        <div className='flex justify-center items-center'>
            {/* Responsive container with aspect ratio */}
            <div className="relative w-full max-w-[100vw] h-[30vh] sm:h-[50vh] md:h-[30rem] overflow-hidden group">
                {/* Animation Type Selector - hidden on mobile */}
                <div className="absolute top-4 right-4 z-20 gap-2 hidden sm:flex">
                    {['fade', 'flip', 'morph'].map(type => (
                        <button
                            key={type}
                            onClick={() => setAnimationType(type as any)}
                            className={`px-3 py-1 rounded-full text-xs ${animationType === type
                                ? 'bg-black text-white'
                                : 'bg-white/80 text-black'}`}
                        >
                            {type}
                        </button>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentIndex}
                        variants={getVariants()}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="absolute inset-0"
                    >
                        <Image
                            src={slides[currentIndex].url}
                            alt={slides[currentIndex].title || ''}
                            fill
                            className="object-fit" // Ensure image covers container
                            priority={currentIndex === 0}
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw" // Responsive sizes
                        />

                        {/* Animated Slide Text - responsive text sizes */}
                        {slides[currentIndex].title && (
                            <motion.div
                                initial={{ y: 50, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.5, duration: 0.8 }}
                                className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 md:p-6 text-white"
                            >
                                <h2 className="text-xl md:text-2xl font-bold">{slides[currentIndex].title}</h2>
                                {slides[currentIndex].description && (
                                    <p className="mt-1 md:mt-2 text-sm md:text-base">{slides[currentIndex].description}</p>
                                )}
                            </motion.div>
                        )}
                    </motion.div>
                </AnimatePresence>

                {/* Navigation Arrows - smaller on mobile */}
                <button
                    onClick={goToPrevious}
                    className="absolute left-2 md:left-4 top-1/2 z-10 -translate-y-1/2 bg-black/30 text-white p-2 md:p-3 rounded-full hover:bg-black/50 transition-all"
                    aria-label="Previous slide"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 md:h-6 md:w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>

                <button
                    onClick={goToNext}
                    className="absolute right-2 md:right-4 top-1/2 z-10 -translate-y-1/2 bg-black/30 text-white p-2 md:p-3 rounded-full hover:bg-black/50 transition-all"
                    aria-label="Next slide"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 md:h-6 md:w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>

                {/* Animated Dots Indicator - smaller on mobile */}
                <div className="absolute bottom-2 md:bottom-4 left-1/2 -translate-x-1/2 flex space-x-1 md:space-x-2 z-10">
                    {slides.map((_, index) => (
                        <motion.button
                            key={index}
                            onClick={() => goToSlide(index)}
                            initial={{ scale: 0.8 }}
                            animate={{
                                scale: index === currentIndex ? 1.2 : 0.8,
                                backgroundColor: index === currentIndex ? 'rgba(255,255,255,1)' : 'rgba(255,255,255,0.5)'
                            }}
                            transition={{ type: 'spring', stiffness: 500 }}
                            className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-white/50"
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ImageSlider;