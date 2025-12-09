// "use client";
// import ViewsListingTable from "./table";

// const ProcessWorkFlow = () => {
//   return (
//     <div className="flex flex-col h-screen">
//       <div className="flex flex-1">
//         <div className="ml-[3%] mt-6 w-full">
//           <ViewsListingTable />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProcessWorkFlow;


"use client";

import ViewsListingTable from "./table";

const ProcessWorkFlow = () => {
  return (
    <div className="w-full p-6">
      <ViewsListingTable />
    </div>
  );
};

export default ProcessWorkFlow;
