import { ReactNode } from "react";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import { Badge } from "@/components/ui/badge";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface ContextBarProps {
  breadcrumbs: BreadcrumbItem[];
  title?: string;
  subtitle?: string;
  badges?: string[];
  actions?: ReactNode;
}

export function ContextBar({ 
  breadcrumbs, 
  title, 
  subtitle, 
  badges = [], 
  actions 
}: ContextBarProps) {
  return (
    <div className="bg-slate-800 text-white px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <Breadcrumb className="mb-2">
            <BreadcrumbList>
              {breadcrumbs.map((item, index) => (
                <div key={index} className="flex items-center">
                  <BreadcrumbItem>
                    {item.href ? (
                      <BreadcrumbLink 
                        href={item.href}
                        className="text-slate-300 hover:text-white"
                      >
                        {item.label}
                      </BreadcrumbLink>
                    ) : (
                      <BreadcrumbPage className="text-white">
                        {item.label}
                      </BreadcrumbPage>
                    )}
                  </BreadcrumbItem>
                  {index < breadcrumbs.length - 1 && (
                    <BreadcrumbSeparator className="text-slate-400" />
                  )}
                </div>
              ))}
            </BreadcrumbList>
          </Breadcrumb>
          
          {title && (
            <div className="flex items-center space-x-3">
              <h1 className="text-xl font-semibold">{title}</h1>
              {badges.map((badge, index) => (
                <Badge 
                  key={index} 
                  variant="secondary"
                  className="bg-amber-500 text-slate-900 hover:bg-amber-600"
                >
                  {badge}
                </Badge>
              ))}
            </div>
          )}
          
          {subtitle && (
            <p className="text-slate-300 text-sm mt-1">{subtitle}</p>
          )}
        </div>
        
        {actions && (
          <div className="flex items-center space-x-2">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}