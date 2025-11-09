import React from 'react';
import { Link } from 'react-router-dom';
import { GRAMMAR_NEWS_DATA } from '../constants';
import { ContentItem } from '../types';

const ArticleCard: React.FC<{ item: ContentItem }> = ({ item }) => (
    <Link to={`/lesson/${item.id}`} className="block bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
        <span className="text-sm font-semibold text-brand-primary">{item.type}</span>
        <h3 className="text-xl font-bold mt-1">{item.title}</h3>
        <p className="text-brand-gray mt-2">{item.description}</p>
        <div className="mt-4 text-sm font-semibold text-brand-primary hover:underline">Read More &rarr;</div>
    </Link>
);

const GrammarNews = () => {
    const grammarItems = GRAMMAR_NEWS_DATA.filter(item => item.type === 'Grammar');
    const newsItems = GRAMMAR_NEWS_DATA.filter(item => item.type === 'News');

    return (
        <div>
            <h1 className="text-4xl font-bold font-serif mb-2">News & Grammar</h1>
            <p className="text-lg text-brand-gray mb-12">Sharpen your skills with grammar explainers and practice your reading with news in simple German.</p>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div>
                    <h2 className="text-2xl font-bold font-serif mb-6 border-b pb-2">Grammar Hub</h2>
                    <div className="space-y-6">
                        {grammarItems.map(item => <ArticleCard key={item.id} item={item} />)}
                    </div>
                </div>
                 <div>
                    <h2 className="text-2xl font-bold font-serif mb-6 border-b pb-2">News in Slow German</h2>
                    <div className="space-y-6">
                        {newsItems.map(item => <ArticleCard key={item.id} item={item} />)}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GrammarNews;
