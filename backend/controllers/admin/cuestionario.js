import asyncHandler from "express-async-handler";
import mysql from 'mysql';


function deleteCuestionario(connection,candidateId){
    const query = "DELETE FROM candidate_answers WHERE candidate_id="+candidateId+";";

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
                resolve(rows)
            }

        });
    });
}



function insertCuestionario(connection,values){
    const query = "INSERT INTO candidate_answers (answers,candidate_id,updated_at)  VALUES   ?  ;";

    return new Promise((resolve,reject) => {
        connection.query(query,[values], function(err, rows, fields) {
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
                resolve(rows)
            }

        });
    });
}



function updateCandidateWithAnswers(connection,withAnswers,candidateId){
    const query = "UPDATE  candidates SET with_answers="+withAnswers+" WHERE id="+candidateId+";";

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
                resolve(rows)
            }

        });
    });
}


const saveCuestionario = asyncHandler(async (req, res) => {
  try {
    
    const pool = mysql.createPool({
        user     :process.env.DDBB_USER,
        password :process.env.DDBB_PASSWORD,
        host     :process.env.DDBB_HOST,
        database :process.env.DDBB_DATABASE,
      });

    //console.log(req.body);
    pool.getConnection(function(err, connection) {
        
        const currentDate = new Date();

        var values = [
            [req.body.answers,req.body.candidateId,currentDate]
          ];
        
        const deelete =  deleteCuestionario(connection,req.body.candidateId)
        const insert  =  insertCuestionario(connection,values)
        const update  =  updateCandidateWithAnswers(connection,1,req.body.candidateId)

        


        Promise.all([deelete,insert,update]).then((results) =>{

            console.log(deelete)

            connection.release();
            res.json({
                candidateId: req.body.candidate_id,
                answers: req.body.answers,
            });     


            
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



/*


const saveCuestionario = asyncHandler(async (req, res) => {
  try {
    
    const pool = mysql.createPool({
        host     : "127.0.0.1",
        user     : "votoinformado_user",
        password : "P@ssw0rdVoto",
        database : "votoinformado_db23",
      }, { debug: true });

    console.log(req.body);
    //const { idPersona } = req.body;
    pool.getConnection(function(err, connection) {
        console.log("en conexion")
        const query = "INSERT INTO candidate_answers (answers,candidate_id)  VALUES   ?  ;";


        var values = [
            [req.body.answers,req.body.candidate_id]
          ];

        console.log("query")
        console.log(query)
        connection.query( query,[values], function(err, rows, fields) {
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
                    candidateId: req.body.candidate_id,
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

*/

export { saveCuestionario };
