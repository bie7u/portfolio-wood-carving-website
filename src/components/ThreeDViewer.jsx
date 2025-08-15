import { useState, useEffect, useCallback } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';

const ViewerOverlay = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.9);
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`;

const ViewerContainer = styled(motion.div)`
  background: white;
  border-radius: 12px;
  width: 90%;
  max-width: 1000px;
  height: 80vh;
  max-height: 700px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
`;

const ViewerHeader = styled.div`
  background: ${props => props.theme.colors.primary};
  color: white;
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const ViewerTitle = styled.h3`
  font-size: 1.4rem;
  font-weight: 600;
  margin: 0;
`;

const CloseButton = styled.button`
  background: rgba(255, 255, 255, 0.2);
  border: none;
  color: white;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.3);
    transform: scale(1.1);
  }
`;

const ViewerContent = styled.div`
  height: calc(100% - 80px);
  position: relative;
  background: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const PlaceholderContent = styled.div`
  text-align: center;
  color: ${props => props.theme.colors.textLight};
  
  .icon {
    font-size: 4rem;
    margin-bottom: 20px;
    display: block;
  }
  
  h4 {
    font-size: 1.5rem;
    margin-bottom: 16px;
    color: ${props => props.theme.colors.text};
  }
  
  p {
    font-size: 1.1rem;
    line-height: 1.6;
    max-width: 500px;
    margin: 0 auto 30px;
  }
`;

const ViewerControls = styled.div`
  position: absolute;
  bottom: 20px;
  left: 20px;
  right: 20px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 8px;
  padding: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);

  @media (max-width: 600px) {
    flex-direction: column;
    gap: 12px;
  }
`;

const ControlGroup = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`;

const ControlButton = styled.button`
  background: ${props => props.active ? props.theme.colors.primary : 'white'};
  color: ${props => props.active ? 'white' : props.theme.colors.text};
  border: 2px solid ${props => props.theme.colors.primary};
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 6px;

  &:hover {
    background: ${props => props.theme.colors.primary};
    color: white;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const LoadingSpinner = styled.div`
  width: 50px;
  height: 50px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid ${props => props.theme.colors.primary};
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 20px;

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const FeatureList = styled.ul`
  text-align: left;
  margin: 20px 0;
  color: ${props => props.theme.colors.textLight};
  
  li {
    margin-bottom: 8px;
    position: relative;
    padding-left: 20px;
    
    &:before {
      content: '✓';
      color: ${props => props.theme.colors.primary};
      position: absolute;
      left: 0;
      font-weight: bold;
    }
  }
`;

const ThreeDViewer = ({ onClose }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState('rotate');
  const [autoRotate, setAutoRotate] = useState(true);

  useEffect(() => {
    // Simulate loading time for 3D model
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleKeyPress = useCallback((e) => {
    if (e.key === 'Escape') {
      onClose();
    }
  }, [onClose]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyPress);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyPress);
      document.body.style.overflow = 'unset';
    };
  }, [handleKeyPress]);

  return (
    <AnimatePresence>
      <ViewerOverlay
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <ViewerContainer
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
        >
          <ViewerHeader>
            <ViewerTitle>3D Model Viewer</ViewerTitle>
            <CloseButton onClick={onClose}>×</CloseButton>
          </ViewerHeader>

          <ViewerContent>
            {isLoading ? (
              <PlaceholderContent>
                <LoadingSpinner />
                <h4>Loading 3D Model...</h4>
                <p>Preparing immersive 360° view of this woodcarving piece.</p>
              </PlaceholderContent>
            ) : (
              <PlaceholderContent>
                <span className="icon">🎯</span>
                <h4>Interactive 3D Model</h4>
                <p>
                  This would display a fully interactive 3D model of the woodcarving piece. 
                  Users can rotate, zoom, and examine every detail from all angles.
                </p>
                <FeatureList>
                  <li>360° rotation with mouse/touch controls</li>
                  <li>Zoom in to see fine detail work</li>
                  <li>High-resolution texture mapping</li>
                  <li>Multiple lighting modes</li>
                  <li>Material property visualization</li>
                </FeatureList>
                <p style={{ fontSize: '0.9rem', fontStyle: 'italic' }}>
                  Note: In a production environment, this would integrate with a 3D modeling 
                  library like Three.js or Babylon.js to render actual 3D models.
                </p>
              </PlaceholderContent>
            )}

            <ViewerControls>
              <ControlGroup>
                <ControlButton 
                  active={viewMode === 'rotate'} 
                  onClick={() => setViewMode('rotate')}
                >
                  🔄 Rotate
                </ControlButton>
                <ControlButton 
                  active={viewMode === 'pan'} 
                  onClick={() => setViewMode('pan')}
                >
                  ✋ Pan
                </ControlButton>
                <ControlButton 
                  active={viewMode === 'zoom'} 
                  onClick={() => setViewMode('zoom')}
                >
                  🔍 Zoom
                </ControlButton>
              </ControlGroup>

              <ControlGroup>
                <ControlButton 
                  active={autoRotate} 
                  onClick={() => setAutoRotate(!autoRotate)}
                >
                  {autoRotate ? '⏸️' : '▶️'} Auto-Rotate
                </ControlButton>
                <ControlButton onClick={() => {}}>
                  🏠 Reset View
                </ControlButton>
                <ControlButton onClick={() => {}}>
                  📷 Screenshot
                </ControlButton>
              </ControlGroup>
            </ViewerControls>
          </ViewerContent>
        </ViewerContainer>
      </ViewerOverlay>
    </AnimatePresence>
  );
};

export default ThreeDViewer;