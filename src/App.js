import React, { useState } from 'react';
import TabNavigation from './components/tabs/TabNavigation';
import GreensFunctionChart from './components/charts/GreensFunctionChart';
import ConvergenceChart from './components/charts/ConvergenceChart';
import ContractionChart from './components/charts/ContractionChart';
import SolutionChart from './components/charts/SolutionChart';
import FeasibleRegionChart from './components/charts/FeasibleRegionChart';
import LipschitzChart from './components/charts/LipschitzChart';
import HeatGenerationChart from './components/charts/HeatGenerationChart';
import SummaryInfo from './components/layout/SummaryInfo';
import Instructions from './components/layout/Instructions';
import './App.css';

const BVPVisualizations = () => {
  const [activeTab, setActiveTab] = useState('greens');

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'greens':
        return <GreensFunctionChart />;
      case 'ex1-convergence':
        return <ConvergenceChart />;
      case 'ex1-contraction':
        return <ContractionChart />;
      case 'ex1-solution':
        return <SolutionChart />;
      case 'ex2-feasible':
        return <FeasibleRegionChart />;
      case 'ex3-lipschitz':
        return <LipschitzChart />;
      case 'ex3-heat':
        return <HeatGenerationChart />;
      default:
        return <GreensFunctionChart />;
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white">
      <h1 className="text-3xl font-bold text-center mb-6 text-blue-800">
        Fixed Point Method Visualizations for BVPs
      </h1>
      
      <TabNavigation activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="bg-gray-50 p-6 rounded-lg shadow-lg">
        {renderActiveTab()}
      </div>

      <SummaryInfo />
      <Instructions />
    </div>
  );
};

export default BVPVisualizations;