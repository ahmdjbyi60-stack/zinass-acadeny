import React from 'react';
import ContentCard from '../components/ContentCard';
import { PODCASTS_VIDEOS_DATA } from '../constants';

const PodcastsVideos = () => {
    return (
        <div>
            <h1 className="text-4xl font-bold font-serif mb-8">Podcasts & Videos</h1>
            <p className="text-lg text-brand-gray mb-8 max-w-3xl">
                Improve your listening skills with our collection of podcasts and videos designed for German learners at all levels.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {PODCASTS_VIDEOS_DATA.map(item => (
                    <ContentCard key={item.id} item={item} />
                ))}
            </div>
        </div>
    );
};

export default PodcastsVideos;
