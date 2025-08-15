import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Container, Section, fadeInUp, staggerContainer } from '../styles/GlobalStyles';
import { artistInfo } from '../data/projectsData';

const AboutSection = styled(Section)`
  background: white;
`;

const AboutContent = styled(Container)`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 50px;
  }
`;

const ImageContainer = styled(motion.div)`
  position: relative;
  display: flex;
  justify-content: center;
`;

const ArtistImage = styled.div`
  width: 400px;
  height: 500px;
  background: url('/images/artist-at-work.jpg') center/cover;
  border-radius: 12px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  position: relative;
  overflow: hidden;

  @media (max-width: 768px) {
    width: 350px;
    height: 450px;
    margin: 0 auto;
  }

  @media (max-width: 480px) {
    width: 300px;
    height: 400px;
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

const ImageOverlay = styled.div`
  position: absolute;
  bottom: 20px;
  left: 20px;
  right: 20px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  padding: 20px;
  border-radius: 8px;
  text-align: center;

  h4 {
    font-size: 1.2rem;
    color: ${props => props.theme.colors.primary};
    margin-bottom: 8px;
  }

  p {
    color: ${props => props.theme.colors.textLight};
    font-size: 0.9rem;
  }
`;

const TextContent = styled(motion.div)`
  max-width: 600px;

  @media (max-width: 768px) {
    order: -1;
  }
`;

const SectionTitle = styled(motion.h2)`
  font-size: 2.5rem;
  font-weight: 700;
  color: ${props => props.theme.colors.text};
  margin-bottom: 24px;
  position: relative;
  
  &:after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 0;
    width: 60px;
    height: 4px;
    background: ${props => props.theme.colors.primary};
    border-radius: 2px;
  }

  @media (max-width: 768px) {
    text-align: center;
    
    &:after {
      left: 50%;
      transform: translateX(-50%);
    }
  }
`;

const Bio = styled(motion.p)`
  font-size: 1.1rem;
  line-height: 1.8;
  color: ${props => props.theme.colors.textLight};
  margin-bottom: 32px;
`;

const SpecialtiesContainer = styled(motion.div)`
  margin-bottom: 32px;
`;

const SpecialtiesTitle = styled.h3`
  font-size: 1.3rem;
  color: ${props => props.theme.colors.text};
  margin-bottom: 16px;
`;

const SpecialtiesList = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 12px;
`;

const SpecialtyItem = styled.li`
  display: flex;
  align-items: center;
  gap: 12px;
  color: ${props => props.theme.colors.textLight};
  
  &:before {
    content: '🪚';
    font-size: 1.2rem;
  }
`;

const AwardsContainer = styled(motion.div)`
  background: ${props => props.theme.colors.gray};
  padding: 24px;
  border-radius: 8px;
  border-left: 4px solid ${props => props.theme.colors.primary};
`;

const AwardsTitle = styled.h3`
  font-size: 1.3rem;
  color: ${props => props.theme.colors.text};
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  
  &:before {
    content: '🏆';
    font-size: 1.2rem;
  }
`;

const AwardsList = styled.ul`
  list-style: none;
`;

const AwardItem = styled.li`
  color: ${props => props.theme.colors.textLight};
  margin-bottom: 8px;
  position: relative;
  padding-left: 20px;
  
  &:before {
    content: '•';
    color: ${props => props.theme.colors.primary};
    position: absolute;
    left: 0;
    font-size: 1.2rem;
  }
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const Quote = styled(motion.blockquote)`
  font-style: italic;
  font-size: 1.2rem;
  color: ${props => props.theme.colors.primary};
  line-height: 1.6;
  position: relative;
  padding: 20px 0;
  margin: 32px 0;
  
  &:before {
    content: '"';
    font-size: 3rem;
    color: ${props => props.theme.colors.secondary};
    position: absolute;
    top: -10px;
    left: -10px;
    font-family: serif;
  }
  
  &:after {
    content: '"';
    font-size: 3rem;
    color: ${props => props.theme.colors.secondary};
    position: absolute;
    bottom: -40px;
    right: -10px;
    font-family: serif;
  }
`;

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <AboutSection id="about" ref={ref}>
      <AboutContent>
        <ImageContainer
          initial={{ opacity: 0, x: -100 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <ArtistImage>
            <ImageOverlay>
              <h4>{artistInfo.experience}</h4>
              <p>of dedicated craftsmanship</p>
            </ImageOverlay>
          </ArtistImage>
        </ImageContainer>

        <TextContent
          variants={staggerContainer}
          initial="initial"
          animate={inView ? "animate" : "initial"}
        >
          <SectionTitle variants={fadeInUp}>
            Meet the Artist
          </SectionTitle>
          
          <Bio variants={fadeInUp}>
            {artistInfo.bio}
          </Bio>

          <Quote variants={fadeInUp}>
            {artistInfo.philosophy}
          </Quote>

          <SpecialtiesContainer variants={fadeInUp}>
            <SpecialtiesTitle>Specialties</SpecialtiesTitle>
            <SpecialtiesList>
              {artistInfo.specialties.map((specialty, index) => (
                <SpecialtyItem key={index}>
                  {specialty}
                </SpecialtyItem>
              ))}
            </SpecialtiesList>
          </SpecialtiesContainer>

          <AwardsContainer variants={fadeInUp}>
            <AwardsTitle>Recognition & Awards</AwardsTitle>
            <AwardsList>
              {artistInfo.awards.map((award, index) => (
                <AwardItem key={index}>
                  {award}
                </AwardItem>
              ))}
            </AwardsList>
          </AwardsContainer>
        </TextContent>
      </AboutContent>
    </AboutSection>
  );
};

export default About;