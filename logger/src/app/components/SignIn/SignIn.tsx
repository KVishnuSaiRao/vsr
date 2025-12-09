// "use client";
// import React, { useState, ChangeEvent, FormEvent } from "react";
// import { Box, Button, TextField, Typography, Link, useTheme } from "@mui/material";
// import { useRouter } from "next/navigation";
// import logo from "./logo.svg";

// const SignInPage = () => {
//   const theme = useTheme();
//   const router = useRouter();

//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });

//   const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = event.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = (event: FormEvent) => {
//     event.preventDefault();

//     console.log("Form Submitted:", formData);

//     if (formData.email === "audit@vsr.com" && formData.password === "Password@123") {
//       router.push("/dashboard");
//     } else {
//       alert("Invalid credentials");
//     }
//   };

//   return (
//     <Box display="flex" minHeight="100vh" flexDirection={{ xs: "column", md: "row" }}>

//       {/* Left Section */}
//       <Box
//         flex={1}
//         sx={{
//           backgroundColor: theme.palette.primary.main,
//           color: theme.palette.common.white,
//           display: "flex",
//           flexDirection: "column",
//           justifyContent: "center",
//           alignItems: "center",
//           p: 4,
//         }}
//       >
//                       <Image src={logo} alt="Company Logo" height={50} width={50} className="p-2"/> 

//         <Typography variant="h3" fontWeight="bold" gutterBottom>
//           Welcome To  VSR!
//         </Typography>
//         <Typography variant="body1">
//           `(Verified System Recorder)`
//         </Typography>
//         <Typography variant="body1">
//           Track Analyse and Visualize User Events for Better Indights and Security.
//         </Typography>
//       </Box>

//       {/* Right Section */}
//       <Box
//         flex={1}
//         sx={{
//           display: "flex",
//           flexDirection: "column",
//           justifyContent: "center",
//           alignItems: "center",
//           p: 4,
//         }}
//       >
//         <Box component="form" onSubmit={handleSubmit} sx={{ width: "100%", maxWidth: 400 }}>
//           <Typography variant="h4" fontWeight="bold" gutterBottom>
//             Sign In
//           </Typography>

//           {/* Show demo credentials below heading */}
//           <Typography variant="body2" color="textSecondary" gutterBottom>
//             Email: <strong>audit@vsr.com</strong>
//           </Typography>
//           <Typography variant="body2" color="textSecondary" gutterBottom>
//             Password: <strong>Password@123</strong>
//           </Typography>

//           <TextField
//             fullWidth
//             label="Email Address"
//             name="email"
//             value={formData.email}
//             onChange={handleChange}
//             margin="normal"
//           />

//           <TextField
//             fullWidth
//             label="Password"
//             name="password"
//             type="password"
//             value={formData.password}
//             onChange={handleChange}
//             margin="normal"
//           />

//           <Link href="#" variant="body2" sx={{ display: "block", mt: 1 }}>
//             Forgot your password?
//           </Link>

//           <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, p: 1 }}>
//             Sign In
//           </Button>

//           <Typography variant="body2" sx={{ mt: 2, textAlign: "center" }}>
//             Don't have an account?{" "}
//             <Link href="#" variant="body2">
//               Sign Up
//             </Link>
//           </Typography>
//         </Box>
//       </Box>
//     </Box>
//   );
// };

// export default SignInPage;


"use client";

import React, { useState, ChangeEvent, FormEvent } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Link,
  useTheme,
} from "@mui/material";
import { useRouter } from "next/navigation";
import Image from "next/image";
import logo from "../../logo.svg";

const SignInPage = () => {
  const theme = useTheme();
  const router = useRouter();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    if (
      formData.email === "audit@vsr.com" &&
      formData.password === "Password@123"
    ) {
      router.push("/dashboard");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <Box display="flex" minHeight="100vh" flexDirection={{ xs: "column", md: "row" }}>
      
      {/* Left Section */}
      <Box
        flex={1}
        sx={{
          backgroundColor: theme.palette.primary.main,
          color: theme.palette.common.white,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          p: 4,
          textAlign: "center",
        }}
      >
        <Image src={logo} alt="Company Logo" height={80} width={80} />

        <Typography variant="h3" fontWeight="bold" gutterBottom>
          Welcome To VSR!
        </Typography>

        <Typography variant="body1">
          (Verified System Recorder)
        </Typography>

        <Typography variant="body1" sx={{ mt: 1 }}>
          Track, Analyze, and Visualize User Events for Better Insights and Security.
        </Typography>
      </Box>

      {/* Right Section */}
      <Box
        flex={1}
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          p: 4,
        }}
      >
        <Box component="form" onSubmit={handleSubmit} sx={{ width: "100%", maxWidth: 400 }}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Sign In
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Email: <strong>audit@vsr.com</strong>
          </Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Password: <strong>Password@123</strong>
          </Typography>

          <TextField
            fullWidth
            label="Email Address"
            name="email"
            value={formData.email}
            onChange={handleChange}
            margin="normal"
          />

          <TextField
            fullWidth
            label="Password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            margin="normal"
          />

          <Link href="#" variant="body2" sx={{ display: "block", mt: 1 }}>
            Forgot your password?
          </Link>

          <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, py: 1 }}>
            Sign In
          </Button>

          <Typography variant="body2" sx={{ mt: 2, textAlign: "center" }}>
            Don't have an account?{" "}
            <Link href="#" variant="body2">
              Sign Up
            </Link>
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default SignInPage;
