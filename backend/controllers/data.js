import asyncHandler from "express-async-handler";
import mysql from   'mysql';
//import util from 'util';




function getCandidatos(connection){
	const query = "SELECT * FROM candidates ;";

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

function getCandidatesAnswes(connection){

	const query = "SELECT * from candidate_answers;";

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

const getData = asyncHandler(async (req, res) => {
  try {
    const pool = mysql.createPool({
		user     : process.env.DDBB_USER,
        password : process.env.DDBB_PASSWORD,
        host     : process.env.DDBB_HOST,
        database : process.env.DDBB_DATABASE,
      });

    //console.log(req.body);
    //const { idPersona } = req.body;
    pool.getConnection(function(err, connection) {
        
    	const candidatos =  getCandidatos(connection)
    	const anwsers =  getCandidatesAnswes(connection)

    	


    	Promise.all([candidatos,anwsers]).then((results) =>{
    		results[0].forEach((candidate) => {
    			console.log(candidate);
    			
                if(candidate.with_answers == 1){
					
                	var found = results[1].find(answer => candidate.id == answer.candidate_id);
                	candidate.answers = found.answers
                }else{
                	candidate.answers = "[]"
                }
                
            });
    		connection.release();
    		res.send(results[0])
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





export { getData};