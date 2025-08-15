// Project management utilities for easy content updates

export const createProject = (projectData) => {
  const {
    title,
    category,
    description,
    images = [],
    materials = [],
    dimensions,
    year,
    featured = false,
    has3D = false
  } = projectData;

  // Generate ID based on timestamp and title
  const id = Date.now() + Math.random().toString(36).substr(2, 9);
  
  // Generate thumbnail from first image
  const thumbnail = images.length > 0 ? images[0] : '/images/placeholder.jpg';

  return {
    id,
    title,
    category,
    description,
    images,
    has3D,
    materials,
    dimensions,
    year,
    featured,
    thumbnail
  };
};

export const validateProject = (project) => {
  const errors = [];

  if (!project.title || project.title.trim() === '') {
    errors.push('Title is required');
  }

  if (!project.category || project.category.trim() === '') {
    errors.push('Category is required');
  }

  if (!project.description || project.description.trim() === '') {
    errors.push('Description is required');
  }

  if (!project.year || isNaN(project.year)) {
    errors.push('Valid year is required');
  }

  if (!project.dimensions || project.dimensions.trim() === '') {
    errors.push('Dimensions are required');
  }

  if (!Array.isArray(project.materials) || project.materials.length === 0) {
    errors.push('At least one material is required');
  }

  if (!Array.isArray(project.images) || project.images.length === 0) {
    errors.push('At least one image is required');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

export const projectTemplate = {
  title: '',
  category: 'Wildlife Sculptures', // Default category
  description: '',
  images: [],
  materials: [],
  dimensions: '',
  year: new Date().getFullYear(),
  featured: false,
  has3D: false
};

// Utility to add a new project to the existing projects array
export const addProjectToCollection = (projects, newProject) => {
  const validation = validateProject(newProject);
  
  if (!validation.isValid) {
    throw new Error(`Project validation failed: ${validation.errors.join(', ')}`);
  }

  const project = createProject(newProject);
  return [...projects, project];
};

// Utility to update an existing project
export const updateProject = (projects, projectId, updates) => {
  return projects.map(project => 
    project.id === projectId 
      ? { ...project, ...updates }
      : project
  );
};

// Utility to remove a project
export const removeProject = (projects, projectId) => {
  return projects.filter(project => project.id !== projectId);
};

// Utility to get projects by category
export const getProjectsByCategory = (projects, category) => {
  if (category === 'All') return projects;
  return projects.filter(project => project.category === category);
};

// Utility to get featured projects
export const getFeaturedProjects = (projects, limit = 3) => {
  return projects.filter(project => project.featured).slice(0, limit);
};

// Example usage:
/*
const newProject = {
  title: "Majestic Wolf",
  category: "Wildlife Sculptures",
  description: "A powerful wolf sculpture showcasing strength and wisdom.",
  images: ["/images/wolf-main.jpg", "/images/wolf-detail.jpg"],
  materials: ["Pine Wood", "Dark Stain"],
  dimensions: "20\" H x 16\" W x 10\" D",
  year: 2024,
  featured: true,
  has3D: true
};

try {
  const updatedProjects = addProjectToCollection(existingProjects, newProject);
  console.log('Project added successfully!');
} catch (error) {
  console.error('Failed to add project:', error.message);
}
*/