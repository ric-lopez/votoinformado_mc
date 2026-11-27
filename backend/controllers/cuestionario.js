import asyncHandler from "express-async-handler";
import mysql from 'mysql';




function generateString(length) {
    const characters ='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';


    let result = ' ';
    const charactersLength = characters.length;
    for ( let i = 0; i < length; i++ ) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }

    return result;
}



//@description     Auth the user
//@route           POST /persona
//@access          Public
const saveCuestionario = asyncHandler(async (req, res) => {
  try {
    
    const pool = mysql.createPool({
        user     : process.env.DDBB_USER,
        password : process.env.DDBB_PASSWORD,
        host     : process.env.DDBB_HOST,
        database : process.env.DDBB_DATABASE,
      });

    console.log(req.body);
    //const { idPersona } = req.body;
    pool.getConnection(function(err, connection) {
        console.log("en conexion")
        const query = "INSERT INTO user_answers (estado, code, answers)  VALUES  ?";

        const code = generateString(10)
         var values = [
            [req.body.user.estado, code.trim(), req.body.answers]
          ];

        console.log("query asdas")
        console.log(query)
        connection.query(query,[values], function(err, rows, fields) {
            console.log(err);
            console.log(rows);
            console.log(fields);

        if (err) {
            connection.release();
            console.log(err);
            
            console.log("Persona no encontrada");

            if (err.code === 'PROTOCOL_CONNECTION_LOST') {
                    console.error('Database connection was closed.');
            }
            if (err.code === 'ER_CON_COUNT_ERROR') {
                    console.error('Database has too many connections.');
            }
            if (err.code === 'ECONNREFUSED') {
                    console.error('Database connection was refused.');
            }

            if (err.code === 'ER_DUP_ENTRY')  {
                    console.error('Database connection was refused.');
            }

            res.status(500);
            res.send("OCurrió un error en el servidor");


        }else{
            console.log("row")
            console.log(rows[0]);
            
                connection.release();

                res.json({
                    code: code,
                    answers: req.body.answers,
                });
        }
        });
    });
  } catch (error) {
    connection.end();
    res.status(500).json({
      result: error,
    });
  }
});






function getUserCuestionario(connection,code){

    const query = `SELECT * from user_answers WHERE code=${connection.escape(code.trim())};`;

    console.log(query)
    return new Promise((resolve,reject) => {
        connection.query(query,[], function(err, rows, fields) {
            if (err) {

                console.log(err);

                switch (err.code) {

                    case 'PROTOCOL_CONNECTION_LOST':
                        reject('Database connection was closed.')
                        break;
                    case 'ER_CON_COUNT_ERROR':
                        reject('Database has too many connections.')
                        break;
                    case 'ECONNREFUSED':
                        reject('atabase connection was refused.')
                        break;
                    case 'ER_DUP_ENTRY':
                        reject('Database connection was refused.')
                        break;
                  default:
                    
                }
            }else{
                console.log(rows)
                resolve(rows)
            }

        });
    });

}

const fetchUserCuestionario = asyncHandler(async (req, res) => {
  try {
    
    const pool = mysql.createPool({
        user     : process.env.DDBB_USER,
        password : process.env.DDBB_PASSWORD,
        host     : process.env.DDBB_HOST,
        database : process.env.DDBB_DATABASE,
      });

    console.log(req.query);
    //const { idPersona } = req.body;
    pool.getConnection(function(err, connection) {
        
        


        const anwsers =  getUserCuestionario(connection,req.query.userCode)

            


        Promise.all([anwsers]).then((results) =>{
            const userAnswer = results[0][0] 
            console.log(results)
            console.log(userAnswer)

            connection.release();

            if(userAnswer != undefined){
                res.json( {estado: userAnswer.estado, answers:userAnswer.answers, status: 200}  )
            }else{
                res.json( {estado: -1, answers:[], status: 404}  )
            }

            
            
        })
        .catch((error) =>{
            console.log(error)
            connection.end();
            res.status(500).json({
              error:"OCurrió un error en el servidor", message: error
            });
        });


    });
  } catch (error) {
    connection.end();
    res.status(500).json({
      error:"OCurrió un error en el servidor", message: error
    });
  }
});



//export { saveCuestionario,candidatesCuestionarios };

export { saveCuestionario,fetchUserCuestionario };