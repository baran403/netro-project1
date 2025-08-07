import type { Project } from "@shared/schema";

// Project data structure for Netro Construction Group
// This file contains static project data that could be used for SEO, caching, or initial data

export const projectCategories = {
  ongoing: 'ongoing',
  completed: 'completed'
} as const;

export const projectTypes = {
  residential: 'residential',
  industrial: 'industrial', 
  commercial: 'commercial'
} as const;

export const projectTypeLabels = {
  residential: 'Konut',
  industrial: 'Endüstriyel',
  commercial: 'Ticari'
} as const;

export const categoryLabels = {
  ongoing: 'Devam Eden',
  completed: 'Biten'
} as const;

// Sample project data structure - this matches the backend storage
export const sampleProjects: Omit<Project, 'id' | 'createdAt'>[] = [
  {
    title: 'Göl Ankara Lüks Villaları',
    slug: 'gol-ankara-luks-villalari',
    description: '21 metrelik geniş bir bulvara sahip olan Göl Ankara, 150.000 m²\'lik bir alana kurulmuş toplamda 85 lüks villadan oluşuyor. Modern mimari anlayışı ile tasarlanan projemizde her villa özel bahçe ve panoramik göl manzarasına sahiptir.',
    location: 'Ankara, Türkiye',
    category: 'ongoing',
    projectType: 'residential',
    images: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3'
    ],
    area: '150.000 m²',
    client: 'Özel Yatırımcı',
    featured: true,
    completionDate: '2024'
  },
  {
    title: 'Tekno Endüstriyel Merkezi',
    slug: 'tekno-endustriyel-merkezi',
    description: 'Modern sanayi merkezimiz çevreci üretim ve nitelikli yapılaşmanın önemini bilerek, yapılarımızı akıllı ve inovatif fikirler ile donatıyoruz. Sürdürülebilir üretim teknolojileri ve enerji verimliliği odaklı tasarım.',
    location: 'İstanbul, Türkiye',
    category: 'completed',
    projectType: 'industrial',
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3',
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3'
    ],
    area: '45.000 m²',
    client: 'Tekno Sanayi A.Ş.',
    featured: true,
    completionDate: '2023'
  }
];

// Helper functions for project data manipulation
export const getProjectTypeLabel = (type: string): string => {
  return projectTypeLabels[type as keyof typeof projectTypeLabels] || type;
};

export const getCategoryLabel = (category: string): string => {
  return categoryLabels[category as keyof typeof categoryLabels] || category;
};

export const getCategoryColor = (category: string): string => {
  return category === 'ongoing' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800';
};

export const formatProjectArea = (area: string | null): string => {
  if (!area) return '';
  return area;
};

export const generateProjectSlug = (title: string): string => {
  return title
    .toLowerCase()
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
};

// Project status helpers
export const isOngoingProject = (project: Project): boolean => {
  return project.category === 'ongoing';
};

export const isCompletedProject = (project: Project): boolean => {
  return project.category === 'completed';
};

export const getProjectProgress = (project: Project): number => {
  // This would typically come from the database or project management system
  if (project.category === 'completed') return 100;
  
  // Sample progress calculation for ongoing projects
  const projectAge = new Date().getFullYear() - 2023; // Assuming project started in 2023
  return Math.min(Math.max(projectAge * 30, 10), 90); // Between 10% and 90% for ongoing
};

// Search and filter helpers
export const filterProjectsByType = (projects: Project[], type: string): Project[] => {
  return projects.filter(project => project.projectType === type);
};

export const filterProjectsByCategory = (projects: Project[], category: string): Project[] => {
  return projects.filter(project => project.category === category);
};

export const searchProjects = (projects: Project[], query: string): Project[] => {
  const lowercaseQuery = query.toLowerCase();
  return projects.filter(project => 
    project.title.toLowerCase().includes(lowercaseQuery) ||
    project.description.toLowerCase().includes(lowercaseQuery) ||
    project.location.toLowerCase().includes(lowercaseQuery)
  );
};

// Project statistics
export const getProjectStats = (projects: Project[]) => {
  return {
    total: projects.length,
    ongoing: projects.filter(p => p.category === 'ongoing').length,
    completed: projects.filter(p => p.category === 'completed').length,
    residential: projects.filter(p => p.projectType === 'residential').length,
    industrial: projects.filter(p => p.projectType === 'industrial').length,
    commercial: projects.filter(p => p.projectType === 'commercial').length,
    featured: projects.filter(p => p.featured).length
  };
};

// SEO helpers for project pages
export const generateProjectMetaTags = (project: Project) => {
  return {
    title: `${project.title} - Netro İnşaat Grubu`,
    description: project.description.substring(0, 160) + '...',
    keywords: [
      project.projectType,
      'inşaat',
      'netro',
      'proje',
      project.location.split(',')[0], // City name
      getCategoryLabel(project.category).toLowerCase()
    ].join(', '),
    ogImage: project.images?.[0] || '',
    canonicalUrl: `/proje/${project.slug}`
  };
};
