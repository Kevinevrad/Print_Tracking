import _ from "lodash";
import app from "./src/app.js";
import dotenv from "dotenv";
import express from "express";
import initDb from "./config/initDb.js";
import cors from "cors";
import { urlencoded } from "express";

// * ROUTES
// import projects from "./src/routes/projectsRoutes.js";
// import rapports from "./src/routes/rapportRoutes.js";
// import users from "./src/routes/usersRoutes.js";
import routePlan from "./src/routes/plans.js";

dotenv.config();
initDb();

// * MIDDLEWARES
app.use(express.json());
app.use(cors());
app.use(urlencoded({ extended: true }));
// prettier-ignore
app.use((req, res, next) => { next();});

/*
 * SETTING  PROJECT ROUTES
 TODO: SETTING ROUTES FOR POST GET ANS PATCH REQUESTS 
 TODO  FOR PROJECT DATA
 *       
 */

// app.use("/api/projects", projects);

/*
 * SETTING USER ROUTES
 TODO: SETTING ROUTES FOR CREATING USER 
 */
// app.use("/api/users", users);

/*
 * SETTING RAPPORTS ROUTES
 TODO: SETTING ROUTES FOR CREATING RAPPORT DOC 
 */
// app.use("/api/projects", rapports);

/*
 * SETTING RAPPORTS ROUTES
 TODO: SETTING ROUTES FOR CREATING PLAN DOC 
 */
app.use("/api/docs", routePlan);

/*
 *CONNECTING MY APP TO MONGODB
 *USING THE PACKAGE MONGOSE WITH THE FUNCTION CONNECT
 *FOR CONNECTING MY APP WITH MONGODB USING (MONGO_URI PROVIDE BY MONGODB)
 */

app.listen(process.env.PORT, "localhost", () => {
  console.log(
    `CONNECTED TO DB & LISTENNING FOR REQUEST ON PORT ${process.env.PORT}`,
  );
});
// mongoose
//   .connect(process.env.MONGO_URI)
//   .then(() => {
//     // * LISTENNING TO REQUEST
//     app.listen(process.env.PORT, "localhost", () => {
//       console.log(
//         `CONNECTED TO DB & LISTENNING FOR REQUEST ON PORT ${process.env.PORT}`,
//       );
//     });
//   })
//   .catch((error) => console.log(error));
