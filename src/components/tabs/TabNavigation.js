import React from 'react';

const TabNavigation = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'greens', label: 'Green\'s Function' },
    { id: 'ex1-convergence', label: 'Ex1: Convergence' },
    { id: 'ex1-contraction', label: 'Ex1: Contraction' },
    { id: 'ex1-solution', label: 'Ex1: Solution' },
    { id: 'ex2-feasible', label: 'Ex2: Feasible Region' },
    { id: 'ex3-lipschitz', label: 'Ex3: Lipschitz' },
    { id: 'ex3-heat', label: 'Ex3: Heat Generation' }
  ];

  return (
    <div className="flex flex-wrap gap-2 mb-6 border-b-2 border-gray-200 pb-2">
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`px-4 py-2 rounded-t-lg font-semibold transition-colors ${
            activeTab === tab.id
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default TabNavigation;