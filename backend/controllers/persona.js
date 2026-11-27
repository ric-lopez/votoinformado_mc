import asyncHandler from "express-async-handler";
import mysql from 'mysql';

//@description     Auth the user
//@route           POST /persona
//@access          Public
const getPersona = asyncHandler(async (req, res) => {
  try {
    const pool = mysql.createPool({
        host     : "127.0.0.1",
        user     : "votoinformado_23",
        password : "P@ssw0rdVoto",
        database : "votoinf_23",
      });
    console.log(req.body);
    const { idPersona } = req.body;
    pool.getConnection(function(err, connection) {
        const query = `SELECT * FROM persona WHERE id = ${connection.escape(idPersona)};`;
        connection.query(query, function(err, rows, fields) {
        if (err) {
            connection.release();
            console.log(err);
        }else{
            console.log(rows[0]);
            if (rows[0]) {
                const persona = rows[0];
                connection.release();
                res.json({
                    id: persona.id,
                    nombre: persona.nombre,
                    apellidoPaterno: persona.apellido_paterno,
                    apellidoMaterno: persona.apellido_materno,
                    sexo: persona.sexo,
                    entidad: persona.entidad_federativa,
                });
            
            }else{
                connection.release();
                res.status(401);
                res.send("Persona no encontrada");
                console.log("Persona no encontrada");
            }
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

export { getPersona };
