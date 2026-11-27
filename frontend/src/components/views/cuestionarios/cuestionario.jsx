import React from 'react'
import  { useEffect, useState } from "react";

import { useSelector, useDispatch } from 'react-redux'

import {saveUserCuestionarioAction,updateAnswerVisibilityAction,setCurrentAswerAction,setUserAswerAction,setUserInfoAction,setCurrentQuestionToShowAction,fetchCuestionarioAction} from '../../../actions/cuestionariosActions'

import { Alert,Form,Row, Col,Button,Card,ListGroup } from 'react-bootstrap'

import Swal from 'sweetalert2'








import cuestionarioJSON from './cuestionario_de_usuario.json';



//import store from '../../../../store';
import CandidateCard from './candidate_card';


import styles from './cuestionario.css';





function uuidv4() {
  return ([1e7]+-1e3+-4e3+-8e3+-1e11).replace(/[018]/g, c =>
    (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16)
  );
}


function Block(props) {

	const currentQuestionToShow	 = useSelector(state => state.appData.currentQuestionToShow)

	if(currentQuestionToShow)
		switch (currentQuestionToShow.name) {
		  case "welcome-screen":
		    return(
					<Welcome key={uuidv4()} goToNextQuestion={props.goToNextQuestion}/>
				)
		  case "end-screen":
			  	return(
					<End key={uuidv4()}   goToNextQuestion={props.goToNextQuestion} goToPrevQuestion={props.goToPrevQuestion} saveAnswers={props.saveAnswers} />
				)
		  	
		  case "statement":
		    return(
					<Statement key={uuidv4()} goToNextQuestion={props.goToNextQuestion} goToPrevQuestion={props.goToPrevQuestion}/>
				)

			case "question":
		  
		  	return(
					<Question  goToNextQuestion={props.goToNextQuestion} goToPrevQuestion={props.goToPrevQuestion} userOptionSelected={props.userOptionSelected}/>
				)
				break
		  default:
		  	
		}
		
}


function Welcome(props) {

	const currentQuestionToShow	 = useSelector(state => state.appData.currentQuestionToShow)
		  return (
		    <Row>
		    	<Col className='col-8 offset-2'>
		    		<Row>
				    	<Col className='col-12 text-center'>
				    		<img  class='img-fluid img-cuestionario' src={currentQuestionToShow.attributes.attachment.url} alt=' '  />
				    	</Col>
				    	<Col className='col-12 mt-3'>
				    		<h2>{currentQuestionToShow.attributes.label}</h2>
				    	</Col>
				    	<Col className='col-12 mt-3'>
				    		<p>{currentQuestionToShow.attributes.description} </p>
				    	</Col>
				    	<Col className='col-12 action mt-3 text-center'>
				    		<Button variant="primary" onClick={props.goToNextQuestion} >{currentQuestionToShow.attributes.buttonText}</Button>
				    	</Col>
			    	</Row>
		    	</Col>
		    </Row>
		  );
		
}

function End(props) {

	const currentQuestionToShow	 = useSelector(state => state.appData.currentQuestionToShow)

		  return (
		    <Row>
		    	<Col xs={12} lg={{ span: 8, offset: 2 }} >
		    		<Row>
				    	<Col className='col-12 text-center'>
				    		<img  class='img-fluid img-cuestionario' src={currentQuestionToShow.attributes.attachment.url} alt=' '  />
				    	</Col>
				    	<Col xs={12} className='mt-3 text-center'>
				    		<h2>{currentQuestionToShow.attributes.label}</h2>
				    	</Col>
				    	<Col className='col-12 mt-3 '>
				    		<p>{currentQuestionToShow.attributes.descriptixon} </p>
				    	</Col>
				    	<Col className='col-12 action mt-3 text-center'>
				    		<Button className='me-4' variant="secondary" onClick={props.goToPrevQuestion}>Regresar</Button>
				    		<Button variant="primary" onClick={props.saveAnswers}  >{currentQuestionToShow.attributes.buttonText}</Button>
				    	</Col>
				    </Row>
		    	</Col>
		    </Row>
		  );
		
}


function Statement(props) {

	const currentQuestionToShow	 = useSelector(state => state.appData.currentQuestionToShow)
		return (
			    <Row>
			    	<Col className='col-8 offset-2 text-center'>
			    		<Row>
					    	<Col className='col-12'>
					    		<h3>{currentQuestionToShow.attributes.label}</h3>
					    	</Col>
					    	<Col className='col-12 text-center mt-3'>
					    		<Button className='me-4' variant="secondary" onClick={props.goToPrevQuestion}>Regresar</Button>
					    		<Button variant="primary" onClick={props.goToNextQuestion}>{currentQuestionToShow.attributes.buttonText}</Button>
					    	</Col>
					    </Row>
					  </Col>
			    </Row>
		);
}


function Question(props) {

	const currentQuestionToShow	 = useSelector(state => state.appData.currentQuestionToShow)

		return (
			<Row>
			    <Col xs={12}>
			    		<h3>{currentQuestionToShow.attributes.label}</h3>
			    </Col>
			    <Col xs={12} md={6} lg={8}>
			    	<Input key={uuidv4()} />
			    </Col>
			    <Col xs={12} md={6} lg={4} className='text-center '>
			    	<Button className='me-4' variant="primary" onClick={props.goToPrevQuestion}>Anterior</Button>
			    	<Button variant="primary" onClick={props.goToNextQuestion}>Siguiente </Button>
			    </Col>

			    <Col className='col-12'>
			    	<CandidatesResponses />
			    </Col>

			    
			</Row>
		);
}

function CandidatesResponses(props){

	const dispatch = useDispatch()
	const candidatos	 = useSelector(state => state.appData.candidatos)
	const userInfo	 = useSelector(state => state.appData.userInfo)	  
	const currentQuestionToShow	 = useSelector(state => state.appData.currentQuestionToShow)



	function ShowUserEstadoSelectedtitle(){
		if(userInfo.estado == 0 )
			return (
				<div class="alert alert-success form-control mt-2" role="alert">
								  Candidatos de México
				</div>)
		else 
			return (
			<div class="alert alert-success form-control mt-2" role="alert">
								  Candidatos de Coahuila
				</div>)
	}

		return (
			<Row>
				{candidatos.map((candidato,index)=>{
					if(candidato.estado==userInfo.estado){
						return <Col xxl={6} xl={6} lg={6} md={12} sm={12}>  <CandidateCard key={uuidv4()} candidate={candidato} question={currentQuestionToShow} /></Col>
					}
				})}
			</Row>


		);


	}

	

function Input(props) {
const currentQuestionToShow	 = useSelector(state => state.appData.currentQuestionToShow)

	switch (currentQuestionToShow.attributes.type) {
	  case "email":
	    return(
			<InputEmail  />
		)
	  case "number":
	    return(
				<InputNumber />
			)
	  case "text":
	    return(
				<InputText />
			)
	  case "dropdown":
	  	return(
				<InputDropdown  />
			)
	}
}





function InputEmail(props) {

	const onInputChange = (event) => {
		//props.saveAnswer(props.question,event.target.value)
		    
	}

	return(
		<Form.Group as={Col} md="4" controlId="valvalidationCustom01idationCustom01">
          <Form.Label>First name</Form.Label>
          <Form.Control
            required
            type="text"
            placeholder="First name"
            defaultValue="Mark"
            onChange={onInputChange}
          />
          <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
        </Form.Group>
	)
	
		
}


function InputNumber(props) {

	const onInputChange = (event) => {
		    
	}

	return(
		<Form.Group as={Col} md="4" controlId="valvalidationCustom01idationCustom01">
          <Form.Label>First name</Form.Label>
          <Form.Control
            required
            type="number"
            placeholder="First name"
            defaultValue="Mark"
            onChange={onInputChange}
          />
          <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
        </Form.Group>
	)
	
		
}

function InputText(props) {
	const onInputChange = (event) => {
		    
	}
	return(
		<Form.Group as={Col} md="4" controlId="valvalidationCustom01idationCustom01">
          <Form.Label>First name</Form.Label>
          <Form.Control
            required
            type="text"
            placeholder="First name"
            defaultValue="Mark"
            onChange={onInputChange}
          />
          <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
        </Form.Group>
	)
	
		
}



function InputDropdown(props) {

	const dispatch = useDispatch()
	const currentAnswer	 = useSelector(state => state.appData.currentAnswer)
	const userAswers	 = useSelector(state => state.appData.userAswers)
	const currentQuestionToShow	 = useSelector(state => state.appData.currentQuestionToShow)

	

	useEffect(() => {
			

		if(currentAnswer.id != -1){
		
	  	dispatch(updateAnswerVisibilityAction({answerId:currentQuestionToShow.id,visibility:true}))	
		}
		
	}, [currentAnswer])



	const onInputChangeDropdown = (event) => {	
		dispatch(setCurrentAswerAction({id:currentQuestionToShow.id,value : event.target.value}))
		dispatch(setUserAswerAction({id:currentQuestionToShow.id,   value : event.target.value}))


	}




	return(

			<Form.Group className='mt-2 mb-4' controlId="">
			
      <Form.Select  defaultValue={currentAnswer.value} size="lg" id={currentQuestionToShow.id} onChange={onInputChangeDropdown}>
        <option  disabled value='-1'>Selecciona una respuesta</option>
	      {currentQuestionToShow.attributes.choices.map((choice) => (
    			<option key={uuidv4()} value={choice.value}>{choice.label}</option>
    		))}
	      </Form.Select>
    </Form.Group>
	)
	
		
}


const Cuestionario = (props) => {

	const dispatch = useDispatch()

	const currentQuestionToShow	 = useSelector(state => state.appData.currentQuestionToShow)
	const currentAnswer	 = useSelector(state => state.appData.currentAnswer)

	const userAswers	 = useSelector(state => state.appData.userAswers)
	const [cuestionario, setCuestionario] = useState(cuestionarioJSON);


	const [currentQuestion, setcurrentQuestion] = useState(0);
	const [nextQuestion, setnextQuestion] = useState(1);
	const [totalQuestions, settotalQuestions] = useState(0);
	const [finished, setfinished] = useState(false);

	useEffect(() => {
		

		setCuestionario(cuestionarioJSON)
	  settotalQuestions(cuestionario.length)

	  initUserCuestionario()

	  if(	currentQuestionToShow== undefined){
			dispatch(setCurrentQuestionToShowAction(cuestionario[0]))
		}else{
			//dispatch(updateAnswerVisibilityAction({answerId:currentQuestionToShow.id,visibility:true}))	
		}


		if(currentAnswer.id == -1){
		
	  	dispatch(updateAnswerVisibilityAction({answerId:-1, visibility:true}))	
		}

		
	}, [currentQuestionToShow,currentAnswer])


	const onInputChange = (event) => {	
		//dispatch(updateAnswerVisibilityAction({answerId:currentQuestionToShow.id,visibility:true}))	
	}




	const initUserCuestionario = () => {
		cuestionario.forEach(question => {
        if(question.name === "question"){

        	switch(question.attributes.type){
        	case "dropdown":
        		dispatch(setUserAswerAction({id:question.id,   value : ""}))	
        		break;
        	}
        }
    }); 	   
	}



	const goToNextQuestion = () => {
		dispatch(setCurrentAswerAction({id:-1,value:-1}))
		

		if(nextQuestion < totalQuestions){
			dispatch(setCurrentQuestionToShowAction(cuestionario[nextQuestion]))
			
		}else{
			setfinished(true)
			//saveAnswers()
		}

		setcurrentQuestion(nextQuestion)
		setnextQuestion(nextQuestion+1)

} 


const goToPrevQuestion = () => {
		dispatch(setCurrentAswerAction({id:-1,value:-1}))
		dispatch(setCurrentQuestionToShowAction(cuestionario[currentQuestion-1]))

		setnextQuestion(currentQuestion)
		setcurrentQuestion(currentQuestion-1)
} 

  return (

    <Row>
    	<Col class='col-12'>
  				<Block   goToNextQuestion={goToNextQuestion} goToPrevQuestion={goToPrevQuestion} saveAnswers={props.saveAnswers} userOptionSelected={onInputChange}/>
    		
    	</Col>
    </Row>
  )

}



function UserFormm(props) {

		const dispatch = useDispatch()
		const userInfo	 = useSelector(state => state.appData.userInfo)	  
		const [user, setUser] = useState({email:"",age:0,genero:-1,estado:-1});

		const onInputGeneroChange = (event) => {
		    var userC = Object.assign({}, user);
		    userC.genero = event.target.value
		    setUser(userC)
		    dispatch(setUserInfoAction(user))

		    
		}

		const onInputEstadoChange = (event) => {
			    var userC = Object.assign({}, user);
			    userC.estado = event.target.value
			    setUser(userC)
		}

		const onInputEmailChange = (event) => {
			    var userC = Object.assign({}, user);
			    userC.email = event.target.value
			    setUser(userC)
		}

		const onInputAgeChange = (event) => {
			    var userC = Object.assign({}, user);
			    userC.age = event.target.value
			    setUser(userC)
		}


		const saveUserInfo = (event) => {

			if(user.estado == -1){
				Swal.fire({
				  title: 'Error!',
				  text: 'Para continuar es necesario seleccionar un estado de la lista',
				  icon: 'error',
				  confirmButtonText: 'OK'
				})	
			}else{
			 	dispatch(setUserInfoAction(user))
			 	props.handleShowEncuesta()
			 }
		}

		

	    if (props.show) {   
	      /*return (
	        <Row>
	  				<Col className='col-12'>
						<Row>
		  					<Col className='col-6 offset-3'>
		  					
		  						<Form >
							      <Form.Group className="mb-3" controlId="formBasicEmail">
							        <Form.Label>Email</Form.Label>
							        <Form.Control type="email" size="lg" placeholder="Ingresa tu email" onChange={onInputEmailChange}/>
							        <Form.Text className="text-muted">

							          No compartiremos tu correo con nadie más.
							        </Form.Text>
							      </Form.Group>

							      <Form.Group className="mb-3" controlId="formBasicEmail">
							        <Form.Label>Edad</Form.Label>
							        <Form.Control type="number" size="lg" placeholder="Ingresa tu edad" onChange={onInputAgeChange}/>
							      </Form.Group>

							      <Form.Group className="mb-3" controlId="formBasicEmail">
							        <Form.Label>Género</Form.Label>
							        <Form.Select defaultValue='-1' size="lg" onChange={onInputGeneroChange}>
							  					<option  disabled value='-1'>Selecciona una opción</option>
							  					<option   value='0'>Hombre</option>
							  					<option   value='1'>Mujer</option>
							  					<option   value='2'>No-binario</option>
							  					<option   value='3'>Otro</option>
										  </Form.Select>
							      </Form.Group>

							      <Form.Group className="mb-3" controlId="formBasicEmail">
							        <Form.Label>Estado</Form.Label>
							        <Form.Select defaultValue='-1' size="lg" onChange={onInputEstadoChange}>
							  					<option   value='-1'>Selecciona una opción</option>
							  					<option   value='0'>Estado de México</option>
							  					<option   value='1'>Coahuila</option>
										  </Form.Select>
							      </Form.Group>


							      <Button variant="success" type="button" onClick={saveUserInfo}>
							        Responder cuestionario
							      </Button>
							    </Form>
		  					</Col>
		  					<Col></Col>
		  				</Row>     
					</Col>
  			</Row>  
	      );*/

	     return (
	        <Row className=''>
	  				<Col className='col-12'>
						<Row>
		  					<Col className='col-6 offset-3'>
		  					
		  						<Form >
							      

							      <Form.Group className="mb-3" controlId="formBasicEmail">
							        <Form.Label>¿De qué estado eres?</Form.Label>
							        <Form.Select defaultValue='-1' size="lg" onChange={onInputEstadoChange}>
							  					<option   value='-1'>Selecciona una opción</option>
							  					<option   value='0'>Estado de México</option>
							  					<option   value='1'>Coahuila</option>
										  </Form.Select>
							      </Form.Group>


							      <Button variant="success" type="button" onClick={saveUserInfo}>
							        Responder cuestionario
							      </Button>
							    </Form>
		  					</Col>
		  					<Col></Col>
		  				</Row>     
					</Col>
  			</Row>  
	      );

	    }
	    
	  }



	  function Encuesta2(props) {
	    if (props.show) {   
	      return (
	      	<Row className=''>
  					<Col className='col-12'>
  						<div>
	      				<Cuestionario saveAnswers={props.saveAnswers}/>
	      			</div>
	      		</Col>
  			</Row>
	        
	      );
	    }
	  }



	  function Formm(props) {

	  	const [userEmail, setUserEmail] = useState("");


	  	const onInputEmailChange = (event) => {
	  		setUserEmail(event.target.value)		    
		}


		const clickFetchAnswers = (event) => {
	  		props.fetchAnswers(userEmail)
		    
		}


		




	    if (props.show) {   
	      /*return (
	        <Row>
  				<Col className='col-12'>
					<Row>
	  					<Col></Col>
	  					<Col className='text-center'>
	  						<Form >
						      <Form.Group className="mb-3" controlId="formBasicEmail">
						        <Form.Label>¿Ya contestaste la encuesta?</Form.Label>
						        <Form.Control type="text" placeholder="Ingresa tu email" onChange={onInputEmailChange}/>
						        <Form.Text className="text-muted">

						          No compartiremos tu correo con nadie más.
						        </Form.Text>
						      </Form.Group>
						      <Button variant="success" type="button" onClick={clickFetchAnswers}>
						        Comparar respuestas
						      </Button>
						    </Form>
	  					</Col>
	  					<Col></Col>
	  				</Row>

	  				<Row className='mt-4 pt-4'>
	  					<Col></Col>
	  					<Col className='text-center'>
	  						<div> <Form.Label>¿Aún no respondes la encuesta?</Form.Label> </div>
	  						<Button variant="primary" onClick={props.handleShowUserForm}> Responder encuesta </Button>
	  					</Col>
	  					<Col></Col>
	  				</Row>      
				</Col>
  			</Row>  
	      );*/

	      return (
	        <Row className=''>
  				<Col className='col-12'>
					

	  				<Row className='mt-4 pt-4'>
	  					<Col></Col>
	  					<Col className='text-center'>
	  						<div> <Form.Label>¿Aún no respondes la encuesta?</Form.Label> </div>
	  						<Button variant="primary" onClick={props.handleShowUserForm}> Responder encuesta </Button>
	  					</Col>
	  					<Col></Col>
	  				</Row>      
				</Col>
  			</Row>  
	      );

	    }
	    
	  }



const NewCuestionario = () => {


const dispatch = useDispatch()



	const userAswers	 = useSelector(state => state.appData.userAswers)
	const userInfo	 = useSelector(state => state.appData.userInfo)


	const [showEncuesta, setShowEncuesta] = useState(false);
	const [showForm, setShowForm] = useState(true);
	const [showUserForm, setshowUserForm] = useState(false);

	const [estadoSelected, setestadoSelected] = useState(false);



	const [userEmail, setUserEmail] = useState("");

	useEffect(() => {


		
		
	}, [])


	



	const handleShowEncuesta = () => {
	    setShowEncuesta(true);
	    setShowForm(false);
	    setshowUserForm(false);
	}


	const handleShowUserForm = () => {
		
			setShowEncuesta(false);
	    setShowForm(false);
	    setshowUserForm(true);	
		



	    
	}


	const handleHideEncuesta = () => {
	    setShowEncuesta(false);
	    setShowForm(true);
	}

	const fetchAnswers = (userEmail) => {
		console.log(userEmail)
		setTimeout(() => {	
			dispatch(fetchCuestionarioAction(userEmail))
		}, 500);
	    //
	}

	const handleChangeEmail = (event) => {
		setUserEmail(event.target.value)
		console.log(userEmail)
	}



	const saveAnswers = () => {
		Swal.fire({
		  title: 'En construcción!',
		  text: 'Aún no es posible guardar el custionario del usuario',
		  icon: 'info',
		  confirmButtonText: 'Entendido'
		})
		
		setTimeout(() => {	
			dispatch(saveUserCuestionarioAction(  {"answers":  JSON.stringify(userAswers) , "user": userInfo}  ))
		}, 500);
	
}


	  
  	return (
  		<Row className="justify-content-md-center full-height-cuestionario" >
  			<Col className="col-12 container-cuestionario">
  				<div className='vertical-center '>
	  				<Formm show={showForm} handleShowUserForm={handleShowUserForm}  fetchAnswers={fetchAnswers}/>
	  				<UserFormm show={showUserForm}  handleShowEncuesta={handleShowEncuesta}/>
		      	<Encuesta2  show={showEncuesta} saveAnswers={saveAnswers}/>	
		      </div>
  			</Col>
  		</Row>
	    
)};

export default NewCuestionario
