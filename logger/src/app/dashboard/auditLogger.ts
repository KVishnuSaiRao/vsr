// import axios from 'axios';
// export const getSessions = async () => {
//   return await axios
// .get(
//       `http://192.168.1.17:3001/api/logger/sessions`
//     )
//     .then((response) => {
//       return response.data;
//     })
//     .catch((error) => {
//       throw error.response.data;
//     });
// };
// export const getPages = async (sessionId: string) => {
//   return await axios
// .get(
//       `http://192.168.1.17:3001/api/logger/sessions/${sessionId}`
//     )
//     .then((response) => {
//       return response.data;
//     })
//     .catch((error) => {
//       throw error.response.data;
//     });
// };
// export const getLogDetails = async (sessionId: string,pageId:string) => {
//   return await axios
// .get(
//       `http://192.168.1.17:3001/api/logger/${sessionId}/pages/${pageId}`
//     )
//     .then((response) => {
//       return response.data;
//     })
//     .catch((error) => {
//       throw error.response.data;
//     });
// };



// auditLogger.ts
// DUMMY API DATA — NO AXIOS, NO NETWORK CALLS

export const getSessions = async () => {
  return {
    success: true,
    result: [
      {
        sessionId: "session-001",
        startTime: "2025-01-01T10:00:00Z",
        user: "John Doe",
      },
      {
        sessionId: "session-002",
        startTime: "2025-01-01T11:30:00Z",
        user: "Alice",
      },
    ],
  };
};

export const getPages = async (sessionId: string) => {
  return {
    success: true,
    result: [
      {
        pageSessionId: "login-001",
        startTime: "2025-01-01T10:01:00Z",
      },
      {
        pageSessionId: "dashboard-001",
        startTime: "2025-01-01T10:05:00Z",
      },
      {
        pageSessionId: "profile-001",
        startTime: "2025-01-01T10:10:00Z",
      },
    ],
  };
};

export const getLogDetails = async (sessionId: string, pageId: string) => {
  return {
    success: true,
    result: {
      pageSessionId: pageId,
      events: [
        { time: "2025-01-01T10:01:05Z", event: "Page Load" },
        { time: "2025-01-01T10:01:10Z", event: "User Typed Input" },
        { time: "2025-01-01T10:01:14Z", event: "Button Clicked" },
      ],
    },
  };
};
