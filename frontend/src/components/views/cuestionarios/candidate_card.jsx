import React from 'react'
import {Badge,Row,Col } from 'react-bootstrap'
import  { useEffect, useState } from "react";

import styles from './cuestionario.css';

// xxl={6} xl={6} lg={6} md={12} sm={12}
import cuestionarioJSON from './cuestionario_de_usuario.json';




const CandidateCard = (props) => {


  const [cuestionario, setCuestionario] = useState(cuestionarioJSON);


  /*function ShowAnswer(props) {

  

    const found = cuestionario.find(preg => preg.id === props.answer.id);
    var respLabel=""

    switch(found.attributes.type){
        case "dropdown": 
          const opc= found.attributes.choices.find(choice => choice.value === props.answer.value);
          respLabel = opc.label
        default:

          break

    }


    if(props.answer.visible){
      return (
        <div>
             <Badge bg="primary" className='candidate-resp-badge-size mt-2'>
                {respLabel}
              </Badge>
        </div>
        
        
      );
    } 
      
   
    
  }*/


  function ShowAnswer(props) {

  

    //const found = cuestionario.find(preg => preg.id === props.answer.id);
    var respLabel="Sin respuesta"

    const answersFound = props.candidate.answers.find(answer => answer.id === props.question.id);

  
      if(answersFound.value !== ""){
        switch(props.question.attributes.type){
            case "dropdown": 
              const opc= props.question.attributes.choices.find(choice => choice.value === answersFound.value);
              respLabel = opc.label
            default:

              break

        }
      }else{
        respLabel="El candidato no ha respondido el cuestionario"
      }

        
    
    



      if(answersFound.visible){
        if(answersFound.value !== ""){
          return (
            <div>
                 <Badge bg="primary" className='candidate-resp-badge-size mt-2'>
                    {respLabel}
                  </Badge>
            </div>
            
            
          );  
        }else{
          return (
            <div>
                 <Badge bg="danger" className='candidate-resp-badge-size mt-2'>
                    {respLabel}
                  </Badge>
            </div>
            
            
          );
        }


        
      }  
    

    
      
  }

  function ShowAnswers(props) {




    if (props.candidate.with_answers == 1) {   

      return (

        props.candidate.answers.map((answer,index)=>{
                    
          return <ShowAnswer answer={answer}/>

        })
        
      );
    }else{
      return (
        <div> 
          <Badge bg="danger" className='candidate-resp-badge-size mt-2'>
             Sin respuestas
          </Badge>
        </div>
      );
    }
    
  }

  //<ShowAnswer candidate={props.candidate} question={props.question}/>

  return (
    <div className=' form-control shadow mt-1'>
      <Row>
        <Col xxl={4} xl={3} lg={5} md={3} sm={4} xs={5} >
          <img  class='img-fluid' src={props.candidate.image_url} alt=' '  />
        </Col> 
        <Col xxl={8} xl={9} lg={7} md={9} sm={8} xs={7} >
        	<Row>
	         	<Col xxl={12} xl={12} lg={12} md={12} sm={12} xs={12}>
		          	 {props.candidate.name}
		       	</Col>
		        <Col xxl={12} xl={12} lg={12} md={12} sm={12} xs={12}>
            
              <ShowAnswer candidate={props.candidate} question={props.question}/>
		        </Col>
          	</Row>
        </Col> 
      </Row>
    </div>
  );




};

export default CandidateCard