import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';


import styles from './index.css';





const index = () => {
  return (
    
      <Row className="pt-4 " id="bottom-section">
        <Col className="text-center cube-container">
         	<img  src='/static/cubes_section/cubo.jpeg' alt='First slide'  useMap="#map-1" />
	        <map name="map-1" id="map-1">
	          	<area shape="poly" coords="91, 124, 193, 90, 301, 120, 207, 155, 159, 142" href="https://www.google.com" title="new" alt="asdasdasas" target="asdasd" />
				<area shape="poly" coords="97, 174, 94, 133, 202, 165, 194, 288, 99, 257" href="https://www.ine.mx/" title="new" alt="aaaaa" target="asdasa" />
				<area shape="poly" coords="217, 162, 301, 133, 298, 255, 213, 290, 213, 206.5333251953125" href="https://react-bootstrap.github.io/layout/grid/" title="new" alt="" target="aaaa" />
			</map>

			<div class="top-cube-link">¿Eres periodista?</div>
			<div class="top-left">
				<div>¿Eres candidata </div>
				<div>o candidato?</div>
			</div>
			<div class="top-right">Suscribete</div>
			
        </Col>
        <Col className="text-center ">
          <img className='carousel-center' src='/static/cubes_section/cubo.jpeg' alt='First slide' />
        </Col>
        
        
         
      </Row>
      
    
  )
}

export default index






