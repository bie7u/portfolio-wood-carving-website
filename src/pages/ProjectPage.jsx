import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Container, Button, fadeInUp, staggerContainer } from '../styles/GlobalStyles';
import { projects } from '../data/projectsData';
import ThreeDViewer from '../components/ThreeDViewer';

const ProjectPageContainer = styled.div`
  min-height: 100vh;
  padding-top: 100px;
  background: white;
`;

const ProjectHeader = styled(motion.div)`
  background: ${props => props.theme.colors.gray};
  padding: 60px 0;
  margin-bottom: 60px;
`;

const HeaderContent = styled(Container)`
  text-align: center;
`;

const BackButton = styled(Button)`
  margin-bottom: 30px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  
  &:before {
    content: '←';
    font-size: 1.2rem;
  }
`;

const ProjectTitle = styled(motion.h1)`
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 700;
  color: ${props => props.theme.colors.text};
  margin-bottom: 16px;
`;

const ProjectCategory = styled(motion.p)`
  color: ${props => props.theme.colors.primary};
  font-size: 1.2rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 2px;
  margin-bottom: 20px;
`;

const ProjectMeta = styled(motion.div)`
  display: flex;
  justify-content: center;
  gap: 40px;
  margin-top: 30px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 20px;
    align-items: center;
  }
`;

const MetaItem = styled.div`
  text-align: center;
  
  .label {
    color: ${props => props.theme.colors.textLight};
    font-size: 0.9rem;
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 4px;
  }
  
  .value {
    color: ${props => props.theme.colors.text};
    font-weight: 600;
    font-size: 1.1rem;
  }
`;

const ProjectContent = styled(Container)`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  margin-bottom: 80px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 50px;
  }
`;

const ImageSection = styled(motion.div)`
  position: relative;
`;

const MainImage = styled.div`
  width: 100%;
  height: 500px;
  background: url(${props => props.src || '/images/placeholder.jpg'}) center/cover;
  border-radius: 12px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
  position: relative;
  overflow: hidden;

  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(45deg, rgba(139, 69, 19, 0.05), transparent);
  }

  @media (max-width: 768px) {
    height: 400px;
  }
`;

const ThumbnailGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 15px;
`;

const Thumbnail = styled.div`
  width: 100%;
  height: 100px;
  background: url(${props => props.src || '/images/placeholder.jpg'}) center/cover;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 3px solid ${props => props.active ? props.theme.colors.primary : 'transparent'};

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  }
`;

const ViewerButton = styled(Button)`
  width: 100%;
  margin-top: 20px;
  justify-content: center;
  
  &:before {
    content: '🔄';
    margin-right: 8px;
  }
`;

const DetailsSection = styled(motion.div)``;

const Description = styled(motion.p)`
  font-size: 1.2rem;
  line-height: 1.8;
  color: ${props => props.theme.colors.textLight};
  margin-bottom: 40px;
`;

const DetailsGrid = styled(motion.div)`
  display: grid;
  gap: 30px;
`;

const DetailCard = styled.div`
  background: ${props => props.theme.colors.gray};
  padding: 24px;
  border-radius: 8px;
  border-left: 4px solid ${props => props.theme.colors.primary};
  
  h3 {
    font-size: 1.2rem;
    color: ${props => props.theme.colors.text};
    margin-bottom: 12px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  
  p, ul {
    color: ${props => props.theme.colors.textLight};
    line-height: 1.6;
  }
  
  ul {
    list-style: none;
    
    li {
      margin-bottom: 8px;
      position: relative;
      padding-left: 20px;
      
      &:before {
        content: '•';
        color: ${props => props.theme.colors.primary};
        position: absolute;
        left: 0;
        font-weight: bold;
      }
    }
  }
`;

const NotFound = styled(Container)`
  text-align: center;
  padding: 100px 20px;
  
  h1 {
    font-size: 3rem;
    color: ${props => props.theme.colors.text};
    margin-bottom: 20px;
  }
  
  p {
    font-size: 1.2rem;
    color: ${props => props.theme.colors.textLight};
    margin-bottom: 30px;
  }
`;

const RelatedProjects = styled.section`
  background: ${props => props.theme.colors.gray};
  padding: 80px 0;
`;

const RelatedTitle = styled.h2`
  text-align: center;
  font-size: 2rem;
  color: ${props => props.theme.colors.text};
  margin-bottom: 50px;
`;

const RelatedGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
`;

const RelatedCard = styled(Link)`
  background: white;
  border-radius: 8px;
  overflow: hidden;
  text-decoration: none;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  }
`;

const RelatedImage = styled.div`
  width: 100%;
  height: 180px;
  background: url(${props => props.src || '/images/placeholder.jpg'}) center/cover;
`;

const RelatedContent = styled.div`
  padding: 20px;
  
  h4 {
    color: ${props => props.theme.colors.text};
    font-size: 1.1rem;
    margin-bottom: 8px;
  }
  
  p {
    color: ${props => props.theme.colors.textLight};
    font-size: 0.9rem;
  }
`;

const ProjectPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [currentImage, setCurrentImage] = useState(0);
  const [showViewer, setShowViewer] = useState(false);

  useEffect(() => {
    const foundProject = projects.find(p => p.id === parseInt(id));
    setProject(foundProject);
    setCurrentImage(0);
  }, [id]);

  if (!project) {
    return (
      <ProjectPageContainer>
        <NotFound>
          <h1>Project Not Found</h1>
          <p>The project you're looking for doesn't exist or has been moved.</p>
          <Button onClick={() => navigate('/')}>
            Return Home
          </Button>
        </NotFound>
      </ProjectPageContainer>
    );
  }

  const relatedProjects = projects
    .filter(p => p.id !== project.id && p.category === project.category)
    .slice(0, 3);

  return (
    <ProjectPageContainer>
      <ProjectHeader
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        <HeaderContent>
          <motion.div variants={fadeInUp}>
            <BackButton onClick={() => navigate('/')}>
              Back to Portfolio
            </BackButton>
          </motion.div>
          
          <ProjectCategory variants={fadeInUp}>
            {project.category}
          </ProjectCategory>
          
          <ProjectTitle variants={fadeInUp}>
            {project.title}
          </ProjectTitle>
          
          <ProjectMeta variants={fadeInUp}>
            <MetaItem>
              <div className="label">Dimensions</div>
              <div className="value">{project.dimensions}</div>
            </MetaItem>
            <MetaItem>
              <div className="label">Year</div>
              <div className="value">{project.year}</div>
            </MetaItem>
            <MetaItem>
              <div className="label">Materials</div>
              <div className="value">{project.materials.join(', ')}</div>
            </MetaItem>
          </ProjectMeta>
        </HeaderContent>
      </ProjectHeader>

      <ProjectContent>
        <ImageSection
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <MainImage src={project.images[currentImage]} />
          
          <ThumbnailGrid>
            {project.images.map((image, index) => (
              <Thumbnail
                key={index}
                src={image}
                active={currentImage === index}
                onClick={() => setCurrentImage(index)}
              />
            ))}
          </ThumbnailGrid>
          
          {project.has3D && (
            <ViewerButton onClick={() => setShowViewer(true)}>
              View in 3D
            </ViewerButton>
          )}
        </ImageSection>

        <DetailsSection
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          <Description variants={fadeInUp}>
            {project.description}
          </Description>

          <DetailsGrid variants={fadeInUp}>
            <DetailCard>
              <h3>🎨 Materials & Finish</h3>
              <ul>
                {project.materials.map((material, index) => (
                  <li key={index}>{material}</li>
                ))}
              </ul>
            </DetailCard>

            <DetailCard>
              <h3>📏 Specifications</h3>
              <p><strong>Dimensions:</strong> {project.dimensions}</p>
              <p><strong>Year Created:</strong> {project.year}</p>
              <p><strong>Style:</strong> {project.category}</p>
            </DetailCard>

            <DetailCard>
              <h3>🔧 Craftsmanship Details</h3>
              <p>
                This piece showcases traditional woodcarving techniques combined with 
                modern artistic vision. Each detail is hand-carved with precision tools, 
                ensuring unique character and exceptional quality.
              </p>
            </DetailCard>
          </DetailsGrid>
        </DetailsSection>
      </ProjectContent>

      {relatedProjects.length > 0 && (
        <RelatedProjects>
          <Container>
            <RelatedTitle>Related Projects</RelatedTitle>
            <RelatedGrid>
              {relatedProjects.map(relatedProject => (
                <RelatedCard key={relatedProject.id} to={`/project/${relatedProject.id}`}>
                  <RelatedImage src={relatedProject.thumbnail} />
                  <RelatedContent>
                    <h4>{relatedProject.title}</h4>
                    <p>{relatedProject.category}</p>
                  </RelatedContent>
                </RelatedCard>
              ))}
            </RelatedGrid>
          </Container>
        </RelatedProjects>
      )}

      {showViewer && (
        <ThreeDViewer 
          onClose={() => setShowViewer(false)}
        />
      )}
    </ProjectPageContainer>
  );
};

export default ProjectPage;