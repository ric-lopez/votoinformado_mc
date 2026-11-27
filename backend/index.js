import express from "express";
import cors from "cors";
import colors from 'colors'
import bodyParser from "body-parser";



import appRoutes from "./routes/appRoutes.js";


import cuestionarioRoutes from "./routes/cuestionarioRoutes.js";
import adminCuestionarioRoutes from "./routes/admin/cuestionarioRoutes.js";
import dotenv  from 'dotenv';

dotenv.config();
const app = express();
app.use(express.json({limit: '500mb'}));
app.use(express.urlencoded({limit: '500mb'}));

const allowedOrigins = ['http://localhost:3000', 'http://localhost',
                       'https://votoinformado.com.mx',
                       'https://www.votoinformado.com.mx'
                    ];
app.use(cors({
  origin: function(origin, callback){
    if(!origin) return callback(null, true);
    if(allowedOrigins.indexOf(origin) === -1){
      var msg = 'The CORS policy for this site does not ' +
                'allow access from the specified Origin.';
      return callback(new Error(msg), false);
    }
    return callback(null, true);
  }
}));
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))



app.use("/", appRoutes);





app.use("/cuestionarios", cuestionarioRoutes);


app.use("/admin/cuestionarios", adminCuestionarioRoutes);


const PORT = process.env.PORT || 5000;
app.listen(
  PORT,
  console.log(
    `Server running in ${process.env.NODE_ENV} mode on port ${PORT}..`.yellow
      .bold
  )
);