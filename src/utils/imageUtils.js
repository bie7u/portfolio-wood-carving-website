import { useState, useRef, useEffect } from 'react';

// Hook for lazy loading images
export const useLazyImage = (src, placeholder = '/images/placeholder.jpg') => {
  const [loaded, setLoaded] = useState(false);
  const [inView, setInView] = useState(false);
  const imgRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (inView) {
      const img = new Image();
      img.onload = () => setLoaded(true);
      img.src = src;
    }
  }, [inView, src]);

  return {
    ref: imgRef,
    src: loaded ? src : placeholder,
    loaded,
    inView
  };
};

// Utility for optimizing images based on screen size
export const getOptimizedImageUrl = (originalUrl, width = 400, quality = 80) => {
  // In a real implementation, this would integrate with a CDN like Cloudinary
  // For now, we'll just return the original URL
  // Example: `${originalUrl}?w=${width}&q=${quality}&f=auto`
  return originalUrl;
};

// SEO meta tags utility
export const generateSEOMeta = (title, description, image, url) => {
  return {
    title: `${title} | WoodCraft Portfolio`,
    description,
    openGraph: {
      title,
      description,
      image,
      url,
      type: 'website',
      siteName: 'WoodCraft Portfolio'
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      image
    }
  };
};

// Performance monitoring utility
export const measurePerformance = (name, fn) => {
  return (...args) => {
    const start = performance.now();
    const result = fn(...args);
    const end = performance.now();
    console.log(`${name} took ${end - start} milliseconds`);
    return result;
  };
};