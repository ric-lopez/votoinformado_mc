import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';


import styles from './index.css';





const index = () => {
  return (
    
      <Row className="pt-4 " id="maps-section">
      	<Col className="text-center col-12 header-title">
      		<h1>ELECCIONES LOCALES 2023</h1>
      	</Col>
        <Col className="text-center maps-container col-6">
        

        	<Row className="text-center map">
        		<Col className='col-12'>
        			<img  class='img-fluid' src='/static/maps_section/edomex-2021.png' alt='First slide'   />
        		</Col>
        		<Col className="text-center map-title">
        			<h2>Estado de México</h2>
        		</Col>
        		
        		
        	</Row>
         	
	        
		
        </Col>

        <Col className="text-center maps-container col-6">
        	<Row className="text-center map">
        		<Col className='col-12'>
        			<img  class='img-fluid' src='/static/maps_section/coahuila-2021.png' alt='First slide'   />
        		</Col>
        		<Col className="text-center map-title">
        			<h2>Coahuila</h2>
        		</Col>
        		
        		
        	</Row>

          
        </Col>
        
        
         
      </Row>
      
    
  )
}

export default index






