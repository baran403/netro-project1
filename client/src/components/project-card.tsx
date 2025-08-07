import { Link } from "wouter";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, ArrowRight } from "lucide-react";
import type { Project } from "@shared/schema";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const getCategoryLabel = (category: string) => {
    return category === 'ongoing' ? 'Devam Eden' : 'Biten';
  };

  const getCategoryColor = (category: string) => {
    return category === 'ongoing' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800';
  };

  const getProjectTypeLabel = (type: string) => {
    switch (type) {
      case 'residential': return 'Konut';
      case 'industrial': return 'Endüstriyel';
      case 'commercial': return 'Ticari';
      default: return type;
    }
  };

  return (
    <Card className="project-card bg-white rounded-xl shadow-lg overflow-hidden h-full">
      <div className="relative">
        <img 
          src={project.images?.[0] || 'https://images.unsplash.com/photo-1541976590-713941681591?ixlib=rb-4.0.3'} 
          alt={project.title}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-4 left-4">
          <Badge className={getCategoryColor(project.category)}>
            {getCategoryLabel(project.category)}
          </Badge>
        </div>
        <div className="absolute top-4 right-4">
          <Badge variant="secondary" className="bg-white/90 text-gray-700">
            {getProjectTypeLabel(project.projectType)}
          </Badge>
        </div>
      </div>
      
      <CardContent className="p-6 flex-1">
        <h3 className="text-xl font-poppins font-semibold text-netro-dark mb-2">
          {project.title}
        </h3>
        <p className="text-gray-600 mb-4 line-clamp-3">
          {project.description}
        </p>
        <div className="flex items-center text-sm text-gray-500 mb-2">
          <MapPin className="w-4 h-4 mr-1" />
          {project.location}
        </div>
        {project.area && (
          <div className="text-sm text-gray-500">
            Alan: {project.area}
          </div>
        )}
      </CardContent>
      
      <CardFooter className="p-6 pt-0">
        <Link href={`/proje/${project.slug}`} className="w-full">
          <div className="flex items-center justify-between w-full text-netro-primary hover:text-netro-secondary font-semibold group cursor-pointer">
            <span>Projeyi İncele</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>
      </CardFooter>
    </Card>
  );
}
