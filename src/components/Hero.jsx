import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Container, Button, fadeInUp, staggerContainer } from '../styles/GlobalStyles';

const HeroSection = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%);
  position: relative;
  overflow: hidden;
`;

const HeroBackground = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: url('/images/workshop-bg.jpg');
  background-size: cover;
  background-position: center;
  opacity: 0.1;
  z-index: 1;
`;

const HeroContent = styled(Container)`
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 40px;
    text-align: center;
  }
`;

const TextContent = styled(motion.div)`
  max-width: 600px;
`;

const Title = styled(motion.h1)`
  font-size: clamp(2.5rem, 6vw, 4rem);
  font-weight: 700;
  line-height: 1.1;
  margin-bottom: 24px;
  color: ${props => props.theme.colors.text};
  
  span {
    color: ${props => props.theme.colors.primary};
    position: relative;
    
    &:after {
      content: '';
      position: absolute;
      bottom: -5px;
      left: 0;
      width: 100%;
      height: 4px;
      background: linear-gradient(90deg, ${props => props.theme.colors.primary}, ${props => props.theme.colors.primaryLight});
      border-radius: 2px;
    }
  }
`;

const Subtitle = styled(motion.p)`
  font-size: 1.3rem;
  line-height: 1.6;
  color: ${props => props.theme.colors.textLight};
  margin-bottom: 32px;
  max-width: 500px;

  @media (max-width: 768px) {
    font-size: 1.1rem;
  }
`;

const CTAContainer = styled(motion.div)`
  display: flex;
  gap: 20px;
  align-items: center;

  @media (max-width: 480px) {
    flex-direction: column;
    width: 100%;
    
    button {
      width: 100%;
      justify-content: center;
    }
  }
`;

const ImageContainer = styled(motion.div)`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const HeroImage = styled.div`
  width: 400px;
  height: 500px;
  background: url('/images/hero-sculpture.jpg') center/cover;
  border-radius: 12px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  position: relative;
  overflow: hidden;

  @media (max-width: 768px) {
    width: 300px;
    height: 400px;
  }

  @media (max-width: 480px) {
    width: 250px;
    height: 350px;
  }

  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(45deg, rgba(139, 69, 19, 0.1), transparent);
  }
`;

const FloatingElement = styled(motion.div)`
  position: absolute;
  width: 60px;
  height: 60px;
  background: white;
  border-radius: 50%;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  
  &.element-1 {
    top: 20%;
    left: -30px;
    color: ${props => props.theme.colors.primary};
  }
  
  &.element-2 {
    bottom: 20%;
    right: -30px;
    color: ${props => props.theme.colors.primaryLight};
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

const Stats = styled(motion.div)`
  display: flex;
  gap: 40px;
  margin-top: 50px;

  @media (max-width: 768px) {
    justify-content: center;
  }

  @media (max-width: 480px) {
    gap: 20px;
  }
`;

const StatItem = styled.div`
  text-align: center;
  
  h3 {
    font-size: 2rem;
    font-weight: 700;
    color: ${props => props.theme.colors.primary};
    margin-bottom: 8px;
  }
  
  p {
    color: ${props => props.theme.colors.textLight};
    font-size: 0.9rem;
    text-transform: uppercase;
    letter-spacing: 1px;
  }
`;

const Hero = () => {
  const scrollToPortfolio = () => {
    document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <HeroSection id="home">
      <HeroBackground />
      <HeroContent>
        <TextContent
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          <Title variants={fadeInUp}>
            Crafting Beauty from <span>Wood</span>
          </Title>
          <Subtitle variants={fadeInUp}>
            Transforming raw timber into timeless art pieces that capture the soul of nature. 
            Each carving tells a unique story through skilled craftsmanship and artistic vision.
          </Subtitle>
          <CTAContainer variants={fadeInUp}>
            <Button onClick={scrollToPortfolio}>
              View Portfolio
            </Button>
            <Button variant="outline" onClick={scrollToContact}>
              Get In Touch
            </Button>
          </CTAContainer>
          <Stats variants={fadeInUp}>
            <StatItem>
              <h3>20+</h3>
              <p>Years Experience</p>
            </StatItem>
            <StatItem>
              <h3>150+</h3>
              <p>Projects Completed</p>
            </StatItem>
            <StatItem>
              <h3>50+</h3>
              <p>Happy Clients</p>
            </StatItem>
          </Stats>
        </TextContent>

        <ImageContainer
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <HeroImage />
          <FloatingElement 
            className="element-1"
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            🪓
          </FloatingElement>
          <FloatingElement 
            className="element-2"
            animate={{ y: [10, -10, 10] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          >
            🌳
          </FloatingElement>
        </ImageContainer>
      </HeroContent>
    </HeroSection>
  );
};

export default Hero;