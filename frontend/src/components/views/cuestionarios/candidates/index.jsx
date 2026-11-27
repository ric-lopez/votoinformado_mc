import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate, Link } from 'react-router-dom';

import { Badge,Alert,Form,Row, Col,Button,Card,ListGroup ,Accordion} from 'react-bootstrap'




const Candidatos = () => {
	const candidatos   = useSelector(state => state.appData.candidatos)


  return (
    <Row className="justify-content-md-center">

  		<Col className="col-12 mt-2 mb-2">
  			{candidatos.map((candidato,index)=>{
				return (
					<Row className='mt-2 mb-2'>
						<Col>
							{candidato.name} {candidato.lastname}
						</Col>
						<Col>
							<Link to={`/candidatos/${candidato.slug}/cuestionario/`} >
		                      <div className='btn btn-primary'>Ir al cuestionario</div>
		                   </Link>
						</Col>
					</Row>)
							    

			})}		
  				
  				
  		</Col>
  	</Row>
  )
}

export default Candidatos