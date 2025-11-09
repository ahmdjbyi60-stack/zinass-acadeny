import React from 'react';
import { Link } from 'react-router-dom';
import { ContentItem, Level } from '../types';

interface ContentCardProps {
  item: ContentItem;
}

const levelColorMap: { [key in Level]: string } = {
  [Level.A1]: 'bg-green-100 text-green-800',
  [Level.A2]: 'bg-blue-100 text-blue-800',
  [Level.B1]: 'bg-yellow-100 text-yellow-800',
  [Level.B2]: 'bg-orange-100 text-orange-800',
  [Level.C1]: 'bg-red-100 text-red-800',
  [Level.C2]: 'bg-purple-100 text-purple-800',
};

const ContentCard: React.FC<ContentCardProps> = ({ item }) => {
  const linkTo = item.type === 'Course' ? `/courses/${item.id}` : `/lesson/${item.id}`;

  return (
    <Link to={linkTo} className="block group bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
      <div className="relative">
        <img src={item.thumbnail} alt={item.title} className="w-full h-40 object-cover" />
        <div className="absolute top-2 right-2 px-2 py-1 text-xs font-bold text-white bg-brand-primary rounded-md">{item.type}</div>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className={`px-2 py-1 text-xs font-semibold rounded-full ${levelColorMap[item.level]}`}>
            {item.level}
          </span>
          {item.duration && (
            <span className="text-xs text-brand-gray">{item.duration}</span>
          )}
        </div>
        <h3 className="text-lg font-semibold text-brand-dark group-hover:text-brand-primary transition-colors">{item.title}</h3>
        <p className="text-sm text-brand-gray mt-1 h-10 overflow-hidden">{item.description}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {item.tags.slice(0, 2).map(tag => (
            <span key={tag} className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded-full">{tag}</span>
          ))}
        </div>
      </div>
    </Link>
  );
};

export default ContentCard;
