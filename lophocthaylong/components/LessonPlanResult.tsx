import React from 'react';
import { LessonPlan } from '../types';

interface LessonPlanResultProps {
    data: LessonPlan;
}

const LessonPlanResult: React.FC<LessonPlanResultProps> = ({ data }) => {
    const handleCopy = () => {
        const content = JSON.stringify(data, null, 2);
        navigator.clipboard.writeText(content);
        alert('Đã sao chép nội dung JSON!');
    };

    return (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 space-y-6">
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                        {data.title}
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">
                        Lớp {data.grade} • KHBD theo Công văn 5512
                    </p>
                </div>
                <button
                    onClick={handleCopy}
                    className="text-sm px-3 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded text-slate-600 dark:text-slate-300 transition"
                >
                    Sao chép JSON
                </button>
            </div>

            <div className="space-y-6">
                {/* I. MỤC TIÊU */}
                <div>
                    <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-3 border-b border-slate-200 dark:border-slate-700 pb-2">
                        I. MỤC TIÊU
                    </h4>
                    <div className="grid grid-cols-1 gap-4 text-slate-700 dark:text-slate-300">
                        <div>
                            <span className="font-semibold text-slate-900 dark:text-slate-100">1. Kiến thức: </span>
                            {data.objectives.knowledge}
                        </div>
                        <div>
                            <span className="font-semibold text-slate-900 dark:text-slate-100">2. Năng lực: </span>
                            {data.objectives.competence}
                        </div>
                        <div>
                            <span className="font-semibold text-slate-900 dark:text-slate-100">3. Phẩm chất: </span>
                            {data.objectives.quality}
                        </div>
                    </div>
                </div>

                {/* II. THIẾT BỊ DẠY HỌC */}
                <div>
                    <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-3 border-b border-slate-200 dark:border-slate-700 pb-2">
                        II. THIẾT BỊ DẠY HỌC & HỌC LIỆU
                    </h4>
                    <p className="text-slate-700 dark:text-slate-300">{data.equipment}</p>
                </div>

                {/* III. TIẾN TRÌNH DẠY HỌC */}
                <div>
                    <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-4 border-b border-slate-200 dark:border-slate-700 pb-2">
                        III. TIẾN TRÌNH DẠY HỌC
                    </h4>

                    <div className="space-y-6">
                        {data.activities.map((activity, index) => (
                            <div key={index} className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
                                <div className="bg-slate-50 dark:bg-slate-800 p-3 font-bold text-slate-700 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700">
                                    {activity.name}
                                </div>
                                <div className="p-4 space-y-3 text-slate-700 dark:text-slate-300 text-sm">
                                    <div>
                                        <strong className="block text-slate-900 dark:text-slate-100 mb-1">a) Mục tiêu:</strong>
                                        {activity.objective}
                                    </div>
                                    <div>
                                        <strong className="block text-slate-900 dark:text-slate-100 mb-1">b) Nội dung:</strong>
                                        {activity.content}
                                    </div>
                                    <div>
                                        <strong className="block text-slate-900 dark:text-slate-100 mb-1">c) Sản phẩm:</strong>
                                        {activity.product}
                                    </div>
                                    <div>
                                        <strong className="block text-slate-900 dark:text-slate-100 mb-1">d) Tổ chức thực hiện:</strong>
                                        <div className="whitespace-pre-line bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg mt-1 border border-slate-100 dark:border-slate-800">
                                            {activity.organization}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LessonPlanResult;
