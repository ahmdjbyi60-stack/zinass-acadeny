import React from 'react';
import DownloadIcon from '../components/icons/DownloadIcon';

const examsData = [
    { name: 'A1 – Start Deutsch 1', germanTitle: 'Goethe-Institut A1 Übungssatz 01', description: 'نموذج امتحان A1 للمبتدئين.', path: '#' },
    { name: 'A2 – Modellsatz Erwachsene', germanTitle: 'Goethe-Institut A2 Modellsatz', description: 'نموذج امتحان A2 (المستوى التالي).', path: '#' },
    { name: 'B1 – Modell-/Übungssatz Erwachsene', germanTitle: 'Goethe-Institut B1 Modellsatz', description: 'نموذج امتحان B1 للبالغين.', path: '#' },
    { name: 'B2 – Modellsatz Erwachsene', germanTitle: 'Goethe-Institut B2 Modellsatz', description: 'نموذج امتحان B2.', path: '#' },
    { name: 'C1 – Modellsatz', germanTitle: 'Goethe-Institut C1 Modellsatz', description: 'نموذج امتحان C1 للمستوى المتقدم.', path: '#' },
    { name: 'telc A1', germanTitle: 'telc/Goethe Start Deutsch 1 Übungstest', description: 'نموذج اختبار A1 بواسطة telc.', path: '#' },
    { name: 'telc A2', germanTitle: 'Übungstest A2 (Start Deutsch 2)', description: 'اختبار A2.', path: '#' },
    { name: 'telc B1', germanTitle: 'Übungstest telc Deutsch B1', description: 'نموذج اختبار B1.', path: '#' },
    { name: 'telc B2', germanTitle: 'Übungstest telc Deutsch B2', description: 'اختبار B2.', path: '#' },
    { name: 'Zusatzmaterial • Arbeitsblätter A1-C1', germanTitle: 'telc Unterrichtsmaterialien Download-Bereich', description: 'مجموعة أوراق عمل وموارد تعليمية إضافية.', path: '#' },
];

const Exams = () => {
    return (
        <div>
            <h1 className="text-4xl font-bold font-serif mb-4">Prüfungen / الامتحانات</h1>
            <p className="text-lg text-brand-gray mb-12 max-w-3xl">
                At ZINASS Academy, we prepare you for all recognized German language examinations such as TELC, TestDaF, and Goethe-Zertifikat. Below you will find free practice materials and sample exams to help you succeed.
            </p>

            <div className="bg-white shadow-xl rounded-lg overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-brand-light">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-brand-dark uppercase tracking-wider">
                                    Exam / Level
                                </th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-brand-dark uppercase tracking-wider">
                                    Official Title / Description (Arabic)
                                </th>
                                <th scope="col" className="relative px-6 py-3">
                                    <span className="sr-only">Download</span>
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {examsData.map((exam, index) => (
                                <tr key={index} className="hover:bg-gray-50 transition-colors duration-200">
                                    <td className="px-6 py-4">
                                        <div className="text-sm font-medium text-brand-dark whitespace-nowrap">{exam.name}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-sm text-brand-dark">{exam.germanTitle}</div>
                                        <div className="text-sm text-brand-gray italic">{exam.description}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <a href={exam.path} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-brand-primary hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary transition-colors">
                                            <DownloadIcon className="w-5 h-5 mr-2" />
                                            Download
                                        </a>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Exams;