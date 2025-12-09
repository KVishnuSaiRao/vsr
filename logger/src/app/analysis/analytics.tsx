import * as React from 'react';
import Header from '@/app/header';
import SidePanel from '@/app/sidePannel';
import Card from './card';
import StackedAreas from './lines';
import BasicPie from './piechart';

// Define props interface
interface DashboardProps {
  analyticsData: any; // You can replace 'any' with a proper type if known
}

const Dashboard: React.FC<DashboardProps> = ({ analyticsData }) => {
  return (
    <React.Fragment>
      <Header />
      <div className='flex flex-row'>
        <SidePanel selectedOption='analysis' />
        <div className='p-2'>
          <Card analyticsData={analyticsData} />
          <div className='flex flex-row mt-8'>
            <StackedAreas />
            <div>
              <BasicPie />
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default Dashboard;
