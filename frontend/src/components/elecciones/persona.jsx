import React from 'react'
import { Container, Col, Row, Card } from 'react-bootstrap'

import styles from './persona.css';

const persona = () => {

  return (
    <Row className='person-card'>
    	<Col>
    		<Card>
              <Card.Img variant="top" src="/static/candidatos/edo_mex/AlejandraDelMoral.png" className='img-fluid'/>
              <Card.Body>
                <Card.Text>PAULINA ALEJANDRA DEL MORAL VELA - VA POR EL ESTADO DE MÉXICO (PRI, PRD, PAN, NUEVA ALIANZA)</Card.Text>
              </Card.Body>
              <Card.Footer>
                <Card.Link href="#">Invitala a responder</Card.Link>
              </Card.Footer>
            </Card>
    	</Col>
    	<Col>
    		<h2 class="name">PAULINA ALEJANDRA DEL MORAL VELA</h2>
		      <p>VA POR EL ESTADO DE MÉXICO (PRI, PRD, PAN, NUEVA ALIANZA)</p>
		      <h3 class="bio">Bio</h3>
		      <p>
		      	Nació en la Ciudad de México el 28 de octubre de 1966, actualmente tiene 56 años.
				Estudios:
				<ul>
			        <li>Licenciatura en Derecho por la Universidad Autónoma del Noreste</li>
			        <li>Maestría en Marketing Político.</li>
			      </ul>	
				
				

		      	</p>
		      <h3 class="location">Location</h3>
    	</Col>
    </Row>
  )
}

export default persona

