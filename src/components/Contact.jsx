import { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Container, Section, Button, fadeInUp, staggerContainer } from '../styles/GlobalStyles';

const ContactSection = styled(Section)`
  background: white;
`;

const ContactContent = styled(Container)`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: flex-start;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 50px;
  }
`;

const ContactInfo = styled(motion.div)`
  @media (max-width: 768px) {
    order: 1;
  }
`;

const ContactForm = styled(motion.div)`
  @media (max-width: 768px) {
    order: 0;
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

const ContactDescription = styled(motion.p)`
  font-size: 1.1rem;
  line-height: 1.8;
  color: ${props => props.theme.colors.textLight};
  margin-bottom: 40px;
`;

const ContactMethod = styled(motion.div)`
  display: flex;
  align-items: flex-start;
  gap: 20px;
  margin-bottom: 30px;
  padding: 20px;
  background: ${props => props.theme.colors.gray};
  border-radius: 8px;
  transition: all 0.3s ease;

  &:hover {
    background: ${props => props.theme.colors.border};
    transform: translateY(-2px);
  }
`;

const ContactIcon = styled.div`
  width: 50px;
  height: 50px;
  background: ${props => props.theme.colors.primary};
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  flex-shrink: 0;
`;

const ContactDetails = styled.div`
  flex: 1;
  
  h4 {
    font-size: 1.1rem;
    font-weight: 600;
    color: ${props => props.theme.colors.text};
    margin-bottom: 8px;
  }
  
  p {
    color: ${props => props.theme.colors.textLight};
    line-height: 1.6;
  }
  
  a {
    color: ${props => props.theme.colors.primary};
    text-decoration: none;
    
    &:hover {
      text-decoration: underline;
    }
  }
`;

const Form = styled.form`
  background: ${props => props.theme.colors.gray};
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);

  @media (max-width: 480px) {
    padding: 30px 20px;
  }
`;

const FormTitle = styled(motion.h3)`
  font-size: 1.8rem;
  font-weight: 600;
  color: ${props => props.theme.colors.text};
  margin-bottom: 24px;
  text-align: center;
`;

const FormGroup = styled(motion.div)`
  margin-bottom: 24px;
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`;

const Label = styled.label`
  display: block;
  font-weight: 500;
  color: ${props => props.theme.colors.text};
  margin-bottom: 8px;
  font-size: 0.95rem;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px 16px;
  border: 2px solid transparent;
  background: white;
  border-radius: 6px;
  font-size: 1rem;
  font-family: inherit;
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(139, 69, 19, 0.1);
  }
  
  &::placeholder {
    color: #999;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 12px 16px;
  border: 2px solid transparent;
  background: white;
  border-radius: 6px;
  font-size: 1rem;
  font-family: inherit;
  resize: vertical;
  min-height: 120px;
  transition: all 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: ${props => props.theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(139, 69, 19, 0.1);
  }
  
  &::placeholder {
    color: #999;
  }
`;

const SubmitButton = styled(Button)`
  width: 100%;
  justify-content: center;
  padding: 14px 30px;
  font-size: 1.1rem;
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
    
    &:hover {
      transform: none;
      box-shadow: none;
    }
  }
`;

const SuccessMessage = styled(motion.div)`
  background: #d4edda;
  color: #155724;
  padding: 16px;
  border-radius: 6px;
  margin-bottom: 20px;
  text-align: center;
  border: 1px solid #c3e6cb;
`;

const SocialLinks = styled(motion.div)`
  display: flex;
  gap: 20px;
  margin-top: 40px;
  justify-content: center;

  @media (max-width: 768px) {
    margin-top: 30px;
  }
`;

const SocialLink = styled.a`
  width: 50px;
  height: 50px;
  background: ${props => props.theme.colors.primary};
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  text-decoration: none;
  transition: all 0.3s ease;
  
  &:hover {
    background: ${props => props.theme.colors.primaryLight};
    transform: translateY(-3px);
    box-shadow: 0 6px 20px rgba(139, 69, 19, 0.3);
  }
`;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Hide success message after 5 seconds
      setTimeout(() => setShowSuccess(false), 5000);
    }, 1500);
  };

  return (
    <ContactSection id="contact" ref={ref}>
      <ContactContent>
        <ContactInfo
          variants={staggerContainer}
          initial="initial"
          animate={inView ? "animate" : "initial"}
        >
          <SectionTitle variants={fadeInUp}>
            Get In Touch
          </SectionTitle>
          
          <ContactDescription variants={fadeInUp}>
            Ready to commission a custom piece or have questions about my work? 
            I'd love to hear from you. Let's discuss how we can bring your vision to life through the art of woodcarving.
          </ContactDescription>

          <ContactMethod variants={fadeInUp}>
            <ContactIcon>📧</ContactIcon>
            <ContactDetails>
              <h4>Email</h4>
              <p>
                <a href="mailto:info@woodcraft.com">info@woodcraft.com</a><br />
                I typically respond within 24 hours
              </p>
            </ContactDetails>
          </ContactMethod>

          <ContactMethod variants={fadeInUp}>
            <ContactIcon>📞</ContactIcon>
            <ContactDetails>
              <h4>Phone</h4>
              <p>
                <a href="tel:+1234567890">+1 (234) 567-890</a><br />
                Available Monday - Friday, 9 AM - 6 PM
              </p>
            </ContactDetails>
          </ContactMethod>

          <ContactMethod variants={fadeInUp}>
            <ContactIcon>📍</ContactIcon>
            <ContactDetails>
              <h4>Studio Visit</h4>
              <p>
                123 Artisan Lane<br />
                Woodcraft City, WC 12345<br />
                By appointment only
              </p>
            </ContactDetails>
          </ContactMethod>

          <SocialLinks variants={fadeInUp}>
            <SocialLink href="#" target="_blank" rel="noopener noreferrer">
              📘
            </SocialLink>
            <SocialLink href="#" target="_blank" rel="noopener noreferrer">
              📷
            </SocialLink>
            <SocialLink href="#" target="_blank" rel="noopener noreferrer">
              🐦
            </SocialLink>
            <SocialLink href="#" target="_blank" rel="noopener noreferrer">
              📌
            </SocialLink>
          </SocialLinks>
        </ContactInfo>

        <ContactForm
          initial={{ opacity: 0, x: 100 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Form onSubmit={handleSubmit}>
            <FormTitle
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Send a Message
            </FormTitle>

            {showSuccess && (
              <SuccessMessage
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                Thank you for your message! I'll get back to you soon.
              </SuccessMessage>
            )}

            <FormGroup
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <FormRow>
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your.email@example.com"
                    required
                  />
                </div>
              </FormRow>
            </FormGroup>

            <FormGroup
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Label htmlFor="subject">Subject</Label>
              <Input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="What's this about?"
              />
            </FormGroup>

            <FormGroup
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Label htmlFor="message">Message *</Label>
              <TextArea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Tell me about your project or question..."
                required
              />
            </FormGroup>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <SubmitButton type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </SubmitButton>
            </motion.div>
          </Form>
        </ContactForm>
      </ContactContent>
    </ContactSection>
  );
};

export default Contact;