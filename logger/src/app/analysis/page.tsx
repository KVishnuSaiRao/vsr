// "use client";
// import { useEffect, useState } from "react";
// import Header from "@/app/header";
// import SidePanel from "@/app/sidePannel";
// import Card from "./card";
// import StackedAreas from "./lines";
// import BasicPie from "./piechart";

// // Define props interface
// interface AnalyticsData {
//   last30Days: {
//     eventCount: number;
//     infoCount: number;
//     errorCount: number;
//   };
//   beforeLast30Days: {
//     eventCount: number;
//     infoCount: number;
//     errorCount: number;
//   };
// }

// const Page = () =>{
//   const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);

//   useEffect(() => {
//     // Dummy analytics data
//     const dummyData: AnalyticsData = {
//       last30Days: {
//         eventCount: 150,
//         infoCount: 85,
//         errorCount: 20,
//       },
//       beforeLast30Days: {
//         eventCount: 120,
//         infoCount: 70,
//         errorCount: 15,
//       },
//     };

//     // Simulate API fetch
//     const fetchData = async () => {
//       try {
//         await new Promise((resolve) => setTimeout(resolve, 500));
//         setAnalyticsData(dummyData);
//       } catch (err) {
//         console.error("Error fetching analytics:", err);
//       }
//     };

//     fetchData();
//   }, []);

//   return (
//         <div className="flex flex-col h-screen">
//       <div className="flex flex-1">
//         <div className="p-2 w-full">
//           <Card analyticsData={analyticsData} />
//           <div className="flex flex-row mt-8 gap-6">
//             <StackedAreas />
//             <BasicPie />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
// export default Page;


"use client";

import { useEffect, useState } from "react";
import Card from "./card";
import StackedAreas from "./lines";
import BasicPie from "./piechart";

interface AnalyticsData {
  last30Days: {
    eventCount: number;
    infoCount: number;
    errorCount: number;
  };
  beforeLast30Days: {
    eventCount: number;
    infoCount: number;
    errorCount: number;
  };
}

const Page = () => {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);

  useEffect(() => {
    const dummyData: AnalyticsData = {
      last30Days: {
        eventCount: 150,
        infoCount: 85,
        errorCount: 20,
      },
      beforeLast30Days: {
        eventCount: 120,
        infoCount: 70,
        errorCount: 15,
      },
    };

    const fetchData = async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 500));
        setAnalyticsData(dummyData);
      } catch (err) {
        console.error("Error fetching analytics:", err);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="w-full p-4">
      
      {/* Cards Section */}
      <Card analyticsData={analyticsData} />

      {/* Charts Section */}
      <div className="flex flex-row mt-8 gap-6">
        <StackedAreas />
        <BasicPie />
      </div>

    </div>
  );
};

export default Page;
