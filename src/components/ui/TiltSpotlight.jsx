'use client';

import React, { useRef, useState, useCallback, useEffect } from 'react';
import { motion, useSpring, useTransform, useMotionTemplate } from 'framer-motion';

// Simple cn utility
export function cn(...classes) {
    return classes.filter(Boolean).join(' ');
}

/* ==================== Tilt Component ==================== */
export function Tilt({
    children,
    className,
    style,
    rotationFactor = 15,
    isRevese = false,
    springOptions,
    ...props
}) {
    const ref = useRef(null);

    const x = useSpring(0, springOptions);
    const y = useSpring(0, springOptions);

    const rotateX = useTransform(
        y,
        [-0.5, 0.5],
        isRevese ? [rotationFactor, -rotationFactor] : [-rotationFactor, rotationFactor]
    );
    const rotateY = useTransform(
        x,
        [-0.5, 0.5],
        isRevese ? [-rotationFactor, rotationFactor] : [rotationFactor, -rotationFactor]
    );

    // Use useMotionTemplate to create a reactive transform string
    const transform = useMotionTemplate`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

    const handleMouseMove = (e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        x.set(mouseX / width - 0.5);
        y.set(mouseY / height - 0.5);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            className={className}
            style={{
                transformStyle: 'preserve-3d',
                ...style,
                transform,
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            {...props}
        >
            {children}
        </motion.div>
    );
}

/* ==================== Spotlight Component ==================== */
export function Spotlight({ className, size = 200, springOptions = { bounce: 0 } }) {
    const containerRef = useRef(null);
    const [isHovered, setIsHovered] = useState(false);
    const [parentElement, setParentElement] = useState(null);

    const mouseX = useSpring(0, springOptions);
    const mouseY = useSpring(0, springOptions);

    const spotlightLeft = useTransform(mouseX, (x) => `${x - size / 2}px`);
    const spotlightTop = useTransform(mouseY, (y) => `${y - size / 2}px`);

    useEffect(() => {
        if (containerRef.current) {
            const parent = containerRef.current.parentElement;
            if (parent) {
                parent.style.position = 'relative';
                parent.style.overflow = 'hidden';
                setParentElement(parent);
            }
        }
    }, []);

    const handleMouseMove = useCallback(
        (event) => {
            if (!parentElement) return;
            const { left, top } = parentElement.getBoundingClientRect();
            mouseX.set(event.clientX - left);
            mouseY.set(event.clientY - top);
        },
        [mouseX, mouseY, parentElement]
    );

    useEffect(() => {
        if (!parentElement) return;

        const enter = () => setIsHovered(true);
        const leave = () => setIsHovered(false);

        parentElement.addEventListener('mousemove', handleMouseMove);
        parentElement.addEventListener('mouseenter', enter);
        parentElement.addEventListener('mouseleave', leave);

        return () => {
            parentElement.removeEventListener('mousemove', handleMouseMove);
            parentElement.removeEventListener('mouseenter', enter);
            parentElement.removeEventListener('mouseleave', leave);
        };
    }, [parentElement, handleMouseMove]);

    return (
        <motion.div
            ref={containerRef}
            className={cn(
                'pointer-events-none absolute rounded-full bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops),transparent_80%)] blur-xl transition-opacity duration-200',
                'from-zinc-50 via-zinc-100 to-zinc-200',
                isHovered ? 'opacity-100' : 'opacity-0',
                className
            )}
            style={{
                width: size,
                height: size,
                left: spotlightLeft,
                top: spotlightTop,
            }}
        />
    );
}
